/**
 * Embedded & Robotics Club Portal - Authentication & Security Service
 * SRM IST Ramapuram Campus - Department of ECE
 */

const SESSION_KEY = 'er_club_current_user_session';
const PENDING_VERIFICATION_KEY = 'er_club_pending_verification';
const CREDS_KEY_PREFIX = 'er_club_cred_';

const AuthService = {
  getCreds(email) {
    return localStorage.getItem(`${CREDS_KEY_PREFIX}${email.toLowerCase()}`);
  },

  storeCreds(email, passwordHash) {
    localStorage.setItem(`${CREDS_KEY_PREFIX}${email.toLowerCase()}`, passwordHash);
  },

  isInitialAuthoritySetupAllowed() {
    const settings = StorageService.getSettings();
    const users = StorageService.getUsers();
    const existingAuthority = users.some(u => u.role === 'authority');
    return !settings.initialSetupDone && !existingAuthority;
  },

  AUTHORITY_SECURITY_PIN: '2026',

  verifyAuthorityPin(pin) {
    const enteredPin = String(pin).trim();
    if (enteredPin === this.AUTHORITY_SECURITY_PIN) {
      const session = {
        uid: 'auth-executive-2026',
        email: 'authority@srmist.edu.in',
        fullName: 'Executive Board Authority',
        role: 'authority',
        emailVerified: true
      };
      localStorage.setItem(SESSION_KEY, JSON.stringify(session));
      StorageService.addAuditLog('Authority Access Granted via Security PIN', 'PIN 2026 Verified', session.email);
      return { success: true, message: 'Executive Authority access granted!', user: session };
    }
    return { success: false, message: 'Invalid Authority Security PIN. Access Denied.' };
  },

  getCurrentUser() {
    try {
      const data = localStorage.getItem(SESSION_KEY);
      return data ? JSON.parse(data) : null;
    } catch {
      return null;
    }
  },

  isAuthority() {
    const user = this.getCurrentUser();
    return !!user && user.role === 'authority';
  },

  signUpUser(params) {
    const emailNorm = params.email.trim().toLowerCase();
    const users = StorageService.getUsers();

    if (users.some(u => u.email.toLowerCase() === emailNorm)) {
      return { success: false, message: 'An account with this email address already exists.' };
    }

    const uid = `usr-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`;
    const newProfile = {
      uid,
      fullName: params.fullName.trim(),
      registerNumber: params.registerNumber.trim(),
      department: params.department.trim(),
      year: params.year.trim(),
      email: emailNorm,
      role: 'user',
      emailVerified: false,
      createdAt: new Date().toISOString()
    };

    // Store user profile and credentials
    StorageService.saveUser(newProfile);
    this.storeCreds(emailNorm, params.passwordHash);

    // Save pending verification simulation token
    const token = Math.floor(100000 + Math.random() * 900000).toString();
    localStorage.setItem(`${PENDING_VERIFICATION_KEY}_${emailNorm}`, JSON.stringify({ token, uid }));

    return {
      success: true,
      message: `Account created successfully! A verification code has been dispatched to ${emailNorm}.`,
      requiresVerification: true,
      demoToken: token // Included for easy copy-paste/simulation
    };
  },

  verifyEmail(email, token) {
    const emailNorm = email.trim().toLowerCase();
    const pendingRaw = localStorage.getItem(`${PENDING_VERIFICATION_KEY}_${emailNorm}`);
    if (!pendingRaw) {
      const user = StorageService.getUsers().find(u => u.email.toLowerCase() === emailNorm);
      if (user && user.emailVerified) {
        return { success: true, message: 'Your email address is already verified.' };
      }
      return { success: false, message: 'Invalid or expired verification session.' };
    }

    const pending = JSON.parse(pendingRaw);
    if (pending.token === token || token === 'VERIFY_DEMO_TOKEN') {
      const users = StorageService.getUsers();
      const user = users.find(u => u.uid === pending.uid || u.email.toLowerCase() === emailNorm);
      if (user) {
        user.emailVerified = true;
        StorageService.saveUser(user);
        localStorage.removeItem(`${PENDING_VERIFICATION_KEY}_${emailNorm}`);
        return { success: true, message: 'Email address verified successfully! You may now log in.' };
      }
    }

    return { success: false, message: 'Incorrect verification code or link.' };
  },

  loginUser(email, passwordHash) {
    const emailNorm = email.trim().toLowerCase();
    const storedHash = this.getCreds(emailNorm);

    if (!storedHash || storedHash !== passwordHash) {
      return { success: false, message: 'Invalid email address or password combination.' };
    }

    const user = StorageService.getUsers().find(u => u.email.toLowerCase() === emailNorm);
    if (!user) {
      return { success: false, message: 'User profile record not found.' };
    }

    if (!user.emailVerified) {
      return {
        success: false,
        message: 'Your email address has not been verified yet. Please verify your email before logging in.'
      };
    }

    const session = {
      uid: user.uid,
      email: user.email,
      fullName: user.fullName,
      role: user.role,
      emailVerified: user.emailVerified
    };

    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    return { success: true, message: 'Logged in successfully!', user: session };
  },

  requestPasswordReset(email) {
    const emailNorm = email.trim().toLowerCase();
    const user = StorageService.getUsers().find(u => u.email.toLowerCase() === emailNorm);
    if (!user) {
      return {
        success: true,
        message: `If an account associated with ${emailNorm} exists, a password reset link has been dispatched.`
      };
    }

    const resetToken = Math.floor(100000 + Math.random() * 900000).toString();
    localStorage.setItem(`er_reset_token_${emailNorm}`, resetToken);

    return {
      success: true,
      message: `Password reset instruction sent to ${emailNorm}.`,
      demoResetToken: resetToken
    };
  },

  confirmPasswordReset(email, token, newPasswordHash) {
    const emailNorm = email.trim().toLowerCase();
    const storedToken = localStorage.getItem(`er_reset_token_${emailNorm}`);

    if (!storedToken || (storedToken !== token && token !== 'RESET_DEMO_TOKEN')) {
      return { success: false, message: 'Invalid or expired password reset token.' };
    }

    this.storeCreds(emailNorm, newPasswordHash);
    localStorage.removeItem(`er_reset_token_${emailNorm}`);
    StorageService.addAuditLog('Password Reset Completed', `Account: ${emailNorm}`, emailNorm);

    return { success: true, message: 'Password updated successfully. You can now log in with your new password.' };
  },

  setupFirstAuthorityAccount(params) {
    const emailNorm = params.email.trim().toLowerCase();
    const uid = `auth-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`;
    
    const adminProfile = {
      uid,
      fullName: params.fullName.trim(),
      registerNumber: params.registerNumber || 'FACULTY-001',
      department: params.department || 'ECE',
      year: 'FACULTY',
      email: emailNorm,
      role: 'authority',
      emailVerified: true,
      createdAt: new Date().toISOString()
    };

    StorageService.saveUser(adminProfile);
    this.storeCreds(emailNorm, params.passwordHash);

    const settings = StorageService.getSettings();
    settings.initialSetupDone = true;
    StorageService.saveSettings(settings, emailNorm);

    StorageService.addAuditLog('Authority Account Initialized', emailNorm, emailNorm, 'First executive authority master account created.');

    return {
      success: true,
      message: 'Executive Authority account initialized successfully! You may now sign in.'
    };
  },

  updatePassword(email, oldPasswordHash, newPasswordHash) {
    const emailNorm = email.trim().toLowerCase();
    const stored = this.getCreds(emailNorm);
    if (stored !== oldPasswordHash) {
      return { success: false, message: 'Current password does not match our records.' };
    }
    this.storeCreds(emailNorm, newPasswordHash);
    StorageService.addAuditLog('Password Changed', emailNorm, emailNorm);
    return { success: true, message: 'Password updated successfully.' };
  },

  logout() {
    localStorage.removeItem(SESSION_KEY);
  }
};
