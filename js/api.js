/**
 * Embedded & Robotics Club - Central API Client Service
 * SRM IST Ramapuram Campus - Department of ECE
 *
 * Communicates with backend API routes using authenticated sessions.
 * Never fakes success on HTTP 4xx/5xx errors or hardcodes secret PINs.
 */

const ApiService = {
  getHeaders(extra = {}, includeJsonContentType = true) {
    const headers = {
      'Cache-Control': 'no-cache, no-store, must-revalidate',
      'Pragma': 'no-cache'
    };
    if (includeJsonContentType) {
      headers['Content-Type'] = 'application/json';
    }
    if (typeof AuthService !== 'undefined' && AuthService.getAuthHeaders) {
      Object.assign(headers, AuthService.getAuthHeaders());
    }
    Object.entries(extra).forEach(([k, v]) => {
      if (v === undefined) delete headers[k];
      else headers[k] = v;
    });
    return headers;
  },

  async requestJson(url, options = {}) {
    try {
      const method = (options.method || 'GET').toUpperCase();
      const hasBody = options.body !== undefined && options.body !== null;
      const res = await fetch(url, {
        credentials: 'same-origin',
        cache: 'no-store',
        ...options,
        headers: this.getHeaders(options.headers || {}, hasBody && method !== 'GET')
      });
      const json = await res.json().catch(() => null);
      if (!res.ok) {
        return {
          success: false,
          status: res.status,
          message: (json && json.message) || `Request failed (HTTP ${res.status}).`
        };
      }
      return json || { success: false, status: res.status, message: 'Empty server response.' };
    } catch {
      return {
        success: false,
        offline: true,
        message: 'Network error: unable to reach the backend server.'
      };
    }
  },

  notifyChange(eventType) {
    if (typeof RealtimeService !== 'undefined' && RealtimeService.notifyMutation) {
      RealtimeService.notifyMutation(eventType, null, { timestamp: Date.now() });
    }
  },

  /**
   * Fetch lightweight DB timestamp for cross-device sync polling
   */
  async getPortalVersion() {
    const res = await this.requestJson(`/api/data?versionOnly=1&_t=${Date.now()}`, { method: 'GET' });
    return res && res.success ? (res.updatedAt || null) : null;
  },

  /**
   * Check backend & Cloud KV connectivity status (read-only)
   */
  async checkStatus() {
    return await this.requestJson(`/api/status?_t=${Date.now()}`, { method: 'GET' });
  },

  /**
   * Fetch authoritative portal state from backend
   */
  async getInitialPortalData() {
    const res = await fetch(`/api/data?_t=${Date.now()}`, {
      method: 'GET',
      credentials: 'same-origin',
      headers: typeof AuthService !== 'undefined' && AuthService.getAuthHeaders
        ? { 'Cache-Control': 'no-cache, no-store, must-revalidate', Pragma: 'no-cache', ...AuthService.getAuthHeaders() }
        : { 'Cache-Control': 'no-cache, no-store, must-revalidate', Pragma: 'no-cache' },
      cache: 'no-store'
    }).catch(() => null);

    if (!res || !res.ok) return null;
    const json = await res.json().catch(() => null);
    if (json && json.success && json.data) {
      const ts = json.data.updatedAt ? new Date(json.data.updatedAt).getTime() : Date.now();
      if (typeof StorageService !== 'undefined') {
        StorageService.hydrateAll(json.data, ts, {
          force: true,
          isAuthorityView: Boolean(json.isAuthorityView)
        });
      }
      return {
        ...json.data,
        _isAuthorityView: Boolean(json.isAuthorityView)
      };
    }
    return null;
  },

  async getAuthority() {
    const res = await this.requestJson(`/api/authority?_t=${Date.now()}`, { method: 'GET' });
    if (res && res.success && Array.isArray(res.data)) {
      if (typeof StorageService !== 'undefined') {
        StorageService.hydrateLeadership(res.data, Date.now(), true);
      }
      return res.data;
    }
    return typeof StorageService !== 'undefined' ? StorageService.getLeadership() : [];
  },

  async saveAuthority(member) {
    const res = await this.requestJson('/api/authority', {
      method: 'PUT',
      body: JSON.stringify(member)
    });
    if (res.success && Array.isArray(res.data)) {
      StorageService.hydrateLeadership(res.data, Date.now(), true);
      this.notifyChange('leadership:updated');
    }
    return res;
  },

  async saveAllAuthority(authorityList) {
    const res = await this.requestJson('/api/authority', {
      method: 'PUT',
      body: JSON.stringify({ authority: authorityList })
    });
    if (res.success && Array.isArray(res.data)) {
      StorageService.hydrateLeadership(res.data, Date.now(), true);
      this.notifyChange('leadership:updated');
    }
    return res;
  },

  async deleteAuthority(id) {
    const res = await this.requestJson(`/api/authority?id=${encodeURIComponent(id)}`, {
      method: 'DELETE'
    });
    if (res.success && Array.isArray(res.data)) {
      StorageService.hydrateLeadership(res.data, Date.now(), true);
      this.notifyChange('leadership:updated');
    }
    return res;
  },

  async uploadPhoto(id, photoData) {
    const res = await this.requestJson('/api/authority/photo', {
      method: 'POST',
      body: JSON.stringify({ id, photoData })
    });
    if (res.success && Array.isArray(res.data)) {
      StorageService.hydrateLeadership(res.data, Date.now(), true);
      this.notifyChange('leadership:photo_updated');
    }
    return res;
  },

  async removePhoto(id) {
    const res = await this.requestJson(`/api/authority/photo?id=${encodeURIComponent(id)}`, {
      method: 'DELETE'
    });
    if (res.success && Array.isArray(res.data)) {
      StorageService.hydrateLeadership(res.data, Date.now(), true);
      this.notifyChange('leadership:photo_updated');
    }
    return res;
  },

  async saveTeam(team) {
    const res = await this.requestJson('/api/data', {
      method: 'POST',
      body: JSON.stringify({ entity: 'teams', action: 'save', data: team })
    });
    if (res.success && Array.isArray(res.data)) {
      StorageService.hydrateTeams(res.data, Date.now(), true);
      this.notifyChange('teams:updated');
    }
    return res;
  },

  async deleteTeam(id) {
    const res = await this.requestJson('/api/data', {
      method: 'POST',
      body: JSON.stringify({ entity: 'teams', action: 'delete', id })
    });
    if (res.success && Array.isArray(res.data)) {
      StorageService.hydrateTeams(res.data, Date.now(), true);
      this.notifyChange('teams:updated');
    }
    return res;
  },

  async saveMember(member) {
    const res = await this.requestJson('/api/data', {
      method: 'POST',
      body: JSON.stringify({ entity: 'members', action: 'save', data: member })
    });
    if (res.success && Array.isArray(res.data)) {
      StorageService.hydrateTeamMembers(res.data, Date.now(), true);
      this.notifyChange('members:updated');
    }
    return res;
  },

  async deleteMember(id) {
    const res = await this.requestJson('/api/data', {
      method: 'POST',
      body: JSON.stringify({ entity: 'members', action: 'delete', id })
    });
    if (res.success && Array.isArray(res.data)) {
      StorageService.hydrateTeamMembers(res.data, Date.now(), true);
      this.notifyChange('members:updated');
    }
    return res;
  },

  async saveEvent(event) {
    const res = await this.requestJson('/api/data', {
      method: 'POST',
      body: JSON.stringify({ entity: 'events', action: 'save', data: event })
    });
    if (res.success && Array.isArray(res.data)) {
      StorageService.hydrateEvents(res.data, Date.now(), true);
      this.notifyChange('events:updated');
    }
    return res;
  },

  async deleteEvent(id) {
    const res = await this.requestJson('/api/data', {
      method: 'POST',
      body: JSON.stringify({ entity: 'events', action: 'delete', id })
    });
    if (res.success && Array.isArray(res.data)) {
      StorageService.hydrateEvents(res.data, Date.now(), true);
      this.notifyChange('events:updated');
    }
    return res;
  },

  async saveVisionMission(visionMissionData) {
    const res = await this.requestJson('/api/data', {
      method: 'POST',
      body: JSON.stringify({ entity: 'visionMission', action: 'save', data: visionMissionData })
    });
    if (res.success && res.data && typeof res.data === 'object') {
      StorageService.hydrateVisionMission(res.data, Date.now(), true);
      this.notifyChange('visionMission:updated');
    }
    return res;
  },

  async saveMedia(item) {
    const res = await this.requestJson('/api/data', {
      method: 'POST',
      body: JSON.stringify({ entity: 'media', action: 'save', data: item })
    });
    if (res.success && Array.isArray(res.data)) {
      StorageService.hydrateMedia(res.data, Date.now(), true);
      this.notifyChange('media:updated');
    }
    return res;
  },

  async deleteMedia(id) {
    const res = await this.requestJson('/api/data', {
      method: 'POST',
      body: JSON.stringify({ entity: 'media', action: 'delete', id })
    });
    if (res.success && Array.isArray(res.data)) {
      StorageService.hydrateMedia(res.data, Date.now(), true);
      this.notifyChange('media:updated');
    }
    return res;
  },

  async saveSettings(settings) {
    const res = await this.requestJson('/api/data', {
      method: 'POST',
      body: JSON.stringify({ entity: 'settings', action: 'save', data: settings })
    });
    if (res.success && res.data && typeof res.data === 'object') {
      StorageService.hydrateSettings(res.data, Date.now(), true);
      this.notifyChange('settings:updated');
    }
    return res;
  },

  async clearAuditLogs() {
    const res = await this.requestJson('/api/data', {
      method: 'POST',
      body: JSON.stringify({ entity: 'auditLogs', action: 'clear' })
    });
    if (res.success && Array.isArray(res.data)) {
      StorageService.hydrateAuditLogs(res.data);
      this.notifyChange('audit:updated');
    }
    return res;
  }
};

if (typeof window !== 'undefined') {
  window.ApiService = ApiService;
}
