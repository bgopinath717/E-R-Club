/**
 * Embedded & Robotics Club - Database Status & Health Check API
 * SRM IST Ramapuram Campus - Department of ECE
 */

import { DatabaseService } from './_db.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');

  const hasKvUrl = !!(process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || process.env.CENTRAL_DB_URL);
  const hasKvToken = !!(process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || process.env.CENTRAL_DB_TOKEN);

  try {
    const db = await DatabaseService.getDatabase();
    
    // Quick test write and read
    let cloudConnected = false;
    let cloudError = null;

    if (hasKvUrl && hasKvToken) {
      try {
        const testRes = await DatabaseService.persistDatabase(db);
        if (testRes) cloudConnected = true;
      } catch (err) {
        cloudError = err.message;
      }
    }

    res.statusCode = 200;
    res.end(JSON.stringify({
      success: true,
      status: 'online',
      cloudDatabase: {
        configured: hasKvUrl && hasKvToken,
        connected: cloudConnected,
        error: cloudError,
        urlConfigured: hasKvUrl,
        tokenConfigured: hasKvToken,
        provider: 'Upstash Redis / Vercel KV'
      },
      dataCounts: {
        leadership: (db.leadership || []).length,
        teams: (db.teams || []).length,
        teamMembers: (db.teamMembers || []).length,
        events: (db.events || []).length,
        media: (db.media || []).length
      },
      lastUpdated: db.updatedAt || null,
      serverTime: new Date().toISOString()
    }, null, 2));
  } catch (err) {
    res.statusCode = 500;
    res.end(JSON.stringify({
      success: false,
      error: err.message
    }));
  }
}
