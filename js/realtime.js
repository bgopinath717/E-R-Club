/**
 * Embedded & Robotics Club - Real-Time Synchronization Engine
 * SRM IST Ramapuram Campus - Department of ECE
 *
 * Uses private, authenticated channels only:
 * 1. BroadcastChannel + StorageEvent for instant cross-tab updates (same device).
 * 2. Local server SSE (/api/realtime) with lightweight invalidation pings (no PII).
 * 3. Lightweight version polling (/api/data?versionOnly=1) every 15s while visible
 *    + window focus refresh for Vercel serverless cross-device sync.
 */

const RealtimeService = {
  localEventSource: null,
  sseErrorCount: 0,
  maxSseErrors: 3,
  broadcastChannel: null,
  pollTimer: null,
  lastKnownUpdatedAt: null,
  refreshInFlight: false,
  isInitialized: false,

  init() {
    if (this.isInitialized) return;
    this.isInitialized = true;

    // 1. BroadcastChannel for instant local tab communication
    if (typeof BroadcastChannel !== 'undefined') {
      try {
        this.broadcastChannel = new BroadcastChannel('er_club_realtime_broadcast');
        this.broadcastChannel.onmessage = (event) => {
          const msg = event && event.data;
          if (!msg || !msg.type) return;
          this.refreshFromServer(msg.type);
        };
      } catch (e) {
        console.warn('BroadcastChannel not available:', e);
      }
    }

    // 2. StorageEvent fallback across tabs
    window.addEventListener('storage', (e) => {
      if (e.key && e.key.startsWith('er_club_')) {
        this.dispatchLocalUpdate('storage_change', null, { key: e.key });
      }
    });

    // 3. Connect local server SSE (gracefully stops on static/serverless hosts)
    this.connectLocalSSE();

    // 4. Refresh on focus / visibility change / reconnect
    window.addEventListener('focus', () => this.checkVersionAndRefresh());
    window.addEventListener('online', () => this.checkVersionAndRefresh());
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        this.checkVersionAndRefresh();
      }
    });

    // 5. Initial authoritative fetch + gentle version polling for multi-device Vercel sync
    this.refreshFromServer('db:init');
    this.startVersionPolling();
  },

  startVersionPolling() {
    if (this.pollTimer) return;
    this.pollTimer = setInterval(() => {
      if (document.visibilityState === 'visible') {
        this.checkVersionAndRefresh();
      }
    }, 15000);
  },

  async checkVersionAndRefresh() {
    if (typeof ApiService === 'undefined' || !ApiService.getPortalVersion) return;
    try {
      const serverVersion = await ApiService.getPortalVersion();
      if (serverVersion && serverVersion !== this.lastKnownUpdatedAt) {
        await this.refreshFromServer('db:updated');
      }
    } catch {
      // ignore transient network glitches
    }
  },

  async refreshFromServer(eventType = 'db:updated') {
    if (this.refreshInFlight) return;
    if (typeof ApiService === 'undefined' || !ApiService.getInitialPortalData) return;

    this.refreshInFlight = true;
    try {
      const fullData = await ApiService.getInitialPortalData();
      if (fullData) {
        this.lastKnownUpdatedAt = fullData.updatedAt || this.lastKnownUpdatedAt;
        this.dispatchLocalUpdate(eventType, fullData, {
          source: 'server_refresh',
          timestamp: Date.now()
        });
      }
    } catch (err) {
      console.warn('Database refresh warning:', err);
    } finally {
      this.refreshInFlight = false;
    }
  },

  connectLocalSSE() {
    if (typeof EventSource === 'undefined') return;
    if (this.sseErrorCount >= this.maxSseErrors) return;

    if (this.localEventSource) {
      try { this.localEventSource.close(); } catch {}
    }

    try {
      this.localEventSource = new EventSource('/api/realtime');

      this.localEventSource.onopen = () => {
        this.sseErrorCount = 0;
      };

      this.localEventSource.onerror = () => {
        this.sseErrorCount += 1;
        if (this.localEventSource) {
          try { this.localEventSource.close(); } catch {}
          this.localEventSource = null;
        }
        // Only retry a few times (serverless/static hosts rely on version polling instead)
        if (this.sseErrorCount < this.maxSseErrors) {
          setTimeout(() => this.connectLocalSSE(), 3000 * this.sseErrorCount);
        }
      };

      const eventTypes = [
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
        this.localEventSource.addEventListener(evtType, () => {
          this.refreshFromServer(evtType);
        });
      });
    } catch {
      this.sseErrorCount = this.maxSseErrors;
    }
  },

  /**
   * Notify same-device tabs and current page controllers immediately after a confirmed API mutation
   */
  notifyMutation(type, data = null, meta = {}) {
    const payload = {
      type,
      data,
      meta: {
        ...meta,
        timestamp: meta.timestamp || Date.now()
      }
    };

    if (this.broadcastChannel) {
      try {
        this.broadcastChannel.postMessage(payload);
      } catch {
        // ignore
      }
    }

    this.dispatchLocalUpdate(type, data, payload.meta);
  },

  dispatchLocalUpdate(type, data = null, meta = {}) {
    window.dispatchEvent(new CustomEvent('club-realtime-update', {
      detail: {
        type,
        data,
        meta,
        timestamp: Date.now()
      }
    }));
  }
};

if (typeof window !== 'undefined') {
  window.RealtimeService = RealtimeService;
}
