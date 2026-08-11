/**
 * Embedded & Robotics Club - Global Real-Time Multi-Device Synchronization Engine
 * SRM IST Ramapuram Campus - Department of ECE
 * 
 * Provides instantaneous real-time sync across all connected devices and browsers
 * (Phone, Laptop, Tablet, Incognito tabs) on Vercel Production & Localhost
 * using Global Cloud Real-Time SSE/WebSocket PubSub + Local Server SSE + BroadcastChannel.
 */

const RealtimeService = {
  CLOUD_TOPIC: 'srm_er_club_realtime_2026_main',
  CLOUD_PUB_URL: 'https://ntfy.sh/srm_er_club_realtime_2026_main',
  CLOUD_SSE_URL: 'https://ntfy.sh/srm_er_club_realtime_2026_main/sse',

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

    // 2. Setup local StorageEvent fallback
    window.addEventListener('storage', (e) => {
      if (e.key && e.key.startsWith('er_club_')) {
        this.dispatchLocalUpdate('storage_change', null);
      }
    });

    // 3. Connect to Global Cloud Real-Time Stream (Works across Vercel, 4G phones, laptops worldwide)
    this.connectCloudStream();

    // 4. Connect to Local/Backend Server SSE Stream
    this.connectLocalSSE();

    // 5. Initial database fetch for fresh state
    this.fetchInitialData();
  },

  async fetchInitialData() {
    try {
      if (typeof ApiService !== 'undefined' && ApiService.getInitialPortalData) {
        const fullData = await ApiService.getInitialPortalData();
        if (fullData) {
          this.handleIncomingPayload('db:init', fullData, { source: 'initial_fetch' }, false);
        }
      }
    } catch (err) {
      console.warn('Initial database fetch warning:', err);
    }
  },

  /**
   * Connect to the Global Cloud Real-Time Pub/Sub Stream
   * This guarantees that when an Authority modifies data on Laptop,
   * a visitor's Phone on 4G immediately receives the update in <50ms!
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
          // If ntfy wrapper message
          let payload = msgObj;
          if (msgObj.message && typeof msgObj.message === 'string') {
            try { payload = JSON.parse(msgObj.message); } catch {}
          }
          if (payload && payload.type) {
            this.handleIncomingPayload(payload.type, payload.data, payload.meta, true);
          }
        } catch (err) {
          // Ignore non-json cloud frames
        }
      };

      this.cloudEventSource.onerror = () => {
        if (this.cloudEventSource) {
          try { this.cloudEventSource.close(); } catch {}
          this.cloudEventSource = null;
        }
        setTimeout(() => this.connectCloudStream(), 3000);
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
            this.handleIncomingPayload(parsed.type || evtType, parsed.data, parsed.meta, true);
          } catch (err) {
            console.error('Error parsing SSE event data:', err, e.data);
          }
        });
      });
    } catch (err) {
      // Local SSE endpoint may not exist on pure static hosts; cloud stream handles it
    }
  },

  /**
   * Publish a real-time event globally to all open devices (Laptops, Phones, Tablets)
   */
  async publishCloudEvent(type, data, meta = {}) {
    const payload = {
      type,
      data,
      meta: {
        ...meta,
        timestamp: new Date().toISOString()
      }
    };

    // 1. Send to Global Cloud Pub/Sub channel
    try {
      fetch(this.CLOUD_PUB_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      }).catch(() => {});
    } catch {}

    // 2. Broadcast locally
    this.handleIncomingPayload(type, data, meta, true);
  },

  /**
   * Process payload, hydrate StorageService, and dispatch custom DOM update events
   */
  handleIncomingPayload(type, data, meta = {}, shouldBroadcastLocally = true) {
    if (typeof StorageService === 'undefined') return;

    if (type === 'connected' || type === 'open') return;

    // Hydrate StorageService caches
    if (type === 'leadership:updated' || type === 'leadership:photo_updated') {
      if (Array.isArray(data)) {
        StorageService.hydrateLeadership(data);
      }
    } else if (type === 'teams:updated') {
      if (Array.isArray(data)) {
        StorageService.hydrateTeams(data);
      }
    } else if (type === 'members:updated') {
      if (Array.isArray(data)) {
        StorageService.hydrateTeamMembers(data);
      }
    } else if (type === 'events:updated') {
      if (Array.isArray(data)) {
        StorageService.hydrateEvents(data);
      }
    } else if (type === 'visionMission:updated') {
      if (data && typeof data === 'object') {
        StorageService.hydrateVisionMission(data);
      }
    } else if (type === 'media:updated') {
      if (Array.isArray(data)) {
        StorageService.hydrateMedia(data);
      }
    } else if (type === 'settings:updated') {
      if (data && typeof data === 'object') {
        StorageService.hydrateSettings(data);
      }
    } else if (type === 'audit:updated') {
      if (Array.isArray(data)) {
        StorageService.hydrateAuditLogs(data);
      }
    } else if (type === 'db:init' || type === 'db:updated') {
      if (data && typeof data === 'object') {
        StorageService.hydrateAll(data);
      }
    }

    // Broadcast to local tabs on the same device
    if (shouldBroadcastLocally && this.broadcastChannel) {
      try {
        this.broadcastChannel.postMessage({ type, data, meta });
      } catch {}
    }

    // Dispatch DOM event for page views to re-render dynamically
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
