/**
 * Embedded & Robotics Club - Central Data API
 * SRM IST Ramapuram Campus - Department of ECE
 *
 * Endpoints:
 * GET  /api/data              - Retrieve public club data (or full sanitized data for Authority)
 * GET  /api/data?versionOnly=1 - Lightweight timestamp poll for cross-device sync
 * POST /api/data              - Multi-entity updates / section saves (Authority only)
 * PUT  /api/data              - Full state / section sync (Authority only)
 */

import { DatabaseService } from './_db.js';
import {
  setApiHeaders,
  sendJson,
  parseJsonBody,
  verifyAuthorityRequest,
  sanitizeString,
  sanitizeStringArray,
  isSafeHttpUrl,
  isSafeImageSource
} from './_security.js';

const VALID_EVENT_STATUSES = new Set(['UPCOMING', 'COMPLETED', 'LOCKED']);

function sanitizeLeader(raw, fallbackId) {
  if (!raw || typeof raw !== 'object') return null;
  if (raw.photoUrl && !isSafeImageSource(raw.photoUrl)) {
    throw Object.assign(new Error('Invalid photo format or exceeds 2 MB limit.'), { statusCode: 400 });
  }
  return {
    id: sanitizeString(raw.id || fallbackId, 80) || fallbackId,
    name: sanitizeString(raw.name, 120) || 'Executive Officer',
    position: sanitizeString(raw.position, 120) || 'Executive Officer',
    department: sanitizeString(raw.department, 160) || 'Electronics & Communication Engineering',
    classYear: sanitizeString(raw.classYear, 80) || '',
    email: sanitizeString(raw.email, 160),
    phone: sanitizeString(raw.phone, 40),
    bio: sanitizeString(raw.bio, 1200),
    photoUrl: raw.photoUrl ? String(raw.photoUrl).trim() : null,
    order: Number.isFinite(Number(raw.order)) ? Number(raw.order) : 1
  };
}

function sanitizeTeam(raw) {
  if (!raw || typeof raw !== 'object') return null;
  return {
    id: sanitizeString(raw.id, 80) || `team-${Date.now()}`,
    name: sanitizeString(raw.name, 120).toUpperCase(),
    description: sanitizeString(raw.description, 1000),
    responsibilities: sanitizeStringArray(raw.responsibilities, 30, 300),
    order: Number.isFinite(Number(raw.order)) ? Number(raw.order) : 1
  };
}

function sanitizeTeamMember(raw) {
  if (!raw || typeof raw !== 'object') return null;
  if (raw.photoUrl && !isSafeImageSource(raw.photoUrl)) {
    throw Object.assign(new Error('Invalid member photo URL or format.'), { statusCode: 400 });
  }
  return {
    id: sanitizeString(raw.id, 80) || `tm-${Date.now()}`,
    teamId: sanitizeString(raw.teamId, 80),
    name: sanitizeString(raw.name, 120),
    position: sanitizeString(raw.position, 120) || 'Member',
    photoUrl: raw.photoUrl ? String(raw.photoUrl).trim() : null,
    classYear: sanitizeString(raw.classYear, 80),
    department: sanitizeString(raw.department, 120) || 'ECE',
    email: sanitizeString(raw.email, 160),
    phone: sanitizeString(raw.phone, 40),
    isHead: Boolean(raw.isHead)
  };
}

function sanitizeEvent(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const regLink = raw.registrationLink ? String(raw.registrationLink).trim() : '';
  if (regLink && !isSafeHttpUrl(regLink)) {
    throw Object.assign(new Error('Registration URL must start with http:// or https://'), { statusCode: 400 });
  }
  const photos = Array.isArray(raw.photos)
    ? raw.photos.filter(p => typeof p === 'string' && isSafeImageSource(p)).slice(0, 20)
    : undefined;

  const statusUpper = sanitizeString(raw.status, 20).toUpperCase();
  const clean = {
    id: sanitizeString(raw.id, 80) || `event-${Date.now()}`,
    name: sanitizeString(raw.name, 180),
    type: sanitizeString(raw.type, 80) || 'WORKSHOP',
    date: sanitizeString(raw.date, 80),
    time: sanitizeString(raw.time, 80),
    venue: sanitizeString(raw.venue, 160),
    status: VALID_EVENT_STATUSES.has(statusUpper) ? statusUpper : 'UPCOMING',
    description: sanitizeString(raw.description, 2500),
    unlockDate: sanitizeString(raw.unlockDate || '', 40)
  };
  if (raw.problemStatement !== undefined) {
    clean.problemStatement = sanitizeString(String(raw.problemStatement || ''), 1200) || undefined;
  }
  if (raw.topic !== undefined) {
    clean.topic = sanitizeString(String(raw.topic || ''), 400) || undefined;
  }
  if (raw.objectives !== undefined) {
    clean.objectives = sanitizeStringArray(raw.objectives, 30, 400);
  }
  if (raw.highlights !== undefined) {
    clean.highlights = sanitizeStringArray(raw.highlights, 30, 400);
  }
  if (raw.registrationLink !== undefined) {
    clean.registrationLink = regLink || undefined;
  }
  if (photos !== undefined) clean.photos = photos;
  return clean;
}

