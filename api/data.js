/**
 * Embedded & Robotics Club - Central Data API
 * SRM IST Ramapuram Campus - Department of ECE
 * 
 * Endpoints:
 * GET  /api/data  - Retrieve full central database state (Public)
 * POST /api/data  - Multi-entity updates / section saves (Authority only)
 * PUT  /api/data  - Full state / section sync (Authority only)
 */

import { DatabaseService } from './_db.js';

const AUTHORITY_SECURITY_PIN = '2026';

function setCorsAndCacheHeaders(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, x-authority-pin');
  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate, max-age=0');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');
}

function verifyAuthority(req, body) {
  const pinHeader = req.headers['x-authority-pin'] || req.headers['X-Authority-Pin'];
  const authHeader = req.headers['authorization'] || req.headers['Authorization'];
  
  if (pinHeader && String(pinHeader).trim() === AUTHORITY_SECURITY_PIN) {
    return true;
  }

  if (body && body.pin && String(body.pin).trim() === AUTHORITY_SECURITY_PIN) {
    return true;
  }

  if (authHeader && authHeader.includes(AUTHORITY_SECURITY_PIN)) {
    return true;
  }

  return false;
}

async function parseJsonBody(req) {
  if (req.body && typeof req.body === 'object') {
    return req.body;
  }
  if (typeof req.body === 'string') {
    try { return JSON.parse(req.body); } catch { return {}; }
  }

  return new Promise((resolve) => {
    let raw = '';
    req.on('data', chunk => { raw += chunk; });
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        resolve({});
      }
    });
    req.on('error', () => resolve({}));
  });
}

