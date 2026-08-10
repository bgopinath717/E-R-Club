/**
 * Embedded & Robotics Club Portal - LocalStorage Persistence Service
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

const StorageService = {
  initStorage() {
    if (!localStorage.getItem(STORAGE_KEYS.LEADERSHIP)) {
      setItem(STORAGE_KEYS.LEADERSHIP, initialLeadership);
    }
    if (!localStorage.getItem(STORAGE_KEYS.TEAMS)) {
      setItem(STORAGE_KEYS.TEAMS, initialTeams);
    }
    if (!localStorage.getItem(STORAGE_KEYS.TEAM_MEMBERS)) {
      setItem(STORAGE_KEYS.TEAM_MEMBERS, initialTeamMembers);
    }
    if (!localStorage.getItem(STORAGE_KEYS.EVENTS)) {
      setItem(STORAGE_KEYS.EVENTS, initialEvents);
    }
    if (!localStorage.getItem(STORAGE_KEYS.VISION_MISSION)) {
      setItem(STORAGE_KEYS.VISION_MISSION, initialVisionMission);
    }
    if (!localStorage.getItem(STORAGE_KEYS.MEDIA)) {
      setItem(STORAGE_KEYS.MEDIA, initialMedia);
    }
    if (!localStorage.getItem(STORAGE_KEYS.SETTINGS)) {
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
  },

  // --- Users ---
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

  // --- Leadership ---
  getLeadership() {
    if (typeof liveLeadership !== 'undefined' && Array.isArray(liveLeadership) && liveLeadership.length > 0) {
      return [...liveLeadership].sort((a, b) => (a.order || 0) - (b.order || 0));
    }
    return getItem(STORAGE_KEYS.LEADERSHIP, initialLeadership)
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
    setItem(STORAGE_KEYS.LEADERSHIP, list);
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
    setItem(STORAGE_KEYS.LEADERSHIP, filtered);
    if (target) {
      this.addAuditLog('Deleted Leadership Member', `${target.position}: ${target.name}`, authorityEmail);
    }
  },

  // --- Teams ---
  getTeams() {
    return getItem(STORAGE_KEYS.TEAMS, initialTeams)
      .sort((a, b) => a.order - b.order);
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
    setItem(STORAGE_KEYS.TEAMS, list);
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
    setItem(STORAGE_KEYS.TEAMS, filtered);
    if (target) {
      this.addAuditLog('Deleted Team Division', target.name, authorityEmail);
    }
  },

  // --- Team Members ---
  getTeamMembers() {
    return getItem(STORAGE_KEYS.TEAM_MEMBERS, initialTeamMembers);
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
    setItem(STORAGE_KEYS.TEAM_MEMBERS, list);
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
    setItem(STORAGE_KEYS.TEAM_MEMBERS, filtered);
    if (target) {
      this.addAuditLog('Removed Team Member', target.name, authorityEmail);
    }
  },

  // --- Events ---
  getEvents() {
    return getItem(STORAGE_KEYS.EVENTS, initialEvents);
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
    setItem(STORAGE_KEYS.EVENTS, list);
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
      setItem(STORAGE_KEYS.EVENTS, list);
      this.addAuditLog('Updated Event Status', `${list[idx].name} -> ${status}`, authorityEmail);
    }
  },

  deleteEvent(id, authorityEmail) {
    const list = this.getEvents();
    const target = list.find(e => e.id === id);
    const filtered = list.filter(e => e.id !== id);
    setItem(STORAGE_KEYS.EVENTS, filtered);
    if (target) {
      this.addAuditLog('Deleted Event', target.name, authorityEmail);
    }
  },

  // --- Vision & Mission ---
  getVisionMission() {
    return getItem(STORAGE_KEYS.VISION_MISSION, initialVisionMission);
  },

  saveVisionMission(data, authorityEmail) {
    setItem(STORAGE_KEYS.VISION_MISSION, data);
    this.addAuditLog('Updated Vision & Mission Charter', 'Official Charter Directives', authorityEmail);
  },

  // --- Media Gallery ---
  getMedia() {
    return getItem(STORAGE_KEYS.MEDIA, initialMedia);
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
    setItem(STORAGE_KEYS.MEDIA, list);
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
    setItem(STORAGE_KEYS.MEDIA, filtered);
    if (target) {
      this.addAuditLog('Deleted Gallery Media', target.title, authorityEmail);
    }
  },

  // --- Website Settings ---
  getSettings() {
    return getItem(STORAGE_KEYS.SETTINGS, initialSettings);
  },

  saveSettings(settings, authorityEmail) {
    setItem(STORAGE_KEYS.SETTINGS, settings);
    this.addAuditLog('Updated Club Website Settings', 'General Configuration', authorityEmail);
  },

  // --- Audit Logs ---
  getAuditLogs() {
    return getItem(STORAGE_KEYS.AUDIT_LOGS, []);
  },

  addAuditLog(action, affectedItem, authorityEmail, details) {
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
    // Keep max 200 logs
    if (logs.length > 200) logs.pop();
    setItem(STORAGE_KEYS.AUDIT_LOGS, logs);
  },

  clearAuditLogs(authorityEmail) {
    setItem(STORAGE_KEYS.AUDIT_LOGS, []);
    this.addAuditLog('Audit Log Purge', 'System Logs', authorityEmail, 'Authority purged history logs.');
  }
};

// Initialize default storage immediately
StorageService.initStorage();
