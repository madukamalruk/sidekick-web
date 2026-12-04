const root = document.documentElement;
const colorPreference = matchMedia('(prefers-color-scheme: dark)');
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = matchMedia('(hover: hover) and (pointer: fine)');

function readPreference(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}
function writePreference(key, value) {
  try { localStorage.setItem(key, value); } catch { /* ignore */ }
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