export default async function handler(req, res) {
  setCorsAndCacheHeaders(res);

  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  try {
    // 1. GET - Full Central Database State
    if (req.method === 'GET') {
      const db = await DatabaseService.getDatabase();
      res.statusCode = 200;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({
        success: true,
        data: db
      }));
      return;
    }

    const body = await parseJsonBody(req);

    // Verify Authority for mutations
    if (!verifyAuthority(req, body)) {
      res.statusCode = 401;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({
        success: false,
        message: 'Unauthorized. Invalid or missing Authority Security PIN.'
      }));
      return;
    }

    const { action, entity, data, id, authorityEmail } = body;
    let targetEntity = entity;
    let targetData = data;
    let targetId = id;
    let targetAction = action;

    if (action === 'saveLeader' || action === 'saveLeadership') { targetEntity = 'leadership'; targetData = body.leader || body.member || data; targetAction = 'save'; }
    if (action === 'deleteLeader' || action === 'deleteLeadership') { targetEntity = 'leadership'; targetId = body.id || id; targetAction = 'delete'; }
    if (action === 'saveTeam') { targetEntity = 'teams'; targetData = body.team || data; targetAction = 'save'; }
    if (action === 'deleteTeam') { targetEntity = 'teams'; targetId = body.id || id; targetAction = 'delete'; }
    if (action === 'saveMember') { targetEntity = 'members'; targetData = body.member || data; targetAction = 'save'; }
    if (action === 'deleteMember') { targetEntity = 'members'; targetId = body.id || id; targetAction = 'delete'; }
    if (action === 'saveEvent') { targetEntity = 'events'; targetData = body.event || data; targetAction = 'save'; }
    if (action === 'deleteEvent') { targetEntity = 'events'; targetId = body.id || id; targetAction = 'delete'; }
    if (action === 'saveVisionMission') { targetEntity = 'visionMission'; targetData = body.visionMission || data; targetAction = 'save'; }
    if (action === 'saveMedia') { targetEntity = 'media'; targetData = body.media || data; targetAction = 'save'; }
    if (action === 'deleteMedia') { targetEntity = 'media'; targetId = body.id || id; targetAction = 'delete'; }
    if (action === 'saveSettings') { targetEntity = 'settings'; targetData = body.settings || data; targetAction = 'save'; }

    const meta = { authorityEmail: authorityEmail || 'admin@srmist.edu.in', action: targetAction, timestamp: Date.now() };

    // Section-specific mutations
    if (targetEntity === 'leadership' || targetEntity === 'authority') {
      if (req.method === 'DELETE' || targetAction === 'delete') {
        const updated = await DatabaseService.deleteAuthorityProfile(targetId, meta);
        if (authorityEmail) await DatabaseService.addAuditLog('Deleted Leadership Member', `ID: ${targetId}`, authorityEmail);
        res.statusCode = 200;
        res.setHeader('Content-Type', 'application/json');
        return res.end(JSON.stringify({ success: true, message: 'Officer removed successfully.', data: updated }));
      } else if (Array.isArray(targetData)) {
        const updated = await DatabaseService.saveAuthorityProfiles(targetData, meta);
        if (authorityEmail) await DatabaseService.addAuditLog('Updated Full Leadership Roster', 'All Officers', authorityEmail);
        res.statusCode = 200;
        res.setHeader('Content-Type', 'application/json');
        return res.end(JSON.stringify({ success: true, message: 'Leadership roster saved successfully.', data: updated }));
      } else {
        const leaderId = targetData?.id || targetId || `lead-${Date.now()}`;
        const updated = await DatabaseService.updateAuthorityProfile(leaderId, targetData, meta);
        if (authorityEmail) await DatabaseService.addAuditLog('Saved Leadership Member', targetData?.name || 'Officer', authorityEmail);
        res.statusCode = 200;
        res.setHeader('Content-Type', 'application/json');
        return res.end(JSON.stringify({ success: true, message: 'Officer updated successfully.', data: updated }));
      }
    }

    if (targetEntity === 'teams') {
      if (req.method === 'DELETE' || targetAction === 'delete') {
        const updated = await DatabaseService.deleteTeam(targetId, meta);
        if (authorityEmail) await DatabaseService.addAuditLog('Deleted Team Division', `ID: ${targetId}`, authorityEmail);
        res.statusCode = 200;
        res.setHeader('Content-Type', 'application/json');
        return res.end(JSON.stringify({ success: true, message: 'Division removed successfully.', data: updated }));
      } else {
        const updated = await DatabaseService.saveTeam(targetData, meta);
        if (authorityEmail) await DatabaseService.addAuditLog('Saved Team Division', targetData?.name || 'Team', authorityEmail);
        res.statusCode = 200;
        res.setHeader('Content-Type', 'application/json');
        return res.end(JSON.stringify({ success: true, message: 'Division saved successfully.', data: updated }));
      }
    }

    if (targetEntity === 'members') {
      if (req.method === 'DELETE' || targetAction === 'delete') {
        const updated = await DatabaseService.deleteTeamMember(targetId, meta);
        if (authorityEmail) await DatabaseService.addAuditLog('Removed Team Member', `ID: ${targetId}`, authorityEmail);
        res.statusCode = 200;
        res.setHeader('Content-Type', 'application/json');
        return res.end(JSON.stringify({ success: true, message: 'Member removed successfully.', data: updated }));
      } else {
        const updated = await DatabaseService.saveTeamMember(targetData, meta);
        if (authorityEmail) await DatabaseService.addAuditLog('Saved Team Member', targetData?.name || 'Member', authorityEmail);
        res.statusCode = 200;
        res.setHeader('Content-Type', 'application/json');
        return res.end(JSON.stringify({ success: true, message: 'Member saved successfully.', data: updated }));
      }
    }

    if (targetEntity === 'events') {
      if (req.method === 'DELETE' || targetAction === 'delete') {
        const updated = await DatabaseService.deleteEvent(targetId, meta);
        if (authorityEmail) await DatabaseService.addAuditLog('Deleted Session', `ID: ${targetId}`, authorityEmail);
        res.statusCode = 200;
        res.setHeader('Content-Type', 'application/json');
        return res.end(JSON.stringify({ success: true, message: 'Session removed successfully.', data: updated }));
      } else {
        const updated = await DatabaseService.saveEvent(targetData, meta);
        if (authorityEmail) await DatabaseService.addAuditLog('Saved Session', targetData?.name || 'Session', authorityEmail);
        res.statusCode = 200;
        res.setHeader('Content-Type', 'application/json');
        return res.end(JSON.stringify({ success: true, message: 'Session saved successfully.', data: updated }));
      }
    }

    if (targetEntity === 'visionMission') {
      const updated = await DatabaseService.saveVisionMission(targetData, meta);
      if (authorityEmail) await DatabaseService.addAuditLog('Updated Vision & Mission Charter', 'Official Directives', authorityEmail);
      res.statusCode = 200;
      res.setHeader('Content-Type', 'application/json');
      return res.end(JSON.stringify({ success: true, message: 'Vision & Mission charter saved successfully.', data: updated }));
    }

    if (targetEntity === 'media') {
      if (req.method === 'DELETE' || targetAction === 'delete') {
        const updated = await DatabaseService.deleteMedia(targetId, meta);
        if (authorityEmail) await DatabaseService.addAuditLog('Deleted Media', `ID: ${targetId}`, authorityEmail);
        res.statusCode = 200;
        res.setHeader('Content-Type', 'application/json');
        return res.end(JSON.stringify({ success: true, message: 'Media removed successfully.', data: updated }));
      } else {
        const updated = await DatabaseService.saveMedia(targetData, meta);
        if (authorityEmail) await DatabaseService.addAuditLog('Uploaded Media', targetData?.title || 'Media Item', authorityEmail);
        res.statusCode = 200;
        res.setHeader('Content-Type', 'application/json');
        return res.end(JSON.stringify({ success: true, message: 'Media saved successfully.', data: updated }));
      }
    }

    if (targetEntity === 'settings') {
      const updated = await DatabaseService.saveSettings(targetData, meta);
      if (authorityEmail) await DatabaseService.addAuditLog('Updated Website Settings', 'General Configuration', authorityEmail);
      res.statusCode = 200;
      res.setHeader('Content-Type', 'application/json');
      return res.end(JSON.stringify({ success: true, message: 'Settings saved successfully.', data: updated }));
    }

    if (targetEntity === 'auditLogs' && targetAction === 'clear') {
      const updated = await DatabaseService.clearAuditLogs(authorityEmail);
      res.statusCode = 200;
      res.setHeader('Content-Type', 'application/json');
      return res.end(JSON.stringify({ success: true, message: 'Audit logs cleared.', data: updated }));
    }

    // Default full sync
    if (data && typeof data === 'object') {
      const current = await DatabaseService.getDatabase();
      const merged = { ...current, ...data };
      const updated = await DatabaseService.persistDatabase(merged);
      res.statusCode = 200;
      res.setHeader('Content-Type', 'application/json');
      return res.end(JSON.stringify({ success: true, message: 'Data synchronized successfully.', data: updated }));
    }

    res.statusCode = 400;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ success: false, message: 'Bad request: entity or data missing.' }));
  } catch (err) {
    console.error('Data API error:', err);
    res.statusCode = 500;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({
      success: false,
      message: 'Operation failed. Please try again.'
    }));
  }
}
