/**
 * Embedded & Robotics Club - Authentication & User API
 * SRM IST Ramapuram Campus - Department of ECE
 *
 * Endpoints:
 * GET  /api/auth                      - Inspect current authenticated session
 * POST /api/auth { action: ... }      - verifyPin | signup | login | logout | changePassword
 */

import crypto from 'node:crypto';
import { DatabaseService } from './_db.js';
import {
  setApiHeaders,
  sendJson,
  parseJsonBody,
  verifyPinValue,
  hashPassword,
  verifyPassword,
  createSessionToken,
  setSessionCookie,
  clearSessionCookie,
  extractSessionUser,
  sanitizeString,
  sanitizeUserForClient
} from './_security.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default async function handler(req, res) {
  setApiHeaders(res, 'GET, POST, OPTIONS');

  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  try {
    // GET /api/auth - Check current session
    if (req.method === 'GET') {
      const sessionUser = extractSessionUser(req);
      if (!sessionUser) {
        return sendJson(res, 200, { success: true, authenticated: false, user: null });
      }

      if (sessionUser.role === 'authority') {
        return sendJson(res, 200, {
          success: true,
          authenticated: true,
          user: {
            uid: sessionUser.uid,
            email: sessionUser.email,
            fullName: sessionUser.fullName,
            role: 'authority',
            emailVerified: true
          }
        });
      }

      const dbUser = await DatabaseService.findUserById(sessionUser.uid);
      if (!dbUser) {
        clearSessionCookie(req, res);
        return sendJson(res, 200, { success: true, authenticated: false, user: null });
      }

      return sendJson(res, 200, {
        success: true,
        authenticated: true,
        user: sanitizeUserForClient(dbUser)
      });
    }

    if (req.method !== 'POST') {
      return sendJson(res, 405, { success: false, message: 'Method Not Allowed' });
    }

    const body = await parseJsonBody(req, 64 * 1024);
    const action = sanitizeString(body.action, 40);

    // 1. Verify Authority Security PIN
    if (action === 'verifyPin') {
      if (!verifyPinValue(body.pin)) {
        return sendJson(res, 401, {
          success: false,
          message: 'Invalid Authority Security PIN. Access Denied.'
        });
      }

      const authorityUser = {
        uid: 'auth-executive',
        email: 'authority@srmist.edu.in',
        fullName: 'Executive Board Authority',
        role: 'authority',
        emailVerified: true
      };

      const token = createSessionToken(authorityUser);
      setSessionCookie(req, res, token);

      await DatabaseService.addAuditLog(
        'Authority Access Granted',
        'Security PIN Verified',
        authorityUser.email
      );

      return sendJson(res, 200, {
        success: true,
        message: 'Executive Authority access granted.',
        user: authorityUser,
        token
      });
    }

    // 2. Logout
    if (action === 'logout') {
      clearSessionCookie(req, res);
      return sendJson(res, 200, { success: true, message: 'Logged out successfully.' });
    }

    // 3. Student Sign Up
    if (action === 'signup') {
      const fullName = sanitizeString(body.fullName, 120);
      const registerNumber = sanitizeString(body.registerNumber, 40);
      const department = sanitizeString(body.department, 80) || 'ECE';
      const year = sanitizeString(body.year, 40) || '1st Year';
      const email = sanitizeString(body.email, 160).toLowerCase();
      const password = typeof body.password === 'string' ? body.password : '';

      if (!fullName || !registerNumber || !EMAIL_REGEX.test(email)) {
        return sendJson(res, 400, {
          success: false,
          message: 'Please provide a valid full name, register number, and email address.'
        });
      }

      if (password.length < 8) {
        return sendJson(res, 400, {
          success: false,
          message: 'Password must be at least 8 characters long.'
        });
      }

      const existing = await DatabaseService.findUserByEmail(email);
      if (existing) {
        return sendJson(res, 409, {
          success: false,
          message: 'An account with this email address already exists.'
        });
      }

      const { salt, hash } = hashPassword(password);
      const newUser = {
        uid: `usr-${crypto.randomUUID()}`,
        fullName,
        registerNumber,
        department,
        year,
        email,
        role: 'user',
        team: null,
        position: null,
        emailVerified: true,
        salt,
        passwordHash: hash,
        createdAt: new Date().toISOString()
      };

      const { user, persistence } = await DatabaseService.createUser(newUser);
      const safeUser = sanitizeUserForClient(user);
      const token = createSessionToken(safeUser);
      setSessionCookie(req, res, token);

      return sendJson(res, 201, {
        success: true,
        message: 'Account created successfully! Welcome to the E&R Club.',
        user: safeUser,
        token,
        persistence
      });
    }

    // 4. Student Login
    if (action === 'login') {
      const email = sanitizeString(body.email, 160).toLowerCase();
      const password = typeof body.password === 'string' ? body.password : '';

      if (!EMAIL_REGEX.test(email) || !password) {
        return sendJson(res, 400, {
          success: false,
          message: 'Please enter a valid email address and password.'
        });
      }

      const dbUser = await DatabaseService.findUserByEmail(email);
      if (!dbUser || !verifyPassword(password, dbUser.salt, dbUser.passwordHash)) {
        return sendJson(res, 401, {
          success: false,
          message: 'Invalid email address or password combination.'
        });
      }

      const safeUser = sanitizeUserForClient(dbUser);
      const token = createSessionToken(safeUser);
      setSessionCookie(req, res, token);

      return sendJson(res, 200, {
        success: true,
        message: 'Logged in successfully!',
        user: safeUser,
        token
      });
    }

    // 5. Change Password (authenticated student)
    if (action === 'changePassword') {
      const sessionUser = extractSessionUser(req);
      if (!sessionUser || sessionUser.role === 'authority') {
        return sendJson(res, 401, {
          success: false,
          message: 'Please sign in with your member account to change your password.'
        });
      }

      const currentPassword = typeof body.currentPassword === 'string' ? body.currentPassword : '';
      const newPassword = typeof body.newPassword === 'string' ? body.newPassword : '';

      if (newPassword.length < 8) {
        return sendJson(res, 400, {
          success: false,
          message: 'New password must be at least 8 characters long.'
        });
      }

      const dbUser = await DatabaseService.findUserById(sessionUser.uid);
      if (!dbUser || !verifyPassword(currentPassword, dbUser.salt, dbUser.passwordHash)) {
        return sendJson(res, 401, {
          success: false,
          message: 'Current password is incorrect.'
        });
      }

      const { salt, hash } = hashPassword(newPassword);
      const persistence = await DatabaseService.updateUserPassword(dbUser.uid, salt, hash, dbUser.email);

      return sendJson(res, 200, {
        success: true,
        message: 'Password updated successfully.',
        persistence
      });
    }

    return sendJson(res, 400, { success: false, message: 'Invalid auth action.' });
  } catch (err) {
    console.error('Auth API error:', err);
    return sendJson(res, err.statusCode || 500, {
      success: false,
      message: err.statusCode === 413 ? err.message : 'Authentication operation failed.'
    });
  }
}
