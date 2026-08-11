/**
 * Embedded & Robotics Club - Real-Time Broadcast Service (Server-Sent Events)
 * SRM IST Ramapuram Campus - Department of ECE
 * 
 * Manages active SSE connections across all connected devices & browsers
 * and broadcasts immediate data update events without page refresh.
 */

// Set of active client response streams
const clients = new Set();

// Keep-alive heartbeat interval (15s)
let heartbeatTimer = null;

function ensureHeartbeat() {
  if (heartbeatTimer) return;
  heartbeatTimer = setInterval(() => {
    if (clients.size === 0) return;
    const pingMessage = `: heartbeat ping ${Date.now()}\n\n`;
    for (const client of clients) {
      try {
        client.write(pingMessage);
      } catch (err) {
        clients.delete(client);
      }
    }
  }, 15000);
  if (heartbeatTimer.unref) heartbeatTimer.unref();
}

/**
 * Handle new SSE client connection
 */
export function handleRealtimeConnection(req, res) {
  res.writeHead(200, {
    'Content-Type': 'text/event-stream; charset=utf-8',
    'Cache-Control': 'no-cache, no-store, must-revalidate, no-transform',
    'Connection': 'keep-alive',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, x-authority-pin',
    'X-Accel-Buffering': 'no'
  });

  // Flush headers immediately
  if (res.flushHeaders) res.flushHeaders();

  // Register client
  clients.add(res);
  ensureHeartbeat();

  // Send initial handshake message
  const initPayload = JSON.stringify({
    type: 'connected',
    timestamp: new Date().toISOString(),
    clientCount: clients.size,
    message: 'Real-time synchronization established.'
  });
  res.write(`event: connected\ndata: ${initPayload}\n\n`);

  // Clean up on disconnect
  const cleanup = () => {
    clients.delete(res);
  };

  req.on('close', cleanup);
  res.on('close', cleanup);
  res.on('finish', cleanup);
  res.on('error', cleanup);
}

/**
 * Broadcast an event to all connected devices and browser clients
 * @param {string} eventType - e.g. 'leadership:updated', 'teams:updated', 'events:updated', etc.
 * @param {any} data - The updated data payload
 * @param {object} [meta] - Optional metadata (e.g. action, authorityEmail)
 */
export function broadcastRealtimeEvent(eventType, data, meta = {}) {
  const payload = JSON.stringify({
    type: eventType,
    data,
    meta: {
      ...meta,
      timestamp: new Date().toISOString()
    }
  });

  const sseMessage = `event: ${eventType}\ndata: ${payload}\n\n`;

  const deadClients = [];
  for (const client of clients) {
    try {
      client.write(sseMessage);
    } catch (err) {
      deadClients.push(client);
    }
  }

  for (const client of deadClients) {
    clients.delete(client);
  }

  return {
    success: true,
    sentToClients: clients.size
  };
}

/**
 * Get count of active real-time subscribers
 */
export function getActiveClientCount() {
  return clients.size;
}
