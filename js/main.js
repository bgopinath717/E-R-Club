/**
 * Embedded & Robotics Club Portal - Shared Frontend Controller
 * SRM IST Ramapuram Campus - Department of ECE
 */

// Initialize Navbar and Session on page load
document.addEventListener('DOMContentLoaded', () => {
  StorageService.initStorage();
  if (typeof RealtimeService !== 'undefined') {
    RealtimeService.init();
  }
  updateNavbarAuth();
  setupMobileNav();
  highlightActiveNav();
});

// Update Navbar based on authentication session
function updateNavbarAuth() {
  const user = AuthService.getCurrentUser();
  const authContainer = document.getElementById('navbar-auth-actions');
  const mobileAuthContainer = document.getElementById('mobile-auth-actions');

  if (authContainer) {
    if (user) {
      if (user.role === 'authority') {
        authContainer.innerHTML = `
          <a href="authority-dashboard.html" class="btn btn-primary-dark btn-sm">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-sky"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/></svg>
            <span>Authority Portal</span>
          </a>
          <button onclick="handleLogout()" class="btn btn-secondary btn-sm" title="Log out" style="padding: 0.45rem;">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>
          </button>
        `;
      } else {
        authContainer.innerHTML = `
          <a href="my-account.html" class="btn btn-primary btn-sm">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            <span>My Account</span>
          </a>
          <button onclick="handleLogout()" class="btn btn-secondary btn-sm" title="Log out" style="padding: 0.45rem;">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>
          </button>
        `;
      }
    } else {
      authContainer.innerHTML = `
        <button onclick="openUserAuthModal('login')" class="btn btn-secondary btn-sm">Login</button>
        <button onclick="openUserAuthModal('signup')" class="btn btn-primary btn-sm">Sign Up</button>
      `;
    }
  }

  if (mobileAuthContainer) {
    if (user) {
      if (user.role === 'authority') {
        mobileAuthContainer.innerHTML = `
          <a href="authority-dashboard.html" class="btn btn-primary-dark" style="width: 100%;">
            <span>Authority Portal</span>
          </a>
          <button onclick="handleLogout()" class="btn btn-secondary btn-sm" style="width: 100%;">Log Out</button>
        `;
      } else {
        mobileAuthContainer.innerHTML = `
          <a href="my-account.html" class="btn btn-primary" style="width: 100%;">
            <span>My Account (${user.fullName.split(' ')[0]})</span>
          </a>
          <button onclick="handleLogout()" class="btn btn-secondary btn-sm" style="width: 100%;">Log Out</button>
        `;
      }
    } else {
      mobileAuthContainer.innerHTML = `
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem;">
          <button onclick="openUserAuthModal('login')" class="btn btn-secondary">Login</button>
          <button onclick="openUserAuthModal('signup')" class="btn btn-primary">Sign Up</button>
        </div>
      `;
    }
  }
}

// Mobile Menu Toggle
function setupMobileNav() {
  const toggleBtn = document.getElementById('mobile-nav-toggle');
  const drawer = document.getElementById('mobile-nav-drawer');
  if (toggleBtn && drawer) {
    toggleBtn.addEventListener('click', () => {
      drawer.classList.toggle('open');
    });
  }
}

// Highlight Current Active Page Link
function highlightActiveNav() {
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const links = document.querySelectorAll('.nav-link-btn');
  links.forEach(link => {
    const href = link.getAttribute('href');
    if (href && href.includes(currentPath)) {
      link.classList.add('active');
    }
  });
}

// Logout Handler
function handleLogout() {
  AuthService.logout();
  showToast('Logged out successfully', 'info');
  setTimeout(() => {
    window.location.href = 'home.html';
  }, 300);
}

