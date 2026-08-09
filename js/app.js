/**
 * Embedded & Robotics Club Portal - Master Application Controller
 * SRM IST Ramapuram Campus - Department of ECE
 */

// Global SVG Icons Generator
function getIcon(name, extraClass = '') {
  const cls = `icon ${extraClass}`.trim();
  const icons = {
    'building': `<svg class="${cls}" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="20" x="4" y="2" rx="2" ry="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M8 10h.01"/><path d="M16 10h.01"/><path d="M8 14h.01"/><path d="M16 14h.01"/></svg>`,
    'cpu': `<svg class="${cls}" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/></svg>`,
    'user': `<svg class="${cls}" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
    'shield': `<svg class="${cls}" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/></svg>`,
    'arrow-right': `<svg class="${cls}" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
    'arrow-left': `<svg class="${cls}" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>`,
    'arrow-up-right': `<svg class="${cls}" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>`,
    'calendar': `<svg class="${cls}" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/></svg>`,
    'clock': `<svg class="${cls}" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    'map-pin': `<svg class="${cls}" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg>`,
    'lock': `<svg class="${cls}" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
    'unlock': `<svg class="${cls}" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/></svg>`,
    'check-circle': `<svg class="${cls}" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/></svg>`,
    'alert-circle': `<svg class="${cls}" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>`,
    'info': `<svg class="${cls}" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>`,
    'sparkles': `<svg class="${cls}" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/></svg>`,
    'target': `<svg class="${cls}" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>`,
    'flag': `<svg class="${cls}" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" x2="4" y1="22" y2="15"/></svg>`,
    'award': `<svg class="${cls}" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>`,
    'layers': `<svg class="${cls}" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.9a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/></svg>`,
    'mail': `<svg class="${cls}" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
    'phone': `<svg class="${cls}" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
    'instagram': `<svg class="${cls}" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>`,
    'message-circle': `<svg class="${cls}" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>`,
    'logout': `<svg class="${cls}" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>`,
    'edit': `<svg class="${cls}" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/></svg>`,
    'trash': `<svg class="${cls}" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>`,
    'plus': `<svg class="${cls}" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>`,
    'x': `<svg class="${cls}" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
    'menu': `<svg class="${cls}" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>`,
    'layout-dashboard': `<svg class="${cls}" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/></svg>`,
    'history': `<svg class="${cls}" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/></svg>`,
    'key': `<svg class="${cls}" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/></svg>`,
    'image': `<svg class="${cls}" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>`,
    'book-open': `<svg class="${cls}" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`
  };
  return icons[name] || '';
}

// Vector Logo SVG Emblem Generator
function getLogoHtml(size = 'md', showSubtitle = true) {
  const pixelSizes = { sm: 36, md: 48, lg: 64, xl: 96 };
  const s = pixelSizes[size] || 48;

  return `
    <div class="club-logo">
      <div class="club-logo-svg-wrap" style="width: ${s}px; height: ${s}px;">
        <svg width="${s}" height="${s}" viewBox="0 0 300 300" style="width: 100%; height: 100%;">
          <circle cx="150" cy="150" r="142" fill="#FFFFFF" stroke="#0B192C" stroke-width="8" />
          <circle cx="150" cy="150" r="126" fill="none" stroke="#2563EB" stroke-width="3" />
          <path id="circlePathTop_${size}" d="M 40,150 A 110,110 0 0,1 260,150" fill="none" />
          <text fill="#0B192C" font-size="17" font-weight="900" letter-spacing="3.2">
            <textPath href="#circlePathTop_${size}" startOffset="50%" text-anchor="middle">
              EMBEDDED &amp; ROBOTICS CLUB
            </textPath>
          </text>
          <path id="circlePathBottom_${size}" d="M 260,150 A 110,110 0 0,1 40,150" fill="none" />
          <text fill="#0B192C" font-size="14" font-weight="800" letter-spacing="2.8">
            <textPath href="#circlePathBottom_${size}" startOffset="50%" text-anchor="middle">
              INNOVATE  •  DESIGN  •  AUTOMATE
            </textPath>
          </text>
          <circle cx="38" cy="150" r="5" fill="#2563EB" />
          <circle cx="262" cy="150" r="5" fill="#2563EB" />
          <g transform="translate(132, 45)">
            <rect x="8" y="8" width="20" height="20" fill="#FFFFFF" stroke="#0B192C" stroke-width="2.5" />
            <rect x="12" y="12" width="12" height="12" fill="#2563EB" />
            <line x1="12" y1="8" x2="12" y2="2" stroke="#0B192C" stroke-width="2" />
            <line x1="18" y1="8" x2="18" y2="0" stroke="#0B192C" stroke-width="2" />
            <line x1="24" y1="8" x2="24" y2="2" stroke="#0B192C" stroke-width="2" />
            <circle cx="12" cy="1" r="2" fill="#2563EB" />
            <circle cx="18" cy="-1" r="2" fill="#2563EB" />
            <circle cx="24" cy="1" r="2" fill="#2563EB" />
            <path d="M 8,14 L -8,14 L -14,8" fill="none" stroke="#2563EB" stroke-width="2" />
            <circle cx="-14" cy="8" r="2.5" fill="#2563EB" />
            <path d="M 8,22 L -8,22 L -14,28" fill="none" stroke="#2563EB" stroke-width="2" />
            <circle cx="-14" cy="28" r="2.5" fill="#2563EB" />
            <path d="M 28,14 L 44,14 L 50,8" fill="none" stroke="#2563EB" stroke-width="2" />
            <circle cx="50" cy="8" r="2.5" fill="#2563EB" />
            <path d="M 28,22 L 44,22 L 50,28" fill="none" stroke="#2563EB" stroke-width="2" />
            <circle cx="50" cy="28" r="2.5" fill="#2563EB" />
            <line x1="12" y1="28" x2="12" y2="34" stroke="#0B192C" stroke-width="2" />
            <line x1="18" y1="28" x2="18" y2="36" stroke="#0B192C" stroke-width="2" />
            <line x1="24" y1="28" x2="24" y2="34" stroke="#0B192C" stroke-width="2" />
            <circle cx="12" cy="35" r="2" fill="#2563EB" />
            <circle cx="18" cy="37" r="2" fill="#2563EB" />
            <circle cx="24" cy="35" r="2" fill="#2563EB" />
          </g>
          <text x="150" y="152" text-anchor="middle" font-size="62" font-weight="900" font-family="sans-serif">
            <tspan fill="#0B192C">E</tspan>
            <tspan fill="#0B192C" font-size="52">&amp;</tspan>
            <tspan fill="#2563EB">R</tspan>
          </text>
          <line x1="70" y1="172" x2="125" y2="172" stroke="#0B192C" stroke-width="1.5" />
          <circle cx="150" cy="172" r="3" fill="#2563EB" />
          <line x1="175" y1="172" x2="230" y2="172" stroke="#0B192C" stroke-width="1.5" />
          <text x="150" y="190" text-anchor="middle" fill="#0B192C" font-size="12" font-weight="800" letter-spacing="2">
            SRM RAMAPURAM
          </text>
          <g transform="translate(132, 196)">
            <rect x="8" y="24" width="20" height="4" fill="#0B192C" />
            <path d="M 12,24 L 14,14 L 22,8 L 24,14 L 18,24" fill="#0B192C" />
            <circle cx="14" cy="14" r="2.5" fill="#2563EB" />
            <circle cx="22" cy="8" r="2.5" fill="#2563EB" />
            <path d="M 22,8 L 26,4 M 22,8 L 26,12" stroke="#0B192C" stroke-width="2" stroke-linecap="round" />
          </g>
        </svg>
      </div>
      ${showSubtitle ? `
        <div class="club-logo-text">
          <div class="club-logo-title">EMBEDDED &amp; ROBOTICS</div>
          <div class="club-logo-subtitle">SRM IST • RAMAPURAM CAMPUS</div>
        </div>
      ` : ''}
    </div>
  `;
}

// Master App State
const AppState = {
  currentView: 'entry', // 'entry', 'home', 'vision-mission', 'roadmap', 'team-details', 'my-account', 'authority-dashboard'
  viewParam: null,
  currentUser: null,
  activeDashboardTab: 'dashboard',
  mobileMenuOpen: false
};

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
  StorageService.initStorage();
  AppState.currentUser = AuthService.getCurrentUser();

  // Listen to hash changes for deep linking
  window.addEventListener('hashchange', handleHashChange);
  
  // Set initial view from hash if present
  if (window.location.hash) {
    handleHashChange();
  } else {
    renderApp();
  }
});

function handleHashChange() {
  const hash = window.location.hash.replace('#', '');
  if (!hash) {
    AppState.currentView = 'entry';
  } else if (hash.startsWith('team/')) {
    AppState.currentView = 'team-details';
    AppState.viewParam = hash.split('/')[1];
  } else {
    AppState.currentView = hash;
  }
  renderApp();
}

function navigateTo(view, param = null) {
  if (view === 'authority-dashboard' && (!AppState.currentUser || AppState.currentUser.role !== 'authority')) {
    openAuthorityAuthModal();
    return;
  }

  if (view === 'my-account' && !AppState.currentUser) {
    openUserAuthModal('login');
    return;
  }

  AppState.currentView = view;
  AppState.viewParam = param;
  AppState.mobileMenuOpen = false;

  if (view === 'team-details' && param) {
    window.location.hash = `team/${param}`;
  } else if (view === 'entry') {
    window.location.hash = '';
  } else {
    window.location.hash = view;
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
  renderApp();
}

function logout() {
  AuthService.logout();
  AppState.currentUser = null;
  showToast('Logged out successfully', 'info');
  navigateTo('home');
}

// --- Main App Render Cycle ---
function renderApp() {
  const appContainer = document.getElementById('app');
  if (!appContainer) return;

  if (AppState.currentView === 'entry') {
    appContainer.innerHTML = renderEntryView();
    return;
  }

  const isAuthorityDashboard = AppState.currentView === 'authority-dashboard';

  let mainHtml = '';
  switch (AppState.currentView) {
    case 'home':
      mainHtml = renderHomeView();
      break;
    case 'vision-mission':
      mainHtml = renderVisionMissionView();
      break;
    case 'roadmap':
      mainHtml = renderRoadmapView();
      break;
    case 'team-details':
      mainHtml = renderTeamDetailsView(AppState.viewParam);
      break;
    case 'my-account':
      mainHtml = renderMemberDashboardView();
      break;
    case 'authority-dashboard':
      mainHtml = renderAuthorityDashboardView();
      break;
    default:
      mainHtml = renderHomeView();
      break;
  }

  appContainer.innerHTML = `
    ${!isAuthorityDashboard ? renderNavbar() : ''}
    <main style="flex: 1;">
      ${mainHtml}
    </main>
    ${!isAuthorityDashboard ? renderFooter() : ''}
  `;
}

// --- 1. ENTRY VIEW ---
function renderEntryView() {
  return `
    <div class="entry-view">
      <header class="entry-header">
        <div style="display: flex; align-items: center; gap: 0.5rem; color: var(--color-accent-dark); font-size: 0.7rem; font-weight: 800; letter-spacing: 0.2em; text-transform: uppercase;">
          ${getIcon('building')}
          <span>SRM IST RAMAPURAM</span>
        </div>
        <div style="text-align: center;">
          <div style="font-size: 0.75rem; font-weight: 900; letter-spacing: 0.2em; text-transform: uppercase; color: var(--color-primary-dark);">DEPARTMENT OF ELECTRONICS &amp; COMMUNICATION ENGINEERING</div>
          <div style="font-size: 0.65rem; font-weight: 800; letter-spacing: 0.15em; text-transform: uppercase; color: var(--color-accent-dark);">Official Technical Organization Portal</div>
        </div>
        <div style="text-align: right; display: none;" class="md-block">
          <div style="font-size: 0.65rem; font-weight: 800; letter-spacing: 0.2em; color: var(--color-primary);">ACADEMIC YEAR 2026</div>
          <div style="font-size: 0.65rem; font-weight: 900; letter-spacing: 0.2em; color: var(--color-primary-hover);">PORTAL GATEWAY</div>
        </div>
      </header>

      <div class="entry-hero">
        <div style="display: flex; justify-content: center; margin-bottom: 0.5rem;">
          ${getLogoHtml('xl', false)}
        </div>

        <div style="margin: 0.5rem auto;">
          <span class="badge badge-light">SRM IST • RAMAPURAM CAMPUS</span>
        </div>

        <h1 class="entry-title-h1">
          EMBEDDED &amp; ROBOTICS <br>
          <span style="color: var(--color-primary-hover);">CLUB PORTAL</span>
        </h1>

        <div style="font-size: 0.75rem; font-weight: 800; letter-spacing: 0.25em; text-transform: uppercase; color: var(--color-accent-dark); margin-bottom: 1rem;">
          INNOVATE • DESIGN • AUTOMATE
        </div>

        <p style="max-width: 580px; margin: 0 auto; font-size: 1rem; color: var(--color-text-muted); line-height: 1.6;">
          The official student technical organization portal for Embedded Systems, Robotics, IoT, and Mechatronics at SRM Institute of Science and Technology. Select your gateway pathway below.
        </p>

        <div class="entry-cards-grid">
          <!-- Student Card -->
          <div class="entry-card entry-card-user">
            <div>
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
                <span class="badge badge-light">PORTAL 01 / PUBLIC &amp; STUDENT</span>
                <span style="color: var(--color-accent-dark);">${getIcon('user')}</span>
              </div>
              <h3 style="font-size: 1.5rem; font-weight: 900; text-transform: uppercase;">Student &amp; Member Portal</h3>
              <p style="font-size: 0.85rem; color: var(--color-text-muted); margin-top: 0.5rem; line-height: 1.5;">
                Access vision &amp; mission, explore Wednesday hands-on session roadmaps, register for upcoming events, and view team rosters.
              </p>
            </div>
            <button onclick="navigateTo('home')" class="btn btn-primary" style="width: 100%; justify-content: space-between;">
              <span>ENTER PUBLIC PORTAL</span>
              ${getIcon('arrow-right')}
            </button>
          </div>

          <!-- Authority Card -->
          <div class="entry-card entry-card-auth">
            <div>
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
                <span class="badge badge-accent">PORTAL 02 / EXECUTIVE GOVERNANCE</span>
                <span style="color: var(--color-accent);">${getIcon('shield')}</span>
              </div>
              <h3 style="font-size: 1.5rem; font-weight: 900; text-transform: uppercase; color: #FFFFFF;">Authority Portal</h3>
              <p style="font-size: 0.85rem; color: var(--color-text-light); margin-top: 0.5rem; line-height: 1.5;">
                Faculty and executive board dashboard to schedule Wednesday activities, unlock sessions, manage division rosters, and review audit history.
              </p>
            </div>
            <button onclick="openAuthorityAuthModal()" class="btn btn-accent" style="width: 100%; justify-content: space-between;">
              <span>ACCESS AUTHORITY PORTAL</span>
              ${getIcon('arrow-right')}
            </button>
          </div>
        </div>
      </div>

      <footer style="border-top: 1px solid var(--color-border-subtle); padding-top: 1rem; display: flex; justify-content: space-between; align-items: center; font-size: 0.65rem; font-weight: 800; letter-spacing: 0.2em; text-transform: uppercase; color: var(--color-text-dim);">
        <span>SRM IST RAMAPURAM CAMPUS • DEPARTMENT OF ECE</span>
        <span>&copy; 2026 EMBEDDED &amp; ROBOTICS CLUB</span>
      </footer>
    </div>
  `;
}

// --- 2. NAVBAR ---
function renderNavbar() {
  const isCurrent = (v) => AppState.currentView === v ? 'active' : '';
  const user = AppState.currentUser;

  return `
    <header class="navbar">
      <div class="inst-strip">
        <div class="inst-strip-left">
          ${getIcon('building')}
          <span>SRM INSTITUTE OF SCIENCE &amp; TECHNOLOGY • RAMAPURAM CAMPUS</span>
        </div>
        <div class="inst-strip-right">
          <span>DEPARTMENT OF ELECTRONICS &amp; COMMUNICATION ENGINEERING</span>
          <span>•</span>
          <span style="color: var(--color-accent);">OFFICIAL STUDENT ORGANIZATION PORTAL</span>
        </div>
      </div>

      <div class="container">
        <div class="navbar-inner">
          <div class="nav-brand-group">
            <button onclick="navigateTo('entry')" class="nav-back-entry-btn" title="Return to Portal Entry Selection">
              ${getIcon('arrow-left')}
            </button>
            <div onclick="navigateTo('home')" style="cursor: pointer;">
              ${getLogoHtml('sm', true)}
            </div>
          </div>

          <nav class="nav-links-desktop">
            <button onclick="navigateTo('home')" class="nav-link-btn ${isCurrent('home')}">Home</button>
            <button onclick="navigateTo('vision-mission')" class="nav-link-btn ${isCurrent('vision-mission')}">Vision &amp; Mission</button>
            <button onclick="navigateTo('roadmap')" class="nav-link-btn ${isCurrent('roadmap')}">Road Map</button>

            <div class="nav-actions-group">
              ${user ? `
                ${user.role === 'authority' ? `
                  <button onclick="navigateTo('authority-dashboard')" class="btn btn-primary-dark btn-sm">
                    ${getIcon('shield', 'text-sky')}
                    <span>Authority Portal</span>
                  </button>
                ` : `
                  <button onclick="navigateTo('my-account')" class="btn btn-primary btn-sm">
                    ${getIcon('user')}
                    <span>My Account</span>
                  </button>
                `}
                <button onclick="logout()" title="Log out" class="btn btn-secondary btn-sm" style="padding: 0.5rem;">
                  ${getIcon('logout')}
                </button>
              ` : `
                <button onclick="openUserAuthModal('login')" class="btn btn-secondary btn-sm">Login</button>
                <button onclick="openUserAuthModal('signup')" class="btn btn-primary btn-sm">Sign Up</button>
              `}
            </div>
          </nav>

          <button onclick="toggleMobileMenu()" class="mobile-nav-toggle">
            ${getIcon('menu')}
          </button>
        </div>
      </div>

      <!-- Mobile Drawer -->
      <div id="mobile-nav-drawer" class="mobile-nav-drawer ${AppState.mobileMenuOpen ? 'open' : ''}">
        <button onclick="navigateTo('home')" class="nav-link-btn ${isCurrent('home')}">Home</button>
        <button onclick="navigateTo('vision-mission')" class="nav-link-btn ${isCurrent('vision-mission')}">Vision &amp; Mission</button>
        <button onclick="navigateTo('roadmap')" class="nav-link-btn ${isCurrent('roadmap')}">Road Map</button>
        
        <div style="border-top: 1px solid var(--color-border-subtle); padding-top: 1rem; display: flex; flex-direction: column; gap: 0.75rem;">
          ${user ? `
            ${user.role === 'authority' ? `
              <button onclick="navigateTo('authority-dashboard')" class="btn btn-primary-dark" style="width: 100%;">
                ${getIcon('shield', 'text-sky')}
                <span>Authority Portal</span>
              </button>
            ` : `
              <button onclick="navigateTo('my-account')" class="btn btn-primary" style="width: 100%;">
                ${getIcon('user')}
                <span>My Account (${user.fullName.split(' ')[0]})</span>
              </button>
            `}
            <button onclick="logout()" class="btn btn-secondary btn-sm" style="width: 100%;">Log Out</button>
          ` : `
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem;">
              <button onclick="openUserAuthModal('login')" class="btn btn-secondary">Login</button>
              <button onclick="openUserAuthModal('signup')" class="btn btn-primary">Sign Up</button>
            </div>
          `}
          <button onclick="navigateTo('entry')" style="font-size: 0.65rem; font-weight: 800; letter-spacing: 0.15em; text-transform: uppercase; color: var(--color-primary); text-align: center; padding: 0.5rem;">
            Switch Portal Access Mode
          </button>
        </div>
      </div>
    </header>
  `;
}

function toggleMobileMenu() {
  AppState.mobileMenuOpen = !AppState.mobileMenuOpen;
  const drawer = document.getElementById('mobile-nav-drawer');
  if (drawer) {
    drawer.classList.toggle('open', AppState.mobileMenuOpen);
  }
}

// --- 3. HOME VIEW ---
function renderHomeView() {
  const leadership = StorageService.getLeadership();
  const teams = StorageService.getTeams();
  const visionMission = StorageService.getVisionMission();

  return `
    <!-- 1. Hero Section -->
    <section class="hero-section">
      <div class="container">
        <div class="hero-grid">
          
          <!-- Left Content -->
          <div class="hero-left">
            <div style="display: flex; flex-direction: column; gap: 1rem;">
              <div>
                <span class="badge badge-light">
                  ${getIcon('cpu')}
                  <span>OFFICIAL TECHNICAL ORGANIZATION • ACADEMIC YEAR 2026</span>
                </span>
              </div>

              <h1 class="hero-h1">
                Engineering the <br>
                <span style="color: var(--color-primary-hover);">Next Generation</span> of Hardware Intelligence.
              </h1>

              <div class="hero-motto">
                INNOVATE • DESIGN • AUTOMATE
              </div>

              <p class="hero-desc">
                An exploration into embedded systems, robotics, microcontrollers, and edge logic—where hands-on hardware development transforms conceptual ideas into physical reality.
              </p>
            </div>

            <!-- CTA Actions -->
            <div style="border-top: 1px solid var(--color-border-subtle); padding-top: 1.5rem; display: flex; flex-direction: column; gap: 1rem;">
              <div style="display: flex; flex-wrap: wrap; gap: 1rem;">
                <button onclick="openUserAuthModal('signup')" class="btn btn-primary btn-lg">
                  <span>REGISTER AS MEMBER</span>
                  ${getIcon('arrow-right')}
                </button>

                <button onclick="navigateTo('roadmap')" class="btn btn-secondary btn-lg">
                  ${getIcon('calendar', 'text-accent')}
                  <span>SESSION ROADMAP</span>
                </button>
              </div>

              <div style="display: flex; align-items: center; gap: 0.5rem; font-size: 0.65rem; font-weight: 800; letter-spacing: 0.15em; text-transform: uppercase; color: var(--color-text-dim);">
                <span style="width: 8px; height: 8px; border-radius: 50%; background-color: var(--color-primary-hover);"></span>
                <span>Official Wednesday Sessions • Released Weekly</span>
              </div>
            </div>
          </div>

          <!-- Right Column: Mascot Banner -->
          <div>
            <div class="mascot-card">
              <div class="mascot-img-wrap">
                <img src="assets/images/robot_mascot_1786262899587.jpg" alt="Robo Mascot - Got an idea? Let's build it!" class="mascot-img">
              </div>

              <div class="mascot-cta-bar">
                <div style="display: flex; flex-direction: column; gap: 0.15rem;">
                  <span style="font-size: 0.62rem; font-weight: 900; letter-spacing: 0.15em; text-transform: uppercase; color: var(--color-text-light); display: flex; align-items: center; gap: 0.35rem;">
                    ${getIcon('sparkles', 'text-sky')}
                    ROBOTICS &amp; AUTOMATION CLUB
                  </span>
                  <h4 style="font-size: 0.85rem; font-weight: 900; text-transform: uppercase; color: #FFFFFF;">
                    JOIN US • BE PART OF SOMETHING EXCITING
                  </h4>
                  <p style="font-size: 0.72rem; color: #EFF6FF; font-weight: 500;">
                    Participate, explore, and create together!
                  </p>
                </div>

                <button onclick="navigateTo('roadmap')" class="btn btn-outline-white btn-sm" style="background-color: #FFFFFF; color: var(--color-primary); flex-shrink: 0;">
                  <span>JOIN US</span>
                  ${getIcon('arrow-right')}
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- 2. Statement / Scope Section -->
    <section class="section-py">
      <div class="container">
        <div class="card-panel">
          <div style="display: grid; grid-template-columns: 1fr; gap: 2rem;">
            <div style="display: flex; flex-direction: column; gap: 1rem;">
              <span class="badge badge-light">STATEMENT 01 / SCOPE &amp; PURPOSE</span>
              <h2 style="font-size: 2rem; font-weight: 900; text-transform: uppercase;">
                Building Tomorrow's Hardware Innovators
              </h2>
              <p style="font-size: 1rem; color: var(--color-text-muted); line-height: 1.7;">
                ${visionMission.about}
              </p>

              <!-- Technical Domain Tags -->
              <div style="display: flex; flex-wrap: wrap; gap: 0.5rem; padding-top: 0.5rem;">
                ${['Embedded Systems', 'Robotics', 'Automation', 'IoT', 'Microcontrollers', 'Sensors', 'Embedded C++', 'Hardware PCB Design', 'AI Edge Logic']
                  .map(tag => `<span class="badge badge-light">${tag}</span>`).join('')}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. Leadership Roster Section -->
    <section class="section-py" style="background-color: var(--color-surface-subtle); border-top: 1px solid var(--color-border-subtle); border-bottom: 1px solid var(--color-border-subtle);">
      <div class="container">
        <div class="section-header">
          <span class="badge badge-light">EXECUTIVE BOARD</span>
          <h2 class="section-title">Leadership Roster</h2>
          <p style="font-size: 0.95rem; color: var(--color-text-muted); margin-top: 0.5rem;">
            Student leaders steering technical excellence and workshop coordination across SRM IST.
          </p>
        </div>

        <div class="roster-grid">
          ${leadership.map(leader => `
            <div class="leader-card">
              <img src="${leader.photoUrl}" alt="${leader.name}" class="leader-card-img">
              <div class="leader-card-body">
                <div>
                  <span class="badge badge-light">${leader.position}</span>
                  <h3 style="font-size: 1.35rem; font-weight: 900; text-transform: uppercase; margin-top: 0.5rem;">${leader.name}</h3>
                  <p style="font-size: 0.72rem; font-weight: 800; text-transform: uppercase; color: var(--color-accent-dark);">${leader.department}</p>
                </div>
                <p style="font-size: 0.8rem; color: var(--color-text-muted); line-height: 1.5;">${leader.bio}</p>
                <div style="border-top: 1px solid var(--color-border-subtle); padding-top: 0.75rem; font-size: 0.75rem; color: var(--color-text-dim); display: flex; flex-direction: column; gap: 0.35rem;">
                  <div><strong>Email:</strong> ${leader.email}</div>
                  <div><strong>Phone:</strong> ${leader.phone}</div>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- 4. Functional Divisions Section -->
    <section class="section-py">
      <div class="container">
        <div class="section-header">
          <span class="badge badge-light">OPERATIONAL WINGS</span>
          <h2 class="section-title">Functional Divisions</h2>
          <p style="font-size: 0.95rem; color: var(--color-text-muted); margin-top: 0.5rem;">
            Specialized squads managing microcontrollers, robotics arenas, public relations, and hardware funding.
          </p>
        </div>

        <div class="teams-grid">
          ${teams.map(team => `
            <div class="team-card">
              <div>
                <span class="badge badge-light">DIVISION 0${team.order}</span>
                <h3 style="font-size: 1.35rem; font-weight: 900; text-transform: uppercase; margin-top: 0.5rem; margin-bottom: 0.5rem;">${team.name}</h3>
                <p style="font-size: 0.85rem; color: var(--color-text-muted); line-height: 1.6;">${team.description}</p>
              </div>

              <button onclick="navigateTo('team-details', '${team.id}')" class="btn btn-secondary" style="width: 100%; justify-content: space-between;">
                <span>EXPLORE ROSTER &amp; SCOPE</span>
                ${getIcon('arrow-right')}
              </button>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}

// --- 4. VISION & MISSION VIEW ---
function renderVisionMissionView() {
  const data = StorageService.getVisionMission();

  return `
    <div class="container" style="padding-top: 2.5rem; padding-bottom: 3.5rem;">
      
      <!-- Institutional Charter Header -->
      <div class="section-header" style="max-width: 800px; margin: 0 auto 3rem;">
        <span class="badge badge-light">OFFICIAL CHARTER • SCOPE &amp; DIRECTIVES</span>
        <h1 class="section-title">VISION &amp; MISSION <br><span style="color: var(--color-primary-hover);">CHARTER</span></h1>
        <p style="font-size: 1rem; color: var(--color-text-muted); margin-top: 0.5rem;">
          Transforming engineering curiosity into practical embedded systems and robotic innovations.
        </p>
        <div style="margin-top: 1rem;">
          <span class="badge badge-dark" style="padding: 0.5rem 1.25rem; font-size: 0.75rem;">${data.motto}</span>
        </div>
      </div>

      <!-- Vision & Purpose Columns -->
      <div style="display: grid; grid-template-columns: 1fr; gap: 2rem; margin-bottom: 3rem;" class="md-grid-2">
        <div class="card-panel-dark">
          <div style="display: flex; align-items: center; gap: 0.5rem; color: var(--color-accent); font-size: 0.7rem; font-weight: 800; letter-spacing: 0.2em; text-transform: uppercase;">
            ${getIcon('target')}
            <span>01 / OUR VISION</span>
          </div>
          <h2 style="font-size: 1.75rem; font-weight: 900; text-transform: uppercase; color: #FFFFFF; margin: 0.75rem 0;">Empowering Engineering Excellence</h2>
          <p style="font-size: 1rem; line-height: 1.6; font-style: italic; border-left: 4px solid var(--color-accent); padding-left: 1rem; color: var(--color-text-light);">
            "${data.vision}"
          </p>
        </div>

        <div class="card-panel">
          <div style="display: flex; align-items: center; gap: 0.5rem; color: var(--color-accent-dark); font-size: 0.7rem; font-weight: 800; letter-spacing: 0.2em; text-transform: uppercase;">
            ${getIcon('flag')}
            <span>02 / CORE PURPOSE</span>
          </div>
          <h2 style="font-size: 1.75rem; font-weight: 900; text-transform: uppercase; color: var(--color-text-main); margin: 0.75rem 0;">Bridging Theory &amp; Industry Hardware</h2>
          <p style="font-size: 1rem; line-height: 1.6; color: var(--color-text-muted);">
            ${data.purpose}
          </p>
        </div>
      </div>

      <!-- Mission Directives -->
      <div class="card-panel" style="margin-bottom: 3rem;">
        <div style="border-bottom: 1px solid var(--color-border-subtle); padding-bottom: 1rem; margin-bottom: 1.5rem;">
          <span class="badge badge-light">03 / STRATEGIC DIRECTIVES</span>
          <h2 style="font-size: 1.75rem; font-weight: 900; text-transform: uppercase; margin-top: 0.5rem;">MISSION ESSAYS</h2>
        </div>

        <div style="display: grid; grid-template-columns: 1fr; gap: 1.25rem;" class="md-grid-3">
          ${data.mission.map((item, idx) => `
            <div style="padding: 1.25rem; border: 1px solid var(--color-border-light); background-color: rgba(239, 246, 255, 0.6); border-radius: var(--radius-md); display: flex; align-items: flex-start; gap: 1rem;">
              <div style="width: 1.75rem; height: 1.75rem; background-color: var(--color-primary); color: #FFFFFF; font-weight: 900; font-size: 0.75rem; display: flex; align-items: center; justify-content: center; border-radius: var(--radius-sm); flex-shrink: 0;">
                0${idx + 1}
              </div>
              <p style="font-size: 0.85rem; font-weight: 600; line-height: 1.5; color: var(--color-text-main);">
                ${item}
              </p>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Objectives -->
      <div style="display: grid; grid-template-columns: 1fr; gap: 2rem; align-items: center; margin-bottom: 3rem;" class="md-grid-12">
        <div style="display: flex; flex-direction: column; gap: 1rem;" class="col-5">
          <span class="badge badge-light">OPERATIONAL DIRECTIVES</span>
          <h2 style="font-size: 1.75rem; font-weight: 900; text-transform: uppercase;">
            What Drives Our Weekly Operations
          </h2>
          <p style="font-size: 0.9rem; color: var(--color-text-muted); line-height: 1.6;">
            The Embedded &amp; Robotics Club structures its weekly Wednesday club hours around practical micro-learning, peer collaboration, and competition preparedness.
          </p>
        </div>

        <div class="card-panel-dark col-7" style="display: flex; flex-direction: column; gap: 1rem;">
          ${data.objectives.map(obj => `
            <div style="display: flex; align-items: flex-start; gap: 0.75rem; border-bottom: 1px solid rgba(255, 255, 255, 0.1); padding-bottom: 0.75rem;">
              <span style="color: var(--color-accent); flex-shrink: 0; margin-top: 0.15rem;">${getIcon('check-circle')}</span>
              <p style="font-size: 0.85rem; color: var(--color-text-light); font-weight: 600; line-height: 1.5;">${obj}</p>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Learn & Benefits -->
      <div style="display: grid; grid-template-columns: 1fr; gap: 2rem; margin-bottom: 3rem;" class="md-grid-2">
        <div class="card-panel">
          <div style="display: flex; align-items: center; gap: 0.75rem; border-bottom: 1px solid var(--color-border-subtle); padding-bottom: 1rem; margin-bottom: 1.25rem;">
            <span style="color: var(--color-accent-dark);">${getIcon('cpu')}</span>
            <h3 style="font-size: 1.25rem; font-weight: 900; text-transform: uppercase;">WHAT STUDENTS LEARN</h3>
          </div>
          <ul style="list-style: none; display: flex; flex-direction: column; gap: 0.75rem;">
            ${data.whatStudentsLearn.map(item => `
              <li style="display: flex; align-items: center; gap: 0.75rem; font-size: 0.85rem; font-weight: 600; color: var(--color-text-main);">
                <span style="width: 6px; height: 6px; border-radius: 50%; background-color: var(--color-primary-hover); flex-shrink: 0;"></span>
                <span>${item}</span>
              </li>
            `).join('')}
          </ul>
        </div>

        <div class="card-panel">
          <div style="display: flex; align-items: center; gap: 0.75rem; border-bottom: 1px solid var(--color-border-subtle); padding-bottom: 1rem; margin-bottom: 1.25rem;">
            <span style="color: var(--color-accent-dark);">${getIcon('award')}</span>
            <h3 style="font-size: 1.25rem; font-weight: 900; text-transform: uppercase;">MEMBER BENEFITS</h3>
          </div>
          <ul style="list-style: none; display: flex; flex-direction: column; gap: 0.75rem;">
            ${data.benefits.map(item => `
              <li style="display: flex; align-items: center; gap: 0.75rem; font-size: 0.85rem; font-weight: 600; color: var(--color-text-main);">
                <span style="color: var(--color-primary-hover); flex-shrink: 0;">${getIcon('check-circle')}</span>
                <span>${item}</span>
              </li>
            `).join('')}
          </ul>
        </div>
      </div>

    </div>
  `;
}

// --- 5. ROADMAP VIEW ---
function renderRoadmapView() {
  const events = StorageService.getEvents();
  const settings = StorageService.getSettings();

  // Helper date sorting
  const parseEventDate = (evt) => {
    if (!evt.date) return 0;
    const parsed = Date.parse(evt.date);
    if (!isNaN(parsed)) return parsed;
    const parts = evt.date.trim().split(' ');
    if (parts.length >= 3) {
      const day = parseInt(parts[0], 10);
      const months = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
      const mIdx = months.findIndex(m => m.startsWith(parts[1].toLowerCase()));
      const year = parseInt(parts[2], 10);
      if (mIdx !== -1 && !isNaN(day) && !isNaN(year)) return new Date(year, mIdx, day).getTime();
    }
    return 0;
  };

  const sortedEvents = [...events].sort((a, b) => parseEventDate(a) - parseEventDate(b));

  return `
    <div class="container" style="padding-top: 2.5rem; padding-bottom: 3.5rem;">
      <div class="section-header" style="max-width: 800px; margin: 0 auto 2.5rem;">
        <span class="badge badge-light">CHRONOLOGICAL CALENDAR &amp; ROAD MAP</span>
        <h1 class="section-title">ROAD MAP &amp; ACTIVITIES</h1>
        <p style="font-size: 1rem; color: var(--color-text-muted); margin-top: 0.5rem;">
          Session activities presented chronologically order-wise by date. Click any session to inspect details, problem statements, and reports.
        </p>
      </div>

      <!-- Weekly Schedule Banner -->
      <div class="card-panel-dark" style="display: flex; flex-direction: column; justify-content: space-between; align-items: center; gap: 1rem; margin-bottom: 3rem;" class="md-flex-row">
        <div style="display: flex; align-items: center; gap: 1rem;">
          <div style="width: 2.5rem; height: 2.5rem; border: 1px solid var(--color-accent); background-color: rgba(56, 189, 248, 0.15); color: var(--color-accent); border-radius: var(--radius-md); display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
            ${getIcon('info')}
          </div>
          <p style="font-size: 0.9rem; color: var(--color-text-light); line-height: 1.5;">
            ${settings.weeklyScheduleNote}
          </p>
        </div>
        <div class="badge badge-upcoming" style="padding: 0.5rem 1rem; flex-shrink: 0;">
          Activity: ${settings.activityDay}s • Release: ${settings.releaseDay}s
        </div>
      </div>

      <!-- Chronological Timeline -->
      <div class="timeline-track">
        ${sortedEvents.map((evt, idx) => {
          const isCompleted = evt.status === 'COMPLETED';
          const isUpcoming = evt.status === 'UPCOMING';
          const isLocked = evt.status === 'LOCKED';

          return `
            <div class="timeline-item">
              <span class="timeline-node-icon ${isCompleted ? 'timeline-node-completed' : isUpcoming ? 'timeline-node-upcoming' : 'timeline-node-locked'}">
                ${isCompleted ? getIcon('check-circle', 'text-sky') : isUpcoming ? getIcon('calendar') : getIcon('lock')}
              </span>

              <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem;">
                <span class="badge badge-light">
                  SESSION ${String(idx + 1).padStart(2, '0')} • ${evt.date}
                </span>

                ${isCompleted ? '<span class="badge badge-success">COMPLETED</span>' : ''}
                ${isUpcoming ? '<span class="badge badge-upcoming">UPCOMING SESSION</span>' : ''}
                ${isLocked ? '<span class="badge badge-locked">LOCKED</span>' : ''}
              </div>

              <!-- Event Card -->
              <div onclick="${!isLocked ? `openEventDetailsModal('${evt.id}')` : ''}" class="event-card ${isUpcoming ? 'is-upcoming' : ''} ${isLocked ? 'is-locked' : ''}">
                <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.75rem; border-bottom: 1px solid #F1F5F9; padding-bottom: 0.75rem; margin-bottom: 0.75rem;">
                  <span class="badge badge-light">${evt.type}</span>
                  <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 1rem; font-size: 0.75rem; font-weight: 600; color: var(--color-text-dim);">
                    <span style="display: flex; align-items: center; gap: 0.25rem;">${getIcon('clock', 'text-accent')} ${evt.time}</span>
                    <span style="display: flex; align-items: center; gap: 0.25rem;">${getIcon('map-pin', 'text-accent')} ${evt.venue}</span>
                  </div>
                </div>

                <h3 style="font-size: 1.35rem; font-weight: 900; text-transform: uppercase; margin-bottom: 0.5rem;">${evt.name}</h3>
                <p style="font-size: 0.85rem; color: var(--color-text-muted); line-height: 1.5; margin-bottom: 0.75rem;">${evt.description}</p>

                ${isLocked ? `
                  <div style="padding: 0.75rem; background-color: #F1F5F9; border-radius: var(--radius-sm); font-size: 0.75rem; font-weight: 700; color: var(--color-text-dim); display: flex; align-items: center; gap: 0.5rem;">
                    ${getIcon('lock')}
                    <span>Scheduled to unlock on ${evt.unlockDate || 'official club release day'}.</span>
                  </div>
                ` : `
                  <div style="display: flex; justify-content: space-between; align-items: center; padding-top: 0.5rem; font-size: 0.72rem; font-weight: 800; text-transform: uppercase; color: var(--color-primary-hover);">
                    <span>Click to view session details &amp; problem statement</span>
                    ${getIcon('arrow-right')}
                  </div>
                `}
              </div>
            </div>
          `;
        }).join('')}
      </div>

    </div>
  `;
}

// --- 6. TEAM DETAILS VIEW ---
function renderTeamDetailsView(teamId) {
  const teams = StorageService.getTeams();
  const team = teams.find(t => t.id === teamId) || teams[0];
  const members = StorageService.getTeamMembers().filter(m => m.teamId === team?.id);
  const head = members.find(m => m.isHead || m.position.toLowerCase().includes('head') || m.position.toLowerCase().includes('lead'));
  const regularMembers = members.filter(m => m.id !== head?.id);

  return `
    <div class="container" style="padding-top: 2.5rem; padding-bottom: 3.5rem;">
      <div style="margin-bottom: 2rem;">
        <button onclick="navigateTo('home')" class="btn btn-secondary btn-sm" style="margin-bottom: 1.5rem;">
          ${getIcon('arrow-left')}
          <span>Return to All Divisions</span>
        </button>

        <div class="card-panel-dark">
          <span class="badge badge-upcoming">FUNCTIONAL DIVISION</span>
          <h1 style="font-size: 2.25rem; font-weight: 900; text-transform: uppercase; color: #FFFFFF; margin: 0.75rem 0;">${team.name}</h1>
          <p style="font-size: 1rem; color: var(--color-text-light); line-height: 1.6; max-width: 800px; margin-bottom: 1.5rem;">${team.description}</p>
          
          <div style="border-top: 1px solid rgba(255, 255, 255, 0.15); padding-top: 1rem;">
            <h4 style="font-size: 0.7rem; font-weight: 900; letter-spacing: 0.15em; text-transform: uppercase; color: var(--color-accent); margin-bottom: 0.75rem;">Core Responsibilities</h4>
            <div style="display: grid; grid-template-columns: 1fr; gap: 0.5rem;" class="md-grid-2">
              ${team.responsibilities.map(r => `
                <div style="display: flex; align-items: center; gap: 0.5rem; font-size: 0.8rem; color: #FFFFFF; font-weight: 600;">
                  <span style="width: 6px; height: 6px; border-radius: 50%; background-color: var(--color-accent); flex-shrink: 0;"></span>
                  <span>${r}</span>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>

      <!-- Division Head -->
      <div style="margin-bottom: 3rem;">
        <div style="margin-bottom: 1rem;">
          <span class="badge badge-light">DIVISION LEADERSHIP</span>
        </div>

        ${head ? `
          <div class="card-panel" style="display: flex; flex-direction: column; gap: 1.5rem;" class="md-flex-row">
            <img src="${head.photoUrl}" alt="${head.name}" style="width: 8rem; height: 8rem; border-radius: var(--radius-md); object-fit: cover; border: 2px solid var(--color-primary-hover); flex-shrink: 0;">
            <div style="display: flex; flex-direction: column; justify-content: space-between; gap: 1rem; flex: 1;">
              <div>
                <span class="badge badge-light">${head.position}</span>
                <h3 style="font-size: 1.5rem; font-weight: 900; text-transform: uppercase; margin-top: 0.5rem;">${head.name}</h3>
                <p style="font-size: 0.75rem; font-weight: 800; text-transform: uppercase; color: var(--color-accent-dark);">${head.department} • ${head.classYear}</p>
              </div>

              <div style="background-color: var(--color-light-bg); border: 1px solid var(--color-border-light); border-radius: var(--radius-md); padding: 1rem; display: grid; grid-template-columns: 1fr; gap: 0.75rem;" class="md-grid-2">
                <div style="display: flex; align-items: center; gap: 0.5rem; font-size: 0.8rem;">
                  ${getIcon('mail', 'text-accent')}
                  <span><strong>Email:</strong> ${head.email}</span>
                </div>
                <div style="display: flex; align-items: center; gap: 0.5rem; font-size: 0.8rem;">
                  ${getIcon('phone', 'text-accent')}
                  <span><strong>Phone:</strong> ${head.phone}</span>
                </div>
              </div>
            </div>
          </div>
        ` : `
          <div class="card-panel" style="text-align: center; color: var(--color-primary); font-weight: 600; font-size: 0.9rem;">
            Division head pending assignment by executive board.
          </div>
        `}
      </div>

      <!-- Member Roster -->
      <div>
        <div style="margin-bottom: 1rem;">
          <span class="badge badge-light">ROSTER MEMBERS</span>
        </div>

        ${regularMembers.length > 0 ? `
          <div class="roster-grid">
            ${regularMembers.map(m => `
              <div class="card-panel" style="display: flex; align-items: flex-start; gap: 1rem;">
                <img src="${m.photoUrl}" alt="${m.name}" style="width: 4rem; height: 4rem; border-radius: var(--radius-sm); object-fit: cover; border: 1px solid var(--color-primary-hover); flex-shrink: 0;">
                <div style="display: flex; flex-direction: column; gap: 0.25rem;">
                  <h4 style="font-size: 1rem; font-weight: 900; text-transform: uppercase;">${m.name}</h4>
                  <p style="font-size: 0.65rem; font-weight: 900; letter-spacing: 0.15em; text-transform: uppercase; color: var(--color-primary-hover);">${m.position}</p>
                  <p style="font-size: 0.75rem; color: var(--color-text-muted); font-weight: 600;">${m.department} • ${m.classYear}</p>
                  <p style="font-size: 0.72rem; color: var(--color-text-dim);">${m.email}</p>
                </div>
              </div>
            `).join('')}
          </div>
        ` : `
          <div class="card-panel" style="text-align: center; color: var(--color-text-dim); font-size: 0.85rem;">
            Additional team members can be added by Authority in the management portal.
          </div>
        `}
      </div>
    </div>
  `;
}

// --- 7. MEMBER DASHBOARD VIEW ---
function renderMemberDashboardView() {
  const user = AppState.currentUser;
  if (!user) return '';

  const settings = StorageService.getSettings();
  const profile = StorageService.getUserById(user.uid);

  return `
    <div class="container-narrow" style="padding-top: 2.5rem; padding-bottom: 3.5rem;">
      
      <!-- Welcome Banner -->
      <div class="card-panel-dark" style="margin-bottom: 2.5rem;">
        <span class="badge badge-upcoming">VERIFIED MEMBER RECORD</span>
        <h1 style="font-size: 2.25rem; font-weight: 900; text-transform: uppercase; color: #FFFFFF; margin: 0.75rem 0;">
          WELCOME TO THE E&amp;R CLUB
        </h1>
        <p style="font-size: 1rem; color: var(--color-text-light); line-height: 1.6; margin-bottom: 1rem;">
          Stay connected with the Embedded &amp; Robotics Organization for weekly activities, workshops, webinars, projects and announcements.
        </p>
        <div style="display: flex; align-items: center; gap: 0.5rem; font-size: 0.75rem; font-weight: 800; letter-spacing: 0.15em; text-transform: uppercase; color: var(--color-accent);">
          ${getIcon('check-circle')}
          <span>Email Verified • ECE Dept, SRM IST Ramapuram</span>
        </div>
      </div>

      <!-- Broadcast Channels -->
      <div style="margin-bottom: 2.5rem;">
        <h2 style="font-size: 1.25rem; font-weight: 900; text-transform: uppercase; border-bottom: 1px solid var(--color-border-subtle); padding-bottom: 0.75rem; margin-bottom: 1.25rem;">
          OFFICIAL BROADCAST CHANNELS
        </h2>

        <div style="display: grid; grid-template-columns: 1fr; gap: 1.5rem;" class="md-grid-2">
          <!-- Instagram -->
          <a href="${settings.instagramUrl}" target="_blank" rel="noopener noreferrer" class="card-panel" style="display: flex; align-items: center; justify-content: space-between; gap: 1rem; transition: all var(--transition-fast);">
            <div style="display: flex; align-items: center; gap: 1rem;">
              <div style="width: 3rem; height: 3rem; background-color: var(--color-light-bg); color: var(--color-accent-dark); border: 1px solid var(--color-border-light); border-radius: var(--radius-md); display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                ${getIcon('instagram')}
              </div>
              <div>
                <h3 style="font-size: 1rem; font-weight: 900;">Official Instagram Community</h3>
                <p style="font-size: 0.72rem; font-weight: 800; color: var(--color-primary-hover); text-transform: uppercase; letter-spacing: 0.15em;">@embeded_and_robotics_club</p>
                <p style="font-size: 0.75rem; color: var(--color-text-dim); margin-top: 0.25rem;">Event photos, poster releases, and stories</p>
              </div>
            </div>
            ${getIcon('arrow-up-right', 'text-accent')}
          </a>

          <!-- WhatsApp -->
          <a href="${settings.whatsappUrl}" target="_blank" rel="noopener noreferrer" class="card-panel" style="display: flex; align-items: center; justify-content: space-between; gap: 1rem; transition: all var(--transition-fast);">
            <div style="display: flex; align-items: center; gap: 1rem;">
              <div style="width: 3rem; height: 3rem; background-color: var(--color-light-bg); color: var(--color-accent-dark); border: 1px solid var(--color-border-light); border-radius: var(--radius-md); display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                ${getIcon('message-circle')}
              </div>
              <div>
                <h3 style="font-size: 1rem; font-weight: 900;">WhatsApp Announcement Group</h3>
                <p style="font-size: 0.72rem; font-weight: 800; color: var(--color-primary-hover); text-transform: uppercase; letter-spacing: 0.15em;">Official Member Channel</p>
                <p style="font-size: 0.75rem; color: var(--color-text-dim); margin-top: 0.25rem;">Weekly session links &amp; component lists</p>
              </div>
            </div>
            ${getIcon('arrow-up-right', 'text-accent')}
          </a>
        </div>
      </div>

      <!-- Member Profile Record -->
      <div class="card-panel" style="margin-bottom: 2.5rem;">
        <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--color-border-subtle); padding-bottom: 1rem; margin-bottom: 1.25rem;">
          <h3 style="font-size: 1.25rem; font-weight: 900; text-transform: uppercase;">MEMBER PROFILE RECORD</h3>
          <span class="badge badge-light">${profile?.department || 'ECE'} • ${profile?.year || 'Student'}</span>
        </div>

        <div style="display: grid; grid-template-columns: 1fr; gap: 1.25rem;" class="md-grid-2">
          <div>
            <span style="font-size: 0.65rem; font-weight: 800; letter-spacing: 0.15em; text-transform: uppercase; color: var(--color-text-dim); display: block;">Full Name</span>
            <p style="font-size: 1.1rem; font-weight: 900;">${user.fullName}</p>
          </div>
          <div>
            <span style="font-size: 0.65rem; font-weight: 800; letter-spacing: 0.15em; text-transform: uppercase; color: var(--color-text-dim); display: block;">Register Number</span>
            <p style="font-family: var(--font-mono); font-weight: 700;">${profile?.registerNumber || 'N/A'}</p>
          </div>
          <div>
            <span style="font-size: 0.65rem; font-weight: 800; letter-spacing: 0.15em; text-transform: uppercase; color: var(--color-text-dim); display: block;">Registered Email</span>
            <p style="font-weight: 600;">${user.email}</p>
          </div>
          <div>
            <span style="font-size: 0.65rem; font-weight: 800; letter-spacing: 0.15em; text-transform: uppercase; color: var(--color-text-dim); display: block;">Assigned Division</span>
            <p style="font-weight: 800; color: var(--color-primary-hover);">${profile?.team || 'General Member (Unassigned)'}</p>
          </div>
        </div>
      </div>

    </div>
  `;
}

// --- 8. AUTHORITY DASHBOARD VIEW ---
function renderAuthorityDashboardView() {
  const user = AppState.currentUser;
  if (!user || user.role !== 'authority') return '';

  const activeTab = AppState.activeDashboardTab;

  return `
    <div class="dashboard-layout">
      <!-- Sidebar -->
      <aside class="dashboard-sidebar">
        <div>
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 1.5rem;">
            <div style="display: flex; align-items: center; gap: 0.5rem;">
              ${getIcon('shield', 'text-sky')}
              <span style="font-size: 0.8rem; font-weight: 900; letter-spacing: 0.15em; text-transform: uppercase;">AUTHORITY PORTAL</span>
            </div>
            <button onclick="navigateTo('home')" class="btn btn-outline-white btn-sm" style="padding: 0.25rem 0.5rem; font-size: 0.6rem;">Exit</button>
          </div>

          <div style="background-color: rgba(255, 255, 255, 0.05); padding: 0.75rem; border-radius: var(--radius-md); margin-bottom: 1.5rem;">
            <div style="font-size: 0.75rem; font-weight: 900; text-transform: uppercase;">${user.fullName}</div>
            <div style="font-size: 0.65rem; color: var(--color-text-light); font-family: var(--font-mono);">${user.email}</div>
          </div>

          <nav style="display: flex; flex-direction: column; gap: 0.35rem;">
            <button onclick="switchDashboardTab('dashboard')" class="dashboard-nav-item ${activeTab === 'dashboard' ? 'active' : ''}">
              ${getIcon('layout-dashboard')} <span>Overview</span>
            </button>
            <button onclick="switchDashboardTab('leadership')" class="dashboard-nav-item ${activeTab === 'leadership' ? 'active' : ''}">
              ${getIcon('user')} <span>Leadership</span>
            </button>
            <button onclick="switchDashboardTab('teams')" class="dashboard-nav-item ${activeTab === 'teams' ? 'active' : ''}">
              ${getIcon('layers')} <span>Divisions &amp; Teams</span>
            </button>
            <button onclick="switchDashboardTab('members')" class="dashboard-nav-item ${activeTab === 'members' ? 'active' : ''}">
              ${getIcon('user')} <span>Member Roster</span>
            </button>
            <button onclick="switchDashboardTab('events')" class="dashboard-nav-item ${activeTab === 'events' ? 'active' : ''}">
              ${getIcon('calendar')} <span>Roadmap &amp; Sessions</span>
            </button>
            <button onclick="switchDashboardTab('vision-mission')" class="dashboard-nav-item ${activeTab === 'vision-mission' ? 'active' : ''}">
              ${getIcon('book-open')} <span>Vision &amp; Mission</span>
            </button>
            <button onclick="switchDashboardTab('gallery')" class="dashboard-nav-item ${activeTab === 'gallery' ? 'active' : ''}">
              ${getIcon('image')} <span>Media Gallery</span>
            </button>
            <button onclick="switchDashboardTab('security')" class="dashboard-nav-item ${activeTab === 'security' ? 'active' : ''}">
              ${getIcon('key')} <span>Security &amp; Auth</span>
            </button>
            <button onclick="switchDashboardTab('audit')" class="dashboard-nav-item ${activeTab === 'audit' ? 'active' : ''}">
              ${getIcon('history')} <span>Audit Logs</span>
            </button>
          </nav>
        </div>

        <div style="margin-top: auto; border-top: 1px solid rgba(255, 255, 255, 0.1); padding-top: 1rem;">
          <button onclick="logout()" class="btn btn-danger btn-sm" style="width: 100%;">
            ${getIcon('logout')}
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      <!-- Dashboard Workspace -->
      <section class="dashboard-content">
        ${renderDashboardTabContent(activeTab)}
      </section>
    </div>
  `;
}

function switchDashboardTab(tab) {
  AppState.activeDashboardTab = tab;
  renderApp();
}

function renderDashboardTabContent(tab) {
  switch (tab) {
    case 'dashboard': return renderDashboardOverview();
    case 'leadership': return renderDashboardLeadership();
    case 'teams': return renderDashboardTeams();
    case 'members': return renderDashboardMembers();
    case 'events': return renderDashboardEvents();
    case 'vision-mission': return renderDashboardVisionMission();
    case 'gallery': return renderDashboardGallery();
    case 'security': return renderDashboardSecurity();
    case 'audit': return renderDashboardAudit();
    default: return renderDashboardOverview();
  }
}

// Sub-Tab 1: Overview
function renderDashboardOverview() {
  const users = StorageService.getUsers();
  const events = StorageService.getEvents();
  const teams = StorageService.getTeams();
  const audit = StorageService.getAuditLogs();

  return `
    <div style="display: flex; flex-direction: column; gap: 2rem;">
      <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--color-border-subtle); padding-bottom: 1rem;">
        <div>
          <span class="badge badge-light">EXECUTIVE DASHBOARD</span>
          <h1 style="font-size: 1.75rem; font-weight: 900; text-transform: uppercase; margin-top: 0.25rem;">Club Control Center</h1>
        </div>
        <button onclick="openEventEditorModal()" class="btn btn-primary btn-sm">
          ${getIcon('plus')}
          <span>New Session</span>
        </button>
      </div>

      <!-- Stat Cards -->
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.25rem;">
        <div class="stat-card">
          <div>
            <span style="font-size: 0.65rem; font-weight: 800; letter-spacing: 0.15em; text-transform: uppercase; color: var(--color-text-dim);">Registered Members</span>
            <div class="stat-val">${users.length}</div>
          </div>
          <div style="color: var(--color-primary-hover);">${getIcon('user')}</div>
        </div>

        <div class="stat-card">
          <div>
            <span style="font-size: 0.65rem; font-weight: 800; letter-spacing: 0.15em; text-transform: uppercase; color: var(--color-text-dim);">Total Sessions</span>
            <div class="stat-val">${events.length}</div>
          </div>
          <div style="color: var(--color-primary-hover);">${getIcon('calendar')}</div>
        </div>

        <div class="stat-card">
          <div>
            <span style="font-size: 0.65rem; font-weight: 800; letter-spacing: 0.15em; text-transform: uppercase; color: var(--color-text-dim);">Active Divisions</span>
            <div class="stat-val">${teams.length}</div>
          </div>
          <div style="color: var(--color-primary-hover);">${getIcon('layers')}</div>
        </div>

        <div class="stat-card">
          <div>
            <span style="font-size: 0.65rem; font-weight: 800; letter-spacing: 0.15em; text-transform: uppercase; color: var(--color-text-dim);">System Audit Logs</span>
            <div class="stat-val">${audit.length}</div>
          </div>
          <div style="color: var(--color-primary-hover);">${getIcon('history')}</div>
        </div>
      </div>

      <!-- Recent Audit Logs Section -->
      <div class="card-panel">
        <h3 style="font-size: 1.1rem; font-weight: 900; text-transform: uppercase; margin-bottom: 1rem;">Recent Governance History</h3>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Timestamp</th>
                <th>Action</th>
                <th>Item / Target</th>
                <th>Authority</th>
              </tr>
            </thead>
            <tbody>
              ${audit.slice(0, 5).map(log => `
                <tr>
                  <td style="font-family: var(--font-mono); font-size: 0.72rem;">${new Date(log.timestamp).toLocaleString()}</td>
                  <td><strong>${log.action}</strong></td>
                  <td>${log.affectedItem}</td>
                  <td style="font-family: var(--font-mono); font-size: 0.72rem;">${log.authorityEmail}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

// Sub-Tab 2: Leadership Management
function renderDashboardLeadership() {
  const leadership = StorageService.getLeadership();

  return `
    <div style="display: flex; flex-direction: column; gap: 2rem;">
      <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--color-border-subtle); padding-bottom: 1rem;">
        <div>
          <span class="badge badge-light">EXECUTIVE DIRECTORY</span>
          <h1 style="font-size: 1.75rem; font-weight: 900; text-transform: uppercase; margin-top: 0.25rem;">Leadership Management</h1>
        </div>
        <button onclick="openLeaderEditorModal()" class="btn btn-primary btn-sm">
          ${getIcon('plus')}
          <span>Add Officer</span>
        </button>
      </div>

      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Order</th>
              <th>Officer</th>
              <th>Position</th>
              <th>Department</th>
              <th>Contact</th>
              <th style="text-align: right;">Actions</th>
            </tr>
          </thead>
          <tbody>
            ${leadership.map(l => `
              <tr>
                <td><strong>#${l.order}</strong></td>
                <td>
                  <div style="display: flex; align-items: center; gap: 0.75rem;">
                    <img src="${l.photoUrl}" alt="${l.name}" style="width: 2.5rem; height: 2.5rem; border-radius: var(--radius-sm); object-fit: cover;">
                    <div>
                      <strong>${l.name}</strong>
                      <div style="font-size: 0.7rem; color: var(--color-text-dim);">${l.classYear}</div>
                    </div>
                  </div>
                </td>
                <td><span class="badge badge-light">${l.position}</span></td>
                <td>${l.department}</td>
                <td style="font-size: 0.75rem;">${l.email}<br>${l.phone}</td>
                <td style="text-align: right;">
                  <button onclick="openLeaderEditorModal('${l.id}')" class="btn btn-secondary btn-sm" style="padding: 0.35rem;">${getIcon('edit')}</button>
                  <button onclick="deleteLeaderConfirm('${l.id}', '${l.name}')" class="btn btn-danger btn-sm" style="padding: 0.35rem;">${getIcon('trash')}</button>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

// Sub-Tab 3: Divisions & Teams
function renderDashboardTeams() {
  const teams = StorageService.getTeams();

  return `
    <div style="display: flex; flex-direction: column; gap: 2rem;">
      <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--color-border-subtle); padding-bottom: 1rem;">
        <div>
          <span class="badge badge-light">OPERATIONAL WINGS</span>
          <h1 style="font-size: 1.75rem; font-weight: 900; text-transform: uppercase; margin-top: 0.25rem;">Divisions &amp; Teams</h1>
        </div>
        <button onclick="openTeamEditorModal()" class="btn btn-primary btn-sm">
          ${getIcon('plus')}
          <span>Add Division</span>
        </button>
      </div>

      <div style="display: grid; grid-template-columns: 1fr; gap: 1.5rem;" class="md-grid-2">
        ${teams.map(t => `
          <div class="card-panel" style="display: flex; flex-direction: column; justify-content: space-between; gap: 1rem;">
            <div>
              <div style="display: flex; justify-content: space-between; align-items: center;">
                <span class="badge badge-light">ORDER #${t.order}</span>
                <div style="display: flex; gap: 0.35rem;">
                  <button onclick="openTeamEditorModal('${t.id}')" class="btn btn-secondary btn-sm" style="padding: 0.35rem;">${getIcon('edit')}</button>
                  <button onclick="deleteTeamConfirm('${t.id}', '${t.name}')" class="btn btn-danger btn-sm" style="padding: 0.35rem;">${getIcon('trash')}</button>
                </div>
              </div>
              <h3 style="font-size: 1.25rem; font-weight: 900; text-transform: uppercase; margin: 0.5rem 0;">${t.name}</h3>
              <p style="font-size: 0.85rem; color: var(--color-text-muted);">${t.description}</p>
            </div>
            <div style="font-size: 0.75rem; color: var(--color-text-dim);">
              <strong>Responsibilities:</strong> ${t.responsibilities.join(' • ')}
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

// Sub-Tab 4: Member Roster
function renderDashboardMembers() {
  const members = StorageService.getTeamMembers();
  const teams = StorageService.getTeams();

  return `
    <div style="display: flex; flex-direction: column; gap: 2rem;">
      <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--color-border-subtle); padding-bottom: 1rem;">
        <div>
          <span class="badge badge-light">ROSTER REPOSITORY</span>
          <h1 style="font-size: 1.75rem; font-weight: 900; text-transform: uppercase; margin-top: 0.25rem;">Team Member Management</h1>
        </div>
        <button onclick="openTeamMemberEditorModal()" class="btn btn-primary btn-sm">
          ${getIcon('plus')}
          <span>Add Member</span>
        </button>
      </div>

      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Member</th>
              <th>Division</th>
              <th>Role</th>
              <th>Contact</th>
              <th style="text-align: right;">Actions</th>
            </tr>
          </thead>
          <tbody>
            ${members.map(m => {
              const team = teams.find(t => t.id === m.teamId);
              return `
                <tr>
                  <td>
                    <div style="display: flex; align-items: center; gap: 0.75rem;">
                      <img src="${m.photoUrl}" alt="${m.name}" style="width: 2.25rem; height: 2.25rem; border-radius: var(--radius-sm); object-fit: cover;">
                      <div>
                        <strong>${m.name}</strong>
                        <div style="font-size: 0.7rem; color: var(--color-text-dim);">${m.department} • ${m.classYear}</div>
                      </div>
                    </div>
                  </td>
                  <td><span class="badge badge-light">${team ? team.name : m.teamId}</span></td>
                  <td><span class="badge ${m.isHead ? 'badge-upcoming' : 'badge-light'}">${m.position}</span></td>
                  <td style="font-size: 0.75rem;">${m.email}</td>
                  <td style="text-align: right;">
                    <button onclick="openTeamMemberEditorModal('${m.id}')" class="btn btn-secondary btn-sm" style="padding: 0.35rem;">${getIcon('edit')}</button>
                    <button onclick="deleteTeamMemberConfirm('${m.id}', '${m.name}')" class="btn btn-danger btn-sm" style="padding: 0.35rem;">${getIcon('trash')}</button>
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

// Sub-Tab 5: Roadmap & Events
function renderDashboardEvents() {
  const events = StorageService.getEvents();

  return `
    <div style="display: flex; flex-direction: column; gap: 2rem;">
      <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--color-border-subtle); padding-bottom: 1rem;">
        <div>
          <span class="badge badge-light">SCHEDULE &amp; TIMELINE</span>
          <h1 style="font-size: 1.75rem; font-weight: 900; text-transform: uppercase; margin-top: 0.25rem;">Roadmap &amp; Sessions</h1>
        </div>
        <button onclick="openEventEditorModal()" class="btn btn-primary btn-sm">
          ${getIcon('plus')}
          <span>Create Session</span>
        </button>
      </div>

      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Session Name</th>
              <th>Type</th>
              <th>Date &amp; Time</th>
              <th>Venue</th>
              <th>Status</th>
              <th style="text-align: right;">Actions</th>
            </tr>
          </thead>
          <tbody>
            ${events.map(e => `
              <tr>
                <td><strong>${e.name}</strong></td>
                <td><span class="badge badge-light">${e.type}</span></td>
                <td style="font-size: 0.75rem;">${e.date}<br>${e.time}</td>
                <td>${e.venue}</td>
                <td>
                  <span class="badge ${e.status === 'COMPLETED' ? 'badge-success' : e.status === 'UPCOMING' ? 'badge-upcoming' : 'badge-locked'}">
                    ${e.status}
                  </span>
                </td>
                <td style="text-align: right;">
                  <button onclick="toggleEventStatus('${e.id}')" class="btn btn-secondary btn-sm" style="padding: 0.35rem;" title="Toggle Status">
                    ${e.status === 'LOCKED' ? getIcon('unlock') : getIcon('lock')}
                  </button>
                  <button onclick="openEventEditorModal('${e.id}')" class="btn btn-secondary btn-sm" style="padding: 0.35rem;">${getIcon('edit')}</button>
                  <button onclick="deleteEventConfirm('${e.id}', '${e.name}')" class="btn btn-danger btn-sm" style="padding: 0.35rem;">${getIcon('trash')}</button>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

// Sub-Tab 6: Vision & Mission
function renderDashboardVisionMission() {
  const vm = StorageService.getVisionMission();

  return `
    <div style="display: flex; flex-direction: column; gap: 2rem;">
      <div style="border-bottom: 1px solid var(--color-border-subtle); padding-bottom: 1rem;">
        <span class="badge badge-light">CHARTER CONFIGURATION</span>
        <h1 style="font-size: 1.75rem; font-weight: 900; text-transform: uppercase; margin-top: 0.25rem;">Vision &amp; Mission Editor</h1>
      </div>

      <form id="vision-mission-form" onsubmit="saveVisionMissionHandler(event)" class="card-panel">
        <div class="form-group">
          <label class="form-label">About the Club</label>
          <textarea id="vm-about" class="form-textarea" rows="3">${vm.about}</textarea>
        </div>

        <div class="form-group">
          <label class="form-label">Core Purpose</label>
          <textarea id="vm-purpose" class="form-textarea" rows="3">${vm.purpose}</textarea>
        </div>

        <div class="form-group">
          <label class="form-label">Official Vision</label>
          <textarea id="vm-vision" class="form-textarea" rows="2">${vm.vision}</textarea>
        </div>

        <div class="form-group">
          <label class="form-label">Motto (Slogan)</label>
          <input id="vm-motto" class="form-input" value="${vm.motto}">
        </div>

        <div class="form-group">
          <label class="form-label">Mission Points (one per line)</label>
          <textarea id="vm-mission" class="form-textarea" rows="5">${vm.mission.join('\n')}</textarea>
        </div>

        <div class="form-group">
          <label class="form-label">Weekly Operational Objectives (one per line)</label>
          <textarea id="vm-objectives" class="form-textarea" rows="4">${vm.objectives.join('\n')}</textarea>
        </div>

        <div class="form-group">
          <label class="form-label">Member Benefits (one per line)</label>
          <textarea id="vm-benefits" class="form-textarea" rows="4">${vm.benefits.join('\n')}</textarea>
        </div>

        <div class="form-group">
          <label class="form-label">What Students Learn (one per line)</label>
          <textarea id="vm-learn" class="form-textarea" rows="4">${vm.whatStudentsLearn.join('\n')}</textarea>
        </div>

        <div style="text-align: right; margin-top: 1.5rem;">
          <button type="submit" class="btn btn-primary btn-lg">Save Charter Updates</button>
        </div>
      </form>
    </div>
  `;
}

// Sub-Tab 7: Media Gallery
function renderDashboardGallery() {
  const media = StorageService.getMedia();

  return `
    <div style="display: flex; flex-direction: column; gap: 2rem;">
      <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--color-border-subtle); padding-bottom: 1rem;">
        <div>
          <span class="badge badge-light">ASSET REPOSITORY</span>
          <h1 style="font-size: 1.75rem; font-weight: 900; text-transform: uppercase; margin-top: 0.25rem;">Media Gallery</h1>
        </div>
        <button onclick="openMediaUploadModal()" class="btn btn-primary btn-sm">
          ${getIcon('plus')}
          <span>Upload Image</span>
        </button>
      </div>

      <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 1.25rem;">
        ${media.map(m => `
          <div class="card-panel" style="padding: 1rem; display: flex; flex-direction: column; justify-content: space-between; gap: 0.75rem;">
            <img src="${m.imageUrl}" alt="${m.title}" style="width: 100%; height: 10rem; object-fit: cover; border-radius: var(--radius-sm);">
            <div>
              <span class="badge badge-light" style="font-size: 0.6rem;">${m.category}</span>
              <h4 style="font-size: 0.9rem; font-weight: 900; margin-top: 0.35rem;">${m.title}</h4>
              <p style="font-size: 0.7rem; color: var(--color-text-dim);">${m.date}</p>
            </div>
            <button onclick="deleteMediaConfirm('${m.id}', '${m.title}')" class="btn btn-danger btn-sm" style="width: 100%;">
              ${getIcon('trash')}
              <span>Remove</span>
            </button>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

// Sub-Tab 8: Security & Settings
function renderDashboardSecurity() {
  const settings = StorageService.getSettings();

  return `
    <div style="display: flex; flex-direction: column; gap: 2rem;">
      <div style="border-bottom: 1px solid var(--color-border-subtle); padding-bottom: 1rem;">
        <span class="badge badge-light">PORTAL CONFIGURATION</span>
        <h1 style="font-size: 1.75rem; font-weight: 900; text-transform: uppercase; margin-top: 0.25rem;">Security &amp; Settings</h1>
      </div>

      <form id="settings-form" onsubmit="saveSettingsHandler(event)" class="card-panel">
        <div class="form-group">
          <label class="form-label">Weekly Schedule Banner Text</label>
          <textarea id="set-schedule" class="form-textarea" rows="2">${settings.weeklyScheduleNote}</textarea>
        </div>

        <div class="form-row form-row-2">
          <div class="form-group">
            <label class="form-label">Session Activity Day</label>
            <input id="set-act-day" class="form-input" value="${settings.activityDay}">
          </div>
          <div class="form-group">
            <label class="form-label">Schedule Release Day</label>
            <input id="set-rel-day" class="form-input" value="${settings.releaseDay}">
          </div>
        </div>

        <div class="form-row form-row-2">
          <div class="form-group">
            <label class="form-label">Official Instagram URL</label>
            <input id="set-insta" class="form-input" value="${settings.instagramUrl}">
          </div>
          <div class="form-group">
            <label class="form-label">WhatsApp Channel URL</label>
            <input id="set-wa" class="form-input" value="${settings.whatsappUrl}">
          </div>
        </div>

        <div style="text-align: right; margin-top: 1rem;">
          <button type="submit" class="btn btn-primary btn-lg">Save Settings</button>
        </div>
      </form>
    </div>
  `;
}

// Sub-Tab 9: Audit Logs
function renderDashboardAudit() {
  const audit = StorageService.getAuditLogs();

  return `
    <div style="display: flex; flex-direction: column; gap: 2rem;">
      <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--color-border-subtle); padding-bottom: 1rem;">
        <div>
          <span class="badge badge-light">SYSTEM COMPLIANCE</span>
          <h1 style="font-size: 1.75rem; font-weight: 900; text-transform: uppercase; margin-top: 0.25rem;">Audit &amp; Activity History</h1>
        </div>
        <button onclick="clearAuditConfirm()" class="btn btn-danger btn-sm">
          ${getIcon('trash')}
          <span>Clear Logs</span>
        </button>
      </div>

      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Timestamp</th>
              <th>Action</th>
              <th>Affected Item</th>
              <th>Executive Authority</th>
              <th>Details</th>
            </tr>
          </thead>
          <tbody>
            ${audit.map(l => `
              <tr>
                <td style="font-family: var(--font-mono); font-size: 0.72rem;">${new Date(l.timestamp).toLocaleString()}</td>
                <td><strong>${l.action}</strong></td>
                <td>${l.affectedItem}</td>
                <td style="font-family: var(--font-mono); font-size: 0.72rem;">${l.authorityEmail}</td>
                <td style="font-size: 0.75rem; color: var(--color-text-dim);">${l.details || '-'}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

// --- 9. FOOTER ---
function renderFooter() {
  const settings = StorageService.getSettings();

  return `
    <footer class="footer">
      <div class="container">
        
        <div class="footer-top">
          <div>
            <div style="display: flex; align-items: center; gap: 0.5rem; color: var(--color-accent-dark); font-size: 0.7rem; font-weight: 800; letter-spacing: 0.2em; text-transform: uppercase;">
              ${getIcon('building')}
              <span>SRM IST RAMAPURAM CAMPUS</span>
            </div>
            <h3 style="font-size: 1.5rem; font-weight: 900; text-transform: uppercase; margin-top: 0.25rem;">
              DEPARTMENT OF ELECTRONICS &amp; COMMUNICATION ENGINEERING
            </h3>
          </div>
          <div class="badge badge-light">
            ${getIcon('shield', 'text-accent')}
            <span>OFFICIAL CERTIFIED CLUB PORTAL</span>
          </div>
        </div>

        <div class="footer-grid">
          <div style="display: flex; flex-direction: column; gap: 1rem;">
            ${getLogoHtml('md', true)}
            <p style="font-size: 0.85rem; color: var(--color-text-muted); line-height: 1.6; max-width: 400px;">
              A student-driven technical community under the Department of Electronics and Communication Engineering at SRM Institute of Science and Technology, Ramapuram Campus, Chennai.
            </p>
            <div>
              <span class="badge badge-light">INNOVATE • DESIGN • AUTOMATE</span>
            </div>
          </div>

          <div style="display: flex; flex-direction: column; gap: 1rem;">
            <h4 style="font-size: 0.72rem; font-weight: 900; letter-spacing: 0.2em; text-transform: uppercase; color: var(--color-primary);">Institutional Portal</h4>
            <div style="display: flex; flex-direction: column; gap: 0.5rem; font-size: 0.8rem; font-weight: 700;">
              <button onclick="navigateTo('home')" class="nav-link-btn" style="text-align: left;">Home Page</button>
              <button onclick="navigateTo('vision-mission')" class="nav-link-btn" style="text-align: left;">Vision &amp; Mission Statements</button>
              <button onclick="navigateTo('roadmap')" class="nav-link-btn" style="text-align: left;">Road Map &amp; Session Releases</button>
            </div>
          </div>

          <div style="display: flex; flex-direction: column; gap: 1rem;">
            <h4 style="font-size: 0.72rem; font-weight: 900; letter-spacing: 0.2em; text-transform: uppercase; color: var(--color-primary);">Official Communication</h4>
            <p style="font-size: 0.8rem; color: var(--color-text-muted);">
              Connect with official channels for weekly Wednesday workshops, technical training, and project announcements.
            </p>
            <div style="display: flex; flex-direction: column; gap: 0.75rem;">
              <a href="${settings.instagramUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm" style="justify-content: space-between;">
                <span style="display: flex; align-items: center; gap: 0.5rem;">${getIcon('instagram', 'text-accent')} Official Instagram</span>
                ${getIcon('arrow-up-right')}
              </a>
              <a href="${settings.whatsappUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm" style="justify-content: space-between;">
                <span style="display: flex; align-items: center; gap: 0.5rem;">${getIcon('message-circle', 'text-accent')} WhatsApp Channel</span>
                ${getIcon('arrow-up-right')}
              </a>
            </div>
          </div>
        </div>

        <div class="footer-bottom">
          <div>&copy; 2026 EMBEDDED &amp; ROBOTICS CLUB, SRM IST RAMAPURAM. ALL RIGHTS RESERVED.</div>
          <div style="display: flex; align-items: center; gap: 1rem;">
            <span>DEPARTMENT OF ECE</span>
            <span>•</span>
            <button onclick="openAuthorityAuthModal()" style="color: var(--color-accent-dark); font-weight: 900;">
              AUTHORITY GOVERNANCE ACCESS
            </button>
          </div>
        </div>

      </div>
    </footer>
  `;
}

// --- 10. TOAST NOTIFICATION ENGINE ---
function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast-item ${type}`;
  toast.innerHTML = `
    <span>${message}</span>
    <button onclick="this.parentElement.remove()" style="color: #FFFFFF; opacity: 0.7;">${getIcon('x')}</button>
  `;

  container.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 4000);
}

// --- 11. CONFIRMATION MODAL ENGINE ---
function showConfirm(title, message, onConfirmCallback) {
  const overlay = document.getElementById('confirm-modal-overlay');
  if (!overlay) return;

  overlay.innerHTML = `
    <div class="modal-box">
      <div class="modal-header">
        <h3 style="font-size: 1.25rem; font-weight: 900; text-transform: uppercase;">${title}</h3>
        <button onclick="closeConfirmModal()" class="btn btn-secondary btn-sm" style="padding: 0.25rem;">${getIcon('x')}</button>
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

// --- 12. USER AUTH MODAL ---
function openUserAuthModal(initialMode = 'login') {
  const overlay = document.getElementById('auth-modal-overlay');
  if (!overlay) return;

  renderUserAuthModal(initialMode);
  overlay.classList.add('active');
}

function closeAuthModal() {
  const overlay = document.getElementById('auth-modal-overlay');
  if (overlay) overlay.classList.remove('active');
}

function renderUserAuthModal(mode) {
  const overlay = document.getElementById('auth-modal-overlay');
  if (!overlay) return;

  let formHtml = '';

  if (mode === 'login') {
    formHtml = `
      <form onsubmit="handleUserLoginSubmit(event)" style="display: flex; flex-direction: column; gap: 1rem;">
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
          <button type="button" onclick="renderUserAuthModal('forgot')">Forgot Password?</button>
          <button type="button" onclick="renderUserAuthModal('signup')">Create Account</button>
        </div>
      </form>
    `;
  } else if (mode === 'signup') {
    formHtml = `
      <form onsubmit="handleUserSignUpSubmit(event)" style="display: flex; flex-direction: column; gap: 1rem;">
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
          <button type="button" onclick="renderUserAuthModal('login')">Already have an account? Sign In</button>
        </div>
      </form>
    `;
  } else if (mode === 'verify') {
    formHtml = `
      <form onsubmit="handleUserVerifySubmit(event)" style="display: flex; flex-direction: column; gap: 1rem;">
        <div style="padding: 1rem; background-color: var(--color-light-bg); border-radius: var(--radius-md); font-size: 0.85rem; color: var(--color-primary-dark); line-height: 1.5;">
          A simulation verification code has been dispatched. Enter the 6-digit code below to activate your member access.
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
          <button type="button" onclick="renderUserAuthModal('login')">Return to Sign In</button>
        </div>
      </form>
    `;
  } else if (mode === 'forgot') {
    formHtml = `
      <form onsubmit="handleUserForgotSubmit(event)" style="display: flex; flex-direction: column; gap: 1rem;">
        <div class="form-group">
          <label class="form-label">Registered Email</label>
          <input type="email" id="user-forgot-email" class="form-input" placeholder="student@srmist.edu.in" required>
        </div>
        <div id="auth-error-msg" style="color: var(--color-danger); font-size: 0.75rem; font-weight: 700;"></div>
        <button type="submit" class="btn btn-primary btn-lg" style="width: 100%;">Send Reset Instruction</button>
        <div style="text-align: center; font-size: 0.75rem; font-weight: 700; color: var(--color-primary); margin-top: 0.5rem;">
          <button type="button" onclick="renderUserAuthModal('login')">Return to Sign In</button>
        </div>
      </form>
    `;
  }

  overlay.innerHTML = `
    <div class="modal-box">
      <div class="modal-header">
        <div style="display: flex; align-items: center; gap: 0.5rem;">
          ${getIcon('user', 'text-accent')}
          <h3 style="font-size: 1.15rem; font-weight: 900; text-transform: uppercase;">
            ${mode === 'login' ? 'Student Sign In' : mode === 'signup' ? 'Member Registration' : mode === 'verify' ? 'Email Verification' : 'Password Recovery'}
          </h3>
        </div>
        <button onclick="closeAuthModal()" class="btn btn-secondary btn-sm" style="padding: 0.25rem;">${getIcon('x')}</button>
      </div>
      <div class="modal-body">
        ${formHtml}
      </div>
    </div>
  `;
}

function handleUserLoginSubmit(e) {
  e.preventDefault();
  const email = document.getElementById('user-login-email').value;
  const pass = document.getElementById('user-login-password').value;
  const res = AuthService.loginUser(email, pass);

  if (res.success && res.user) {
    AppState.currentUser = res.user;
    closeAuthModal();
    showToast(`Welcome back, ${res.user.fullName}!`);
    navigateTo('my-account');
  } else {
    document.getElementById('auth-error-msg').innerText = res.message;
  }
}

function handleUserSignUpSubmit(e) {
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
    renderUserAuthModal('verify');
    document.getElementById('user-verify-email').value = email;
    if (res.demoToken) {
      document.getElementById('user-verify-token').value = res.demoToken;
    }
    showToast(res.message);
  } else {
    document.getElementById('auth-error-msg').innerText = res.message;
  }
}

function handleUserVerifySubmit(e) {
  e.preventDefault();
  const email = document.getElementById('user-verify-email').value;
  const token = document.getElementById('user-verify-token').value;
  const res = AuthService.verifyEmail(email, token);

  if (res.success) {
    showToast(res.message);
    renderUserAuthModal('login');
    document.getElementById('user-login-email').value = email;
  } else {
    document.getElementById('auth-error-msg').innerText = res.message;
  }
}

function handleUserForgotSubmit(e) {
  e.preventDefault();
  const email = document.getElementById('user-forgot-email').value;
  const res = AuthService.requestPasswordReset(email);
  showToast(res.message, 'info');
  renderUserAuthModal('login');
}

// --- 13. AUTHORITY AUTH MODAL ---
function openAuthorityAuthModal() {
  const overlay = document.getElementById('auth-modal-overlay');
  if (!overlay) return;

  const isSetupAllowed = AuthService.isInitialAuthoritySetupAllowed();
  renderAuthorityAuthModal(isSetupAllowed ? 'setup' : 'login');
  overlay.classList.add('active');
}

function renderAuthorityAuthModal(mode) {
  const overlay = document.getElementById('auth-modal-overlay');
  if (!overlay) return;

  let formHtml = '';

  if (mode === 'setup') {
    formHtml = `
      <form onsubmit="handleAuthoritySetupSubmit(event)" style="display: flex; flex-direction: column; gap: 1rem;">
        <div style="padding: 1rem; background-color: var(--color-primary-dark); color: #FFFFFF; border-radius: var(--radius-md); font-size: 0.8rem; line-height: 1.5;">
          Initialize the primary Executive Authority account for SRM Ramapuram E&amp;R Club.
        </div>
        <div class="form-group">
          <label class="form-label">Authority Master Name</label>
          <input type="text" id="auth-setup-name" class="form-input" placeholder="Faculty Coordinator" required>
        </div>
        <div class="form-group">
          <label class="form-label">Authority Email Address</label>
          <input type="email" id="auth-setup-email" class="form-input" placeholder="authority@srmist.edu.in" required>
        </div>
        <div class="form-row form-row-2">
          <div class="form-group">
            <label class="form-label">Master Password</label>
            <input type="password" id="auth-setup-pass" class="form-input" placeholder="••••••••" required>
          </div>
          <div class="form-group">
            <label class="form-label">Confirm Password</label>
            <input type="password" id="auth-setup-pass-confirm" class="form-input" placeholder="••••••••" required>
          </div>
        </div>
        <div id="auth-error-msg" style="color: var(--color-danger); font-size: 0.75rem; font-weight: 700;"></div>
        <button type="submit" class="btn btn-primary-dark btn-lg" style="width: 100%;">Initialize Authority Access</button>
      </form>
    `;
  } else {
    formHtml = `
      <form onsubmit="handleAuthorityLoginSubmit(event)" style="display: flex; flex-direction: column; gap: 1rem;">
        <div class="form-group">
          <label class="form-label">Executive Authority Email</label>
          <input type="email" id="auth-login-email" class="form-input" placeholder="authority@srmist.edu.in" required>
        </div>
        <div class="form-group">
          <label class="form-label">Master Password</label>
          <input type="password" id="auth-login-password" class="form-input" placeholder="••••••••" required>
        </div>
        <div id="auth-error-msg" style="color: var(--color-danger); font-size: 0.75rem; font-weight: 700;"></div>
        <button type="submit" class="btn btn-primary-dark btn-lg" style="width: 100%;">Authenticate Governance Portal</button>
      </form>
    `;
  }

  overlay.innerHTML = `
    <div class="modal-box">
      <div class="modal-header">
        <div style="display: flex; align-items: center; gap: 0.5rem;">
          ${getIcon('shield', 'text-sky')}
          <h3 style="font-size: 1.15rem; font-weight: 900; text-transform: uppercase;">
            ${mode === 'setup' ? 'First-Time Authority Setup' : 'Authority Portal Authentication'}
          </h3>
        </div>
        <button onclick="closeAuthModal()" class="btn btn-secondary btn-sm" style="padding: 0.25rem;">${getIcon('x')}</button>
      </div>
      <div class="modal-body">
        ${formHtml}
      </div>
    </div>
  `;
}

function handleAuthorityLoginSubmit(e) {
  e.preventDefault();
  const email = document.getElementById('auth-login-email').value;
  const pass = document.getElementById('auth-login-password').value;
  const res = AuthService.loginUser(email, pass);

  if (res.success && res.user) {
    if (res.user.role !== 'authority') {
      document.getElementById('auth-error-msg').innerText = 'Access Denied. Account does not possess Authority governance role.';
      AuthService.logout();
      return;
    }
    AppState.currentUser = res.user;
    closeAuthModal();
    showToast(`Executive Authority Authenticated: ${res.user.fullName}`);
    navigateTo('authority-dashboard');
  } else {
    document.getElementById('auth-error-msg').innerText = res.message;
  }
}

function handleAuthoritySetupSubmit(e) {
  e.preventDefault();
  const fullName = document.getElementById('auth-setup-name').value;
  const email = document.getElementById('auth-setup-email').value;
  const pass = document.getElementById('auth-setup-pass').value;
  const passConfirm = document.getElementById('auth-setup-pass-confirm').value;

  if (pass !== passConfirm) {
    document.getElementById('auth-error-msg').innerText = 'Passwords do not match.';
    return;
  }

  const res = AuthService.setupFirstAuthorityAccount({
    fullName, email, passwordHash: pass
  });

  if (res.success) {
    showToast(res.message);
    renderAuthorityAuthModal('login');
    document.getElementById('auth-login-email').value = email;
  } else {
    document.getElementById('auth-error-msg').innerText = res.message;
  }
}

// --- 14. EVENT DETAILS MODAL ---
function openEventDetailsModal(eventId) {
  const event = StorageService.getEventById(eventId);
  if (!event) return;

  const overlay = document.getElementById('generic-modal-overlay');
  if (!overlay) return;

  overlay.innerHTML = `
    <div class="modal-box modal-box-lg">
      <div class="modal-header">
        <div style="display: flex; align-items: center; gap: 0.5rem;">
          <span class="badge badge-light">${event.type}</span>
          <h3 style="font-size: 1.25rem; font-weight: 900; text-transform: uppercase;">${event.name}</h3>
        </div>
        <button onclick="closeGenericModal()" class="btn btn-secondary btn-sm" style="padding: 0.25rem;">${getIcon('x')}</button>
      </div>

      <div class="modal-body" style="display: flex; flex-direction: column; gap: 1.25rem;">
        <div style="display: flex; flex-wrap: wrap; gap: 1rem; font-size: 0.8rem; font-weight: 700; background-color: var(--color-light-bg); padding: 1rem; border-radius: var(--radius-md); border: 1px solid var(--color-border-light);">
          <span style="display: flex; align-items: center; gap: 0.25rem;">${getIcon('calendar', 'text-accent')} ${event.date}</span>
          <span style="display: flex; align-items: center; gap: 0.25rem;">${getIcon('clock', 'text-accent')} ${event.time}</span>
          <span style="display: flex; align-items: center; gap: 0.25rem;">${getIcon('map-pin', 'text-accent')} ${event.venue}</span>
        </div>

        <div>
          <h4 style="font-size: 0.72rem; font-weight: 900; letter-spacing: 0.15em; text-transform: uppercase; color: var(--color-primary); margin-bottom: 0.35rem;">Session Overview</h4>
          <p style="font-size: 0.9rem; color: var(--color-text-muted); line-height: 1.6;">${event.description}</p>
        </div>

        ${event.problemStatement ? `
          <div style="background-color: #FEF3C7; border: 1px solid #FCD34D; border-radius: var(--radius-md); padding: 1rem;">
            <h4 style="font-size: 0.72rem; font-weight: 900; letter-spacing: 0.15em; text-transform: uppercase; color: #92400E; margin-bottom: 0.25rem;">Problem Statement Challenge</h4>
            <p style="font-size: 0.9rem; font-weight: 700; color: #78350F;">"${event.problemStatement}"</p>
          </div>
        ` : ''}

        ${event.objectives && event.objectives.length > 0 ? `
          <div>
            <h4 style="font-size: 0.72rem; font-weight: 900; letter-spacing: 0.15em; text-transform: uppercase; color: var(--color-primary); margin-bottom: 0.5rem;">Core Objectives</h4>
            <ul style="list-style: none; display: flex; flex-direction: column; gap: 0.5rem;">
              ${event.objectives.map(o => `
                <li style="display: flex; align-items: flex-start; gap: 0.5rem; font-size: 0.85rem; color: var(--color-text-main);">
                  <span style="color: var(--color-primary-hover); flex-shrink: 0; margin-top: 0.15rem;">${getIcon('check-circle')}</span>
                  <span>${o}</span>
                </li>
              `).join('')}
            </ul>
          </div>
        ` : ''}

        ${event.photos && event.photos.length > 0 ? `
          <div>
            <h4 style="font-size: 0.72rem; font-weight: 900; letter-spacing: 0.15em; text-transform: uppercase; color: var(--color-primary); margin-bottom: 0.5rem;">Event Photographs</h4>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem;">
              ${event.photos.map(p => `<img src="${p}" alt="${event.name}" style="width: 100%; height: 10rem; object-fit: cover; border-radius: var(--radius-md);">`).join('')}
            </div>
          </div>
        ` : ''}
      </div>

      <div class="modal-footer">
        ${event.registrationLink ? `
          <a href="${event.registrationLink}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
            <span>Register for Session</span>
            ${getIcon('external-link')}
          </a>
        ` : ''}
        <button onclick="closeGenericModal()" class="btn btn-secondary">Close</button>
      </div>
    </div>
  `;

  overlay.classList.add('active');
}

function closeGenericModal() {
  const overlay = document.getElementById('generic-modal-overlay');
  if (overlay) overlay.classList.remove('active');
}

// --- 15. CRUD MODALS (LEADER, TEAM, MEMBER, EVENT, GALLERY) ---

// Leader Editor Modal
function openLeaderEditorModal(leaderId = null) {
  const leadership = StorageService.getLeadership();
  const leader = leaderId ? leadership.find(l => l.id === leaderId) : null;
  const overlay = document.getElementById('generic-modal-overlay');
  if (!overlay) return;

  overlay.innerHTML = `
    <div class="modal-box">
      <div class="modal-header">
        <h3 style="font-size: 1.15rem; font-weight: 900; text-transform: uppercase;">${leader ? 'Edit Leadership Officer' : 'Add Leadership Officer'}</h3>
        <button onclick="closeGenericModal()" class="btn btn-secondary btn-sm" style="padding: 0.25rem;">${getIcon('x')}</button>
      </div>
      <form onsubmit="handleSaveLeaderSubmit(event, '${leaderId || ''}')">
        <div class="modal-body" style="display: flex; flex-direction: column; gap: 1rem;">
          <div class="form-group">
            <label class="form-label">Full Name</label>
            <input type="text" id="leader-form-name" class="form-input" value="${leader ? leader.name : ''}" required>
          </div>
          <div class="form-row form-row-2">
            <div class="form-group">
              <label class="form-label">Position / Title</label>
              <input type="text" id="leader-form-position" class="form-input" value="${leader ? leader.position : 'Executive Member'}" required>
            </div>
            <div class="form-group">
              <label class="form-label">Display Order</label>
              <input type="number" id="leader-form-order" class="form-input" value="${leader ? leader.order : leadership.length + 1}" required>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Photo URL</label>
            <input type="url" id="leader-form-photo" class="form-input" value="${leader ? leader.photoUrl : 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80'}" required>
          </div>
          <div class="form-row form-row-2">
            <div class="form-group">
              <label class="form-label">Department</label>
              <input type="text" id="leader-form-dept" class="form-input" value="${leader ? leader.department : 'ECE'}" required>
            </div>
            <div class="form-group">
              <label class="form-label">Class Year</label>
              <input type="text" id="leader-form-year" class="form-input" value="${leader ? leader.classYear : 'Final Year'}" required>
            </div>
          </div>
          <div class="form-row form-row-2">
            <div class="form-group">
              <label class="form-label">Email</label>
              <input type="email" id="leader-form-email" class="form-input" value="${leader ? leader.email : 'leader@srmist.edu.in'}" required>
            </div>
            <div class="form-group">
              <label class="form-label">Phone</label>
              <input type="text" id="leader-form-phone" class="form-input" value="${leader ? leader.phone : '+91 98765 43210'}" required>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Short Biography</label>
            <textarea id="leader-form-bio" class="form-textarea" rows="2">${leader ? leader.bio : ''}</textarea>
          </div>
        </div>
        <div class="modal-footer">
          <button type="button" onclick="closeGenericModal()" class="btn btn-secondary">Cancel</button>
          <button type="submit" class="btn btn-primary">Save Officer</button>
        </div>
      </form>
    </div>
  `;

  overlay.classList.add('active');
}

function handleSaveLeaderSubmit(e, leaderId) {
  e.preventDefault();
  const user = AppState.currentUser;
  const name = document.getElementById('leader-form-name').value;
  const position = document.getElementById('leader-form-position').value;
  const order = parseInt(document.getElementById('leader-form-order').value, 10);
  const photoUrl = document.getElementById('leader-form-photo').value;
  const department = document.getElementById('leader-form-dept').value;
  const classYear = document.getElementById('leader-form-year').value;
  const email = document.getElementById('leader-form-email').value;
  const phone = document.getElementById('leader-form-phone').value;
  const bio = document.getElementById('leader-form-bio').value;

  const member = {
    id: leaderId || `lead-${Date.now()}`,
    name, position, order, photoUrl, department, classYear, email, phone, bio
  };

  StorageService.saveLeadership(member, user ? user.email : 'authority@srmist.edu.in');
  closeGenericModal();
  showToast('Leadership record saved successfully');
  renderApp();
}

function deleteLeaderConfirm(id, name) {
  showConfirm('Delete Officer', `Are you sure you want to remove ${name} from leadership?`, () => {
    StorageService.deleteLeadership(id, AppState.currentUser?.email);
    showToast('Officer removed');
    renderApp();
  });
}

// Team Editor Modal
function openTeamEditorModal(teamId = null) {
  const teams = StorageService.getTeams();
  const team = teamId ? teams.find(t => t.id === teamId) : null;
  const overlay = document.getElementById('generic-modal-overlay');
  if (!overlay) return;

  overlay.innerHTML = `
    <div class="modal-box">
      <div class="modal-header">
        <h3 style="font-size: 1.15rem; font-weight: 900; text-transform: uppercase;">${team ? 'Edit Division' : 'Add Division'}</h3>
        <button onclick="closeGenericModal()" class="btn btn-secondary btn-sm" style="padding: 0.25rem;">${getIcon('x')}</button>
      </div>
      <form onsubmit="handleSaveTeamSubmit(event, '${teamId || ''}')">
        <div class="modal-body" style="display: flex; flex-direction: column; gap: 1rem;">
          <div class="form-group">
            <label class="form-label">Division Name</label>
            <input type="text" id="team-form-name" class="form-input" value="${team ? team.name : ''}" required>
          </div>
          <div class="form-group">
            <label class="form-label">Display Order</label>
            <input type="number" id="team-form-order" class="form-input" value="${team ? team.order : teams.length + 1}" required>
          </div>
          <div class="form-group">
            <label class="form-label">Description</label>
            <textarea id="team-form-desc" class="form-textarea" rows="3" required>${team ? team.description : ''}</textarea>
          </div>
          <div class="form-group">
            <label class="form-label">Responsibilities (one per line)</label>
            <textarea id="team-form-resp" class="form-textarea" rows="4">${team ? team.responsibilities.join('\n') : ''}</textarea>
          </div>
        </div>
        <div class="modal-footer">
          <button type="button" onclick="closeGenericModal()" class="btn btn-secondary">Cancel</button>
          <button type="submit" class="btn btn-primary">Save Division</button>
        </div>
      </form>
    </div>
  `;

  overlay.classList.add('active');
}

function handleSaveTeamSubmit(e, teamId) {
  e.preventDefault();
  const name = document.getElementById('team-form-name').value;
  const order = parseInt(document.getElementById('team-form-order').value, 10);
  const description = document.getElementById('team-form-desc').value;
  const respLines = document.getElementById('team-form-resp').value.split('\n').filter(r => r.trim());

  const team = {
    id: teamId || `team-${Date.now()}`,
    name: name.toUpperCase(),
    order,
    description,
    responsibilities: respLines.length > 0 ? respLines : ['Technical workshops and projects']
  };

  StorageService.saveTeam(team, AppState.currentUser?.email);
  closeGenericModal();
  showToast('Division saved successfully');
  renderApp();
}

function deleteTeamConfirm(id, name) {
  showConfirm('Delete Division', `Are you sure you want to remove division ${name}?`, () => {
    StorageService.deleteTeam(id, AppState.currentUser?.email);
    showToast('Division deleted');
    renderApp();
  });
}

// Team Member Editor Modal
function openTeamMemberEditorModal(memberId = null) {
  const members = StorageService.getTeamMembers();
  const member = memberId ? members.find(m => m.id === memberId) : null;
  const teams = StorageService.getTeams();
  const overlay = document.getElementById('generic-modal-overlay');
  if (!overlay) return;

  overlay.innerHTML = `
    <div class="modal-box">
      <div class="modal-header">
        <h3 style="font-size: 1.15rem; font-weight: 900; text-transform: uppercase;">${member ? 'Edit Team Member' : 'Add Team Member'}</h3>
        <button onclick="closeGenericModal()" class="btn btn-secondary btn-sm" style="padding: 0.25rem;">${getIcon('x')}</button>
      </div>
      <form onsubmit="handleSaveTeamMemberSubmit(event, '${memberId || ''}')">
        <div class="modal-body" style="display: flex; flex-direction: column; gap: 1rem;">
          <div class="form-group">
            <label class="form-label">Full Name</label>
            <input type="text" id="tm-form-name" class="form-input" value="${member ? member.name : ''}" required>
          </div>
          <div class="form-row form-row-2">
            <div class="form-group">
              <label class="form-label">Assigned Division</label>
              <select id="tm-form-team" class="form-select">
                ${teams.map(t => `<option value="${t.id}" ${member && member.teamId === t.id ? 'selected' : ''}>${t.name}</option>`).join('')}
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Position / Role</label>
              <input type="text" id="tm-form-pos" class="form-input" value="${member ? member.position : 'Member'}" required>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Photo URL</label>
            <input type="url" id="tm-form-photo" class="form-input" value="${member ? member.photoUrl : 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&auto=format&fit=crop&q=80'}" required>
          </div>
          <div class="form-row form-row-2">
            <div class="form-group">
              <label class="form-label">Department</label>
              <input type="text" id="tm-form-dept" class="form-input" value="${member ? member.department : 'ECE'}" required>
            </div>
            <div class="form-group">
              <label class="form-label">Class Year</label>
              <input type="text" id="tm-form-year" class="form-input" value="${member ? member.classYear : '2nd Year'}" required>
            </div>
          </div>
          <div class="form-row form-row-2">
            <div class="form-group">
              <label class="form-label">Email</label>
              <input type="email" id="tm-form-email" class="form-input" value="${member ? member.email : 'student@srmist.edu.in'}" required>
            </div>
            <div class="form-group">
              <label class="form-label">Phone</label>
              <input type="text" id="tm-form-phone" class="form-input" value="${member ? member.phone : '+91 98765 00000'}">
            </div>
          </div>
          <div class="form-group" style="display: flex; align-items: center; gap: 0.5rem; margin-top: 0.5rem;">
            <input type="checkbox" id="tm-form-head" ${member && member.isHead ? 'checked' : ''} style="width: 1.1rem; height: 1.1rem;">
            <label for="tm-form-head" style="font-size: 0.8rem; font-weight: 700;">Division Head / Lead Officer</label>
          </div>
        </div>
        <div class="modal-footer">
          <button type="button" onclick="closeGenericModal()" class="btn btn-secondary">Cancel</button>
          <button type="submit" class="btn btn-primary">Save Member</button>
        </div>
      </form>
    </div>
  `;

  overlay.classList.add('active');
}

function handleSaveTeamMemberSubmit(e, memberId) {
  e.preventDefault();
  const name = document.getElementById('tm-form-name').value;
  const teamId = document.getElementById('tm-form-team').value;
  const position = document.getElementById('tm-form-pos').value;
  const photoUrl = document.getElementById('tm-form-photo').value;
  const department = document.getElementById('tm-form-dept').value;
  const classYear = document.getElementById('tm-form-year').value;
  const email = document.getElementById('tm-form-email').value;
  const phone = document.getElementById('tm-form-phone').value;
  const isHead = document.getElementById('tm-form-head').checked;

  const tm = {
    id: memberId || `tm-${Date.now()}`,
    name, teamId, position, photoUrl, department, classYear, email, phone, isHead
  };

  StorageService.saveTeamMember(tm, AppState.currentUser?.email);
  closeGenericModal();
  showToast('Team member saved successfully');
  renderApp();
}

function deleteTeamMemberConfirm(id, name) {
  showConfirm('Remove Member', `Are you sure you want to remove ${name}?`, () => {
    StorageService.deleteTeamMember(id, AppState.currentUser?.email);
    showToast('Team member removed');
    renderApp();
  });
}

// Event Editor Modal
function openEventEditorModal(eventId = null) {
  const events = StorageService.getEvents();
  const event = eventId ? events.find(e => e.id === eventId) : null;
  const overlay = document.getElementById('generic-modal-overlay');
  if (!overlay) return;

  overlay.innerHTML = `
    <div class="modal-box modal-box-lg">
      <div class="modal-header">
        <h3 style="font-size: 1.15rem; font-weight: 900; text-transform: uppercase;">${event ? 'Edit Activity / Session' : 'Create New Activity'}</h3>
        <button onclick="closeGenericModal()" class="btn btn-secondary btn-sm" style="padding: 0.25rem;">${getIcon('x')}</button>
      </div>
      <form onsubmit="handleSaveEventSubmit(event, '${eventId || ''}')">
        <div class="modal-body" style="display: flex; flex-direction: column; gap: 1rem;">
          <div class="form-group">
            <label class="form-label">Session Name</label>
            <input type="text" id="evt-form-name" class="form-input" value="${event ? event.name : ''}" required>
          </div>
          <div class="form-row form-row-3">
            <div class="form-group">
              <label class="form-label">Activity Type</label>
              <select id="evt-form-type" class="form-select">
                <option value="WORKSHOP" ${event && event.type === 'WORKSHOP' ? 'selected' : ''}>WORKSHOP</option>
                <option value="WEBINAR" ${event && event.type === 'WEBINAR' ? 'selected' : ''}>WEBINAR</option>
                <option value="IDEATHON" ${event && event.type === 'IDEATHON' ? 'selected' : ''}>IDEATHON</option>
                <option value="COMPETITION" ${event && event.type === 'COMPETITION' ? 'selected' : ''}>COMPETITION</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Status</label>
              <select id="evt-form-status" class="form-select">
                <option value="UPCOMING" ${event && event.status === 'UPCOMING' ? 'selected' : ''}>UPCOMING</option>
                <option value="COMPLETED" ${event && event.status === 'COMPLETED' ? 'selected' : ''}>COMPLETED</option>
                <option value="LOCKED" ${event && event.status === 'LOCKED' ? 'selected' : ''}>LOCKED</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Unlock Date (if locked)</label>
              <input type="date" id="evt-form-unlock" class="form-input" value="${event ? event.unlockDate || '' : ''}">
            </div>
          </div>
          <div class="form-row form-row-3">
            <div class="form-group">
              <label class="form-label">Date (e.g. 19 August 2026)</label>
              <input type="text" id="evt-form-date" class="form-input" value="${event ? event.date : '19 August 2026'}" required>
            </div>
            <div class="form-group">
              <label class="form-label">Time Slot</label>
              <input type="text" id="evt-form-time" class="form-input" value="${event ? event.time : '12:40 PM – 1:30 PM'}" required>
            </div>
            <div class="form-group">
              <label class="form-label">Venue</label>
              <input type="text" id="evt-form-venue" class="form-input" value="${event ? event.venue : 'ECE Embedded Systems Lab'}" required>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Description</label>
            <textarea id="evt-form-desc" class="form-textarea" rows="2" required>${event ? event.description : ''}</textarea>
          </div>
          <div class="form-group">
            <label class="form-label">Problem Statement (Optional)</label>
            <input type="text" id="evt-form-prob" class="form-input" value="${event ? event.problemStatement || '' : ''}">
          </div>
          <div class="form-group">
            <label class="form-label">Objectives (one per line)</label>
            <textarea id="evt-form-obj" class="form-textarea" rows="3">${event && event.objectives ? event.objectives.join('\n') : ''}</textarea>
          </div>
          <div class="form-group">
            <label class="form-label">Registration URL Link</label>
            <input type="url" id="evt-form-link" class="form-input" value="${event ? event.registrationLink || '' : ''}">
          </div>
        </div>
        <div class="modal-footer">
          <button type="button" onclick="closeGenericModal()" class="btn btn-secondary">Cancel</button>
          <button type="submit" class="btn btn-primary">Save Activity</button>
        </div>
      </form>
    </div>
  `;

  overlay.classList.add('active');
}

function handleSaveEventSubmit(e, eventId) {
  e.preventDefault();
  const name = document.getElementById('evt-form-name').value;
  const type = document.getElementById('evt-form-type').value;
  const status = document.getElementById('evt-form-status').value;
  const unlockDate = document.getElementById('evt-form-unlock').value;
  const date = document.getElementById('evt-form-date').value;
  const time = document.getElementById('evt-form-time').value;
  const venue = document.getElementById('evt-form-venue').value;
  const description = document.getElementById('evt-form-desc').value;
  const problemStatement = document.getElementById('evt-form-prob').value;
  const objectives = document.getElementById('evt-form-obj').value.split('\n').filter(o => o.trim());
  const registrationLink = document.getElementById('evt-form-link').value;

  const event = {
    id: eventId || `event-${Date.now()}`,
    name, type, status, unlockDate, date, time, venue, description, problemStatement,
    objectives: objectives.length > 0 ? objectives : undefined,
    registrationLink: registrationLink || undefined,
    photos: []
  };

  StorageService.saveEvent(event, AppState.currentUser?.email);
  closeGenericModal();
  showToast('Activity session saved successfully');
  renderApp();
}

function toggleEventStatus(id) {
  const event = StorageService.getEventById(id);
  if (!event) return;
  const nextStatus = event.status === 'LOCKED' ? 'UPCOMING' : event.status === 'UPCOMING' ? 'COMPLETED' : 'LOCKED';
  StorageService.updateEventStatus(id, nextStatus, AppState.currentUser?.email);
  showToast(`Event status updated to ${nextStatus}`);
  renderApp();
}

function deleteEventConfirm(id, name) {
  showConfirm('Delete Activity', `Are you sure you want to delete session ${name}?`, () => {
    StorageService.deleteEvent(id, AppState.currentUser?.email);
    showToast('Activity deleted');
    renderApp();
  });
}

// Media Upload Modal
function openMediaUploadModal() {
  const overlay = document.getElementById('generic-modal-overlay');
  if (!overlay) return;

  overlay.innerHTML = `
    <div class="modal-box">
      <div class="modal-header">
        <h3 style="font-size: 1.15rem; font-weight: 900; text-transform: uppercase;">Upload Gallery Image</h3>
        <button onclick="closeGenericModal()" class="btn btn-secondary btn-sm" style="padding: 0.25rem;">${getIcon('x')}</button>
      </div>
      <form onsubmit="handleSaveMediaSubmit(event)">
        <div class="modal-body" style="display: flex; flex-direction: column; gap: 1rem;">
          <div class="form-group">
            <label class="form-label">Image Title</label>
            <input type="text" id="media-form-title" class="form-input" placeholder="Microcontroller Bootcamp" required>
          </div>
          <div class="form-group">
            <label class="form-label">Category</label>
            <select id="media-form-cat" class="form-select">
              <option value="Workshops">Workshops</option>
              <option value="Events">Events</option>
              <option value="Webinars">Webinars</option>
              <option value="Competitions">Competitions</option>
              <option value="Projects">Projects</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Image URL</label>
            <input type="url" id="media-form-url" class="form-input" placeholder="https://images.unsplash.com/..." required>
          </div>
          <div class="form-group">
            <label class="form-label">Event Date</label>
            <input type="text" id="media-form-date" class="form-input" placeholder="12 August 2026" required>
          </div>
          <div class="form-group">
            <label class="form-label">Description</label>
            <textarea id="media-form-desc" class="form-textarea" rows="2"></textarea>
          </div>
        </div>
        <div class="modal-footer">
          <button type="button" onclick="closeGenericModal()" class="btn btn-secondary">Cancel</button>
          <button type="submit" class="btn btn-primary">Add Image</button>
        </div>
      </form>
    </div>
  `;

  overlay.classList.add('active');
}

function handleSaveMediaSubmit(e) {
  e.preventDefault();
  const title = document.getElementById('media-form-title').value;
  const category = document.getElementById('media-form-cat').value;
  const imageUrl = document.getElementById('media-form-url').value;
  const date = document.getElementById('media-form-date').value;
  const description = document.getElementById('media-form-desc').value;

  const item = {
    id: `media-${Date.now()}`,
    title, category, imageUrl, date, description
  };

  StorageService.saveMedia(item, AppState.currentUser?.email);
  closeGenericModal();
  showToast('Image added to gallery');
  renderApp();
}

function deleteMediaConfirm(id, title) {
  showConfirm('Delete Image', `Are you sure you want to remove ${title}?`, () => {
    StorageService.deleteMedia(id, AppState.currentUser?.email);
    showToast('Image removed');
    renderApp();
  });
}

// Vision Mission & Settings Handlers
function saveVisionMissionHandler(e) {
  e.preventDefault();
  const about = document.getElementById('vm-about').value;
  const purpose = document.getElementById('vm-purpose').value;
  const vision = document.getElementById('vm-vision').value;
  const motto = document.getElementById('vm-motto').value;
  const mission = document.getElementById('vm-mission').value.split('\n').filter(s => s.trim());
  const objectives = document.getElementById('vm-objectives').value.split('\n').filter(s => s.trim());
  const benefits = document.getElementById('vm-benefits').value.split('\n').filter(s => s.trim());
  const whatStudentsLearn = document.getElementById('vm-learn').value.split('\n').filter(s => s.trim());

  const current = StorageService.getVisionMission();
  const updated = {
    ...current,
    about, purpose, vision, motto, mission, objectives, benefits, whatStudentsLearn
  };

  StorageService.saveVisionMission(updated, AppState.currentUser?.email);
  showToast('Vision & Mission Charter updated successfully');
  renderApp();
}

function saveSettingsHandler(e) {
  e.preventDefault();
  const weeklyScheduleNote = document.getElementById('set-schedule').value;
  const activityDay = document.getElementById('set-act-day').value;
  const releaseDay = document.getElementById('set-rel-day').value;
  const instagramUrl = document.getElementById('set-insta').value;
  const whatsappUrl = document.getElementById('set-wa').value;

  const current = StorageService.getSettings();
  const updated = {
    ...current,
    weeklyScheduleNote, activityDay, releaseDay, instagramUrl, whatsappUrl
  };

  StorageService.saveSettings(updated, AppState.currentUser?.email);
  showToast('Website settings updated successfully');
  renderApp();
}

function clearAuditConfirm() {
  showConfirm('Clear System Logs', 'Are you sure you want to purge all historical audit logs?', () => {
    StorageService.clearAuditLogs(AppState.currentUser?.email);
    showToast('Audit logs cleared');
    renderApp();
  });
}
