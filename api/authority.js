/**
 * Embedded & Robotics Club - Authority API
 * SRM IST Ramapuram Campus - Department of ECE
 * 
 * Endpoints:
 * GET    /api/authority       - Retrieve all authority profiles (Public)
 * PUT    /api/authority       - Update authority profile / roster (Authority only)
 * POST   /api/authority       - Add new authority profile (Authority only)
 * DELETE /api/authority       - Delete authority profile (Authority only)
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
    // 1. GET - Retrieve Authority Information
    if (req.method === 'GET') {
      const data = await DatabaseService.getAuthorityProfiles();
      res.statusCode = 200;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({
        success: true,
        data
      }));
      return;
    }

    const body = await parseJsonBody(req);

    // Verify Authority Authentication for all mutating methods
    if (!verifyAuthority(req, body)) {
      res.statusCode = 401;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({
        success: false,
        message: 'Unauthorized. Invalid or missing Authority Security PIN.'
      }));
      return;
    }

    const authEmail = body.authorityEmail || req.headers['x-authority-email'] || 'admin@srmist.edu.in';
    const meta = { authorityEmail: authEmail, action: req.method.toLowerCase(), timestamp: Date.now() };

    // 2. PUT - Update Authority Profile / Roster
    if (req.method === 'PUT') {
      if (body.authority && Array.isArray(body.authority)) {
        // Full roster update
        const updated = await DatabaseService.saveAuthorityProfiles(body.authority, meta);
        await DatabaseService.addAuditLog('Updated Full Leadership Roster', 'All Officers', authEmail);
        res.statusCode = 200;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({
          success: true,
          message: 'Information updated successfully.',
          data: updated
        }));
        return;
      }

      if (body.id) {
        // Single officer update
        const updated = await DatabaseService.updateAuthorityProfile(body.id, body, meta);
        await DatabaseService.addAuditLog('Updated Leadership Officer', `${body.position || 'Officer'}: ${body.name || body.id}`, authEmail);
        res.statusCode = 200;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({
          success: true,
          message: 'Information updated successfully.',
          data: updated
        }));
        return;
      }

      res.statusCode = 400;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({
        success: false,
        message: 'Update failed. Officer ID is required.'
      }));
      return;
    }

    // 3. POST - Add New Authority Profile
    if (req.method === 'POST') {
      const newId = body.id || `lead-${Date.now()}`;
      const updated = await DatabaseService.updateAuthorityProfile(newId, body, meta);
      await DatabaseService.addAuditLog('Added Leadership Officer', `${body.position || 'Officer'}: ${body.name || newId}`, authEmail);
      res.statusCode = 200;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({
        success: true,
        message: 'Information updated successfully.',
        data: updated
      }));
      return;
    }

    // 4. DELETE - Remove Authority Profile
    if (req.method === 'DELETE') {
      const url = new URL(req.url, 'http://localhost');
      const id = url.searchParams.get('id') || body.id;

      if (!id) {
        res.statusCode = 400;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({
          success: false,
          message: 'Delete failed. Officer ID is required.'
        }));
        return;
      }

      const updated = await DatabaseService.deleteAuthorityProfile(id, meta);
      await DatabaseService.addAuditLog('Deleted Leadership Officer', `Officer ID: ${id}`, authEmail);
      res.statusCode = 200;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({
        success: true,
        message: 'Information updated successfully.',
        data: updated
      }));
      return;
    }

    // Method not allowed
    res.statusCode = 405;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({
      success: false,
      message: 'Method Not Allowed'
    }));
  } catch (err) {
    console.error('Authority API error:', err);
    res.statusCode = 500;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({
      success: false,
      message: 'Update failed. Please try again.'
    }));
  }
}
