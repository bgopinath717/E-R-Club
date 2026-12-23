/**
 * Embedded & Robotics Club Portal - Client Cache & Hydration Service
 * SRM IST Ramapuram Campus - Department of ECE
 *
 * The backend API (/api/data) is the single source of truth.
 * localStorage caches public club data for fast initial paint only.
 */

const STORAGE_KEYS = {
  USERS: 'er_club_users',
  LEADERSHIP: 'er_club_leadership',
  TEAMS: 'er_club_teams',
  TEAM_MEMBERS: 'er_club_team_members',
  EVENTS: 'er_club_events',
  VISION_MISSION: 'er_club_vision_mission',
  MEDIA: 'er_club_media',
  AUDIT_LOGS: 'er_club_audit_logs',
  SETTINGS: 'er_club_settings',
  TIMESTAMPS: 'er_club_entity_timestamps',
  SCHEMA_VERSION: 'er_club_schema_v3'
};

function getItem(key, defaultValue) {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : defaultValue;
  } catch (err) {
    console.error(`Error reading ${key} from storage:`, err);
    return defaultValue;
  }
}

function setItem(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.error(`Error saving ${key} to storage:`, err);
  }
}

const StorageService = {
  initStorage() {
    try {
      const currentVersion = localStorage.getItem(STORAGE_KEYS.SCHEMA_VERSION);
      const isUpgradeNeeded = currentVersion !== '3.1';

      if (isUpgradeNeeded) {
        if (typeof initialLeadership !== 'undefined') setItem(STORAGE_KEYS.LEADERSHIP, initialLeadership);
        if (typeof initialTeams !== 'undefined') setItem(STORAGE_KEYS.TEAMS, initialTeams);
        if (typeof initialTeamMembers !== 'undefined') setItem(STORAGE_KEYS.TEAM_MEMBERS, initialTeamMembers);
        if (typeof initialEvents !== 'undefined') setItem(STORAGE_KEYS.EVENTS, initialEvents);
        if (typeof initialVisionMission !== 'undefined') setItem(STORAGE_KEYS.VISION_MISSION, initialVisionMission);
        if (typeof initialMedia !== 'undefined') setItem(STORAGE_KEYS.MEDIA, initialMedia);
        if (typeof initialSettings !== 'undefined') setItem(STORAGE_KEYS.SETTINGS, initialSettings);
        // Remove any legacy cached admin/user records
        localStorage.removeItem(STORAGE_KEYS.USERS);
        localStorage.removeItem(STORAGE_KEYS.AUDIT_LOGS);
        localStorage.setItem(STORAGE_KEYS.SCHEMA_VERSION, '3.1');
      } else {
        if (!localStorage.getItem(STORAGE_KEYS.LEADERSHIP) && typeof initialLeadership !== 'undefined') setItem(STORAGE_KEYS.LEADERSHIP, initialLeadership);
        if (!localStorage.getItem(STORAGE_KEYS.TEAMS) && typeof initialTeams !== 'undefined') setItem(STORAGE_KEYS.TEAMS, initialTeams);
        if (!localStorage.getItem(STORAGE_KEYS.TEAM_MEMBERS) && typeof initialTeamMembers !== 'undefined') setItem(STORAGE_KEYS.TEAM_MEMBERS, initialTeamMembers);
        if (!localStorage.getItem(STORAGE_KEYS.EVENTS) && typeof initialEvents !== 'undefined') setItem(STORAGE_KEYS.EVENTS, initialEvents);
        if (!localStorage.getItem(STORAGE_KEYS.VISION_MISSION) && typeof initialVisionMission !== 'undefined') setItem(STORAGE_KEYS.VISION_MISSION, initialVisionMission);
        if (!localStorage.getItem(STORAGE_KEYS.MEDIA) && typeof initialMedia !== 'undefined') setItem(STORAGE_KEYS.MEDIA, initialMedia);
        if (!localStorage.getItem(STORAGE_KEYS.SETTINGS) && typeof initialSettings !== 'undefined') setItem(STORAGE_KEYS.SETTINGS, initialSettings);
      }
    } catch (err) {
      console.warn('Storage initialization warning:', err);
    }
  },

  clearAdminCaches() {
    try {
      localStorage.removeItem(STORAGE_KEYS.AUDIT_LOGS);
      localStorage.removeItem(STORAGE_KEYS.USERS);
    } catch {
      // ignore
    }
  },

  getTimestamp(entity) {
    const timestamps = getItem(STORAGE_KEYS.TIMESTAMPS, {});
    return timestamps[entity] || 0;
  },

  setTimestamp(entity, timestamp = Date.now()) {
    const timestamps = getItem(STORAGE_KEYS.TIMESTAMPS, {});
    timestamps[entity] = typeof timestamp === 'number' ? timestamp : new Date(timestamp).getTime() || Date.now();
    setItem(STORAGE_KEYS.TIMESTAMPS, timestamps);
  },

  shouldAccept(entity, incomingTs, force) {
    if (force) return true;
    if (!incomingTs) return true;
    const localTs = this.getTimestamp(entity);
    return localTs === 0 || incomingTs >= localTs;
  },

  hydrateLeadership(list, timestamp, force = false) {
    if (!Array.isArray(list)) return;
    const ts = typeof timestamp === 'number' ? timestamp : (timestamp ? new Date(timestamp).getTime() || 0 : 0);
    if (!this.shouldAccept('leadership', ts, force)) return;
    setItem(STORAGE_KEYS.LEADERSHIP, list);
    this.setTimestamp('leadership', ts || Date.now());
  },

  hydrateTeams(list, timestamp, force = false) {
    if (!Array.isArray(list)) return;
    const ts = typeof timestamp === 'number' ? timestamp : (timestamp ? new Date(timestamp).getTime() || 0 : 0);
    if (!this.shouldAccept('teams', ts, force)) return;
    setItem(STORAGE_KEYS.TEAMS, list);
    this.setTimestamp('teams', ts || Date.now());
  },

  hydrateTeamMembers(list, timestamp, force = false) {
    if (!Array.isArray(list)) return;
    const ts = typeof timestamp === 'number' ? timestamp : (timestamp ? new Date(timestamp).getTime() || 0 : 0);
    if (!this.shouldAccept('teamMembers', ts, force)) return;
    setItem(STORAGE_KEYS.TEAM_MEMBERS, list);
    this.setTimestamp('teamMembers', ts || Date.now());
  },

  hydrateEvents(list, timestamp, force = false) {
    if (!Array.isArray(list)) return;
    const ts = typeof timestamp === 'number' ? timestamp : (timestamp ? new Date(timestamp).getTime() || 0 : 0);
    if (!this.shouldAccept('events', ts, force)) return;
    setItem(STORAGE_KEYS.EVENTS, list);
    this.setTimestamp('events', ts || Date.now());
  },

  hydrateVisionMission(data, timestamp, force = false) {
    if (!data || typeof data !== 'object') return;
    const ts = typeof timestamp === 'number' ? timestamp : (timestamp ? new Date(timestamp).getTime() || 0 : 0);
    if (!this.shouldAccept('visionMission', ts, force)) return;
    setItem(STORAGE_KEYS.VISION_MISSION, data);
    this.setTimestamp('visionMission', ts || Date.now());
  },

  hydrateMedia(list, timestamp, force = false) {
    if (!Array.isArray(list)) return;
    const ts = typeof timestamp === 'number' ? timestamp : (timestamp ? new Date(timestamp).getTime() || 0 : 0);
    if (!this.shouldAccept('media', ts, force)) return;
    setItem(STORAGE_KEYS.MEDIA, list);
    this.setTimestamp('media', ts || Date.now());
  },

  hydrateSettings(data, timestamp, force = false) {
    if (!data || typeof data !== 'object') return;
    const ts = typeof timestamp === 'number' ? timestamp : (timestamp ? new Date(timestamp).getTime() || 0 : 0);
    if (!this.shouldAccept('settings', ts, force)) return;
    setItem(STORAGE_KEYS.SETTINGS, data);
    this.setTimestamp('settings', ts || Date.now());
  },

  hydrateAuditLogs(list) {
    if (!Array.isArray(list)) return;
    setItem(STORAGE_KEYS.AUDIT_LOGS, list);
  },

  hydrateUsers(list) {
    if (!Array.isArray(list)) return;
    setItem(STORAGE_KEYS.USERS, list);
  },

  hydrateAll(db, timestamp, options = {}) {
    if (!db || typeof db !== 'object') return;
    const force = Boolean(options.force);
    const ts = timestamp || (db.updatedAt ? new Date(db.updatedAt).getTime() : Date.now());
    if (Array.isArray(db.leadership)) this.hydrateLeadership(db.leadership, ts, force);
    if (Array.isArray(db.teams)) this.hydrateTeams(db.teams, ts, force);
    if (Array.isArray(db.teamMembers)) this.hydrateTeamMembers(db.teamMembers, ts, force);
    if (Array.isArray(db.events)) this.hydrateEvents(db.events, ts, force);
    if (db.visionMission && typeof db.visionMission === 'object') this.hydrateVisionMission(db.visionMission, ts, force);
    if (Array.isArray(db.media)) this.hydrateMedia(db.media, ts, force);
    if (db.settings && typeof db.settings === 'object') this.hydrateSettings(db.settings, ts, force);
    if (options.isAuthorityView) {
      if (Array.isArray(db.auditLogs)) this.hydrateAuditLogs(db.auditLogs);
      if (Array.isArray(db.users)) this.hydrateUsers(db.users);
    }
    if (db.updatedAt) {
      this.setTimestamp('global', db.updatedAt);
    }
  },

  getUsers() {
    return getItem(STORAGE_KEYS.USERS, []);
  },

  getUserById(uid) {
    return this.getUsers().find(u => u.uid === uid) || null;
  },

  getLeadership() {
    const fallback = typeof initialLeadership !== 'undefined' ? initialLeadership : [];
    const list = getItem(STORAGE_KEYS.LEADERSHIP, fallback);
    return [...list].sort((a, b) => (a.order || 0) - (b.order || 0));
  },

  getTeams() {
    const fallback = typeof initialTeams !== 'undefined' ? initialTeams : [];
    const list = getItem(STORAGE_KEYS.TEAMS, fallback);
    return [...list].sort((a, b) => (a.order || 0) - (b.order || 0));
  },

  getTeamMembers() {
    const fallback = typeof initialTeamMembers !== 'undefined' ? initialTeamMembers : [];
    return [...getItem(STORAGE_KEYS.TEAM_MEMBERS, fallback)];
  },

  getEvents() {
    const fallback = typeof initialEvents !== 'undefined' ? initialEvents : [];
    return [...getItem(STORAGE_KEYS.EVENTS, fallback)];
  },

  getEventById(id) {
    return this.getEvents().find(e => e.id === id) || null;
  },

  getVisionMission() {
    const fallback = typeof initialVisionMission !== 'undefined' ? initialVisionMission : {};
    return { ...getItem(STORAGE_KEYS.VISION_MISSION, fallback) };
  },

  getMedia() {
    const fallback = typeof initialMedia !== 'undefined' ? initialMedia : [];
    return [...getItem(STORAGE_KEYS.MEDIA, fallback)];
  },

  getSettings() {
    const fallback = typeof initialSettings !== 'undefined' ? initialSettings : {};
    return { ...getItem(STORAGE_KEYS.SETTINGS, fallback) };
  },

  getAuditLogs() {
    return [...getItem(STORAGE_KEYS.AUDIT_LOGS, [])];
  }
};

if (typeof window !== 'undefined') {
  window.StorageService = StorageService;
}

StorageService.initStorage();
