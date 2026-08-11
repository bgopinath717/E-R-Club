/**
 * Embedded & Robotics Club - Global Real-Time Multi-Device Synchronization Engine
 * SRM IST Ramapuram Campus - Department of ECE
 * 
 * Provides instantaneous real-time sync across all connected tabs, windows, and devices
 * using BroadcastChannel, StorageEvent, Local Server SSE, and Cloud Real-Time PubSub.
 */

const RealtimeService = {
  CLOUD_TOPIC: 'srm_er_club_realtime_2026_main',
  CLOUD_PUB_URL: 'https://ntfy.sh/srm_er_club_realtime_2026_main',
  CLOUD_SSE_URL: 'https://ntfy.sh/srm_er_club_realtime_2026_main/sse?since=now',

  localEventSource: null,
  cloudEventSource: null,
  reconnectDelay: 1000,
  maxReconnectDelay: 15000,
  broadcastChannel: null,
  isInitialized: false,

  init() {
    if (this.isInitialized) return;
    this.isInitialized = true;

    // 1. Setup local BroadcastChannel for zero-latency local tab communication
    if (typeof BroadcastChannel !== 'undefined') {
      try {
        this.broadcastChannel = new BroadcastChannel('er_club_realtime_broadcast');
        this.broadcastChannel.onmessage = (event) => {
          if (event && event.data) {
            this.handleIncomingPayload(event.data.type, event.data.data, event.data.meta, false);
          }
        };
      } catch (e) {
        console.warn('BroadcastChannel not supported or restricted:', e);
      }
    }

    // 2. Setup local StorageEvent fallback for cross-tab synchronization
    window.addEventListener('storage', (e) => {
      if (e.key && e.key.startsWith('er_club_')) {
        if (typeof StorageService !== 'undefined') {
          StorageService.reloadFromLocalStorage();
        }
        this.dispatchLocalUpdate('storage_change', null, { key: e.key });
      }
    });

    // 3. Connect to Local/Backend Server SSE Stream (if server.js is running)
    this.connectLocalSSE();

    // 4. Connect to Global Cloud Real-Time Stream with ?since=now (ignores old cached history)
    this.connectCloudStream();

    // 5. Initial database fetch for fresh state
    this.fetchInitialData();
  },

  async fetchInitialData() {
    try {
      if (typeof ApiService !== 'undefined' && ApiService.getInitialPortalData) {
        const fullData = await ApiService.getInitialPortalData();
        if (fullData) {
          const ts = fullData.updatedAt ? new Date(fullData.updatedAt).getTime() : Date.now();
          this.handleIncomingPayload('db:init', fullData, { source: 'initial_fetch', timestamp: ts }, false);
        }
      }
    } catch (err) {
      console.warn('Initial database fetch warning:', err);
    }
  },

  /**
   * Connect to Global Cloud Real-Time Stream (using ?since=now to prevent stale replays)
   */
  connectCloudStream() {
    if (typeof EventSource === 'undefined') return;

    if (this.cloudEventSource) {
      try { this.cloudEventSource.close(); } catch {}
    }

    try {
      this.cloudEventSource = new EventSource(this.CLOUD_SSE_URL);

      this.cloudEventSource.onopen = () => {
        // Connected to global cloud stream
      };

      this.cloudEventSource.onmessage = (e) => {
        try {
          if (!e.data) return;
          const msgObj = JSON.parse(e.data);
          let payload = msgObj;
          if (msgObj.message && typeof msgObj.message === 'string') {
            try { payload = JSON.parse(msgObj.message); } catch {}
          }
          if (payload && payload.type) {
            this.handleIncomingPayload(payload.type, payload.data, payload.meta, false);
          }
        } catch (err) {
          // Ignore non-json frames
        }
      };

      this.cloudEventSource.onerror = () => {
        if (this.cloudEventSource) {
          try { this.cloudEventSource.close(); } catch {}
          this.cloudEventSource = null;
        }
        setTimeout(() => this.connectCloudStream(), 5000);
      };
    } catch (err) {
      console.warn('Could not establish Cloud EventSource:', err);
    }
  },

  /**
   * Connect to local backend Server-Sent Events stream
   */
  connectLocalSSE() {
    if (typeof EventSource === 'undefined') return;

    if (this.localEventSource) {
      try { this.localEventSource.close(); } catch {}
    }

    try {
      this.localEventSource = new EventSource('/api/realtime');

      this.localEventSource.onopen = () => {
        this.reconnectDelay = 1000;
      };

      this.localEventSource.onerror = () => {
        if (this.localEventSource) {
          try { this.localEventSource.close(); } catch {}
          this.localEventSource = null;
        }

        setTimeout(() => {
          this.reconnectDelay = Math.min(this.reconnectDelay * 1.5, this.maxReconnectDelay);
          this.connectLocalSSE();
        }, this.reconnectDelay);
      };

      const eventTypes = [
        'connected',
        'leadership:updated',
        'leadership:photo_updated',
        'teams:updated',
        'members:updated',
        'events:updated',
        'visionMission:updated',
        'media:updated',
        'settings:updated',
        'audit:updated',
        'db:updated'
      ];

      eventTypes.forEach(evtType => {
        this.localEventSource.addEventListener(evtType, (e) => {
          try {
            const parsed = JSON.parse(e.data);
            this.handleIncomingPayload(parsed.type || evtType, parsed.data, parsed.meta, false);
          } catch (err) {
            console.error('Error parsing SSE event data:', err, e.data);
          }
        });
      });
    } catch (err) {
      // Local SSE endpoint may not exist on static hosts
    }
  },

  /**
   * Publish a real-time event globally to all open tabs and devices
   */
  async publishCloudEvent(type, data, meta = {}) {
    const timestamp = meta.timestamp || Date.now();
    const payload = {
      type,
      data,
      meta: {
        ...meta,
        timestamp
      }
    };

    // 1. Broadcast to local tabs on the same device immediately via BroadcastChannel
    if (this.broadcastChannel) {
      try {
        this.broadcastChannel.postMessage(payload);
      } catch (e) {
        console.warn('BroadcastChannel post error:', e);
      }
    }

    // 2. Dispatch DOM event for current page view
    this.dispatchLocalUpdate(type, data, payload.meta);

    // 3. Send to Global Cloud Pub/Sub channel for other devices (lightweight payload)
    try {
      // Don't send large base64 strings to ntfy to avoid 413 errors
      const isLargePhoto = typeof data === 'object' && JSON.stringify(data).length > 3500;
      const sendData = isLargePhoto ? null : data;
      
      fetch(this.CLOUD_PUB_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ type, data: sendData, meta: payload.meta })
      }).catch(() => {});
    } catch {}
  },

  /**
   * Process incoming payload, validate timestamp to prevent stale overwrites,
   * hydrate StorageService, and dispatch custom DOM update events.
   */
  handleIncomingPayload(type, data, meta = {}, shouldBroadcastLocally = true) {
    if (typeof StorageService === 'undefined') return;
    if (type === 'connected' || type === 'open') return;

    const incomingTimestamp = meta && meta.timestamp ? (typeof meta.timestamp === 'number' ? meta.timestamp : new Date(meta.timestamp).getTime()) : Date.now();

    // Stale message rejection: if incoming timestamp is older than our local timestamp, ignore it!
    const getLocalTs = (entity) => StorageService.getTimestamp(entity);

    // Hydrate StorageService caches if fresh
    if (type === 'leadership:updated' || type === 'leadership:photo_updated') {
      if (Array.isArray(data) && incomingTimestamp >= getLocalTs('leadership')) {
        StorageService.hydrateLeadership(data, incomingTimestamp);
      }
    } else if (type === 'teams:updated') {
      if (Array.isArray(data) && incomingTimestamp >= getLocalTs('teams')) {
        StorageService.hydrateTeams(data, incomingTimestamp);
      }
    } else if (type === 'members:updated') {
      if (Array.isArray(data) && incomingTimestamp >= getLocalTs('teamMembers')) {
        StorageService.hydrateTeamMembers(data, incomingTimestamp);
      }
    } else if (type === 'events:updated') {
      if (Array.isArray(data) && incomingTimestamp >= getLocalTs('events')) {
        StorageService.hydrateEvents(data, incomingTimestamp);
      }
    } else if (type === 'visionMission:updated') {
      if (data && typeof data === 'object' && incomingTimestamp >= getLocalTs('visionMission')) {
        StorageService.hydrateVisionMission(data, incomingTimestamp);
      }
    } else if (type === 'media:updated') {
      if (Array.isArray(data) && incomingTimestamp >= getLocalTs('media')) {
        StorageService.hydrateMedia(data, incomingTimestamp);
      }
    } else if (type === 'settings:updated') {
      if (data && typeof data === 'object' && incomingTimestamp >= getLocalTs('settings')) {
        StorageService.hydrateSettings(data, incomingTimestamp);
      }
    } else if (type === 'audit:updated') {
      if (Array.isArray(data)) {
        StorageService.hydrateAuditLogs(data);
      }
    } else if (type === 'db:init' || type === 'db:updated') {
      if (data && typeof data === 'object') {
        StorageService.hydrateAll(data, incomingTimestamp);
      }
    }

    // Broadcast to local tabs on the same device if requested
    if (shouldBroadcastLocally && this.broadcastChannel) {
      try {
        this.broadcastChannel.postMessage({ type, data, meta });
      } catch {}
    }

    // Dispatch DOM event for active UI controllers
    this.dispatchLocalUpdate(type, data, meta);
  },

  /**
   * Dispatch custom event on window for active UI controllers
   */
  dispatchLocalUpdate(type, data, meta = {}) {
    const customEvent = new CustomEvent('club-realtime-update', {
      detail: {
        type,
        data,
        meta,
        timestamp: Date.now()
      }
    });
    window.dispatchEvent(customEvent);
  },

  /**
   * Broadcast a local mutation from this tab to all local tabs & remote backend
   */
  notifyMutation(type, data, meta = {}) {
    this.publishCloudEvent(type, data, meta);
  }
};

// Global assignment for non-module script tag environments
if (typeof window !== 'undefined') {
  window.RealtimeService = RealtimeService;
}
