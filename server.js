import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import authorityHandler from './api/authority.js';
import photoHandler from './api/authority/photo.js';
import dataHandler from './api/data.js';
import { handleRealtimeConnection } from './api/_realtime.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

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
  '.ico': 'image/x-icon'
};

const server = http.createServer(async (req, res) => {
  const urlPath = req.url.split('?')[0];

  // 1. Real-Time Server-Sent Events (SSE) Stream
  if (urlPath === '/api/realtime' || urlPath === '/api/events') {
    return handleRealtimeConnection(req, res);
  }

  // 2. Full Central Data API
  if (urlPath === '/api/data' || urlPath === '/api/portal-data') {
    return dataHandler(req, res);
  }

  // 3. Authority Photo API
  if (urlPath === '/api/authority/photo' || urlPath === '/api/photo') {
    return photoHandler(req, res);
  }

  // 4. Authority Profiles API
  if (urlPath === '/api/authority' || urlPath === '/api/authority/') {
    return authorityHandler(req, res);
  }

  // 5. Static File Serving
  let reqPath = urlPath;
  if (reqPath === '/') reqPath = '/index.html';

  const filePath = path.join(__dirname, reqPath);

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('404 Not Found');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    // Disable caching for HTML/JS/CSS to ensure instant updates during pairing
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
