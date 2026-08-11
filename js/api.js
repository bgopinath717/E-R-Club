/**
 * Embedded & Robotics Club - Central API Client Service
 * SRM IST Ramapuram Campus - Department of ECE
 * 
 * Manages communication with backend APIs for real-time multi-device synchronization.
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
          return json.data;
        }
      }
    } catch (err) {
      console.warn('Initial data fetch warning:', err);
    }
    return null;
  },

  /**
   * Fetch current authority profiles from central database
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

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      const json = await res.json();
      if (json && json.success && Array.isArray(json.data)) {
        return json.data;
      }
      return typeof initialLeadership !== 'undefined' ? initialLeadership : [];
    } catch (err) {
      console.warn('API fetch failed, falling back to local memory data:', err);
      return typeof initialLeadership !== 'undefined' ? initialLeadership : [];
    }
  },

  /**
   * Save or update an authority profile
   */
  async saveAuthority(member, pin, authorityEmail) {
    try {
      const payload = { ...member };
      if (authorityEmail) payload.authorityEmail = authorityEmail;
      const res = await fetch('/api/authority', {
        method: 'PUT',
        headers: this.getHeaders(pin),
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (data && data.success && data.data && typeof RealtimeService !== 'undefined') {
        RealtimeService.publishCloudEvent('leadership:updated', data.data, { action: 'save', authorityEmail });
      }
      return data;
    } catch (err) {
      console.error('API save error:', err);
      return { success: false, message: 'Update failed. Please try again.' };
    }
  },

  /**
   * Save entire authority roster
   */
  async saveAllAuthority(authorityList, pin, authorityEmail) {
    try {
      const payload = { authority: authorityList };
      if (authorityEmail) payload.authorityEmail = authorityEmail;
      const res = await fetch('/api/authority', {
        method: 'PUT',
        headers: this.getHeaders(pin),
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (data && data.success && data.data && typeof RealtimeService !== 'undefined') {
        RealtimeService.publishCloudEvent('leadership:updated', data.data, { action: 'saveAll', authorityEmail });
      }
      return data;
    } catch (err) {
      console.error('API roster save error:', err);
      return { success: false, message: 'Update failed. Please try again.' };
    }
  },

  /**
   * Delete an authority profile
   */
  async deleteAuthority(id, pin, authorityEmail) {
    try {
      const res = await fetch(`/api/authority?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: this.getHeaders(pin),
        body: authorityEmail ? JSON.stringify({ authorityEmail }) : undefined
      });
      const data = await res.json();
      if (data && data.success && data.data && typeof RealtimeService !== 'undefined') {
        RealtimeService.publishCloudEvent('leadership:updated', data.data, { action: 'delete', authorityEmail });
      }
      return data;
    } catch (err) {
      console.error('API delete error:', err);
      return { success: false, message: 'Update failed. Please try again.' };
    }
  },

  /**
   * Upload or change photo
   */
  async uploadPhoto(id, photoData, pin, authorityEmail) {
    try {
      const res = await fetch('/api/authority/photo', {
        method: 'POST',
        headers: this.getHeaders(pin),
        body: JSON.stringify({ id, photoData, authorityEmail })
      });
      const data = await res.json();
      if (data && data.success && data.data && typeof RealtimeService !== 'undefined') {
        RealtimeService.publishCloudEvent('leadership:photo_updated', data.data, { action: 'uploadPhoto', authorityEmail });
      }
      return data;
    } catch (err) {
      console.error('API photo upload error:', err);
      return { success: false, message: 'Update failed. Please try again.' };
    }
  },

  /**
   * Remove photo
   */
  async removePhoto(id, pin, authorityEmail) {
    try {
      const res = await fetch(`/api/authority/photo?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: this.getHeaders(pin),
        body: authorityEmail ? JSON.stringify({ authorityEmail }) : undefined
      });
      const data = await res.json();
      if (data && data.success && data.data && typeof RealtimeService !== 'undefined') {
        RealtimeService.publishCloudEvent('leadership:photo_updated', data.data, { action: 'removePhoto', authorityEmail });
      }
      return data;
    } catch (err) {
      console.error('API photo removal error:', err);
      return { success: false, message: 'Update failed. Please try again.' };
    }
  },

  // ==========================================
  // --- TEAMS API ---
  // ==========================================
  async saveTeam(team, pin, authorityEmail) {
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
      const data = await res.json();
      if (data && data.success && data.data && typeof RealtimeService !== 'undefined') {
        RealtimeService.publishCloudEvent('teams:updated', data.data, { action: 'save', authorityEmail });
      }
      return data;
    } catch (err) {
      console.error('API saveTeam error:', err);
      return { success: false, message: 'Saving division failed. Please try again.' };
    }
  },

  async deleteTeam(id, pin, authorityEmail) {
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
      const data = await res.json();
      if (data && data.success && data.data && typeof RealtimeService !== 'undefined') {
        RealtimeService.publishCloudEvent('teams:updated', data.data, { action: 'delete', authorityEmail });
      }
      return data;
    } catch (err) {
      console.error('API deleteTeam error:', err);
      return { success: false, message: 'Deleting division failed. Please try again.' };
    }
  },

  // ==========================================
  // --- MEMBERS API ---
  // ==========================================
  async saveMember(member, pin, authorityEmail) {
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
      const data = await res.json();
      if (data && data.success && data.data && typeof RealtimeService !== 'undefined') {
        RealtimeService.publishCloudEvent('members:updated', data.data, { action: 'save', authorityEmail });
      }
      return data;
    } catch (err) {
      console.error('API saveMember error:', err);
      return { success: false, message: 'Saving member failed. Please try again.' };
    }
  },

  async deleteMember(id, pin, authorityEmail) {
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
      const data = await res.json();
      if (data && data.success && data.data && typeof RealtimeService !== 'undefined') {
        RealtimeService.publishCloudEvent('members:updated', data.data, { action: 'delete', authorityEmail });
      }
      return data;
    } catch (err) {
      console.error('API deleteMember error:', err);
      return { success: false, message: 'Deleting member failed. Please try again.' };
    }
  },

  // ==========================================
  // --- EVENTS API ---
  // ==========================================
  async saveEvent(event, pin, authorityEmail) {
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
      const data = await res.json();
      if (data && data.success && data.data && typeof RealtimeService !== 'undefined') {
        RealtimeService.publishCloudEvent('events:updated', data.data, { action: 'save', authorityEmail });
      }
      return data;
    } catch (err) {
      console.error('API saveEvent error:', err);
      return { success: false, message: 'Saving session failed. Please try again.' };
    }
  },

  async deleteEvent(id, pin, authorityEmail) {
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
      const data = await res.json();
      if (data && data.success && data.data && typeof RealtimeService !== 'undefined') {
        RealtimeService.publishCloudEvent('events:updated', data.data, { action: 'delete', authorityEmail });
      }
      return data;
    } catch (err) {
      console.error('API deleteEvent error:', err);
      return { success: false, message: 'Deleting session failed. Please try again.' };
    }
  },

  // ==========================================
  // --- VISION & MISSION API ---
  // ==========================================
  async saveVisionMission(visionMissionData, pin, authorityEmail) {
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
      const data = await res.json();
      if (data && data.success && data.data && typeof RealtimeService !== 'undefined') {
        RealtimeService.publishCloudEvent('visionMission:updated', data.data, { action: 'save', authorityEmail });
      }
      return data;
    } catch (err) {
      console.error('API saveVisionMission error:', err);
      return { success: false, message: 'Saving charter failed. Please try again.' };
    }
  },

  // ==========================================
  // --- MEDIA GALLERY API ---
  // ==========================================
  async saveMedia(item, pin, authorityEmail) {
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
      const data = await res.json();
      if (data && data.success && data.data && typeof RealtimeService !== 'undefined') {
        RealtimeService.publishCloudEvent('media:updated', data.data, { action: 'save', authorityEmail });
      }
      return data;
    } catch (err) {
      console.error('API saveMedia error:', err);
      return { success: false, message: 'Saving gallery item failed. Please try again.' };
    }
  },

  async deleteMedia(id, pin, authorityEmail) {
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
      const data = await res.json();
      if (data && data.success && data.data && typeof RealtimeService !== 'undefined') {
        RealtimeService.publishCloudEvent('media:updated', data.data, { action: 'delete', authorityEmail });
      }
      return data;
    } catch (err) {
      console.error('API deleteMedia error:', err);
      return { success: false, message: 'Deleting gallery item failed. Please try again.' };
    }
  },

  // ==========================================
  // --- SETTINGS API ---
  // ==========================================
  async saveSettings(settings, pin, authorityEmail) {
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
      const data = await res.json();
      if (data && data.success && data.data && typeof RealtimeService !== 'undefined') {
        RealtimeService.publishCloudEvent('settings:updated', data.data, { action: 'save', authorityEmail });
      }
      return data;
    } catch (err) {
      console.error('API saveSettings error:', err);
      return { success: false, message: 'Saving settings failed. Please try again.' };
    }
  },

  // ==========================================
  // --- AUDIT LOGS API ---
  // ==========================================
  async clearAuditLogs(pin, authorityEmail) {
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
      const data = await res.json();
      if (data && data.success && data.data && typeof RealtimeService !== 'undefined') {
        RealtimeService.publishCloudEvent('audit:updated', data.data, { action: 'clear', authorityEmail });
      }
      return data;
    } catch (err) {
      console.error('API clearAuditLogs error:', err);
      return { success: false, message: 'Clearing audit logs failed. Please try again.' };
    }
  }
};
