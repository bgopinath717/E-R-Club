/**
 * Embedded & Robotics Club - Authority Photo API
 * SRM IST Ramapuram Campus - Department of ECE
 *
 * Endpoints:
 * POST   /api/authority/photo   - Upload / replace photo (Authority only)
 * DELETE /api/authority/photo   - Remove photo (Authority only)
 */

import { DatabaseService } from '../_db.js';
import {
  setApiHeaders,
  sendJson,
  parseJsonBody,
  verifyAuthorityRequest,
  sanitizeString,
  isSafeImageSource
} from '../_security.js';

export default async function handler(req, res) {
  setApiHeaders(res, 'POST, DELETE, OPTIONS');

  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  try {
    const body = await parseJsonBody(req);
    const auth = verifyAuthorityRequest(req, body);

    if (!auth.ok) {
      return sendJson(res, 401, {
        success: false,
        message: 'Unauthorized. Valid Authority session or PIN required.'
      });
    }

    const meta = {
      authorityEmail: auth.email || sanitizeString(body.authorityEmail, 160) || 'authority@srmist.edu.in',
      timestamp: Date.now()
    };

    // POST: Upload or Change Photo
    if (req.method === 'POST') {
      const id = sanitizeString(body.id, 80);
      if (!id) {
        return sendJson(res, 400, {
          success: false,
          message: 'Update failed. Officer ID is required.'
        });
      }

      const finalPhoto = body.photoUrl || body.photoData;
      if (!finalPhoto || typeof finalPhoto !== 'string') {
        return sendJson(res, 400, {
          success: false,
          message: 'Update failed. No photo data provided.'
        });
      }

      if (!isSafeImageSource(finalPhoto, 2 * 1024 * 1024)) {
        return sendJson(res, 400, {
          success: false,
          message: 'Invalid photo format. Only PNG, JPEG, WebP (<= 2 MB) or HTTP(S) URLs are allowed.'
        });
      }

      const result = await DatabaseService.updateAuthorityPhoto(id, finalPhoto.trim(), meta);
      return sendJson(res, 200, {
        success: true,
        message: 'Photo updated successfully.',
        photoUrl: finalPhoto.trim(),
        data: result.items,
        persistence: result.persistence
      });
    }

    // DELETE: Remove Photo
    if (req.method === 'DELETE') {
      const url = new URL(req.url || '/api/authority/photo', 'http://localhost');
      const id = sanitizeString(url.searchParams.get('id') || body.id, 80);

      if (!id) {
        return sendJson(res, 400, {
          success: false,
          message: 'Remove photo failed. Officer ID is required.'
        });
      }

      const result = await DatabaseService.removeAuthorityPhoto(id, meta);
      return sendJson(res, 200, {
        success: true,
        message: 'Photo removed successfully.',
        data: result.items,
        persistence: result.persistence
      });
    }

    return sendJson(res, 405, { success: false, message: 'Method Not Allowed' });
  } catch (err) {
    console.error('Photo API error:', err);
    return sendJson(res, err.statusCode || 500, {
      success: false,
      message: err.statusCode && err.statusCode < 500 ? err.message : 'Update failed. Please try again.'
    });
  }
}
