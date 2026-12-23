/**
 * Embedded & Robotics Club - Authority API
 * SRM IST Ramapuram Campus - Department of ECE
 *
 * Endpoints:
 * GET    /api/authority   - Retrieve all authority profiles (Public)
 * PUT    /api/authority   - Update authority profile / roster (Authority only)
 * POST   /api/authority   - Add new authority profile (Authority only)
 * DELETE /api/authority   - Delete authority profile (Authority only)
 */

import { DatabaseService } from './_db.js';
import {
  setApiHeaders,
  sendJson,
  parseJsonBody,
  verifyAuthorityRequest,
  sanitizeString,
  isSafeImageSource
} from './_security.js';

function sanitizeLeaderInput(raw, fallbackId) {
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

export default async function handler(req, res) {
  setApiHeaders(res);

  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  try {
    // 1. GET - Retrieve Authority Information (Public)
    if (req.method === 'GET') {
      const data = await DatabaseService.getAuthorityProfiles();
      return sendJson(res, 200, { success: true, data });
    }

    const body = await parseJsonBody(req);
    const auth = verifyAuthorityRequest(req, body);

    if (!auth.ok) {
      return sendJson(res, 401, {
        success: false,
        message: 'Unauthorized. Valid Authority session or PIN required.'
      });
    }

    const authEmail = auth.email || sanitizeString(body.authorityEmail, 160) || 'authority@srmist.edu.in';
    const meta = { authorityEmail: authEmail, action: req.method.toLowerCase(), timestamp: Date.now() };

    // 2. PUT - Update Authority Profile / Roster
    if (req.method === 'PUT') {
      if (Array.isArray(body.authority)) {
        const cleanList = body.authority.map((item, idx) => sanitizeLeaderInput(item, `lead-${idx + 1}`));
        const result = await DatabaseService.saveAuthorityProfiles(cleanList, meta);
        return sendJson(res, 200, {
          success: true,
          message: 'Information updated successfully.',
          data: result.items,
          persistence: result.persistence
        });
      }

      if (body.id) {
        const clean = sanitizeLeaderInput(body, sanitizeString(body.id, 80));
        const result = await DatabaseService.updateAuthorityProfile(clean.id, clean, meta);
        return sendJson(res, 200, {
          success: true,
          message: 'Information updated successfully.',
          data: result.items,
          persistence: result.persistence
        });
      }

      return sendJson(res, 400, {
        success: false,
        message: 'Update failed. Officer ID is required.'
      });
    }

    // 3. POST - Add New Authority Profile
    if (req.method === 'POST') {
      const clean = sanitizeLeaderInput(body, sanitizeString(body.id, 80) || `lead-${Date.now()}`);
      const result = await DatabaseService.updateAuthorityProfile(clean.id, clean, meta);
      return sendJson(res, 200, {
        success: true,
        message: 'Information updated successfully.',
        data: result.items,
        persistence: result.persistence
      });
    }

    // 4. DELETE - Remove Authority Profile
    if (req.method === 'DELETE') {
      const url = new URL(req.url || '/api/authority', 'http://localhost');
      const id = sanitizeString(url.searchParams.get('id') || body.id, 80);

      if (!id) {
        return sendJson(res, 400, {
          success: false,
          message: 'Delete failed. Officer ID is required.'
        });
      }

      const result = await DatabaseService.deleteAuthorityProfile(id, meta);
      return sendJson(res, 200, {
        success: true,
        message: 'Information updated successfully.',
        data: result.items,
        persistence: result.persistence
      });
    }

    return sendJson(res, 405, { success: false, message: 'Method Not Allowed' });
  } catch (err) {
    console.error('Authority API error:', err);
    return sendJson(res, err.statusCode || 500, {
      success: false,
      message: err.statusCode && err.statusCode < 500 ? err.message : 'Update failed. Please try again.'
    });
  }
}
