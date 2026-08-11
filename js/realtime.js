/**
 * Embedded & Robotics Club - Real-Time Multi-Device Synchronization Client
 * SRM IST Ramapuram Campus - Department of ECE
 * 
 * Provides instantaneous real-time sync across all connected devices and browsers
 * using Server-Sent Events (SSE) + BroadcastChannel for zero-latency cross-tab sync.
 */

const RealtimeService = {
  eventSource: null,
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

    // 3. Connect to Server-Sent Events backend
    this.connectSSE();

    // 4. Initial database fetch for fresh state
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

  connectSSE() {
    if (typeof EventSource === 'undefined') {
      console.warn('EventSource is not supported in this browser.');
      return;
    }

    if (this.eventSource) {
      try { this.eventSource.close(); } catch {}
    }

    try {
      this.eventSource = new EventSource('/api/realtime');

      this.eventSource.onopen = () => {
        this.reconnectDelay = 1000;
      };

      this.eventSource.onerror = () => {
        if (this.eventSource) {
          try { this.eventSource.close(); } catch {}
          this.eventSource = null;
        }

        // Exponential backoff reconnect
        setTimeout(() => {
          this.reconnectDelay = Math.min(this.reconnectDelay * 1.5, this.maxReconnectDelay);
          this.connectSSE();
        }, this.reconnectDelay);
      };

      // Listen for all real-time event types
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
        this.eventSource.addEventListener(evtType, (e) => {
          try {
            const parsed = JSON.parse(e.data);
            this.handleIncomingPayload(parsed.type || evtType, parsed.data, parsed.meta, true);
          } catch (err) {
            console.error('Error parsing SSE event data:', err, e.data);
          }
        });
      });
    } catch (err) {
      console.warn('Could not establish EventSource connection:', err);
    }
  },

  /**
   * Process payload, hydrate StorageService, and dispatch custom DOM update events
   */
  handleIncomingPayload(type, data, meta = {}, shouldBroadcastLocally = true) {
    if (typeof StorageService === 'undefined') return;

    if (type === 'connected') return;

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
    this.handleIncomingPayload(type, data, meta, true);
  }
};
