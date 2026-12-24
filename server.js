import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import authorityHandler from './api/authority.js';
import photoHandler from './api/authority/photo.js';
import dataHandler from './api/data.js';
import statusHandler from './api/status.js';
import authHandler from './api/auth.js';
import { handleRealtimeConnection } from './api/_realtime.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname);

const PORT = process.env.PORT || 3000;
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8'
};

// Public static asset allowlist (prevents exposing api/, data/, server.js, .git/, .env, etc.)
const PUBLIC_ROOT_FILES = new Set([
  '/index.html',
  '/home.html',
  '/vision-mission.html',
  '/roadmap.html',
  '/team-details.html',
  '/my-account.html',
  '/authority-dashboard.html',
  '/robots.txt',
  '/sitemap.xml',
  '/site.webmanifest'
]);
const PUBLIC_ROOT_HTML = new Set([
  '/index.html',
  '/home.html',
  '/vision-mission.html',
  '/roadmap.html',
  '/team-details.html',
  '/my-account.html',
  '/authority-dashboard.html'
]);
const PUBLIC_ASSET_PREFIXES = ['/assets/', '/css/', '/js/'];
const PUBLIC_ASSET_EXTS = new Set(['.html', '.css', '.js', '.jpg', '.jpeg', '.png', '.webp', '.svg', '.ico', '.txt', '.xml', '.webmanifest']);

function setStaticSecurityHeaders(res) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
}

function resolvePublicFile(rawPath) {
  let reqPath = rawPath;
  if (reqPath === '/') reqPath = '/index.html';

  // Support clean URLs locally (e.g. /home -> /home.html) matching vercel.json cleanUrls
  if (!path.extname(reqPath) && PUBLIC_ROOT_HTML.has(`${reqPath}.html`)) {
    reqPath = `${reqPath}.html`;
  }

  // Block dotfiles, backslashes, and null bytes
  if (reqPath.includes('\0') || reqPath.includes('\\') || /(^|\/)\./.test(reqPath)) {
    return null;
  }

  const isAllowedRootFile = PUBLIC_ROOT_FILES.has(reqPath);
  const isAllowedPrefix = PUBLIC_ASSET_PREFIXES.some(prefix => reqPath.startsWith(prefix));
  if (!isAllowedRootFile && !isAllowedPrefix) {
    return null;
  }

  const normalized = path.posix.normalize(reqPath);
  if (normalized !== reqPath) return null;

  const resolved = path.resolve(ROOT_DIR, `.${normalized}`);
  if (!resolved.startsWith(ROOT_DIR + path.sep)) {
    return null;
  }

  const ext = path.extname(resolved).toLowerCase();
  if (!PUBLIC_ASSET_EXTS.has(ext)) {
    return null;
  }

  return resolved;
}

const server = http.createServer(async (req, res) => {
  let urlPath;
  try {
    urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
  } catch {
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('400 Bad Request');
    return;
  }

  // 1. Real-Time Server-Sent Events (SSE) Stream
  if (urlPath === '/api/realtime' || urlPath === '/api/events') {
    return handleRealtimeConnection(req, res);
  }

  // 2. Auth API
  if (urlPath === '/api/auth') {
    return authHandler(req, res);
  }

  // 3. Health / Status API
  if (urlPath === '/api/status') {
    return statusHandler(req, res);
  }

  // 4. Full Central Data API
  if (urlPath === '/api/data' || urlPath === '/api/portal-data') {
    return dataHandler(req, res);
  }

  // 5. Authority Photo API
  if (urlPath === '/api/authority/photo' || urlPath === '/api/photo') {
    return photoHandler(req, res);
  }

  // 6. Authority Profiles API
  if (urlPath === '/api/authority' || urlPath === '/api/authority/') {
    return authorityHandler(req, res);
  }

  // 7. Static File Serving (strictly allowlisted)
  setStaticSecurityHeaders(res);
  const filePath = resolvePublicFile(urlPath);
  if (!filePath) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('404 Not Found');
    return;
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('404 Not Found');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    res.writeHead(200, {
      'Content-Type': contentType,
      'Cache-Control': 'no-cache, no-store, must-revalidate',
      'Pragma': 'no-cache',
      'Expires': '0'
    });
    fs.createReadStream(filePath).pipe(res);
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Embedded & Robotics Club Server running at http://localhost:${PORT}/`);
});
