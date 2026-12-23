/**
 * Embedded & Robotics Club - Real-Time Broadcast Service (Local Server-Sent Events)
 * SRM IST Ramapuram Campus - Department of ECE
 *
 * Manages active SSE connections on the Node server and broadcasts lightweight
 * invalidation pings (never PII or sensitive records) so clients refresh from /api/data.
 */

const clients = new Set();
let heartbeatTimer = null;

function ensureHeartbeat() {
  if (heartbeatTimer) return;
  heartbeatTimer = setInterval(() => {
    if (clients.size === 0) return;
    const pingMessage = `: heartbeat ${Date.now()}\n\n`;
    for (const client of clients) {
      try {
        client.write(pingMessage);
      } catch {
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
    'X-Accel-Buffering': 'no',
    'X-Content-Type-Options': 'nosniff'
  });

  if (res.flushHeaders) res.flushHeaders();

  clients.add(res);
  ensureHeartbeat();

  const initPayload = JSON.stringify({
    type: 'connected',
    timestamp: Date.now(),
    clientCount: clients.size
  });
  res.write(`event: connected\ndata: ${initPayload}\n\n`);

  const cleanup = () => {
    clients.delete(res);
  };

  req.on('close', cleanup);
  res.on('close', cleanup);
  res.on('finish', cleanup);
  res.on('error', cleanup);
}

/**
 * Broadcast a lightweight invalidation event (no sensitive data / PII)
 * to all locally connected SSE clients.
 */
export function broadcastRealtimeEvent(eventType, _data = null, meta = {}) {
  const payload = JSON.stringify({
    type: eventType,
    data: null,
    meta: {
      action: meta.action || 'update',
      timestamp: meta.timestamp || Date.now()
    }
  });
  const sseMessage = `event: ${eventType}\ndata: ${payload}\n\n`;

  const deadClients = [];
  for (const client of clients) {
    try {
      client.write(sseMessage);
    } catch {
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

export function getActiveClientCount() {
  return clients.size;
}
