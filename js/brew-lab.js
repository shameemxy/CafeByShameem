/* Brew Lab: Ratio Glass Calculator, Radial Guided Timer (with Filter Kaapi),
   and Procedural Macro Grind Particle Loupe */
(function () {
  'use strict';
  const CBS = window.CBS;
  const $ = function (s) { return document.querySelector(s); };
  const fmt = CBS.fmt;
  const round1 = function (n) { return Math.round(n * 10) / 10; };

  /* ======================= 1. Ratio Glass Calculator ======================= */
  const METHODS = [
    { id: 'espresso', name: 'Espresso', ratio: 2, coffee: 18, note: 'For espresso, "water" is the liquid yield in the cup (1:1.5 to 1:3).' },
    { id: 'pour', name: 'Pour-over', ratio: 16, coffee: 20, note: 'Balanced starting point for V60 and Kalita drippers. Lower for punchier, higher for tea-like clarity.' },
    { id: 'press', name: 'French press', ratio: 15, coffee: 30, note: 'Full-immersion sweet spot. Use coarse grounds and steep 4 minutes.' },
    { id: 'kaapi', name: 'Filter Kaapi', ratio: 5, coffee: 24, note: 'Thick 80/20 brass-filter decoction (24 g powder : 120 ml water). Dilute with steaming milk.' },
    { id: 'cold', name: 'Cold brew', ratio: 8, coffee: 100, note: 'Makes a concentrate—dilute roughly 1:1 with water or cold milk over ice.' },
    { id: 'custom', name: 'Custom', ratio: null, coffee: 18, note: '' }
  ];

  const zoneFor = function (r) {
    if (r <= 3) return 'Espresso territory — intense, syrupy crema.';
    if (r <= 10) return 'Concentrate zone — dilute with hot milk or cold water.';
    if (r <= 14) return 'Rich and full-bodied filter.';
    if (r <= 17.5) return 'Right in the filter and immersion sweet spot.';
    return 'Delicate, aromatic, tea-like brew.';
  };

  const cEl = $('#calc-coffee'), wEl = $('#calc-water'), rEl = $('#calc-ratio');
  const vesselWater = $('#vessel-water'), vesselCoffee = $('#vessel-coffee');
  const calc = { method: 'pour', ratio: 16 };
  const methodsBox = $('#calc-methods');

  methodsBox.innerHTML = METHODS.map(function (m) {
    return '<button type="button" class="chip" role="radio" aria-checked="' + (m.id === calc.method) + '" data-id="' + m.id + '">' + m.name + '</button>';
  }).join('');

  function paintCalc() {
    const g = Math.max(0, parseFloat(cEl.value) || 0);
    const w = Math.max(0, parseFloat(wEl.value) || 0);
    const r = calc.ratio;

    $('#calc-ratio-val').textContent = Number.isInteger(r) ? r : r.toFixed(1);
    $('#calc-out-water').textContent = fmt(w);
    const pct = Math.max((1 / (1 + r)) * 100, 3);
    $('#calc-bar').style.flexBasis = pct + '%';
    $('#calc-leg-coffee').textContent = fmt(g) + ' g coffee';
    $('#calc-leg-water').textContent = fmt(w) + ' g water';

    // Animate layered glass vessel SVG (usable height y=24..154 -> 130px)
    if (vesselCoffee && vesselWater) {
      const totalH = Math.min(130, Math.max(28, 30 + (Math.min(w, 500) / 500) * 100));
      const coffeeH = Math.max(10, Math.min(totalH * 0.62, totalH * (1 / (1 + r)) * 2.2));
      const waterY = 154 - totalH;
      vesselWater.setAttribute('y', waterY.toFixed(1));
      vesselWater.setAttribute('height', totalH.toFixed(1));
      vesselCoffee.setAttribute('y', (154 - coffeeH).toFixed(1));
      vesselCoffee.setAttribute('height', coffeeH.toFixed(1));
    }

    const m = METHODS.find(function (x) { return x.id === calc.method; });
    $('#calc-note').textContent = (m && m.note ? m.note + ' ' : '') + (m && m.id === 'custom' ? zoneFor(r) : '');
    rEl.value = r;
  }

  function matchMethod() {
    const m = METHODS.find(function (x) { return x.ratio === calc.ratio; });
    calc.method = m ? m.id : 'custom';
    methodsBox.querySelectorAll('.chip').forEach(function (c) {
      const on = c.dataset.id === calc.method;
      c.setAttribute('aria-checked', String(on));
      c.tabIndex = on ? 0 : -1;
    });
  }

  CBS.roving(methodsBox, '.chip', 'aria-checked', function (el) {
    const m = METHODS.find(function (x) { return x.id === el.dataset.id; });
    if (!m) return;
    calc.method = m.id;
    if (m.ratio) {
      calc.ratio = m.ratio;
      cEl.value = m.coffee;
      wEl.value = round1(m.coffee * m.ratio);
    }
    paintCalc();
  });

  cEl.addEventListener('input', function () {
    wEl.value = round1((parseFloat(cEl.value) || 0) * calc.ratio);
    paintCalc();
  });
  wEl.addEventListener('input', function () {
    cEl.value = round1((parseFloat(wEl.value) || 0) / calc.ratio);
    paintCalc();
  });
  rEl.addEventListener('input', function () {
    calc.ratio = parseFloat(rEl.value);
    wEl.value = round1((parseFloat(cEl.value) || 0) * calc.ratio);
    matchMethod();
    paintCalc();
  });

  cEl.value = 20; wEl.value = 320; calc.ratio = 16; paintCalc();

  /* ======================= 2. Radial Guided Timer ========================= */
  const TM = {
    v60: {
      name: 'V60 pour-over', water: true,
      stages: function (w) {
        return [
          { t: 0,   n: 'Bloom',      w: round1(w * 0.1875) + ' g', hint: 'Saturate all grounds gently and let trapped CO2 bubble out.' },
          { t: 45,  n: 'First pour', w: 'to ' + round1(w * 0.6) + ' g', hint: 'Pour in steady concentric circles keeping water height even.' },
          { t: 90,  n: 'Final pour', w: 'to ' + round1(w) + ' g', hint: 'Finish to target weight and give the dripper one gentle swirl.' },
          { t: 120, n: 'Draw down',  w: '', hint: 'Let the bed drain flat for an even, sweet extraction.' },
          { t: 195, n: 'Serve',      w: '', hint: 'Finished around 3:15. Swirl server and pour.' }
        ];
      }
    },
    press: {
      name: 'French press', water: false,
      stages: function () {
        return [
          { t: 0,   n: 'Steep',           w: 'all water', hint: 'Add all 94 °C water, stir gently, place lid with plunger up.' },
          { t: 240, n: 'Break the crust', w: '', hint: 'Stir the top crust once, skim foam, and press slowly.' },
          { t: 270, n: 'Decant & serve',  w: '', hint: 'Pour out immediately so grounds stop extracting.' }
        ];
      }
    },
    espresso: {
      name: 'Espresso shot', water: false,
      stages: function () {
        return [
          { t: 0,  n: 'Pre-infuse & pull', w: '', hint: 'Engage pump with scale tared beneath your cup.' },
          { t: 25, n: 'Watch the yield',   w: '36 g', hint: 'Aim for 36 g liquid between 25 and 30 seconds.' },
          { t: 30, n: 'Cut the shot',      w: '', hint: 'Stop the pump. Fast = grind finer; slow = grind coarser.' },
          { t: 35, n: 'Serve fresh',       w: '', hint: 'Enjoy immediately while the hazelnut crema is tight.' }
        ];
      }
    },
    kaapi: {
      name: 'Filter Kaapi', water: false,
      stages: function () {
        return [
          { t: 0,   n: 'Pour off-boil',   w: '120 ml', hint: 'Pour 90 °C water over the plunger disc and cover the brass filter.' },
          { t: 300, n: 'First drip',      w: '', hint: 'Thick amber decoction begins collecting in the lower chamber. Do not stir.' },
          { t: 900, n: 'Ready to pull',   w: '60 ml / cup', hint: 'Combine with steaming milk and pull high between tumbler and davara.' }
        ];
      }
    }
  };

  const mm = function (s) {
    const m = Math.floor(s / 60);
    return m + ':' + String(Math.floor(s % 60)).padStart(2, '0');
  };

  const tmBox = $('#timer-methods'), waterField = $('#timer-water-field'), waterEl = $('#timer-water');
  const listEl = $('#stage-list'), clock = $('#clock'), clockTotal = $('#clock-total');
  const progRing = $('#progress-ring'), now = $('#now');
  const startBtn = $('#tm-start'), resetBtn = $('#tm-reset'), chime = $('#tm-chime');
  const CIRC = 2 * Math.PI * 98; // ~615.75

  const urlTimer = new URLSearchParams(location.search).get('timer');
  let method = (urlTimer && TM[urlTimer]) ? urlTimer : 'v60';
  let stages = [], total = 1, elapsed = 0, startedAt = 0, timer = 0, running = false, active = -1, wake = null, audio = null;

  tmBox.innerHTML = Object.keys(TM).map(function (k) {
    return '<button type="button" class="chip" role="radio" aria-checked="' + (k === method) + '" data-id="' + k + '">' + TM[k].name + '</button>';
  }).join('');

  function buildTimer() {
    const w = Math.max(50, parseFloat(waterEl.value) || 320);
    stages = TM[method].stages(w);
    total = Math.max(1, stages[stages.length - 1].t);
    waterField.hidden = !TM[method].water;
    if (clockTotal) clockTotal.textContent = '/ ' + mm(total);
    listEl.innerHTML = stages.map(function (s) {
      return '<li class="stage"><span class="t">' + mm(s.t) + '</span><span class="n">' + s.n + '</span><span class="w">' + s.w + '</span></li>';
    }).join('');
    paintTimer();
  }

  function paintTimer() {
    clock.textContent = mm(elapsed);
    const ratio = Math.min(1, elapsed / total);
    if (progRing) {
      progRing.style.strokeDasharray = String(CIRC);
      progRing.style.strokeDashoffset = String(CIRC * (1 - ratio));
    }

    let a = -1;
    stages.forEach(function (s, i) { if (elapsed >= s.t) a = i; });
    if (!running && elapsed === 0) a = -1;

    const items = listEl.children;
    for (let i = 0; i < items.length; i++) {
      items[i].classList.toggle('is-active', i === a);
      items[i].classList.toggle('is-done', a > -1 && i < a);
    }

    if (a !== active) {
      active = a;
      if (running && chime.checked) beep();
    }

    if (a === -1) {
      now.innerHTML = '<span class="now-label">Ready</span><span class="now-hint">' + stages[0].hint + '</span>';
    } else {
      const s = stages[a];
      now.innerHTML = '<span class="now-label">' + s.n + (s.w ? ' &middot; ' + s.w : '') + '</span><span class="now-hint">' + s.hint + '</span>';
    }
  }

  function beep(freq) {
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      if (audio.state === 'suspended') audio.resume();
      const o = audio.createOscillator(), g = audio.createGain();
      o.frequency.value = freq || 880;
      o.type = 'sine';
      g.gain.setValueAtTime(0.0001, audio.currentTime);
      g.gain.exponentialRampToValueAtTime(0.22, audio.currentTime + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + 0.36);
      o.connect(g); g.connect(audio.destination);
      o.start(); o.stop(audio.currentTime + 0.38);
    } catch (e) {}
  }

  async function lock() {
    try { if ('wakeLock' in navigator) wake = await navigator.wakeLock.request('screen'); } catch (e) { wake = null; }
  }
  function unlock() {
    if (wake) { wake.release().catch(function () {}); wake = null; }
  }

  function tick() {
    elapsed = (performance.now() - startedAt) / 1000;
    if (elapsed >= total) {
      elapsed = total;
      stop();
      if (chime.checked) beep(1046);
      startBtn.textContent = 'Start again';
    }
    paintTimer();
  }

  function stop() {
    running = false;
    clearInterval(timer);
    unlock();
    startBtn.textContent = elapsed > 0 && elapsed < total ? 'Resume' : 'Start';
  }

  function start() {
    if (elapsed >= total) { elapsed = 0; active = -1; }
    running = true;
    startedAt = performance.now() - elapsed * 1000;
    clearInterval(timer);
    timer = setInterval(tick, 100);
    startBtn.textContent = 'Pause';
    lock();
    paintTimer();
  }

  startBtn.addEventListener('click', function () { running ? stop() : start(); });
  resetBtn.addEventListener('click', function () {
    stop(); elapsed = 0; active = -1; startBtn.textContent = 'Start'; paintTimer();
  });
  chime.addEventListener('change', function () {
    if (chime.checked) beep(740);
  });
  waterEl.addEventListener('input', function () {
    stop(); elapsed = 0; active = -1; startBtn.textContent = 'Start'; buildTimer();
  });
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible' && running) lock();
  });

  CBS.roving(tmBox, '.chip', 'aria-checked', function (el) {
    stop(); elapsed = 0; active = -1; method = el.dataset.id; startBtn.textContent = 'Start'; buildTimer();
  });
  buildTimer();

  /* ======================= 3. Macro Grind Particle Loupe ================== */
  const GRINDS = [
    { id: 'xfine', name: 'Extra fine', sub: '~200 µm', radius: 1.3, count: 1600, use: 'Turkish cezve', text: 'Powder-fine like flour, almost silky between your fingers. Made for Turkish coffee where grounds settle in the cup.' },
    { id: 'fine', name: 'Fine', sub: '~350 µm', radius: 2.3, count: 850, use: 'Espresso, moka pot', text: 'Finer than table salt so the puck resists 9 bars of water pressure. Moka pot and South Indian brass filters sit just a touch coarser.' },
    { id: 'mfine', name: 'Medium-fine', sub: '~650 µm', radius: 4.1, count: 420, use: 'V60, AeroPress', text: 'Gritty like beach sand. Cone pour-overs and short immersion brewers hit clarity and sweetness right here.' },
    { id: 'medium', name: 'Medium', sub: '~850 µm', radius: 6.2, count: 230, use: 'Flat-bed drippers, batch brew', text: 'Between sand and kosher salt. Clean, balanced flow rate for flat-bottom drippers and automatic brewers.' },
    { id: 'coarse', name: 'Coarse', sub: '~1200 µm', radius: 9.4, count: 110, use: 'French press, cold brew', text: 'Chunky like flaky sea salt. Long immersion steeps need large particles so the cup stays clean and smooth.' }
  ];

  const gScale = $('#grind-scale'), gDetail = $('#grind-detail');
  const gCanvas = $('#grind-canvas'), gCtx = gCanvas ? gCanvas.getContext('2d') : null;
  const gMicron = $('#loupe-micron'), zoomBtn = $('#loupe-zoom-btn');
  let activeGrind = 2, zoomFactor = 1;

  gScale.innerHTML = GRINDS.map(function (g, i) {
    return '<button type="button" class="grind" data-i="' + i + '" aria-pressed="' + (i === activeGrind) + '">' +
      '<span class="g-name">' + g.name + '</span><span class="g-sub">' + g.sub + '</span></button>';
  }).join('');

  // Deterministic pseudo-random so each grind looks authentically textured without flickering
  function drawGrind(i) {
    if (!gCtx) return;
    const g = GRINDS[i];
    const w = gCanvas.width, h = gCanvas.height;
    gCtx.clearRect(0, 0, w, h);

    // Warm dark ceramic surface under the loupe
    const bg = gCtx.createRadialGradient(w * 0.45, h * 0.4, 15, w * 0.5, h * 0.5, w * 0.6);
    bg.addColorStop(0, '#2a1b12');
    bg.addColorStop(1, '#120b07');
    gCtx.fillStyle = bg;
    gCtx.fillRect(0, 0, w, h);

    let seed = (i + 1) * 9301 + 49297;
    const rand = function () {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    const tones = ['#3d2314', '#56331e', '#6f4428', '#8d5b36', '#b88252'];
    const totalParticles = Math.round(g.count / (zoomFactor > 1 ? 1.5 : 1));

    for (let k = 0; k < totalParticles; k++) {
      const px = rand() * w;
      const py = rand() * h;
      const r = g.radius * zoomFactor * (0.55 + rand() * 0.85);
      gCtx.save();
      gCtx.translate(px, py);
      gCtx.rotate(rand() * Math.PI * 2);
      gCtx.fillStyle = tones[Math.floor(rand() * tones.length)];
      gCtx.beginPath();
      // Angular irregular coffee shard polygon
      const sides = 5 + Math.floor(rand() * 3);
      for (let s = 0; s < sides; s++) {
        const ang = (s / sides) * Math.PI * 2;
        const rad = r * (0.68 + rand() * 0.45);
        const vx = Math.cos(ang) * rad;
        const vy = Math.sin(ang) * rad;
        if (s === 0) gCtx.moveTo(vx, vy);
        else gCtx.lineTo(vx, vy);
      }
      gCtx.closePath();
      gCtx.fill();
      gCtx.restore();
    }

    // Subtle optical reticle crosshair
    gCtx.strokeStyle = 'rgba(245, 239, 228, 0.16)';
    gCtx.lineWidth = 1;
    gCtx.beginPath();
    gCtx.moveTo(w / 2 - 14, h / 2); gCtx.lineTo(w / 2 + 14, h / 2);
    gCtx.moveTo(w / 2, h / 2 - 14); gCtx.lineTo(w / 2, h / 2 + 14);
    gCtx.stroke();
  }

  function showGrind(i) {
    activeGrind = i;
    const g = GRINDS[i];
    gScale.querySelectorAll('.grind').forEach(function (b) {
      b.setAttribute('aria-pressed', String(parseInt(b.dataset.i, 10) === i));
    });
    if (gMicron) gMicron.textContent = g.sub + ' · ' + g.name + (zoomFactor > 1 ? ' (2×)' : '');
    gDetail.innerHTML = '<div><div class="label">Best for</div><h3>' + g.use + '</h3></div><p>' + g.text + '</p>';
    drawGrind(i);
  }

  gScale.addEventListener('click', function (e) {
    const b = e.target.closest('.grind');
    if (b) showGrind(parseInt(b.dataset.i, 10));
  });

  if (zoomBtn) {
    zoomBtn.addEventListener('click', function () {
      zoomFactor = zoomFactor === 1 ? 1.85 : 1;
      zoomBtn.setAttribute('aria-pressed', String(zoomFactor > 1));
      zoomBtn.textContent = zoomFactor > 1 ? 'Zoom: 2× Loupe' : 'Zoom: 1× Loupe';
      showGrind(activeGrind);
    });
  }

  showGrind(activeGrind);
})();
