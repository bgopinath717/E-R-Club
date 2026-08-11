/**
 * Embedded & Robotics Club Portal - Central State & Persistence Service
 * SRM IST Ramapuram Campus - Department of ECE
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

// In-memory mirror of state
let liveState = {
  leadership: null,
  teams: null,
  teamMembers: null,
  events: null,
  visionMission: null,
  media: null,
  settings: null,
  auditLogs: null
};

const StorageService = {
  initStorage() {
    try {
      const currentVersion = localStorage.getItem(STORAGE_KEYS.SCHEMA_VERSION);
      const isUpgradeNeeded = currentVersion !== '3.0';

      if (isUpgradeNeeded) {
        // Upgrade to official default roster and roadmap
        if (typeof initialLeadership !== 'undefined') setItem(STORAGE_KEYS.LEADERSHIP, initialLeadership);
        if (typeof initialTeams !== 'undefined') setItem(STORAGE_KEYS.TEAMS, initialTeams);
        if (typeof initialTeamMembers !== 'undefined') setItem(STORAGE_KEYS.TEAM_MEMBERS, initialTeamMembers);
        if (typeof initialEvents !== 'undefined') setItem(STORAGE_KEYS.EVENTS, initialEvents);
        if (typeof initialVisionMission !== 'undefined') setItem(STORAGE_KEYS.VISION_MISSION, initialVisionMission);
        if (typeof initialMedia !== 'undefined') setItem(STORAGE_KEYS.MEDIA, initialMedia);
        if (typeof initialSettings !== 'undefined') setItem(STORAGE_KEYS.SETTINGS, initialSettings);
        localStorage.setItem(STORAGE_KEYS.SCHEMA_VERSION, '3.0');
      } else {
        if (!localStorage.getItem(STORAGE_KEYS.LEADERSHIP) && typeof initialLeadership !== 'undefined') {
          setItem(STORAGE_KEYS.LEADERSHIP, initialLeadership);
        }
        if (!localStorage.getItem(STORAGE_KEYS.TEAMS) && typeof initialTeams !== 'undefined') {
          setItem(STORAGE_KEYS.TEAMS, initialTeams);
        }
        if (!localStorage.getItem(STORAGE_KEYS.TEAM_MEMBERS) && typeof initialTeamMembers !== 'undefined') {
          setItem(STORAGE_KEYS.TEAM_MEMBERS, initialTeamMembers);
        }
        if (!localStorage.getItem(STORAGE_KEYS.EVENTS) && typeof initialEvents !== 'undefined') {
          setItem(STORAGE_KEYS.EVENTS, initialEvents);
        }
        if (!localStorage.getItem(STORAGE_KEYS.VISION_MISSION) && typeof initialVisionMission !== 'undefined') {
          setItem(STORAGE_KEYS.VISION_MISSION, initialVisionMission);
        }
        if (!localStorage.getItem(STORAGE_KEYS.MEDIA) && typeof initialMedia !== 'undefined') {
          setItem(STORAGE_KEYS.MEDIA, initialMedia);
        }
        if (!localStorage.getItem(STORAGE_KEYS.SETTINGS) && typeof initialSettings !== 'undefined') {
          setItem(STORAGE_KEYS.SETTINGS, initialSettings);
        }
      }

      if (!localStorage.getItem(STORAGE_KEYS.AUDIT_LOGS)) {
        setItem(STORAGE_KEYS.AUDIT_LOGS, [
          {
            id: 'log-1',
            action: 'System Initialization',
            affectedItem: 'E&R Club Database',
            timestamp: new Date().toISOString(),
            authorityEmail: 'system@srmist.edu.in',
            details: 'Initial setup of SRM Ramapuram Embedded & Robotics Club official default roster and 15-event session roadmap.'
          }
        ]);
      }

      this.reloadFromLocalStorage();
    } catch (err) {
      console.warn('Storage initialization warning:', err);
    }
  },

  // ==========================================
  // --- TIMESTAMPS & VERSIONING ---
  // ==========================================
  getTimestamp(entity) {
    const timestamps = getItem(STORAGE_KEYS.TIMESTAMPS, {});
    return timestamps[entity] || 0;
  },

  setTimestamp(entity, timestamp = Date.now()) {
    const timestamps = getItem(STORAGE_KEYS.TIMESTAMPS, {});
    timestamps[entity] = typeof timestamp === 'number' ? timestamp : new Date(timestamp).getTime() || Date.now();
    setItem(STORAGE_KEYS.TIMESTAMPS, timestamps);
  },

  // ==========================================
  // --- SYNC / RELOAD FROM LOCALSTORAGE ---
  // ==========================================
  reloadFromLocalStorage() {
    liveState.leadership = getItem(STORAGE_KEYS.LEADERSHIP, typeof initialLeadership !== 'undefined' ? initialLeadership : []);
    liveState.teams = getItem(STORAGE_KEYS.TEAMS, typeof initialTeams !== 'undefined' ? initialTeams : []);
    liveState.teamMembers = getItem(STORAGE_KEYS.TEAM_MEMBERS, typeof initialTeamMembers !== 'undefined' ? initialTeamMembers : []);
    liveState.events = getItem(STORAGE_KEYS.EVENTS, typeof initialEvents !== 'undefined' ? initialEvents : []);
    liveState.visionMission = getItem(STORAGE_KEYS.VISION_MISSION, typeof initialVisionMission !== 'undefined' ? initialVisionMission : {});
    liveState.media = getItem(STORAGE_KEYS.MEDIA, typeof initialMedia !== 'undefined' ? initialMedia : []);
    liveState.settings = getItem(STORAGE_KEYS.SETTINGS, typeof initialSettings !== 'undefined' ? initialSettings : {});
    liveState.auditLogs = getItem(STORAGE_KEYS.AUDIT_LOGS, []);
  },

  // ==========================================
  // --- HYDRATION FROM REAL-TIME BACKEND ---
  // ==========================================
  hydrateLeadership(list, timestamp) {
    if (!Array.isArray(list)) return;
    const incomingTs = timestamp ? (typeof timestamp === 'number' ? timestamp : new Date(timestamp).getTime() || 0) : 0;
    const localTs = this.getTimestamp('leadership');
    if (incomingTs > 0 && localTs > 0 && incomingTs < localTs) {
      // Reject stale incoming data older than local storage
      return;
    }
    liveState.leadership = list;
    setItem(STORAGE_KEYS.LEADERSHIP, list);
    this.setTimestamp('leadership', incomingTs || Date.now());
  },

  hydrateTeams(list, timestamp) {
    if (!Array.isArray(list)) return;
    const incomingTs = timestamp ? (typeof timestamp === 'number' ? timestamp : new Date(timestamp).getTime() || 0) : 0;
    const localTs = this.getTimestamp('teams');
    if (incomingTs > 0 && localTs > 0 && incomingTs < localTs) {
      return;
    }
    liveState.teams = list;
    setItem(STORAGE_KEYS.TEAMS, list);
    this.setTimestamp('teams', incomingTs || Date.now());
  },

  hydrateTeamMembers(list, timestamp) {
    if (!Array.isArray(list)) return;
    const incomingTs = timestamp ? (typeof timestamp === 'number' ? timestamp : new Date(timestamp).getTime() || 0) : 0;
    const localTs = this.getTimestamp('teamMembers');
    if (incomingTs > 0 && localTs > 0 && incomingTs < localTs) {
      return;
    }
    liveState.teamMembers = list;
    setItem(STORAGE_KEYS.TEAM_MEMBERS, list);
    this.setTimestamp('teamMembers', incomingTs || Date.now());
  },

  hydrateEvents(list, timestamp) {
    if (!Array.isArray(list)) return;
    const incomingTs = timestamp ? (typeof timestamp === 'number' ? timestamp : new Date(timestamp).getTime() || 0) : 0;
    const localTs = this.getTimestamp('events');
    if (incomingTs > 0 && localTs > 0 && incomingTs < localTs) {
      return;
    }
    liveState.events = list;
    setItem(STORAGE_KEYS.EVENTS, list);
    this.setTimestamp('events', incomingTs || Date.now());
  },

  hydrateVisionMission(data, timestamp) {
    if (!data || typeof data !== 'object') return;
    const incomingTs = timestamp ? (typeof timestamp === 'number' ? timestamp : new Date(timestamp).getTime() || 0) : 0;
    const localTs = this.getTimestamp('visionMission');
    if (incomingTs > 0 && localTs > 0 && incomingTs < localTs) {
      return;
    }
    liveState.visionMission = data;
    setItem(STORAGE_KEYS.VISION_MISSION, data);
    this.setTimestamp('visionMission', incomingTs || Date.now());
  },

  hydrateMedia(list, timestamp) {
    if (!Array.isArray(list)) return;
    const incomingTs = timestamp ? (typeof timestamp === 'number' ? timestamp : new Date(timestamp).getTime() || 0) : 0;
    const localTs = this.getTimestamp('media');
    if (incomingTs > 0 && localTs > 0 && incomingTs < localTs) {
      return;
    }
    liveState.media = list;
    setItem(STORAGE_KEYS.MEDIA, list);
    this.setTimestamp('media', incomingTs || Date.now());
  },

  hydrateSettings(data, timestamp) {
    if (!data || typeof data !== 'object') return;
    const incomingTs = timestamp ? (typeof timestamp === 'number' ? timestamp : new Date(timestamp).getTime() || 0) : 0;
    const localTs = this.getTimestamp('settings');
    if (incomingTs > 0 && localTs > 0 && incomingTs < localTs) {
      return;
    }
    liveState.settings = data;
    setItem(STORAGE_KEYS.SETTINGS, data);
    this.setTimestamp('settings', incomingTs || Date.now());
  },

  hydrateAuditLogs(list, timestamp) {
    if (!Array.isArray(list)) return;
    liveState.auditLogs = list;
    setItem(STORAGE_KEYS.AUDIT_LOGS, list);
  },

  hydrateAll(db, timestamp) {
    if (!db || typeof db !== 'object') return;
    const ts = timestamp || (db.updatedAt ? new Date(db.updatedAt).getTime() : Date.now());
    if (db.leadership) this.hydrateLeadership(db.leadership, ts);
    if (db.teams) this.hydrateTeams(db.teams, ts);
    if (db.teamMembers) this.hydrateTeamMembers(db.teamMembers, ts);
    if (db.events) this.hydrateEvents(db.events, ts);
    if (db.visionMission) this.hydrateVisionMission(db.visionMission, ts);
    if (db.media) this.hydrateMedia(db.media, ts);
    if (db.settings) this.hydrateSettings(db.settings, ts);
    if (db.auditLogs) this.hydrateAuditLogs(db.auditLogs, ts);
  },

  // ==========================================
  // --- USERS ---
  // ==========================================
  getUsers() {
    return getItem(STORAGE_KEYS.USERS, []);
  },

  getUserById(uid) {
    return this.getUsers().find(u => u.uid === uid);
  },

  saveUser(user) {
    const users = this.getUsers();
    const idx = users.findIndex(u => u.uid === user.uid);
    if (idx >= 0) {
      users[idx] = user;
    } else {
      users.push(user);
    }
    setItem(STORAGE_KEYS.USERS, users);
  },

  updateUserRoleAndTeam(uid, team, position, role) {
    const users = this.getUsers();
    const idx = users.findIndex(u => u.uid === uid);
    if (idx >= 0) {
      if (team !== undefined) users[idx].team = team;
      if (position !== undefined) users[idx].position = position;
      if (role !== undefined) users[idx].role = role;
      setItem(STORAGE_KEYS.USERS, users);
    }
  },

  // ==========================================
  // --- LEADERSHIP ---
  // ==========================================
  getLeadership() {
    const defaultData = typeof initialLeadership !== 'undefined' ? initialLeadership : [];
    const list = getItem(STORAGE_KEYS.LEADERSHIP, defaultData);
    liveState.leadership = list;
    return [...list].sort((a, b) => (a.order || 0) - (b.order || 0));
  },

  saveLeadership(member, authorityEmail) {
    const list = this.getLeadership();
    const idx = list.findIndex(m => m.id === member.id);
    const isNew = idx < 0;
    const now = new Date().toISOString();
    const updatedMember = { ...member, updatedAt: now };

    if (isNew) {
      list.push(updatedMember);
    } else {
      list[idx] = updatedMember;
    }
    list.sort((a, b) => (a.order || 0) - (b.order || 0));
    const ts = Date.now();
    this.hydrateLeadership(list, ts);
    this.addAuditLog(
      isNew ? 'Added Leadership Member' : 'Updated Leadership Member',
      `${member.position}: ${member.name}`,
      authorityEmail
    );
    return list;
  },

  deleteLeadership(id, authorityEmail) {
    const list = this.getLeadership();
    const target = list.find(m => m.id === id);
    const filtered = list.filter(m => m.id !== id);
    const ts = Date.now();
    this.hydrateLeadership(filtered, ts);
    if (target) {
      this.addAuditLog('Deleted Leadership Member', `${target.position}: ${target.name}`, authorityEmail);
    }
    return filtered;
  },

  // ==========================================
  // --- TEAMS ---
  // ==========================================
  getTeams() {
    const defaultData = typeof initialTeams !== 'undefined' ? initialTeams : [];
    const list = getItem(STORAGE_KEYS.TEAMS, defaultData);
    liveState.teams = list;
    return [...list].sort((a, b) => (a.order || 0) - (b.order || 0));
  },

  saveTeam(team, authorityEmail) {
    const list = this.getTeams();
    const idx = list.findIndex(t => t.id === team.id);
    const isNew = idx < 0;
    if (isNew) {
      list.push(team);
    } else {
      list[idx] = team;
    }
    list.sort((a, b) => (a.order || 0) - (b.order || 0));
    const ts = Date.now();
    this.hydrateTeams(list, ts);
    this.addAuditLog(
      isNew ? 'Created Team Division' : 'Updated Team Division',
      team.name,
      authorityEmail
    );
    return list;
  },

  deleteTeam(id, authorityEmail) {
    const list = this.getTeams();
    const target = list.find(t => t.id === id);
    const filtered = list.filter(t => t.id !== id);
    const ts = Date.now();
    this.hydrateTeams(filtered, ts);
    if (target) {
      this.addAuditLog('Deleted Team Division', target.name, authorityEmail);
    }
    return filtered;
  },

  // ==========================================
  // --- TEAM MEMBERS ---
  // ==========================================
  getTeamMembers() {
    const defaultData = typeof initialTeamMembers !== 'undefined' ? initialTeamMembers : [];
    const list = getItem(STORAGE_KEYS.TEAM_MEMBERS, defaultData);
    liveState.teamMembers = list;
    return [...list];
  },

  saveTeamMember(member, authorityEmail) {
    const list = this.getTeamMembers();
    const idx = list.findIndex(m => m.id === member.id);
    const isNew = idx < 0;
    if (isNew) {
      list.push(member);
    } else {
      list[idx] = member;
    }
    const ts = Date.now();
    this.hydrateTeamMembers(list, ts);
    this.addAuditLog(
      isNew ? 'Added Team Member' : 'Updated Team Member',
      `${member.name} (${member.position})`,
      authorityEmail
    );
    return list;
  },

  deleteTeamMember(id, authorityEmail) {
    const list = this.getTeamMembers();
    const target = list.find(m => m.id === id);
    const filtered = list.filter(m => m.id !== id);
    const ts = Date.now();
    this.hydrateTeamMembers(filtered, ts);
    if (target) {
      this.addAuditLog('Removed Team Member', target.name, authorityEmail);
    }
    return filtered;
  },

  // ==========================================
  // --- EVENTS ---
  // ==========================================
  getEvents() {
    const defaultData = typeof initialEvents !== 'undefined' ? initialEvents : [];
    const list = getItem(STORAGE_KEYS.EVENTS, defaultData);
    liveState.events = list;
    return [...list];
  },

  getEventById(id) {
    return this.getEvents().find(e => e.id === id);
  },

  saveEvent(event, authorityEmail) {
    const list = this.getEvents();
    const idx = list.findIndex(e => e.id === event.id);
    const isNew = idx < 0;
    if (isNew) {
      list.push(event);
    } else {
      list[idx] = event;
    }
    const ts = Date.now();
    this.hydrateEvents(list, ts);
    this.addAuditLog(
      isNew ? 'Created Event/Session' : 'Updated Event/Session',
      event.name,
      authorityEmail
    );
    return list;
  },

  updateEventStatus(id, status, authorityEmail) {
    const list = this.getEvents();
    const idx = list.findIndex(e => e.id === id);
    if (idx >= 0) {
      list[idx].status = status;
      const ts = Date.now();
      this.hydrateEvents(list, ts);
      this.addAuditLog('Updated Event Status', `${list[idx].name} -> ${status}`, authorityEmail);
    }
    return list;
  },

  deleteEvent(id, authorityEmail) {
    const list = this.getEvents();
    const target = list.find(e => e.id === id);
    const filtered = list.filter(e => e.id !== id);
    const ts = Date.now();
    this.hydrateEvents(filtered, ts);
    if (target) {
      this.addAuditLog('Deleted Event', target.name, authorityEmail);
    }
    return filtered;
  },

  // ==========================================
  // --- VISION & MISSION ---
  // ==========================================
  getVisionMission() {
    const defaultData = typeof initialVisionMission !== 'undefined' ? initialVisionMission : {};
    const data = getItem(STORAGE_KEYS.VISION_MISSION, defaultData);
    liveState.visionMission = data;
    return { ...data };
  },

  saveVisionMission(data, authorityEmail) {
    const ts = Date.now();
    this.hydrateVisionMission(data, ts);
    this.addAuditLog('Updated Vision & Mission Charter', 'Official Charter Directives', authorityEmail);
    return data;
  },

  // ==========================================
  // --- MEDIA GALLERY ---
  // ==========================================
  getMedia() {
    const defaultData = typeof initialMedia !== 'undefined' ? initialMedia : [];
    const list = getItem(STORAGE_KEYS.MEDIA, defaultData);
    liveState.media = list;
    return [...list];
  },

  saveMedia(item, authorityEmail) {
    const list = this.getMedia();
    const idx = list.findIndex(m => m.id === item.id);
    const isNew = idx < 0;
    if (isNew) {
      list.unshift(item);
    } else {
      list[idx] = item;
    }
    const ts = Date.now();
    this.hydrateMedia(list, ts);
    this.addAuditLog(
      isNew ? 'Uploaded Gallery Media' : 'Updated Gallery Media',
      item.title,
      authorityEmail
    );
    return list;
  },

  deleteMedia(id, authorityEmail) {
    const list = this.getMedia();
    const target = list.find(m => m.id === id);
    const filtered = list.filter(m => m.id !== id);
    const ts = Date.now();
    this.hydrateMedia(filtered, ts);
    if (target) {
      this.addAuditLog('Deleted Gallery Media', target.title, authorityEmail);
    }
    return filtered;
  },

  // ==========================================
  // --- SETTINGS ---
  // ==========================================
  getSettings() {
    const defaultData = typeof initialSettings !== 'undefined' ? initialSettings : {};
    const data = getItem(STORAGE_KEYS.SETTINGS, defaultData);
    liveState.settings = data;
    return { ...data };
  },

  saveSettings(settings, authorityEmail) {
    const ts = Date.now();
    this.hydrateSettings(settings, ts);
    this.addAuditLog('Updated Club Website Settings', 'General Configuration', authorityEmail);
    return settings;
  },

  // ==========================================
  // --- AUDIT LOGS ---
  // ==========================================
  getAuditLogs() {
    const list = getItem(STORAGE_KEYS.AUDIT_LOGS, []);
    liveState.auditLogs = list;
    return [...list];
  },

  addAuditLog(action, affectedItem, authorityEmail, details = '') {
    const logs = this.getAuditLogs();
    const newLog = {
      id: `log-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
      action,
      affectedItem,
      timestamp: new Date().toISOString(),
      authorityEmail: authorityEmail || 'admin@srmist.edu.in',
      details: details || ''
    };
    logs.unshift(newLog);
    if (logs.length > 200) logs.pop();
    this.hydrateAuditLogs(logs);
  },

  clearAuditLogs(authorityEmail) {
    this.hydrateAuditLogs([]);
    this.addAuditLog('Audit Log Purge', 'System Logs', authorityEmail, 'Authority purged history logs.');
  }
};

// Global assignment for non-module script tag environments
if (typeof window !== 'undefined') {
  window.StorageService = StorageService;
}

// Initialize default storage immediately
StorageService.initStorage();
