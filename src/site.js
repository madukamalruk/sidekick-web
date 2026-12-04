const root = document.documentElement;
const colorPreference = matchMedia('(prefers-color-scheme: dark)');
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = matchMedia('(hover: hover) and (pointer: fine)');

function readPreference(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}

function writePreference(key, value) {
  try { localStorage.setItem(key, value); } catch { /* Preferences remain active for this page. */ }
}

const themeButton = document.querySelector('[data-theme-toggle]');
const currentTheme = () => root.dataset.theme || (colorPreference.matches ? 'dark' : 'light');
function reflectTheme() {
  if (!themeButton) return;
  const dark = currentTheme() === 'dark';
  themeButton.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.content = dark ? '#0D0D0F' : '#F7F7F5';
}
if (themeButton) {
  themeButton.addEventListener('click', () => {
    root.dataset.theme = currentTheme() === 'dark' ? 'light' : 'dark';
    writePreference('sidekick-theme', root.dataset.theme);
    reflectTheme();
  });
}
colorPreference.addEventListener('change', reflectTheme);
reflectTheme();

const header = document.querySelector('.site-header');
const menu = document.querySelector('.menu-button');
function setMenu(open) {
  if (!header || !menu) return;
  header.classList.toggle('menu-open', open);
  menu.setAttribute('aria-expanded', String(open));
}
if (menu && header) {
  menu.addEventListener('click', () => setMenu(!header.classList.contains('menu-open')));
  document.querySelector('.nav-links')?.addEventListener('click', event => {
    if (event.target.closest('a')) setMenu(false);
  });
  header.addEventListener('keydown', event => {
    if (event.key === 'Escape' && header.classList.contains('menu-open')) {
      setMenu(false);
      menu.focus();
    }
  });
}

for (const link of document.querySelectorAll('.nav-links a, .footer-layout nav a')) {
  const target = new URL(link.href);
  if (!target.hash && target.pathname === location.pathname) link.setAttribute('aria-current', 'page');
}