// --- Toast System ---
function showToast(message, type = 'success') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast-item ${type}`;
  toast.innerHTML = `
    <span>${message}</span>
    <button onclick="this.parentElement.remove()" style="color: #FFFFFF; opacity: 0.7; cursor: pointer; background: none; border: none;">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
    </button>
  `;

  container.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 4000);
}

// --- Confirmation Modal ---
function showConfirm(title, message, onConfirmCallback) {
  let overlay = document.getElementById('confirm-modal-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'confirm-modal-overlay';
    overlay.className = 'modal-overlay';
    document.body.appendChild(overlay);
  }

  overlay.innerHTML = `
    <div class="modal-box">
      <div class="modal-header">
        <h3 style="font-size: 1.25rem; font-weight: 900; text-transform: uppercase;">${title}</h3>
        <button onclick="closeConfirmModal()" class="btn btn-secondary btn-sm" style="padding: 0.25rem;">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
        </button>
      </div>
      <div class="modal-body">
        <p style="font-size: 0.95rem; color: var(--color-text-muted); line-height: 1.6;">${message}</p>
      </div>
      <div class="modal-footer">
        <button onclick="closeConfirmModal()" class="btn btn-secondary">Cancel</button>
        <button id="confirm-action-btn" class="btn btn-danger">Confirm</button>
      </div>
    </div>
  `;

  document.getElementById('confirm-action-btn').onclick = () => {
    closeConfirmModal();
    onConfirmCallback();
  };

  overlay.classList.add('active');
}

function closeConfirmModal() {
  const overlay = document.getElementById('confirm-modal-overlay');
  if (overlay) overlay.classList.remove('active');
}

// --- User Auth Modal ---
function openUserAuthModal(mode = 'login') {
  let overlay = document.getElementById('auth-modal-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'auth-modal-overlay';
    overlay.className = 'modal-overlay';
    document.body.appendChild(overlay);
  }

  renderUserAuthModalContent(mode);
  overlay.classList.add('active');
}

function closeAuthModal() {
  const overlay = document.getElementById('auth-modal-overlay');
  if (overlay) overlay.classList.remove('active');
}

function renderUserAuthModalContent(mode) {
  const overlay = document.getElementById('auth-modal-overlay');
  if (!overlay) return;

  let formHtml = '';

  if (mode === 'login') {
    formHtml = `
      <form onsubmit="handleUserLogin(event)" style="display: flex; flex-direction: column; gap: 1rem;">
        <div class="form-group">
          <label class="form-label">Registered Email</label>
          <input type="email" id="user-login-email" class="form-input" placeholder="student@srmist.edu.in" required>
        </div>
        <div class="form-group">
          <label class="form-label">Password</label>
          <input type="password" id="user-login-password" class="form-input" placeholder="••••••••" required>
        </div>
        <div id="auth-error-msg" style="color: var(--color-danger); font-size: 0.75rem; font-weight: 700;"></div>
        <button type="submit" class="btn btn-primary btn-lg" style="width: 100%;">Sign In</button>
        <div style="display: flex; justify-content: space-between; font-size: 0.75rem; font-weight: 700; color: var(--color-primary); margin-top: 0.5rem;">
          <button type="button" onclick="renderUserAuthModalContent('forgot')">Forgot Password?</button>
          <button type="button" onclick="renderUserAuthModalContent('signup')">Create Account</button>
        </div>
      </form>
    `;
  } else if (mode === 'signup') {
    formHtml = `
      <form onsubmit="handleUserSignUp(event)" style="display: flex; flex-direction: column; gap: 1rem;">
        <div class="form-group">
          <label class="form-label">Full Legal Name</label>
          <input type="text" id="user-signup-name" class="form-input" placeholder="Saleinatrani" required>
        </div>
        <div class="form-row form-row-2">
          <div class="form-group">
            <label class="form-label">Register Number</label>
            <input type="text" id="user-signup-reg" class="form-input" placeholder="RA2311004010..." required>
          </div>
          <div class="form-group">
            <label class="form-label">Department</label>
            <select id="user-signup-dept" class="form-select">
              <option value="ECE">ECE</option>
              <option value="CSE">CSE</option>
              <option value="IT">IT</option>
              <option value="Mechanical">Mechanical</option>
              <option value="Mechatronics">Mechatronics</option>
            </select>
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Year of Study</label>
          <select id="user-signup-year" class="form-select">
            <option value="1st Year">1st Year</option>
            <option value="2nd Year">2nd Year</option>
            <option value="3rd Year">3rd Year</option>
            <option value="Final Year">Final Year</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Email Address</label>
          <input type="email" id="user-signup-email" class="form-input" placeholder="student@srmist.edu.in" required>
        </div>
        <div class="form-row form-row-2">
          <div class="form-group">
            <label class="form-label">Password</label>
            <input type="password" id="user-signup-pass" class="form-input" placeholder="••••••••" required>
          </div>
          <div class="form-group">
            <label class="form-label">Confirm Password</label>
            <input type="password" id="user-signup-pass-confirm" class="form-input" placeholder="••••••••" required>
          </div>
        </div>
        <div id="auth-error-msg" style="color: var(--color-danger); font-size: 0.75rem; font-weight: 700;"></div>
        <button type="submit" class="btn btn-primary btn-lg" style="width: 100%;">Complete Registration</button>
        <div style="text-align: center; font-size: 0.75rem; font-weight: 700; color: var(--color-primary); margin-top: 0.5rem;">
          <button type="button" onclick="renderUserAuthModalContent('login')">Already have an account? Sign In</button>
        </div>
      </form>
    `;
  } else if (mode === 'verify') {
    formHtml = `
      <form onsubmit="handleUserVerify(event)" style="display: flex; flex-direction: column; gap: 1rem;">
        <div style="padding: 1rem; background-color: var(--color-light-bg); border-radius: var(--radius-md); font-size: 0.85rem; color: var(--color-primary-dark); line-height: 1.5;">
          A verification code has been dispatched. Enter the code below to activate your member access.
        </div>
        <div class="form-group">
          <label class="form-label">Registered Email</label>
          <input type="email" id="user-verify-email" class="form-input" required>
        </div>
        <div class="form-group">
          <label class="form-label">Verification Code (Token)</label>
          <input type="text" id="user-verify-token" class="form-input" placeholder="e.g. 123456 or VERIFY_DEMO_TOKEN" required>
        </div>
        <div id="auth-error-msg" style="color: var(--color-danger); font-size: 0.75rem; font-weight: 700;"></div>
        <button type="submit" class="btn btn-primary btn-lg" style="width: 100%;">Verify &amp; Activate Account</button>
        <div style="text-align: center; font-size: 0.75rem; font-weight: 700; color: var(--color-primary); margin-top: 0.5rem;">
          <button type="button" onclick="renderUserAuthModalContent('login')">Return to Sign In</button>
        </div>
      </form>
    `;
  } else if (mode === 'forgot') {
    formHtml = `
      <form onsubmit="handleUserForgot(event)" style="display: flex; flex-direction: column; gap: 1rem;">
        <div class="form-group">
          <label class="form-label">Registered Email</label>
          <input type="email" id="user-forgot-email" class="form-input" placeholder="student@srmist.edu.in" required>
        </div>
        <div id="auth-error-msg" style="color: var(--color-danger); font-size: 0.75rem; font-weight: 700;"></div>
        <button type="submit" class="btn btn-primary btn-lg" style="width: 100%;">Send Reset Instruction</button>
        <div style="text-align: center; font-size: 0.75rem; font-weight: 700; color: var(--color-primary); margin-top: 0.5rem;">
          <button type="button" onclick="renderUserAuthModalContent('login')">Return to Sign In</button>
        </div>
      </form>
    `;
  }

  overlay.innerHTML = `
    <div class="modal-box">
      <div class="modal-header">
        <h3 style="font-size: 1.15rem; font-weight: 900; text-transform: uppercase;">
          ${mode === 'login' ? 'Student Sign In' : mode === 'signup' ? 'Member Registration' : mode === 'verify' ? 'Email Verification' : 'Password Recovery'}
        </h3>
        <button onclick="closeAuthModal()" class="btn btn-secondary btn-sm" style="padding: 0.25rem;">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
        </button>
      </div>
      <div class="modal-body">
        ${formHtml}
      </div>
    </div>
  `;
}

function handleUserLogin(e) {
  e.preventDefault();
  const email = document.getElementById('user-login-email').value;
  const pass = document.getElementById('user-login-password').value;
  const res = AuthService.loginUser(email, pass);

  if (res.success && res.user) {
    closeAuthModal();
    showToast(`Welcome back, ${res.user.fullName}!`);
    setTimeout(() => {
      window.location.href = 'my-account.html';
    }, 400);
  } else {
    document.getElementById('auth-error-msg').innerText = res.message;
  }
}

function handleUserSignUp(e) {
  e.preventDefault();
  const fullName = document.getElementById('user-signup-name').value;
  const registerNumber = document.getElementById('user-signup-reg').value;
  const department = document.getElementById('user-signup-dept').value;
  const year = document.getElementById('user-signup-year').value;
  const email = document.getElementById('user-signup-email').value;
  const pass = document.getElementById('user-signup-pass').value;
  const passConfirm = document.getElementById('user-signup-pass-confirm').value;

  if (pass !== passConfirm) {
    document.getElementById('auth-error-msg').innerText = 'Passwords do not match.';
    return;
  }

  const res = AuthService.signUpUser({
    fullName, registerNumber, department, year, email, passwordHash: pass
  });

  if (res.success) {
    renderUserAuthModalContent('verify');
    document.getElementById('user-verify-email').value = email;
    if (res.demoToken) {
      document.getElementById('user-verify-token').value = res.demoToken;
    }
    showToast(res.message);
  } else {
    document.getElementById('auth-error-msg').innerText = res.message;
  }
}

function handleUserVerify(e) {
  e.preventDefault();
  const email = document.getElementById('user-verify-email').value;
  const token = document.getElementById('user-verify-token').value;
  const res = AuthService.verifyEmail(email, token);

  if (res.success) {
    showToast(res.message);
    renderUserAuthModalContent('login');
    document.getElementById('user-login-email').value = email;
  } else {
    document.getElementById('auth-error-msg').innerText = res.message;
  }
}

function handleUserForgot(e) {
  e.preventDefault();
  const email = document.getElementById('user-forgot-email').value;
  const res = AuthService.requestPasswordReset(email);
  showToast(res.message, 'info');
  renderUserAuthModalContent('login');
}

// --- Authority PIN Auth Modal ---
function openAuthorityAuthModal() {
  let overlay = document.getElementById('auth-modal-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'auth-modal-overlay';
    overlay.className = 'modal-overlay';
    document.body.appendChild(overlay);
  }

  overlay.innerHTML = `
    <div class="modal-box" style="max-width: 420px;">
      <div class="modal-header">
        <div style="display: flex; align-items: center; gap: 0.5rem;">
          <span class="badge badge-accent">EXECUTIVE ACCESS</span>
          <h3 style="font-size: 1.1rem; font-weight: 900; text-transform: uppercase;">Authority Login</h3>
        </div>
        <button onclick="closeAuthModal()" class="btn btn-secondary btn-sm" style="padding: 0.25rem;">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
        </button>
      </div>
      <div class="modal-body" style="padding-top: 1.5rem;">
        <form onsubmit="handleAuthorityPinSubmit(event)" style="display: flex; flex-direction: column; gap: 1.25rem; text-align: center;">
          <div style="width: 3.5rem; height: 3.5rem; margin: 0 auto; background-color: rgba(37, 99, 235, 0.1); border: 2px solid var(--color-primary-hover); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: var(--color-primary-hover);">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
          </div>
          <div>
            <h4 style="font-size: 1.15rem; font-weight: 900; text-transform: uppercase;">Enter Authority PIN</h4>
            <p style="font-size: 0.8rem; color: var(--color-text-muted); margin-top: 0.25rem;">
              Enter your 4-digit security PIN number to access the Authority Control Center.
            </p>
          </div>
          <div class="form-group" style="max-width: 220px; margin: 0 auto; width: 100%;">
            <input type="password" id="auth-security-pin" class="form-input" maxlength="4" placeholder="• • • •" style="font-size: 1.8rem; text-align: center; letter-spacing: 0.4em; font-family: var(--font-mono); font-weight: 900; padding: 0.6rem;" autofocus required>
          </div>
          <div id="auth-pin-error" style="color: var(--color-danger); font-size: 0.75rem; font-weight: 800; min-height: 1.2rem;"></div>
          <button type="submit" class="btn btn-accent btn-lg" style="width: 100%; justify-content: center;">
            <span>UNLOCK GOVERNANCE DASHBOARD</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </button>
          <div style="font-size: 0.65rem; font-weight: 700; color: var(--color-text-dim);">
            SRM IST Ramapuram • Department of ECE
          </div>
        </form>
      </div>
    </div>
  `;

  overlay.classList.add('active');
  setTimeout(() => {
    const pinInput = document.getElementById('auth-security-pin');
    if (pinInput) pinInput.focus();
  }, 100);
}

function handleAuthorityPinSubmit(e) {
  e.preventDefault();
  const pinInput = document.getElementById('auth-security-pin');
  const errorEl = document.getElementById('auth-pin-error');
  const pin = pinInput ? pinInput.value : '';

  const res = AuthService.verifyAuthorityPin(pin);

  if (res.success) {
    closeAuthModal();
    showToast('Executive Authority PIN verified successfully!');
    setTimeout(() => {
      window.location.href = 'authority-dashboard.html';
    }, 300);
  } else {
    if (errorEl) errorEl.innerText = res.message;
    if (pinInput) {
      pinInput.value = '';
      pinInput.focus();
    }
  }
}

// Global XSS Sanitization Helper
function escapeHtml(str) {
  if (typeof str !== 'string') return str || '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
