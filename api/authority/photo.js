/**
 * Embedded & Robotics Club - Authority Photo API
 * SRM IST Ramapuram Campus - Department of ECE
 * 
 * Endpoints:
 * POST   /api/authority/photo   - Upload / replace photo (Authority only)
 * DELETE /api/authority/photo   - Remove photo (Authority only)
 */

import { DatabaseService } from '../_db.js';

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
    const body = await parseJsonBody(req);

    // Verify Authority Authentication
    if (!verifyAuthority(req, body)) {
      res.statusCode = 401;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({
        success: false,
        message: 'Unauthorized. Invalid or missing Authority Security PIN.'
      }));
      return;
    }

    // POST: Upload or Change Photo
    if (req.method === 'POST') {
      const { id, photoUrl, photoData } = body;

      if (!id) {
        res.statusCode = 400;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({
          success: false,
          message: 'Update failed. Officer ID is required.'
        }));
        return;
      }

      const finalPhoto = photoUrl || photoData;
      if (!finalPhoto) {
        res.statusCode = 400;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({
          success: false,
          message: 'Update failed. No photo data provided.'
        }));
        return;
      }

      const updated = await DatabaseService.updateAuthorityPhoto(id, finalPhoto);
      res.statusCode = 200;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({
        success: true,
        message: 'Photo updated successfully.',
        photoUrl: finalPhoto,
        data: updated
      }));
      return;
    }

    // DELETE: Remove Photo
    if (req.method === 'DELETE') {
      const url = new URL(req.url, 'http://localhost');
      const id = url.searchParams.get('id') || body.id;

      if (!id) {
        res.statusCode = 400;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({
          success: false,
          message: 'Remove photo failed. Officer ID is required.'
        }));
        return;
      }

      const updated = await DatabaseService.removeAuthorityPhoto(id);
      res.statusCode = 200;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({
        success: true,
        message: 'Photo removed successfully.',
        data: updated
      }));
      return;
    }

    res.statusCode = 405;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({
      success: false,
      message: 'Method Not Allowed'
    }));
  } catch (err) {
    console.error('Photo API error:', err);
    res.statusCode = 500;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({
      success: false,
      message: 'Update failed. Please try again.'
    }));
  }
}
