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
  SETTINGS: 'er_club_settings'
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

// In-memory live mirror of database state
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
      if (!localStorage.getItem(STORAGE_KEYS.AUDIT_LOGS)) {
        setItem(STORAGE_KEYS.AUDIT_LOGS, [
          {
            id: 'log-1',
            action: 'System Initialization',
            affectedItem: 'E&R Club Database',
            timestamp: new Date().toISOString(),
            authorityEmail: 'system@srmist.edu.in',
            details: 'Initial setup of SRM Ramapuram Embedded & Robotics Club portal.'
          }
        ]);
      }
    } catch (err) {
      console.warn('Storage initialization warning:', err);
    }
  },

  // ==========================================
  // --- HYDRATION FROM REAL-TIME BACKEND ---
  // ==========================================
  hydrateLeadership(list) {
    if (Array.isArray(list)) {
      liveState.leadership = list;
      setItem(STORAGE_KEYS.LEADERSHIP, list);
    }
  },

  hydrateTeams(list) {
    if (Array.isArray(list)) {
      liveState.teams = list;
      setItem(STORAGE_KEYS.TEAMS, list);
    }
  },

  hydrateTeamMembers(list) {
    if (Array.isArray(list)) {
      liveState.teamMembers = list;
      setItem(STORAGE_KEYS.TEAM_MEMBERS, list);
    }
  },

  hydrateEvents(list) {
    if (Array.isArray(list)) {
      liveState.events = list;
      setItem(STORAGE_KEYS.EVENTS, list);
    }
  },

  hydrateVisionMission(data) {
    if (data && typeof data === 'object') {
      liveState.visionMission = data;
      setItem(STORAGE_KEYS.VISION_MISSION, data);
    }
  },

  hydrateMedia(list) {
    if (Array.isArray(list)) {
      liveState.media = list;
      setItem(STORAGE_KEYS.MEDIA, list);
    }
  },

  hydrateSettings(data) {
    if (data && typeof data === 'object') {
      liveState.settings = data;
      setItem(STORAGE_KEYS.SETTINGS, data);
    }
  },

  hydrateAuditLogs(list) {
    if (Array.isArray(list)) {
      liveState.auditLogs = list;
      setItem(STORAGE_KEYS.AUDIT_LOGS, list);
    }
  },

  hydrateAll(db) {
    if (!db || typeof db !== 'object') return;
    if (db.leadership) this.hydrateLeadership(db.leadership);
    if (db.teams) this.hydrateTeams(db.teams);
    if (db.teamMembers) this.hydrateTeamMembers(db.teamMembers);
    if (db.events) this.hydrateEvents(db.events);
    if (db.visionMission) this.hydrateVisionMission(db.visionMission);
    if (db.media) this.hydrateMedia(db.media);
    if (db.settings) this.hydrateSettings(db.settings);
    if (db.auditLogs) this.hydrateAuditLogs(db.auditLogs);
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
    if (liveState.leadership && Array.isArray(liveState.leadership) && liveState.leadership.length > 0) {
      return [...liveState.leadership].sort((a, b) => (a.order || 0) - (b.order || 0));
    }
    const defaultData = typeof initialLeadership !== 'undefined' ? initialLeadership : [];
    return getItem(STORAGE_KEYS.LEADERSHIP, defaultData)
      .sort((a, b) => (a.order || 0) - (b.order || 0));
  },

  saveLeadership(member, authorityEmail) {
    const list = this.getLeadership();
    const idx = list.findIndex(m => m.id === member.id);
    const isNew = idx < 0;
    if (isNew) {
      list.push(member);
    } else {
      list[idx] = member;
    }
    list.sort((a, b) => (a.order || 0) - (b.order || 0));
    this.hydrateLeadership(list);
    this.addAuditLog(
      isNew ? 'Added Leadership Member' : 'Updated Leadership Member',
      `${member.position}: ${member.name}`,
      authorityEmail
    );
  },

  deleteLeadership(id, authorityEmail) {
    const list = this.getLeadership();
    const target = list.find(m => m.id === id);
    const filtered = list.filter(m => m.id !== id);
    this.hydrateLeadership(filtered);
    if (target) {
      this.addAuditLog('Deleted Leadership Member', `${target.position}: ${target.name}`, authorityEmail);
    }
  },

  // ==========================================
  // --- TEAMS ---
  // ==========================================
  getTeams() {
    if (liveState.teams && Array.isArray(liveState.teams) && liveState.teams.length > 0) {
      return [...liveState.teams].sort((a, b) => (a.order || 0) - (b.order || 0));
    }
    const defaultData = typeof initialTeams !== 'undefined' ? initialTeams : [];
    return getItem(STORAGE_KEYS.TEAMS, defaultData)
      .sort((a, b) => (a.order || 0) - (b.order || 0));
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
    this.hydrateTeams(list);
    this.addAuditLog(
      isNew ? 'Created Team Division' : 'Updated Team Division',
      team.name,
      authorityEmail
    );
  },

  deleteTeam(id, authorityEmail) {
    const list = this.getTeams();
    const target = list.find(t => t.id === id);
    const filtered = list.filter(t => t.id !== id);
    this.hydrateTeams(filtered);
    if (target) {
      this.addAuditLog('Deleted Team Division', target.name, authorityEmail);
    }
  },

  // ==========================================
  // --- TEAM MEMBERS ---
  // ==========================================
  getTeamMembers() {
    if (liveState.teamMembers && Array.isArray(liveState.teamMembers) && liveState.teamMembers.length > 0) {
      return [...liveState.teamMembers];
    }
    const defaultData = typeof initialTeamMembers !== 'undefined' ? initialTeamMembers : [];
    return getItem(STORAGE_KEYS.TEAM_MEMBERS, defaultData);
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
    this.hydrateTeamMembers(list);
    this.addAuditLog(
      isNew ? 'Added Team Member' : 'Updated Team Member',
      `${member.name} (${member.position})`,
      authorityEmail
    );
  },

  deleteTeamMember(id, authorityEmail) {
    const list = this.getTeamMembers();
    const target = list.find(m => m.id === id);
    const filtered = list.filter(m => m.id !== id);
    this.hydrateTeamMembers(filtered);
    if (target) {
      this.addAuditLog('Removed Team Member', target.name, authorityEmail);
    }
  },

  // ==========================================
  // --- EVENTS ---
  // ==========================================
  getEvents() {
    if (liveState.events && Array.isArray(liveState.events) && liveState.events.length > 0) {
      return [...liveState.events];
    }
    const defaultData = typeof initialEvents !== 'undefined' ? initialEvents : [];
    return getItem(STORAGE_KEYS.EVENTS, defaultData);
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
    this.hydrateEvents(list);
    this.addAuditLog(
      isNew ? 'Created Event/Session' : 'Updated Event/Session',
      event.name,
      authorityEmail
    );
  },

  updateEventStatus(id, status, authorityEmail) {
    const list = this.getEvents();
    const idx = list.findIndex(e => e.id === id);
    if (idx >= 0) {
      list[idx].status = status;
      this.hydrateEvents(list);
      this.addAuditLog('Updated Event Status', `${list[idx].name} -> ${status}`, authorityEmail);
    }
  },

  deleteEvent(id, authorityEmail) {
    const list = this.getEvents();
    const target = list.find(e => e.id === id);
    const filtered = list.filter(e => e.id !== id);
    this.hydrateEvents(filtered);
    if (target) {
      this.addAuditLog('Deleted Event', target.name, authorityEmail);
    }
  },

  // ==========================================
  // --- VISION & MISSION ---
  // ==========================================
  getVisionMission() {
    if (liveState.visionMission && typeof liveState.visionMission === 'object') {
      return liveState.visionMission;
    }
    const defaultData = typeof initialVisionMission !== 'undefined' ? initialVisionMission : {};
    return getItem(STORAGE_KEYS.VISION_MISSION, defaultData);
  },

  saveVisionMission(data, authorityEmail) {
    this.hydrateVisionMission(data);
    this.addAuditLog('Updated Vision & Mission Charter', 'Official Charter Directives', authorityEmail);
  },

  // ==========================================
  // --- MEDIA GALLERY ---
  // ==========================================
  getMedia() {
    if (liveState.media && Array.isArray(liveState.media) && liveState.media.length > 0) {
      return [...liveState.media];
    }
    const defaultData = typeof initialMedia !== 'undefined' ? initialMedia : [];
    return getItem(STORAGE_KEYS.MEDIA, defaultData);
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
    this.hydrateMedia(list);
    this.addAuditLog(
      isNew ? 'Uploaded Gallery Media' : 'Updated Gallery Media',
      item.title,
      authorityEmail
    );
  },

  deleteMedia(id, authorityEmail) {
    const list = this.getMedia();
    const target = list.find(m => m.id === id);
    const filtered = list.filter(m => m.id !== id);
    this.hydrateMedia(filtered);
    if (target) {
      this.addAuditLog('Deleted Gallery Media', target.title, authorityEmail);
    }
  },

  // ==========================================
  // --- SETTINGS ---
  // ==========================================
  getSettings() {
    if (liveState.settings && typeof liveState.settings === 'object') {
      return liveState.settings;
    }
    const defaultData = typeof initialSettings !== 'undefined' ? initialSettings : {};
    return getItem(STORAGE_KEYS.SETTINGS, defaultData);
  },

  saveSettings(settings, authorityEmail) {
    this.hydrateSettings(settings);
    this.addAuditLog('Updated Club Website Settings', 'General Configuration', authorityEmail);
  },

  // ==========================================
  // --- AUDIT LOGS ---
  // ==========================================
  getAuditLogs() {
    if (liveState.auditLogs && Array.isArray(liveState.auditLogs) && liveState.auditLogs.length > 0) {
      return [...liveState.auditLogs];
    }
    return getItem(STORAGE_KEYS.AUDIT_LOGS, []);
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

// Initialize default storage immediately
StorageService.initStorage();