function sanitizeMedia(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const imageUrl = raw.imageUrl ? String(raw.imageUrl).trim() : '';
  if (!imageUrl || !isSafeImageSource(imageUrl)) {
    throw Object.assign(new Error('Valid image URL (http/https or raster image data URL <= 2 MB) is required.'), { statusCode: 400 });
  }
  return {
    id: sanitizeString(raw.id, 80) || `media-${Date.now()}`,
    title: sanitizeString(raw.title, 180),
    category: sanitizeString(raw.category, 60) || 'Events',
    imageUrl,
    date: sanitizeString(raw.date, 80),
    description: sanitizeString(raw.description || '', 800)
  };
}

function sanitizeSettings(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const insta = raw.instagramUrl ? String(raw.instagramUrl).trim() : '';
  const wa = raw.whatsappUrl ? String(raw.whatsappUrl).trim() : '';
  if (insta && !isSafeHttpUrl(insta)) {
    throw Object.assign(new Error('Instagram URL must start with http:// or https://'), { statusCode: 400 });
  }
  if (wa && !isSafeHttpUrl(wa)) {
    throw Object.assign(new Error('WhatsApp URL must start with http:// or https://'), { statusCode: 400 });
  }
  return {
    weeklyScheduleNote: sanitizeString(raw.weeklyScheduleNote, 800),
    activityDay: sanitizeString(raw.activityDay, 40) || 'Wednesday',
    releaseDay: sanitizeString(raw.releaseDay, 40) || 'Sunday',
    instagramUrl: insta,
    whatsappUrl: wa,
    initialSetupDone: Boolean(raw.initialSetupDone ?? true)
  };
}

function sanitizeVisionMission(raw) {
  if (!raw || typeof raw !== 'object') return null;
  return {
    about: sanitizeString(raw.about, 2500),
    purpose: sanitizeString(raw.purpose, 1500),
    vision: sanitizeString(raw.vision, 1000),
    motto: sanitizeString(raw.motto, 160),
    mission: sanitizeStringArray(raw.mission, 30, 500),
    objectives: sanitizeStringArray(raw.objectives, 30, 500),
    benefits: sanitizeStringArray(raw.benefits, 30, 500),
    whatStudentsLearn: sanitizeStringArray(raw.whatStudentsLearn, 30, 500),
    futureScope: sanitizeStringArray(raw.futureScope, 30, 500)
  };
}

