/**
 * Embedded & Robotics Club - Shared Security, Auth & Validation Utilities
 * SRM IST Ramapuram Campus - Department of ECE
 */

import crypto from 'node:crypto';

const DEFAULT_DEV_PIN = '2026';
const SESSION_COOKIE_NAME = 'er_club_session';
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

/**
 * Retrieve configured Authority PIN (set AUTHORITY_PIN in Vercel env vars for production)
 */
export function getAuthorityPin() {
  const configured = process.env.AUTHORITY_PIN;
  if (configured && String(configured).trim().length > 0) {
    return String(configured).trim();
  }
  return DEFAULT_DEV_PIN;
}

export function isUsingDefaultPin() {
  return !(process.env.AUTHORITY_PIN && String(process.env.AUTHORITY_PIN).trim().length > 0);
}

function getSessionSecret() {
  const configured = process.env.AUTH_SESSION_SECRET;
  if (configured && String(configured).trim().length >= 16) {
    return String(configured).trim();
  }
  // Deterministic across serverless instances using current AUTHORITY_PIN; rotates automatically if PIN changes
  return crypto
    .createHash('sha256')
    .update(`er-club-srm-session-key::${getAuthorityPin()}`)
    .digest('hex');
}

/**
 * Constant-time string comparison to prevent timing side-channels
 */
export function safeEqual(a, b) {
  const bufA = Buffer.from(String(a ?? ''), 'utf8');
  const bufB = Buffer.from(String(b ?? ''), 'utf8');
  if (bufA.length !== bufB.length) {
    // Compare against dummy buffer to keep timing consistent
    crypto.timingSafeEqual(bufA, bufA);
    return false;
  }
  return crypto.timingSafeEqual(bufA, bufB);
}

export function verifyPinValue(pin) {
  if (typeof pin !== 'string' && typeof pin !== 'number') return false;
  const normalized = String(pin).trim();
  if (!normalized) return false;
  return safeEqual(normalized, getAuthorityPin());
}

/**
 * Password hashing with per-user random salt using Node built-in scrypt
 */
export function hashPassword(password, existingSalt = null) {
  const salt = existingSalt || crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(String(password), salt, 64).toString('hex');
  return { salt, hash };
}

export function verifyPassword(password, salt, storedHash) {
  if (!password || !salt || !storedHash) return false;
  try {
    const { hash } = hashPassword(password, salt);
    return safeEqual(hash, storedHash);
  } catch {
    return false;
  }
}

/**
 * Sign and verify stateless HMAC-SHA256 session tokens (works across Vercel serverless instances)
 */
