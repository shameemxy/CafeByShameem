/* Shared behaviour: full-page theme engine, CBS.roving (FIXES ALL TOGGLES),
   scroll-aware floating bar, safe clipboard copy, 3D footer tilt, toast */
(function () {
  'use strict';
  const CBS = (window.CBS = window.CBS || {});
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const THEME_COLORS = {
    espresso: '#18100a',
    kaapi:    '#562615',
    matcha:   '#3a4629',
    mocha:    '#341e21',
    filter:   '#2c3028',
    cold:     '#1b242a'
  };

  /* 1. Full-Page Theme Engine --------------------------------------------- */
  CBS.setTheme = function (theme) {
    if (!THEME_COLORS[theme]) return;
    document.documentElement.dataset.theme = theme;
    const meta = document.getElementById('meta-theme-color');
    if (meta) meta.setAttribute('content', THEME_COLORS[theme]);
    try { localStorage.setItem('cbs-theme', theme); } catch (e) {}
    document.querySelectorAll('[data-set-theme]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.dataset.setTheme === theme));
    });
    window.dispatchEvent(new CustomEvent('cbs:theme', { detail: { theme: theme } }));
  };

  const initial = document.documentElement.dataset.theme || 'espresso';
  document.querySelectorAll('[data-set-theme]').forEach(function (btn) {
    btn.setAttribute('aria-pressed', String(btn.dataset.setTheme === initial));
    btn.addEventListener('click', function () { CBS.setTheme(btn.dataset.setTheme); });
  });

  /* 2. Roving radio / tab group helper (revives Brew Lab + Notes toggles) - */
  CBS.roving = function (group, itemSel, attr, onSelect) {
    if (!group) return { select: function () {} };
    const items = function () { return Array.from(group.querySelectorAll(itemSel)); };
    const select = function (el, focus) {
      items().forEach(function (i) {
        const on = i === el;
        i.setAttribute(attr, String(on));
        i.tabIndex = on ? 0 : -1;
      });
      if (focus) el.focus();
      if (onSelect) onSelect(el);
    };
    group.addEventListener('click', function (e) {
      const el = e.target.closest(itemSel);
      if (el) select(el, false);
    });
    group.addEventListener('keydown', function (e) {
      const list = items();
      const i = list.indexOf(document.activeElement);
      if (i < 0) return;
      let n = -1;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') n = (i + 1) % list.length;
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') n = (i - 1 + list.length) % list.length;
      else if (e.key === 'Home') n = 0;
      else if (e.key === 'End') n = list.length - 1;
      if (n >= 0) {
        e.preventDefault();
        select(list[n], true);
      }
    });
    const cur = items().find(function (i) { return i.getAttribute(attr) === 'true'; }) || items()[0];
    items().forEach(function (i) { i.tabIndex = i === cur ? 0 : -1; });
    return { select: function (el) { select(el, false); } };
  };

  /* 3. Scroll-aware floating bar (prevents header/headline collision) ----- */
  const floatBar = document.getElementById('float-bar');
  if (floatBar) {
    const syncBar = function () {
      floatBar.classList.toggle('is-scrolled', window.scrollY > 36);
    };
    syncBar();
    window.addEventListener('scroll', syncBar, { passive: true });
  }

  /* 4. Safe clipboard helper (works on http, https, file://, and iframes) - */
  CBS.copyText = function (text, okMsg) {
    const fallback = function () {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(ta);
        CBS.toast(ok ? (okMsg || 'Copied') : 'Could not copy automatically');
      } catch (e) {
        CBS.toast('Copy is unavailable in this browser');
      }
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        CBS.toast(okMsg || 'Copied');
      }, fallback);
    } else {
      fallback();
    }
  };

  /* 5. Toast -------------------------------------------------------------- */
  let toastEl, toastTimer;
  CBS.toast = function (msg) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'toast';
      toastEl.setAttribute('role', 'status');
      toastEl.setAttribute('aria-live', 'polite');
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    requestAnimationFrame(function () { toastEl.classList.add('is-on'); });
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('is-on'); }, 2400);
  };

  /* 6. Interactive 3D Perspective Tilt for Studio Footer ------------------ */
  if (!reduceMotion && window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('[data-tilt-stage]').forEach(function (stage) {
      const card = stage.querySelector('[data-tilt-card]');
      if (!card) return;
      stage.addEventListener('pointermove', function (e) {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        const rx = (0.5 - py) * 11;
        const ry = (px - 0.5) * 13;
        card.style.transform = 'rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg) scale(1.015)';
        card.style.setProperty('--sx', (px * 100).toFixed(1) + '%');
        card.style.setProperty('--sy', (py * 100).toFixed(1) + '%');
      });
      stage.addEventListener('pointerleave', function () {
        card.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
        card.style.setProperty('--sx', '50%');
        card.style.setProperty('--sy', '40%');
      });
    });
  }

  /* 7. Scroll reveal & footer year ---------------------------------------- */
  const reveals = document.querySelectorAll('[data-reveal]');
  if (reveals.length && !reduceMotion && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.1 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();