export default async function handler(req, res) {
  setApiHeaders(res);

  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  try {
    // 1. GET - Public or Authority Database State
    if (req.method === 'GET') {
      const url = new URL(req.url || '/api/data', 'http://localhost');
      if (url.searchParams.get('versionOnly') === '1') {
        const pub = await DatabaseService.getPublicDatabase();
        return sendJson(res, 200, { success: true, updatedAt: pub.updatedAt });
      }

      const auth = verifyAuthorityRequest(req);
      const data = auth.ok
        ? await DatabaseService.getAdminDatabase()
        : await DatabaseService.getPublicDatabase();

      return sendJson(res, 200, {
        success: true,
        isAuthorityView: auth.ok,
        data
      });
    }

    const body = await parseJsonBody(req);
    const auth = verifyAuthorityRequest(req, body);

    if (!auth.ok) {
      return sendJson(res, 401, {
        success: false,
        message: 'Unauthorized. Valid Authority session or PIN required.'
      });
    }

    const { action, entity, data, id } = body;
    const authorityEmail = auth.email || sanitizeString(body.authorityEmail, 160) || 'authority@srmist.edu.in';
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

    const meta = { authorityEmail, action: targetAction, timestamp: Date.now() };

    if (targetEntity === 'leadership' || targetEntity === 'authority') {
      if (req.method === 'DELETE' || targetAction === 'delete') {
        const result = await DatabaseService.deleteAuthorityProfile(sanitizeString(targetId, 80), meta);
        return sendJson(res, 200, { success: true, message: 'Officer removed successfully.', data: result.items, persistence: result.persistence });
      }
      if (Array.isArray(targetData)) {
        const cleanList = targetData.map((item, idx) => sanitizeLeader(item, `lead-${idx + 1}`)).filter(Boolean);
        const result = await DatabaseService.saveAuthorityProfiles(cleanList, meta);
        return sendJson(res, 200, { success: true, message: 'Leadership roster saved successfully.', data: result.items, persistence: result.persistence });
      }
      const clean = sanitizeLeader(targetData, sanitizeString(targetId, 80) || `lead-${Date.now()}`);
      if (!clean) return sendJson(res, 400, { success: false, message: 'Invalid leadership data.' });
      const result = await DatabaseService.updateAuthorityProfile(clean.id, clean, meta);
      return sendJson(res, 200, { success: true, message: 'Officer updated successfully.', data: result.items, persistence: result.persistence });
    }

    if (targetEntity === 'teams') {
      if (req.method === 'DELETE' || targetAction === 'delete') {
        const result = await DatabaseService.deleteTeam(sanitizeString(targetId, 80), meta);
        return sendJson(res, 200, { success: true, message: 'Division removed successfully.', data: result.items, persistence: result.persistence });
      }
      const clean = sanitizeTeam(targetData);
      if (!clean || !clean.name) return sendJson(res, 400, { success: false, message: 'Division name is required.' });
      const result = await DatabaseService.saveTeam(clean, meta);
      return sendJson(res, 200, { success: true, message: 'Division saved successfully.', data: result.items, persistence: result.persistence });
    }

    if (targetEntity === 'members') {
      if (req.method === 'DELETE' || targetAction === 'delete') {
        const result = await DatabaseService.deleteTeamMember(sanitizeString(targetId, 80), meta);
        return sendJson(res, 200, { success: true, message: 'Member removed successfully.', data: result.items, persistence: result.persistence });
      }
      const clean = sanitizeTeamMember(targetData);
      if (!clean || !clean.name) return sendJson(res, 400, { success: false, message: 'Member name is required.' });
      const result = await DatabaseService.saveTeamMember(clean, meta);
      return sendJson(res, 200, { success: true, message: 'Member saved successfully.', data: result.items, persistence: result.persistence });
    }

    if (targetEntity === 'events') {
      if (req.method === 'DELETE' || targetAction === 'delete') {
        const result = await DatabaseService.deleteEvent(sanitizeString(targetId, 80), meta);
        return sendJson(res, 200, { success: true, message: 'Session removed successfully.', data: result.items, persistence: result.persistence });
      }
      const clean = sanitizeEvent(targetData);
      if (!clean || !clean.name) return sendJson(res, 400, { success: false, message: 'Session name is required.' });
      const result = await DatabaseService.saveEvent(clean, meta);
      return sendJson(res, 200, { success: true, message: 'Session saved successfully.', data: result.items, persistence: result.persistence });
    }

    if (targetEntity === 'visionMission') {
      const clean = sanitizeVisionMission(targetData);
      if (!clean) return sendJson(res, 400, { success: false, message: 'Invalid Vision & Mission data.' });
      const result = await DatabaseService.saveVisionMission(clean, meta);
      return sendJson(res, 200, { success: true, message: 'Vision & Mission charter saved successfully.', data: result.items, persistence: result.persistence });
    }

    if (targetEntity === 'media') {
      if (req.method === 'DELETE' || targetAction === 'delete') {
        const result = await DatabaseService.deleteMedia(sanitizeString(targetId, 80), meta);
        return sendJson(res, 200, { success: true, message: 'Media removed successfully.', data: result.items, persistence: result.persistence });
      }
      const clean = sanitizeMedia(targetData);
      if (!clean || !clean.title) return sendJson(res, 400, { success: false, message: 'Media title and valid image URL are required.' });
      const result = await DatabaseService.saveMedia(clean, meta);
      return sendJson(res, 200, { success: true, message: 'Media saved successfully.', data: result.items, persistence: result.persistence });
    }

    if (targetEntity === 'settings') {
      const clean = sanitizeSettings(targetData);
      if (!clean) return sendJson(res, 400, { success: false, message: 'Invalid settings data.' });
      const result = await DatabaseService.saveSettings(clean, meta);
      return sendJson(res, 200, { success: true, message: 'Settings saved successfully.', data: result.items, persistence: result.persistence });
    }

    if (targetEntity === 'auditLogs' && targetAction === 'clear') {
      const result = await DatabaseService.clearAuditLogs(authorityEmail);
      return sendJson(res, 200, { success: true, message: 'Audit logs cleared.', data: result.items, persistence: result.persistence });
    }

    return sendJson(res, 400, { success: false, message: 'Bad request: valid entity and action are required.' });
  } catch (err) {
    console.error('Data API error:', err);
    return sendJson(res, err.statusCode || 500, {
      success: false,
      message: err.statusCode && err.statusCode < 500 ? err.message : (err.statusCode === 502 ? err.message : 'Operation failed. Please try again.')
    });
  }
}
