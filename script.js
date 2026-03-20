// ===== State =====
const state = {
  darkMode: localStorage.getItem('theme') === 'dark',
  fontSize: parseInt(localStorage.getItem('fontSize')) || 16,
  fontControlsVisible: false,
  tocOpen: false,
};

// ===== DOM =====
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

// ===== Init =====
document.addEventListener('DOMContentLoaded', () => {
  applyTheme();
  applyFontSize();
  initProgressBar();
  initTOC();
  initThemeToggle();
  initFontControls();
});

// ===== Theme =====
function applyTheme() {
  document.documentElement.setAttribute('data-theme', state.darkMode ? 'dark' : 'light');
  const icon = $('#theme-icon');
  if (icon) icon.textContent = state.darkMode ? '☀️' : '🌙';
}

function initThemeToggle() {
  const btn = $('#theme-toggle');
  if (!btn) return;
  btn.addEventListener('click', () => {
    state.darkMode = !state.darkMode;
    localStorage.setItem('theme', state.darkMode ? 'dark' : 'light');
    applyTheme();
  });
}

// ===== Font Size =====
function applyFontSize() {
  document.documentElement.style.setProperty('--font-size', state.fontSize + 'px');
}

function changeFontSize(delta) {
  state.fontSize = Math.max(12, Math.min(24, state.fontSize + delta));
  localStorage.setItem('fontSize', state.fontSize);
  applyFontSize();
}

function initFontControls() {
  const toggleBtn = $('#font-toggle');
  const controls = $('.font-controls');
  if (!toggleBtn || !controls) return;

  toggleBtn.addEventListener('click', () => {
    state.fontControlsVisible = !state.fontControlsVisible;
    controls.classList.toggle('visible', state.fontControlsVisible);
  });

  $('#font-increase')?.addEventListener('click', () => changeFontSize(1));
  $('#font-decrease')?.addEventListener('click', () => changeFontSize(-1));

  // Close when tapping outside
  document.addEventListener('click', (e) => {
    if (state.fontControlsVisible && !controls.contains(e.target) && e.target !== toggleBtn) {
      state.fontControlsVisible = false;
      controls.classList.remove('visible');
    }
  });
}

// ===== Progress Bar =====
function initProgressBar() {
  const bar = $('.progress-bar');
  if (!bar) return;

  const update = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = progress + '%';
  };

  window.addEventListener('scroll', update, { passive: true });
  update();
}

// ===== Table of Contents =====
function initTOC() {
  const tocBtn = $('#toc-toggle');
  const overlay = $('.toc-overlay');
  const panel = $('.toc-panel');
  if (!tocBtn || !overlay || !panel) return;

  const openTOC = () => {
    state.tocOpen = true;
    overlay.classList.add('active');
    panel.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  const closeTOC = () => {
    state.tocOpen = false;
    overlay.classList.remove('active');
    panel.classList.remove('active');
    document.body.style.overflow = '';
  };

  tocBtn.addEventListener('click', openTOC);
  overlay.addEventListener('click', closeTOC);

  $$('.toc-item').forEach((item) => {
    item.addEventListener('click', () => {
      closeTOC();
      const target = document.getElementById(item.dataset.target);
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 350);
      }
    });
  });
}
