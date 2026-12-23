/**
 * Embedded & Robotics Club Portal - Authentication Service
 * SRM IST Ramapuram Campus - Department of ECE
 *
 * All authentication and PIN verification happen server-side via /api/auth.
 * No passwords or secret PINs are stored or hardcoded in client-side code.
 */

const SESSION_KEY = 'er_club_current_user_session';
const TOKEN_KEY = 'er_club_session_token';

const AuthService = {
  cleanupLegacyLocalCreds() {
    try {
      const toRemove = [];
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (
          key &&
          (key.startsWith('er_club_cred_') ||
            key.startsWith('er_club_pending_verification') ||
            key.startsWith('er_reset_token_'))
        ) {
          toRemove.push(key);
        }
      }
      toRemove.forEach(k => localStorage.removeItem(k));
    } catch {
      // ignore storage errors
    }
  },

  setSession(user, token) {
    try {
      if (user) {
        localStorage.setItem(SESSION_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(SESSION_KEY);
      }
      if (token) {
        sessionStorage.setItem(TOKEN_KEY, token);
      } else if (token === null) {
        sessionStorage.removeItem(TOKEN_KEY);
      }
    } catch {
      // ignore storage errors
    }
  },

  getToken() {
    try {
      return sessionStorage.getItem(TOKEN_KEY) || null;
    } catch {
      return null;
    }
  },

  getAuthHeaders() {
    const token = this.getToken();
    return token ? { Authorization: `Bearer ${token}` } : {};
  },

  getCurrentUser() {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  },

  isAuthority() {
    const user = this.getCurrentUser();
    return Boolean(user && user.role === 'authority');
  },

  async refreshSession() {
    try {
      const res = await fetch('/api/auth', {
        method: 'GET',
        headers: {
          'Cache-Control': 'no-cache, no-store, must-revalidate',
          ...this.getAuthHeaders()
        },
        credentials: 'same-origin',
        cache: 'no-store'
      });
      if (!res.ok) return this.getCurrentUser();
      const json = await res.json();
      if (json && json.authenticated && json.user) {
        this.setSession(json.user);
        return json.user;
      }
      this.setSession(null, null);
      if (typeof StorageService !== 'undefined' && StorageService.clearAdminCaches) {
        StorageService.clearAdminCaches();
      }
      return null;
    } catch {
      return this.getCurrentUser();
    }
  },

  async verifyAuthorityPin(pin) {
    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ action: 'verifyPin', pin: String(pin ?? '').trim() })
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.success && json.user) {
        this.setSession(json.user, json.token || null);
        return { success: true, message: json.message || 'Executive Authority access granted.', user: json.user };
      }
      return { success: false, message: json.message || 'Invalid Authority Security PIN. Access Denied.' };
    } catch {
      return { success: false, message: 'Unable to reach the authentication server. Please try again.' };
    }
  },

  async signUpUser(params) {
    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({
          action: 'signup',
          fullName: params.fullName,
          registerNumber: params.registerNumber,
          department: params.department,
          year: params.year,
          email: params.email,
          password: params.password
        })
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.success && json.user) {
        this.setSession(json.user, json.token || null);
        return {
          success: true,
          message: json.message || 'Account created successfully!',
          user: json.user,
          persistence: json.persistence || null
        };
      }
      return { success: false, message: json.message || 'Registration failed. Please check your details.' };
    } catch {
      return { success: false, message: 'Unable to reach the registration server. Please try again.' };
    }
  },

  async loginUser(email, password) {
    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({
          action: 'login',
          email,
          password
        })
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.success && json.user) {
        this.setSession(json.user, json.token || null);
        return {
          success: true,
          message: json.message || 'Logged in successfully!',
          user: json.user
        };
      }
      return { success: false, message: json.message || 'Invalid email address or password.' };
    } catch {
      return { success: false, message: 'Unable to reach the authentication server. Please try again.' };
    }
  },

  async updatePassword(currentPassword, newPassword) {
    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...this.getAuthHeaders()
        },
        credentials: 'same-origin',
        body: JSON.stringify({
          action: 'changePassword',
          currentPassword,
          newPassword
        })
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.success) {
        return { success: true, message: json.message || 'Password updated successfully.' };
      }
      return { success: false, message: json.message || 'Could not update password.' };
    } catch {
      return { success: false, message: 'Unable to reach the server. Please try again.' };
    }
  },

  async logout() {
    try {
      await fetch('/api/auth', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...this.getAuthHeaders()
        },
        credentials: 'same-origin',
        body: JSON.stringify({ action: 'logout' })
      });
    } catch {
      // still clear local session even if server unreachable
    }
    this.setSession(null, null);
    if (typeof StorageService !== 'undefined' && StorageService.clearAdminCaches) {
      StorageService.clearAdminCaches();
    }
  }
};

AuthService.cleanupLegacyLocalCreds();

if (typeof window !== 'undefined') {
  window.AuthService = AuthService;
}
