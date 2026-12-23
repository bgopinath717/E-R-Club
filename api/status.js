/**
 * Embedded & Robotics Club - Database Status & Health Check API (Read-Only)
 * SRM IST Ramapuram Campus - Department of ECE
 */

import { DatabaseService } from './_db.js';
import { setApiHeaders, sendJson, isUsingDefaultPin } from './_security.js';

export default async function handler(req, res) {
  setApiHeaders(res, 'GET, OPTIONS');

  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  if (req.method !== 'GET') {
    return sendJson(res, 405, { success: false, message: 'Method Not Allowed' });
  }

  try {
    const cloudCfg = DatabaseService.getCloudConfig();
    const db = await DatabaseService.getPublicDatabase();

    let cloudConnected = false;
    let cloudError = null;
    if (cloudCfg.configured) {
      const ping = await DatabaseService.pingCloudKV();
      cloudConnected = ping.connected;
      cloudError = ping.error;
    }

    return sendJson(res, 200, {
      success: true,
      status: 'online',
      cloudDatabase: {
        configured: cloudCfg.configured,
        connected: cloudConnected,
        error: cloudError,
        urlConfigured: cloudCfg.urlConfigured,
        tokenConfigured: cloudCfg.tokenConfigured,
        provider: 'Upstash Redis / Vercel KV',
        storageMode: cloudCfg.configured ? (cloudConnected ? 'cloud-kv' : 'cloud-kv-unreachable') : 'local-or-ephemeral'
      },
      security: {
        customAuthorityPinConfigured: !isUsingDefaultPin()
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
    });
  } catch (err) {
    return sendJson(res, 500, {
      success: false,
      error: err.message
    });
  }
}