/* Tabbed Phone & Feature Sections */
for (const tablist of document.querySelectorAll('[data-tabs]')) {
  const tabs = [...tablist.querySelectorAll('[role="tab"]')];
  const title = tablist.closest('[data-phone]')?.querySelector('[data-phone-title]');
  function showTab(selected, animate = true) {
    if (selected.getAttribute('aria-selected') === 'true') return;
    for (const tab of tabs) {
      const active = tab === selected;
      const panel = document.getElementById(tab.getAttribute('aria-controls'));
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      if (panel) {
        panel.hidden = !active;
        panel.classList.toggle('is-active', active && animate && !motionPreference.matches);
      }
    }
    if (title) title.textContent = selected.textContent.trim();
  }
  tablist.addEventListener('click', event => {
    const selected = event.target.closest('[role="tab"]');
    if (selected) showTab(selected, event.detail > 0);
  });
  tablist.addEventListener('keydown', event => {
    const index = tabs.indexOf(event.target);
    if (index < 0) return;
    const next = {
      ArrowLeft: (index - 1 + tabs.length) % tabs.length,
      ArrowRight: (index + 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    tabs[next].focus();
    showTab(tabs[next], false);
  });
}

/* Public Privacy Blur across Phone & Wallet Cards */
const privacyToggles = [...document.querySelectorAll('[data-privacy-toggle]')];
const secretFields = [...document.querySelectorAll('.secret')];
const privacyStatus = document.querySelector('[data-privacy-status]');
let masked = false;

for (const field of secretFields) {
  const val = field.querySelector('.secret-value');
  if (!val) continue;
  const blur = document.createElement('span');
  blur.className = 'secret-blur';
  blur.setAttribute('aria-hidden', 'true');
  blur.textContent = val.textContent;
  field.append(blur);
}

function syncBlurText(field) {
  const val = field.querySelector('.secret-value');
  const blur = field.querySelector('.secret-blur');
  if (val && blur) blur.textContent = val.textContent;
}

for (const toggle of privacyToggles) {
  toggle.addEventListener('click', () => {
    masked = !masked;
    for (const button of privacyToggles) {
      button.setAttribute('aria-pressed', String(masked));
    }
    for (const field of secretFields) {
      syncBlurText(field);
      field.classList.toggle('is-masked', masked);
      field.querySelector('.secret-value')?.setAttribute('aria-hidden', String(masked));
      field.querySelector('.secret-mask')?.setAttribute('aria-hidden', String(!masked));
    }
    if (privacyStatus) {
      privacyStatus.textContent = masked
        ? 'Sample amounts, index, account number, and NIC hidden.'
        : 'Sample amounts, index, account number, and NIC shown.';
    }
  });
}

/* Interactive Today Mode Switch (Safe-to-Spend vs Bills & IOUs Only) */
const todayModeGroup = document.querySelector('[data-today-mode]');
if (todayModeGroup) {
  const modeButtons = [...todayModeGroup.querySelectorAll('button[data-mode]')];
  const heroLabel = document.querySelector('[data-today-hero-label]');
  const heroValue = document.querySelector('[data-today-hero-value]');
  const heroSub = document.querySelector('[data-today-hero-sub]');
  const modeCopy = {
    budget: {
      label: 'Safe-to-Spend',
      value: 'Rs. 601.66',
      mask: 'Rs. •••••',
      sub: 'Available today · +Rs. 5,000 income',
    },
    bills: {
      label: 'Bills & IOUs Only',
      value: 'Rs. 14,500.00',
      mask: 'Rs. ••••••••',
      sub: '2 fixed bills due soon · IOU +Rs. 450',
    },
  };
  todayModeGroup.addEventListener('click', event => {
    const btn = event.target.closest('button[data-mode]');
    if (!btn) return;
    const mode = btn.dataset.mode;
    const data = modeCopy[mode];
    if (!data) return;
    for (const b of modeButtons) b.setAttribute('aria-pressed', String(b === btn));
    if (heroLabel) heroLabel.textContent = data.label;
    if (heroValue) {
      heroValue.querySelector('.secret-value').textContent = data.value;
      heroValue.querySelector('.secret-mask').textContent = data.mask;
      syncBlurText(heroValue);
    }
    if (heroSub) heroSub.textContent = data.sub;
  });
}

/* Interactive Ledger < Month > Switcher */
const monthNav = document.querySelector('[data-month-nav]');
if (monthNav) {
  const months = [
    { name: 'September', value: 'Rs. 1,140.00', mask: 'Rs. •••••••', sub: 'Income Rs. 28,000 · Spent Rs. 15,600' },
    { name: 'October', value: 'Rs. 601.66', mask: 'Rs. •••••', sub: 'Safe to spend today · +Rs. 5,000 income' },
  ];
  let monthIdx = 1;
  const monthLabel = monthNav.querySelector('[data-month-label]');
  const ledgerValue = document.querySelector('[data-ledger-value]');
  const ledgerSub = document.querySelector('[data-ledger-sub]');
  monthNav.addEventListener('click', event => {
    const dir = event.target.closest('button[data-dir]')?.dataset.dir;
    if (!dir) return;
    monthIdx = (monthIdx + (dir === 'next' ? 1 : -1) + months.length) % months.length;
    const m = months[monthIdx];
    if (monthLabel) monthLabel.textContent = m.name;
    if (ledgerValue) {
      ledgerValue.querySelector('.secret-value').textContent = m.value;
      ledgerValue.querySelector('.secret-mask').textContent = m.mask;
      syncBlurText(ledgerValue);
    }
    if (ledgerSub) ledgerSub.textContent = m.sub;
  });
}

/* Tactile Micro-Tilt on Interactive Wallet Pass Cards (Desktop fine pointer, reduced-motion safe) */
if (finePointer.matches && !motionPreference.matches) {
  for (const card of document.querySelectorAll('.wallet')) {
    card.addEventListener('pointermove', event => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `translateY(-4px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) scale(1.012)`;
    });
    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });
  }
}

