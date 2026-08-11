/**
 * Embedded & Robotics Club - Central API Client Service
 * SRM IST Ramapuram Campus - Department of ECE
 * 
 * Manages communication with backend APIs and ensures local persistence fallback
 * for real-time multi-device synchronization and offline-first data retention.
 */

const ApiService = {
  AUTHORITY_PIN: '2026',

  getHeaders(pin) {
    const headers = {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-cache, no-store, must-revalidate',
      'Pragma': 'no-cache'
    };
    const activePin = pin || this.AUTHORITY_PIN;
    if (activePin) {
      headers['x-authority-pin'] = String(activePin).trim();
    }
    return headers;
  },

  /**
   * Fetch complete initial database state
   */
  async getInitialPortalData() {
    try {
      const res = await fetch(`/api/data?_t=${Date.now()}`, {
        headers: {
          'Cache-Control': 'no-cache, no-store, must-revalidate',
          'Pragma': 'no-cache'
        },
        cache: 'no-store'
      });
      if (res.ok) {
        const json = await res.json();
        if (json && json.success && json.data) {
          const ts = json.data.updatedAt ? new Date(json.data.updatedAt).getTime() : 0;
          if (typeof StorageService !== 'undefined') {
            StorageService.hydrateAll(json.data, ts);
          }
          return json.data;
        }
      }
    } catch (err) {
      console.warn('Initial data fetch warning (operating in local state):', err);
    }
    return null;
  },

  /**
   * Fetch current authority profiles from central database with Storage fallback
   */
  async getAuthority() {
    try {
      const res = await fetch(`/api/authority?_t=${Date.now()}`, {
        headers: {
          'Cache-Control': 'no-cache, no-store, must-revalidate',
          'Pragma': 'no-cache'
        },
        cache: 'no-store'
      });

      if (res.ok) {
        const json = await res.json();
        if (json && json.success && Array.isArray(json.data) && json.data.length > 0) {
          let latestTs = 0;
          json.data.forEach(item => {
            if (item.updatedAt) {
              const itemTs = new Date(item.updatedAt).getTime();
              if (itemTs > latestTs) latestTs = itemTs;
            }
          });
          if (typeof StorageService !== 'undefined') {
            StorageService.hydrateLeadership(json.data, latestTs);
          }
          return typeof StorageService !== 'undefined' ? StorageService.getLeadership() : json.data;
        }
      }
    } catch (err) {
      console.warn('API fetch warning, falling back to local storage data:', err);
    }
    return typeof StorageService !== 'undefined' ? StorageService.getLeadership() : (typeof initialLeadership !== 'undefined' ? initialLeadership : []);
  },

  /**
   * Save or update an authority profile (offline-first & multi-device sync)
   */
  async saveAuthority(member, pin, authorityEmail) {
    const localUpdated = typeof StorageService !== 'undefined' ? StorageService.saveLeadership(member, authorityEmail) : [member];

    try {
      const payload = { ...member };
      if (authorityEmail) payload.authorityEmail = authorityEmail;
      const res = await fetch('/api/authority', {
        method: 'PUT',
        headers: this.getHeaders(pin),
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        const data = await res.json();
        if (data && data.success && Array.isArray(data.data)) {
          if (typeof StorageService !== 'undefined') {
            StorageService.hydrateLeadership(data.data, Date.now());
          }
          if (typeof RealtimeService !== 'undefined') {
            RealtimeService.publishCloudEvent('leadership:updated', data.data, { action: 'save', authorityEmail, timestamp: Date.now() });
          }
          return data;
        }
      }
    } catch (err) {
      console.warn('API save fallback to local storage:', err);
    }

    if (typeof RealtimeService !== 'undefined') {
      RealtimeService.publishCloudEvent('leadership:updated', localUpdated, { action: 'save', authorityEmail, timestamp: Date.now() });
    }
    return { success: true, localOnly: true, data: localUpdated, message: 'Officer updated successfully.' };
  },

  /**
   * Save entire authority roster
   */
  async saveAllAuthority(authorityList, pin, authorityEmail) {
    if (typeof StorageService !== 'undefined' && Array.isArray(authorityList)) {
      StorageService.hydrateLeadership(authorityList);
    }

    try {
      const payload = { authority: authorityList };
      if (authorityEmail) payload.authorityEmail = authorityEmail;
      const res = await fetch('/api/authority', {
        method: 'PUT',
        headers: this.getHeaders(pin),
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        const data = await res.json();
        if (data && data.success && data.data && typeof RealtimeService !== 'undefined') {
          RealtimeService.publishCloudEvent('leadership:updated', data.data, { action: 'saveAll', authorityEmail });
        }
        return data;
      }
    } catch (err) {
      console.warn('API roster save fallback to local storage:', err);
    }

    const currentList = typeof StorageService !== 'undefined' ? StorageService.getLeadership() : authorityList;
    if (typeof RealtimeService !== 'undefined') {
      RealtimeService.publishCloudEvent('leadership:updated', currentList, { action: 'saveAll', authorityEmail });
    }
    return { success: true, localOnly: true, data: currentList, message: 'Roster saved successfully.' };
  },

  /**
   * Delete an authority profile
   */
  async deleteAuthority(id, pin, authorityEmail) {
    if (typeof StorageService !== 'undefined') {
      StorageService.deleteLeadership(id, authorityEmail);
    }

    try {
      const res = await fetch(`/api/authority?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: this.getHeaders(pin),
        body: authorityEmail ? JSON.stringify({ authorityEmail }) : undefined
      });
      if (res.ok) {
        const data = await res.json();
        if (data && data.success && data.data && typeof RealtimeService !== 'undefined') {
          RealtimeService.publishCloudEvent('leadership:updated', data.data, { action: 'delete', authorityEmail });
        }
        return data;
      }
    } catch (err) {
      console.warn('API delete fallback to local storage:', err);
    }

    const currentList = typeof StorageService !== 'undefined' ? StorageService.getLeadership() : [];
    if (typeof RealtimeService !== 'undefined') {
      RealtimeService.publishCloudEvent('leadership:updated', currentList, { action: 'delete', authorityEmail });
    }
    return { success: true, localOnly: true, data: currentList, message: 'Officer removed successfully.' };
  },

  /**
   * Upload or change photo
   */
  async uploadPhoto(id, photoData, pin, authorityEmail) {
    if (typeof StorageService !== 'undefined') {
      const list = StorageService.getLeadership();
      const member = list.find(m => m.id === id);
      if (member) {
        member.photoUrl = photoData;
        StorageService.saveLeadership(member, authorityEmail);
      }
    }

    try {
      const res = await fetch('/api/authority/photo', {
        method: 'POST',
        headers: this.getHeaders(pin),
        body: JSON.stringify({ id, photoData, authorityEmail })
      });
      if (res.ok) {
        const data = await res.json();
        if (data && data.success && data.data && typeof RealtimeService !== 'undefined') {
          RealtimeService.publishCloudEvent('leadership:photo_updated', data.data, { action: 'uploadPhoto', authorityEmail });
        }
        return data;
      }
    } catch (err) {
      console.warn('API photo upload fallback to local storage:', err);
    }

    const currentList = typeof StorageService !== 'undefined' ? StorageService.getLeadership() : [];
    if (typeof RealtimeService !== 'undefined') {
      RealtimeService.publishCloudEvent('leadership:photo_updated', currentList, { action: 'uploadPhoto', authorityEmail });
    }
    return { success: true, localOnly: true, photoUrl: photoData, message: 'Photo updated successfully.' };
  },

  /**
   * Remove photo
   */
  async removePhoto(id, pin, authorityEmail) {
    if (typeof StorageService !== 'undefined') {
      const list = StorageService.getLeadership();
      const member = list.find(m => m.id === id);
      if (member) {
        member.photoUrl = null;
        StorageService.saveLeadership(member, authorityEmail);
      }
    }

    try {
      const res = await fetch(`/api/authority/photo?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: this.getHeaders(pin),
        body: authorityEmail ? JSON.stringify({ authorityEmail }) : undefined
      });
      if (res.ok) {
        const data = await res.json();
        if (data && data.success && data.data && typeof RealtimeService !== 'undefined') {
          RealtimeService.publishCloudEvent('leadership:photo_updated', data.data, { action: 'removePhoto', authorityEmail });
        }
        return data;
      }
    } catch (err) {
      console.warn('API photo removal fallback to local storage:', err);
    }

    const currentList = typeof StorageService !== 'undefined' ? StorageService.getLeadership() : [];
    if (typeof RealtimeService !== 'undefined') {
      RealtimeService.publishCloudEvent('leadership:photo_updated', currentList, { action: 'removePhoto', authorityEmail });
    }
    return { success: true, localOnly: true, message: 'Photo removed successfully.' };
  },

  // ==========================================
  // --- TEAMS API ---
  // ==========================================
  async saveTeam(team, pin, authorityEmail) {
    const localUpdated = typeof StorageService !== 'undefined' ? StorageService.saveTeam(team, authorityEmail) : [team];

    try {
      const res = await fetch('/api/data', {
        method: 'POST',
        headers: this.getHeaders(pin),
        body: JSON.stringify({
          entity: 'teams',
          action: 'save',
          data: team,
          authorityEmail
        })
      });
      if (res.ok) {
        const data = await res.json();
        if (data && data.success && Array.isArray(data.data)) {
          if (typeof StorageService !== 'undefined') {
            StorageService.hydrateTeams(data.data, Date.now());
          }
          if (typeof RealtimeService !== 'undefined') {
            RealtimeService.publishCloudEvent('teams:updated', data.data, { action: 'save', authorityEmail, timestamp: Date.now() });
          }
          return data;
        }
      }
    } catch (err) {
      console.warn('API saveTeam fallback to local storage:', err);
    }

    if (typeof RealtimeService !== 'undefined') {
      RealtimeService.publishCloudEvent('teams:updated', localUpdated, { action: 'save', authorityEmail, timestamp: Date.now() });
    }
    return { success: true, localOnly: true, data: localUpdated, message: 'Division saved successfully.' };
  },

  async deleteTeam(id, pin, authorityEmail) {
    const localUpdated = typeof StorageService !== 'undefined' ? StorageService.deleteTeam(id, authorityEmail) : [];

    try {
      const res = await fetch('/api/data', {
        method: 'POST',
        headers: this.getHeaders(pin),
        body: JSON.stringify({
          entity: 'teams',
          action: 'delete',
          id,
          authorityEmail
        })
      });
      if (res.ok) {
        const data = await res.json();
        if (data && data.success && Array.isArray(data.data)) {
          if (typeof StorageService !== 'undefined') {
            StorageService.hydrateTeams(data.data, Date.now());
          }
          if (typeof RealtimeService !== 'undefined') {
            RealtimeService.publishCloudEvent('teams:updated', data.data, { action: 'delete', authorityEmail, timestamp: Date.now() });
          }
          return data;
        }
      }
    } catch (err) {
      console.warn('API deleteTeam fallback to local storage:', err);
    }

    if (typeof RealtimeService !== 'undefined') {
      RealtimeService.publishCloudEvent('teams:updated', localUpdated, { action: 'delete', authorityEmail, timestamp: Date.now() });
    }
    return { success: true, localOnly: true, data: localUpdated, message: 'Division removed successfully.' };
  },

  // ==========================================
  // --- MEMBERS API ---
  // ==========================================
  async saveMember(member, pin, authorityEmail) {
    const localUpdated = typeof StorageService !== 'undefined' ? StorageService.saveTeamMember(member, authorityEmail) : [member];

    try {
      const res = await fetch('/api/data', {
        method: 'POST',
        headers: this.getHeaders(pin),
        body: JSON.stringify({
          entity: 'members',
          action: 'save',
          data: member,
          authorityEmail
        })
      });
      if (res.ok) {
        const data = await res.json();
        if (data && data.success && Array.isArray(data.data)) {
          if (typeof StorageService !== 'undefined') {
            StorageService.hydrateTeamMembers(data.data, Date.now());
          }
          if (typeof RealtimeService !== 'undefined') {
            RealtimeService.publishCloudEvent('members:updated', data.data, { action: 'save', authorityEmail, timestamp: Date.now() });
          }
          return data;
        }
      }
    } catch (err) {
      console.warn('API saveMember fallback to local storage:', err);
    }

    if (typeof RealtimeService !== 'undefined') {
      RealtimeService.publishCloudEvent('members:updated', localUpdated, { action: 'save', authorityEmail, timestamp: Date.now() });
    }
    return { success: true, localOnly: true, data: localUpdated, message: 'Team member saved successfully.' };
  },

  async deleteMember(id, pin, authorityEmail) {
    const localUpdated = typeof StorageService !== 'undefined' ? StorageService.deleteTeamMember(id, authorityEmail) : [];

    try {
      const res = await fetch('/api/data', {
        method: 'POST',
        headers: this.getHeaders(pin),
        body: JSON.stringify({
          entity: 'members',
          action: 'delete',
          id,
          authorityEmail
        })
      });
      if (res.ok) {
        const data = await res.json();
        if (data && data.success && Array.isArray(data.data)) {
          if (typeof StorageService !== 'undefined') {
            StorageService.hydrateTeamMembers(data.data, Date.now());
          }
          if (typeof RealtimeService !== 'undefined') {
            RealtimeService.publishCloudEvent('members:updated', data.data, { action: 'delete', authorityEmail, timestamp: Date.now() });
          }
          return data;
        }
      }
    } catch (err) {
      console.warn('API deleteMember fallback to local storage:', err);
    }

    if (typeof RealtimeService !== 'undefined') {
      RealtimeService.publishCloudEvent('members:updated', localUpdated, { action: 'delete', authorityEmail, timestamp: Date.now() });
    }
    return { success: true, localOnly: true, data: localUpdated, message: 'Member removed successfully.' };
  },

  // ==========================================
  // --- EVENTS API ---
  // ==========================================
  async saveEvent(event, pin, authorityEmail) {
    const localUpdated = typeof StorageService !== 'undefined' ? StorageService.saveEvent(event, authorityEmail) : [event];

    try {
      const res = await fetch('/api/data', {
        method: 'POST',
        headers: this.getHeaders(pin),
        body: JSON.stringify({
          entity: 'events',
          action: 'save',
          data: event,
          authorityEmail
        })
      });
      if (res.ok) {
        const data = await res.json();
        if (data && data.success && Array.isArray(data.data)) {
          if (typeof StorageService !== 'undefined') {
            StorageService.hydrateEvents(data.data, Date.now());
          }
          if (typeof RealtimeService !== 'undefined') {
            RealtimeService.publishCloudEvent('events:updated', data.data, { action: 'save', authorityEmail, timestamp: Date.now() });
          }
          return data;
        }
      }
    } catch (err) {
      console.warn('API saveEvent fallback to local storage:', err);
    }

    if (typeof RealtimeService !== 'undefined') {
      RealtimeService.publishCloudEvent('events:updated', localUpdated, { action: 'save', authorityEmail, timestamp: Date.now() });
    }
    return { success: true, localOnly: true, data: currentEvents, message: 'Session saved successfully.' };
  },

  async deleteEvent(id, pin, authorityEmail) {
    const localUpdated = typeof StorageService !== 'undefined' ? StorageService.deleteEvent(id, authorityEmail) : [];

    try {
      const res = await fetch('/api/data', {
        method: 'POST',
        headers: this.getHeaders(pin),
        body: JSON.stringify({
          entity: 'events',
          action: 'delete',
          id,
          authorityEmail
        })
      });
      if (res.ok) {
        const data = await res.json();
        if (data && data.success && Array.isArray(data.data)) {
          if (typeof StorageService !== 'undefined') {
            StorageService.hydrateEvents(data.data, Date.now());
          }
          if (typeof RealtimeService !== 'undefined') {
            RealtimeService.publishCloudEvent('events:updated', data.data, { action: 'delete', authorityEmail, timestamp: Date.now() });
          }
          return data;
        }
      }
    } catch (err) {
      console.warn('API deleteEvent fallback to local storage:', err);
    }

    if (typeof RealtimeService !== 'undefined') {
      RealtimeService.publishCloudEvent('events:updated', localUpdated, { action: 'delete', authorityEmail, timestamp: Date.now() });
    }
    return { success: true, localOnly: true, data: localUpdated, message: 'Session removed successfully.' };
  },

  // ==========================================
  // --- VISION & MISSION API ---
  // ==========================================
  async saveVisionMission(visionMissionData, pin, authorityEmail) {
    const localUpdated = typeof StorageService !== 'undefined' ? StorageService.saveVisionMission(visionMissionData, authorityEmail) : visionMissionData;

    try {
      const res = await fetch('/api/data', {
        method: 'POST',
        headers: this.getHeaders(pin),
        body: JSON.stringify({
          entity: 'visionMission',
          action: 'save',
          data: visionMissionData,
          authorityEmail
        })
      });
      if (res.ok) {
        const data = await res.json();
        if (data && data.success && data.data) {
          if (typeof StorageService !== 'undefined') {
            StorageService.hydrateVisionMission(data.data, Date.now());
          }
          if (typeof RealtimeService !== 'undefined') {
            RealtimeService.publishCloudEvent('visionMission:updated', data.data, { action: 'save', authorityEmail, timestamp: Date.now() });
          }
          return data;
        }
      }
    } catch (err) {
      console.warn('API saveVisionMission fallback to local storage:', err);
    }

    if (typeof RealtimeService !== 'undefined') {
      RealtimeService.publishCloudEvent('visionMission:updated', localUpdated, { action: 'save', authorityEmail, timestamp: Date.now() });
    }
    return { success: true, localOnly: true, data: localUpdated, message: 'Charter saved successfully.' };
  },

  // ==========================================
  // --- MEDIA GALLERY API ---
  // ==========================================
  async saveMedia(item, pin, authorityEmail) {
    const localUpdated = typeof StorageService !== 'undefined' ? StorageService.saveMedia(item, authorityEmail) : [item];

    try {
      const res = await fetch('/api/data', {
        method: 'POST',
        headers: this.getHeaders(pin),
        body: JSON.stringify({
          entity: 'media',
          action: 'save',
          data: item,
          authorityEmail
        })
      });
      if (res.ok) {
        const data = await res.json();
        if (data && data.success && Array.isArray(data.data)) {
          if (typeof StorageService !== 'undefined') {
            StorageService.hydrateMedia(data.data, Date.now());
          }
          if (typeof RealtimeService !== 'undefined') {
            RealtimeService.publishCloudEvent('media:updated', data.data, { action: 'save', authorityEmail, timestamp: Date.now() });
          }
          return data;
        }
      }
    } catch (err) {
      console.warn('API saveMedia fallback to local storage:', err);
    }

    if (typeof RealtimeService !== 'undefined') {
      RealtimeService.publishCloudEvent('media:updated', localUpdated, { action: 'save', authorityEmail, timestamp: Date.now() });
    }
    return { success: true, localOnly: true, data: localUpdated, message: 'Media saved successfully.' };
  },

  async deleteMedia(id, pin, authorityEmail) {
    const localUpdated = typeof StorageService !== 'undefined' ? StorageService.deleteMedia(id, authorityEmail) : [];

    try {
      const res = await fetch('/api/data', {
        method: 'POST',
        headers: this.getHeaders(pin),
        body: JSON.stringify({
          entity: 'media',
          action: 'delete',
          id,
          authorityEmail
        })
      });
      if (res.ok) {
        const data = await res.json();
        if (data && data.success && Array.isArray(data.data)) {
          if (typeof StorageService !== 'undefined') {
            StorageService.hydrateMedia(data.data, Date.now());
          }
          if (typeof RealtimeService !== 'undefined') {
            RealtimeService.publishCloudEvent('media:updated', data.data, { action: 'delete', authorityEmail, timestamp: Date.now() });
          }
          return data;
        }
      }
    } catch (err) {
      console.warn('API deleteMedia fallback to local storage:', err);
    }

    if (typeof RealtimeService !== 'undefined') {
      RealtimeService.publishCloudEvent('media:updated', localUpdated, { action: 'delete', authorityEmail, timestamp: Date.now() });
    }
    return { success: true, localOnly: true, data: localUpdated, message: 'Media removed successfully.' };
  },

  // ==========================================
  // --- SETTINGS API ---
  // ==========================================
  async saveSettings(settings, pin, authorityEmail) {
    const localUpdated = typeof StorageService !== 'undefined' ? StorageService.saveSettings(settings, authorityEmail) : settings;

    try {
      const res = await fetch('/api/data', {
        method: 'POST',
        headers: this.getHeaders(pin),
        body: JSON.stringify({
          entity: 'settings',
          action: 'save',
          data: settings,
          authorityEmail
        })
      });
      if (res.ok) {
        const data = await res.json();
        if (data && data.success && data.data) {
          if (typeof StorageService !== 'undefined') {
            StorageService.hydrateSettings(data.data, Date.now());
          }
          if (typeof RealtimeService !== 'undefined') {
            RealtimeService.publishCloudEvent('settings:updated', data.data, { action: 'save', authorityEmail, timestamp: Date.now() });
          }
          return data;
        }
      }
    } catch (err) {
      console.warn('API saveSettings fallback to local storage:', err);
    }

    if (typeof RealtimeService !== 'undefined') {
      RealtimeService.publishCloudEvent('settings:updated', localUpdated, { action: 'save', authorityEmail, timestamp: Date.now() });
    }
    return { success: true, localOnly: true, data: localUpdated, message: 'Settings saved successfully.' };
  },

  // ==========================================
  // --- AUDIT LOGS API ---
  // ==========================================
  async clearAuditLogs(pin, authorityEmail) {
    if (typeof StorageService !== 'undefined') {
      StorageService.clearAuditLogs(authorityEmail);
    }

    try {
      const res = await fetch('/api/data', {
        method: 'POST',
        headers: this.getHeaders(pin),
        body: JSON.stringify({
          entity: 'auditLogs',
          action: 'clear',
          authorityEmail
        })
      });
      if (res.ok) {
        const data = await res.json();
        if (data && data.success && Array.isArray(data.data)) {
          if (typeof StorageService !== 'undefined') {
            StorageService.hydrateAuditLogs(data.data, Date.now());
          }
          if (typeof RealtimeService !== 'undefined') {
            RealtimeService.publishCloudEvent('audit:updated', data.data, { action: 'clear', authorityEmail, timestamp: Date.now() });
          }
          return data;
        }
      }
    } catch (err) {
      console.warn('API clearAuditLogs fallback to local storage:', err);
    }

    const currentLogs = typeof StorageService !== 'undefined' ? StorageService.getAuditLogs() : [];
    if (typeof RealtimeService !== 'undefined') {
      RealtimeService.publishCloudEvent('audit:updated', currentLogs, { action: 'clear', authorityEmail, timestamp: Date.now() });
    }
    return { success: true, localOnly: true, data: currentLogs, message: 'Audit logs cleared successfully.' };
  }
};
