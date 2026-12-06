/* Home: Kumo full-page stage, scroll scrubber, Editorial Hover-Index + Photo Gallery */
(function () {
  'use strict';
  const CBS = window.CBS || {};

  const ITEMS = {
    espresso: {
      theme: 'espresso',
      fontClass: 'rf-modern',
      title: 'Iced Latte',
      spec: '1:2 · 18g',
      headline: 'Choose your daily brew',
      recipeHref: 'recipes.html#iced-latte',
      photo: 'assets/cafe/hero-espresso.webp',
      dose: '18 g', temp: '93 °C', time: '0:30',
      stages: [
        { at: 0.00, tag: '01 · Dial the Dose', note: '18g finely ground medium-dark espresso leveled cleanly in a 58mm basket.' },
        { at: 0.35, tag: '02 · Pull the Shot', note: 'Extract 36g of syrupy tiger-striped espresso in 27–30 seconds at 93 °C.' },
        { at: 0.70, tag: '03 · Cascade Over Ice', note: 'Pour slowly over cold milk and clear ice so amber crema ribbons settle naturally.' }
      ]
    },
    kaapi: {
      theme: 'kaapi',
      fontClass: 'rf-craft',
      title: 'Filter Kaapi',
      spec: '80/20 · Decoction',
      headline: 'Pulled high, frothed warm',
      recipeHref: 'recipes.html#filter-kaapi',
      photo: 'assets/cafe/hero-kaapi.webp',
      dose: '24 g', temp: '90 °C', time: '18 min',
      stages: [
        { at: 0.00, tag: '01 · Press the Bed', note: '24g of 80% Arabica, 20% roasted chicory lightly tamped under the brass plunger.' },
        { at: 0.35, tag: '02 · Slow Gravity Drip', note: 'Pour 120ml off-boil water and cover for 15–20 minutes—never stir the upper chamber.' },
        { at: 0.70, tag: '03 · Pull to Froth', note: 'Combine 60ml thick decoction with steaming milk and pull high between tumbler and davara.' }
      ]
    },
    matcha: {
      theme: 'matcha',
      fontClass: 'rf-botanical',
      title: 'Ceremonial Matcha',
      spec: '3g · 75°C',
      headline: 'Whisked clean over ice',
      recipeHref: 'recipes.html#matcha',
      photo: 'assets/cafe/hero-matcha.webp',
      dose: '3 g', temp: '75 °C', time: '1:30',
      stages: [
        { at: 0.00, tag: '01 · Sift Fine', note: 'Pass 3g of first-harvest stone-milled matcha through a fine mesh into a warm chawan.' },
        { at: 0.35, tag: '02 · Whisk the Jade', note: 'Add 50ml water at 75 °C and whisk briskly in a tight W-pattern until glossy microfoam forms.' },
        { at: 0.70, tag: '03 · Layer Over Milk', note: 'Float the concentrated matcha gently across chilled oat or whole milk over crystal ice.' }
      ]
    },
    mocha: {
      theme: 'mocha',
      fontClass: 'rf-craft',
      title: 'Cacao Mocha',
      spec: '70% · Double Shot',
      headline: 'Dark cacao meets espresso',
      recipeHref: 'recipes.html#mocha',
      photo: 'assets/cafe/hero-mocha.webp',
      dose: '18g + 15g', temp: '93 °C', time: '2:00',
      stages: [
        { at: 0.00, tag: '01 · Melt Real Cacao', note: 'Pull a hot double shot directly onto 15g of chopped 70% dark chocolate and flaky salt.' },
        { at: 0.35, tag: '02 · Emulsify Smooth', note: 'Swirl until espresso oils and cacao butter merge into a glossy dark ganache.' },
        { at: 0.70, tag: '03 · Chill & Dust', note: 'Pour over cold milk and ice, crown with whipped cocoa cream, and dust with raw cacao.' }
      ]
    }
  };

  const ORDER = ['espresso', 'kaapi', 'matcha', 'mocha'];
  let activeKey = ITEMS[document.documentElement.dataset.theme] ? document.documentElement.dataset.theme : 'espresso';

  const cards = Array.from(document.querySelectorAll('.ing-card'));
  const photos = Array.from(document.querySelectorAll('.stage-photo'));
  const cupTitle = document.getElementById('cup-title');
  const cupSpec = document.getElementById('cup-spec');
  const cupBadge = document.getElementById('cup-badge');
  const headline = document.getElementById('stage-headline');
  const fallbackImg = document.getElementById('scroll-fallback-img');
  const recipeLink = document.getElementById('scroll-recipe-link');
  const stepTag = document.getElementById('brew-step-tag');
  const stepNote = document.getElementById('brew-step-note');
  const teleDose = document.getElementById('tele-dose');
  const teleTemp = document.getElementById('tele-temp');
  const teleTime = document.getElementById('tele-time');
  const progressFill = document.getElementById('brew-progress-fill');
  const framePill = document.getElementById('frame-pill');

  let lastProgress = 0;

  function applyItem(key, syncTheme) {
    const item = ITEMS[key];
    if (!item) return;
    activeKey = key;

    if (syncTheme && CBS.setTheme) CBS.setTheme(item.theme);

    cards.forEach(function (btn) {
      btn.setAttribute('aria-selected', String(btn.dataset.item === key));
    });
    photos.forEach(function (img) {
      img.classList.toggle('is-active', img.dataset.photo === key);
    });

    if (cupTitle) {
      cupTitle.textContent = item.title;
      cupTitle.className = 'cup-title ' + item.fontClass;
    }
    if (cupSpec) cupSpec.textContent = item.spec;
    if (cupBadge) cupBadge.href = item.recipeHref;
    if (headline) headline.textContent = item.headline;
    if (fallbackImg) fallbackImg.src = item.photo;
    if (recipeLink) recipeLink.href = item.recipeHref;
    if (teleDose) teleDose.textContent = item.dose;
    if (teleTemp) teleTemp.textContent = item.temp;
    if (teleTime) teleTime.textContent = item.time;
    updateScrollStage(lastProgress);
  }

  cards.forEach(function (btn) {
    btn.addEventListener('click', function () { applyItem(btn.dataset.item, true); });
  });

  window.addEventListener('cbs:theme', function (e) {
    const t = e.detail && e.detail.theme;
    if (ITEMS[t] && t !== activeKey) applyItem(t, false);
  });

  document.addEventListener('keydown', function (e) {
    if (e.target.closest('input, textarea, select')) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      const idx = ORDER.indexOf(activeKey);
      const next = ORDER[(idx + (e.key === 'ArrowRight' ? 1 : -1) + ORDER.length) % ORDER.length];
      applyItem(next, true);
    }
  });

  /* Editorial Hover-Index + Photo Gallery Toggle -------------------------- */
  const edRows = document.getElementById('ed-rows');
  const viewIndex = document.getElementById('view-index');
  const viewGrid = document.getElementById('view-grid');
  const prevImg = document.getElementById('ed-preview-img');
  const prevTitle = document.getElementById('ed-preview-title');
  const prevSpec = document.getElementById('ed-preview-spec');
  const prevBlurb = document.getElementById('ed-preview-blurb');
  const polaroid = document.getElementById('ed-polaroid');

  if (CBS.recipes && edRows && viewGrid) {
    edRows.innerHTML = CBS.recipes.map(function (r, idx) {
      const num = String(idx + 1).padStart(2, '0');
      return '<a class="ed-row' + (idx === 0 ? ' is-preview' : '') + '" href="recipes.html#' + r.id + '" data-rid="' + r.id + '">' +
        '<span class="ed-num">' + num + '</span>' +
        '<span class="ed-name ' + r.fontClass + '">' + r.name + '</span>' +
        '<span class="ed-meta">' + r.category + ' · ' + r.ratio + '</span>' +
        '<span class="ed-arrow" aria-hidden="true">→</span></a>';
    }).join('');

    viewGrid.innerHTML = CBS.recipes.map(function (r) {
      return '<a class="photo-card" href="recipes.html#' + r.id + '">' +
        '<div class="photo-card-media"><img src="' + r.photo + '" alt="' + r.name + '" loading="lazy"><span class="photo-card-pill">' + r.category + '</span></div>' +
        '<div class="photo-card-body">' +
        '<div class="photo-card-sub"><span>' + r.ratio + '</span><span>' + r.time + '</span></div>' +
        '<h3 class="' + r.fontClass + '">' + r.name + '</h3>' +
        '<p>' + r.blurb + '</p>' +
        '<span class="photo-card-open">Open recipe ' + CBS.icons.arrow + '</span>' +
        '</div></a>';
    }).join('');

    const previewRecipe = function (id, rowEl) {
      const r = CBS.byId(id);
      if (!r) return;
      edRows.querySelectorAll('.ed-row').forEach(function (el) {
        el.classList.toggle('is-preview', el === rowEl);
      });
      if (prevImg) { prevImg.src = r.photo; prevImg.alt = r.name; }
      if (prevTitle) { prevTitle.textContent = r.name; prevTitle.className = 'polaroid-title ' + r.fontClass; }
      if (prevSpec) prevSpec.textContent = r.ratio + ' · ' + r.time;
      if (prevBlurb) prevBlurb.textContent = r.blurb;
      if (polaroid) {
        const tilt = ((CBS.recipes.indexOf(r) % 3) - 1) * 2.2;
        polaroid.style.transform = 'rotate(' + tilt + 'deg)';
      }
    };

    edRows.addEventListener('pointerover', function (e) {
      const row = e.target.closest('.ed-row');
      if (row) previewRecipe(row.dataset.rid, row);
    });
    edRows.addEventListener('focusin', function (e) {
      const row = e.target.closest('.ed-row');
      if (row) previewRecipe(row.dataset.rid, row);
    });

    previewRecipe(CBS.recipes[0].id, edRows.querySelector('.ed-row'));

    // View mode segmented toggle
    document.querySelectorAll('[data-menu-view]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const mode = btn.dataset.menuView;
        document.querySelectorAll('[data-menu-view]').forEach(function (b) {
          b.setAttribute('aria-pressed', String(b === btn));
        });
        viewIndex.hidden = (mode !== 'index');
        viewGrid.hidden = (mode !== 'grid');
      });
    });
  }

  /* Zero-Buffer Scroll-Interactive Canvas Scrubber ------------------------ */
  const FRAME_COUNT = 96;
  const FRAME_PATH = function (i) {
    return 'assets/brew-frames/frame_' + String(i).padStart(3, '0') + '.webp';
  };

  const track = document.getElementById('brew-scroll-track');
  const canvas = document.getElementById('scroll-brew-canvas');
  const ctx = canvas ? canvas.getContext('2d') : null;
  const frames = [];
  let framesReady = false;
  let currentFrame = -1;

  const probe = new Image();
  probe.onload = function () {
    framesReady = true;
    if (fallbackImg) fallbackImg.hidden = true;
    frames[0] = probe;
    drawFrame(0);
    for (let i = 2; i <= FRAME_COUNT; i++) {
      const img = new Image();
      img.decoding = 'async';
      img.src = FRAME_PATH(i);
      frames[i - 1] = img;
    }
  };
  probe.src = FRAME_PATH(1);

  function drawFrame(index) {
    const img = frames[index];
    if (!ctx || !img || !img.complete || img.naturalWidth === 0) return;
    if (index === currentFrame) return;
    currentFrame = index;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  }

  function updateScrollStage(progress) {
    const item = ITEMS[activeKey] || ITEMS.espresso;
    const stages = item.stages;
    let current = stages[0];
    for (let i = 0; i < stages.length; i++) {
      if (progress >= stages[i].at) current = stages[i];
    }
    if (stepTag) stepTag.textContent = current.tag;
    if (stepNote) stepNote.textContent = current.note;
    if (progressFill) progressFill.style.width = Math.round(progress * 100) + '%';

    if (framesReady) {
      const idx = Math.min(FRAME_COUNT - 1, Math.floor(progress * FRAME_COUNT));
      drawFrame(idx);
      if (framePill) framePill.textContent = 'Frame ' + String(idx + 1).padStart(2, '0') + ' / ' + FRAME_COUNT;
    } else if (fallbackImg) {
      const scale = 1 + progress * 0.14;
      const shiftY = (0.5 - progress) * 22;
      fallbackImg.style.transform = 'scale(' + scale.toFixed(3) + ') translateY(' + shiftY.toFixed(1) + 'px)';
      if (framePill) framePill.textContent = current.tag;
    }
  }

  let ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking || !track) return;
    ticking = true;
    requestAnimationFrame(function () {
      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
      lastProgress = Math.min(1, Math.max(0, -rect.top / scrollable));
      updateScrollStage(lastProgress);
      ticking = false;
    });
  }, { passive: true });

  applyItem(activeKey, false);
})();