export function createSessionToken(user) {
  const payload = {
    uid: user.uid,
    email: user.email,
    fullName: user.fullName,
    role: user.role,
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto
    .createHmac('sha256', getSessionSecret())
    .update(encodedPayload)
    .digest('base64url');
  return `${encodedPayload}.${sig}`;
}

export function verifySessionToken(token) {
  if (!token || typeof token !== 'string') return null;
  const dotIdx = token.indexOf('.');
  if (dotIdx <= 0) return null;
  const encodedPayload = token.slice(0, dotIdx);
  const sig = token.slice(dotIdx + 1);
  if (!encodedPayload || !sig) return null;

  const expectedSig = crypto
    .createHmac('sha256', getSessionSecret())
    .update(encodedPayload)
    .digest('base64url');

  if (!safeEqual(sig, expectedSig)) return null;

  try {
    const payload = JSON.parse(Buffer.from(encodedPayload, 'base64url').toString('utf8'));
    if (!payload || typeof payload !== 'object') return null;
    if (typeof payload.exp !== 'number' || payload.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}

export function parseCookies(cookieHeader) {
  const out = {};
  if (!cookieHeader || typeof cookieHeader !== 'string') return out;
  for (const part of cookieHeader.split(';')) {
    const eq = part.indexOf('=');
    if (eq <= 0) continue;
    const key = part.slice(0, eq).trim();
    const val = part.slice(eq + 1).trim();
    try {
      out[key] = decodeURIComponent(val);
    } catch {
      out[key] = val;
    }
  }
  return out;
}

export function isHttpsRequest(req) {
  const proto = req.headers?.['x-forwarded-proto'];
  if (proto && String(proto).toLowerCase().includes('https')) return true;
  return Boolean(req.socket?.encrypted);
}

export function setSessionCookie(req, res, token) {
  const attrs = [
    `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${SESSION_TTL_SECONDS}`
  ];
  if (isHttpsRequest(req)) attrs.push('Secure');
  res.setHeader('Set-Cookie', attrs.join('; '));
}

export function clearSessionCookie(req, res) {
  const attrs = [
    `${SESSION_COOKIE_NAME}=`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    'Max-Age=0'
  ];
  if (isHttpsRequest(req)) attrs.push('Secure');
  res.setHeader('Set-Cookie', attrs.join('; '));
}

export function extractSessionUser(req) {
  // 1. Authorization: Bearer <token>
  const authHeader = req.headers?.authorization || req.headers?.Authorization;
  if (typeof authHeader === 'string' && authHeader.startsWith('Bearer ')) {
    const candidate = authHeader.slice(7).trim();
    const user = verifySessionToken(candidate);
    if (user) return user;
  }

  // 2. HttpOnly session cookie
  const cookies = parseCookies(req.headers?.cookie || '');
  if (cookies[SESSION_COOKIE_NAME]) {
    const user = verifySessionToken(cookies[SESSION_COOKIE_NAME]);
    if (user) return user;
  }

  return null;
}

/**
 * Verify Authority access via signed session token OR exact PIN header/body (never substring matching)
 */
export function verifyAuthorityRequest(req, body = null) {
  // 1. Valid authority session token (cookie or Authorization: Bearer)
  const sessionUser = extractSessionUser(req);
  if (sessionUser && sessionUser.role === 'authority') {
    return { ok: true, email: sessionUser.email || 'authority@srmist.edu.in', user: sessionUser };
  }

  // 2. Exact x-authority-pin header
  const pinHeader = req.headers?.['x-authority-pin'] || req.headers?.['X-Authority-Pin'];
  if (pinHeader && verifyPinValue(pinHeader)) {
    return {
      ok: true,
      email: sanitizeString(body?.authorityEmail || req.headers?.['x-authority-email'] || 'authority@srmist.edu.in', 160),
      user: { role: 'authority', email: 'authority@srmist.edu.in' }
    };
  }

  // 3. Exact body.pin (API compatibility)
  if (body && body.pin && verifyPinValue(body.pin)) {
    return {
      ok: true,
      email: sanitizeString(body?.authorityEmail || 'authority@srmist.edu.in', 160),
      user: { role: 'authority', email: 'authority@srmist.edu.in' }
    };
  }

  return { ok: false, email: null, user: null };
}

/**
 * Set standard API CORS, caching, and security headers
 */
export function setApiHeaders(res, methods = 'GET, POST, PUT, DELETE, OPTIONS') {
  // Same-origin friendly CORS; avoid echoing arbitrary origins with credentials
  res.setHeader('Access-Control-Allow-Methods', methods);
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, x-authority-pin, x-authority-email');
  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate, max-age=0');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');
  res.setHeader('X-Content-Type-Options', 'nosniff');
}

export function sendJson(res, statusCode, payload) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

/**
 * Safely parse JSON body with payload size cap (default 4 MB to fit Vercel 4.5 MB limit)
 */
export async function parseJsonBody(req, maxBytes = 4 * 1024 * 1024) {
  if (req.body && typeof req.body === 'object' && !Buffer.isBuffer(req.body)) {
    return req.body;
  }
  if (typeof req.body === 'string') {
    if (Buffer.byteLength(req.body, 'utf8') > maxBytes) {
      throw Object.assign(new Error('Request payload too large.'), { statusCode: 413 });
    }
    try { return JSON.parse(req.body); } catch { return {}; }
  }
  if (Buffer.isBuffer(req.body)) {
    if (req.body.length > maxBytes) {
      throw Object.assign(new Error('Request payload too large.'), { statusCode: 413 });
    }
    try { return JSON.parse(req.body.toString('utf8')); } catch { return {}; }
  }

  return new Promise((resolve, reject) => {
    let total = 0;
    const chunks = [];
    let aborted = false;

    req.on('data', (chunk) => {
      if (aborted) return;
      total += chunk.length;
      if (total > maxBytes) {
        aborted = true;
        reject(Object.assign(new Error('Request payload too large.'), { statusCode: 413 }));
        req.destroy?.();
        return;
      }
      chunks.push(chunk);
    });

    req.on('end', () => {
      if (aborted) return;
      const raw = Buffer.concat(chunks).toString('utf8');
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        resolve({});
      }
    });

    req.on('error', () => {
      if (!aborted) resolve({});
    });
  });
}

export function sanitizeString(val, maxLen = 2000) {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

export function sanitizeStringArray(arr, maxItems = 50, maxLen = 500) {
  if (!Array.isArray(arr)) return [];
  return arr
    .map(item => sanitizeString(String(item ?? ''), maxLen))
    .filter(Boolean)
    .slice(0, maxItems);
}

/**
 * Validate URLs for links and images (blocks javascript:, vbscript:, data:text/html, data:image/svg+xml)
 */
export function isSafeHttpUrl(url) {
  if (!url || typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function isSafeImageSource(val, maxBytes = 2 * 1024 * 1024) {
  if (val === null || val === undefined || val === '') return true;
  if (typeof val !== 'string') return false;
  const trimmed = val.trim();
  if (!trimmed) return true;

  // Base64 data URL (strict raster image types only — no SVG)
  const dataMatch = trimmed.match(/^data:image\/(png|jpeg|jpg|webp);base64,([A-Za-z0-9+/=]+)$/i);
  if (dataMatch) {
    const base64Len = dataMatch[2].length;
    const approxBytes = Math.floor((base64Len * 3) / 4);
    return approxBytes <= maxBytes;
  }

  // Relative local asset path (block protocol-relative //, traversal .., and backslashes)
  if ((trimmed.startsWith('assets/') || (trimmed.startsWith('/') && !trimmed.startsWith('//'))) && !trimmed.includes('..') && !trimmed.includes('\\')) {
    return true;
  }

  return isSafeHttpUrl(trimmed);
}

export function sanitizeUserForClient(user) {
  if (!user || typeof user !== 'object') return null;
  const { passwordHash, salt, ...safe } = user;
  return safe;
}