/* 1-Tap Copy Feedback */
const copyStatus = document.querySelector('[data-copy-status]');
for (const button of document.querySelectorAll('[data-copy]')) {
  const label = button.querySelector('span');
  const defaultLabel = label ? label.textContent : '';
  const symbol = button.querySelector('use');
  let reset;
  button.addEventListener('click', async () => {
    const sample = button.dataset.copy;
    const kind = button.dataset.copyLabel || defaultLabel;
    clearTimeout(reset);
    try {
      await navigator.clipboard.writeText(sample);
      if (copyStatus) copyStatus.textContent = `${kind} copied to clipboard.`;
      if (label) label.textContent = 'Copied';
      if (symbol) symbol.setAttribute('href', '#i-check');
      reset = setTimeout(() => {
        if (label) label.textContent = defaultLabel;
        if (symbol) symbol.setAttribute('href', '#i-copy');
      }, 1800);
    } catch {
      if (label) label.textContent = defaultLabel;
      if (symbol) symbol.setAttribute('href', '#i-copy');
      if (copyStatus) copyStatus.textContent = `Copy manually: ${sample}`;
    }
  });
}

/* Release Links from config.js */
function releaseUrl(key) {
  try {
    const url = new URL(window.SIDEKICK_LINKS?.[key]);
    if (url.protocol !== 'https:' || url.username || url.password) return null;
    if (key === 'FEEDBACK_FORM_URL') {
      const isForm = (url.hostname === 'docs.google.com' && url.pathname.startsWith('/forms/')) ||
        (url.hostname === 'forms.gle' && url.pathname.length > 1);
      if (!isForm) return null;
    }
    return url.href;
  } catch { return null; }
}

const releaseStatus = document.getElementById('release-status');
const pending = [];
for (const link of document.querySelectorAll('[data-link]')) {
  const key = link.dataset.link;
  const url = releaseUrl(key);
  if (url) {
    link.href = url;
    link.hidden = false;
  } else if (key !== 'FEEDBACK_FORM_URL') {
    const isAndroid = key === 'ANDROID_APK_URL';
    pending.push(isAndroid ? 'APK' : 'web app');
    link.addEventListener('click', () => {
      if (!releaseStatus) return;
      releaseStatus.textContent = isAndroid ? 'The Android APK release link is pending.' : 'The web app release link is pending.';
      releaseStatus.focus({ preventScroll: true });
    });
  }
}
if (releaseStatus) {
  releaseStatus.hidden = pending.length === 0;
  if (pending.length === 1) releaseStatus.textContent = `The ${pending[0]} release link is pending.`;
}
if (releaseUrl('FEEDBACK_FORM_URL')) {
  for (const status of document.querySelectorAll('[data-form-status]')) status.hidden = true;
}

/* Bilingual Legal Language Switch */
const languageButtons = [...document.querySelectorAll('[data-language]')];
if (languageButtons.length) {
  const translations = [...document.querySelectorAll('[data-translation]')];
  function setLanguage(language) {
    for (const article of translations) article.hidden = article.lang !== language;
    for (const button of languageButtons) button.setAttribute('aria-pressed', String(button.dataset.language === language));
  }
  setLanguage(readPreference('sidekick-legal-language') === 'si' ? 'si' : 'en');
  for (const button of languageButtons) {
    button.addEventListener('click', () => {
      setLanguage(button.dataset.language);
      writePreference('sidekick-legal-language', button.dataset.language);
    });
  }
}

/* Scroll Reveals — never flicker above-fold content */
if ('IntersectionObserver' in window && !motionPreference.matches) {
  const targets = [...document.querySelectorAll('[data-reveal]')];
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.remove('reveal-ready');
      entry.target.classList.add('reveal-shown');
      reveal.unobserve(entry.target);
    }
  }, { threshold: 0.12 });

  for (const element of targets) {
    const rect = element.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) continue;
    element.classList.add('reveal-ready');
    reveal.observe(element);
  }
}
