/* Notes page: Roast Flavor Radar + Interactive 2D Extraction Compass */
(function () {
  'use strict';
  const CBS = window.CBS;
  const $ = function (s) { return document.querySelector(s); };

  /* ======================= 1. Roast Spectrum + SVG Radar ================== */
  const ROASTS = [
    {
      id: 'light', name: 'Light', title: 'Bright and expressive',
      text: 'Roasted just far enough to unlock natural sugars, keeping origin character intact. Expect stone fruit, citrus blossom, and lively acidity—best for V60 and filter.',
      traits: { Acidity: 5, Sweetness: 3, Body: 2, Bitterness: 1 }
    },
    {
      id: 'medium', name: 'Medium', title: 'Balanced and sweet',
      text: 'The everyday all-rounder. Toasted hazelnut, caramel, and milk chocolate come forward as sharp acidity rounds out. Works cleanly across espresso, milk, and pour-over.',
      traits: { Acidity: 3, Sweetness: 4, Body: 3, Bitterness: 2 }
    },
    {
      id: 'dark', name: 'Dark', title: 'Bold and bittersweet',
      text: 'Deep caramelization dominates: dark cacao, toasted spice, and heavy syrupy body with minimal acidity. Built to cut through steaming milk and South Indian kaapi.',
      traits: { Acidity: 1, Sweetness: 2, Body: 5, Bitterness: 4 }
    }
  ];

  const tabs = $('#roast-tabs'), panel = $('#roast-panel');
  tabs.innerHTML = ROASTS.map(function (r, i) {
    return '<button type="button" class="roast-tab" role="tab" aria-selected="' + (i === 1) + '" data-i="' + i + '">' + r.name + '</button>';
  }).join('');

  function radarPoints(tr) {
    // 4 axes: Top=Acidity, Right=Sweetness, Bottom=Body, Left=Bitterness (max radius 74 around 110,110)
    const cx = 110, cy = 110, R = 74;
    const a = (tr.Acidity / 5) * R;
    const s = (tr.Sweetness / 5) * R;
    const b = (tr.Body / 5) * R;
    const t = (tr.Bitterness / 5) * R;
    return [
      cx + ',' + (cy - a).toFixed(1),
      (cx + s).toFixed(1) + ',' + cy,
      cx + ',' + (cy + b).toFixed(1),
      (cx - t).toFixed(1) + ',' + cy
    ].join(' ');
  }

  function pips(n) {
    let h = '';
    for (let k = 0; k < 5; k++) h += '<i class="' + (k < n ? 'on' : '') + '"></i>';
    return '<div class="pips" aria-hidden="true">' + h + '</div>';
  }

  function showRoast(i) {
    const r = ROASTS[i];
    const pts = radarPoints(r.traits);
    panel.innerHTML =
      '<div><h3>' + r.title + '</h3><p>' + r.text + '</p>' +
      '<p class="fine-print">General roast tendencies—bean variety and processing shift the balance too.</p></div>' +
      '<div class="radar-wrap">' +
      '<svg class="radar-svg" viewBox="0 0 220 220" aria-hidden="true">' +
      '<polygon points="110,36 184,110 110,184 36,110" fill="none" stroke="rgba(246,240,230,0.16)" stroke-width="1"/>' +
      '<polygon points="110,65 155,110 110,155 65,110" fill="none" stroke="rgba(246,240,230,0.12)" stroke-width="1"/>' +
      '<line x1="110" y1="36" x2="110" y2="184" stroke="rgba(246,240,230,0.14)"/>' +
      '<line x1="36" y1="110" x2="184" y2="110" stroke="rgba(246,240,230,0.14)"/>' +
      '<polygon class="radar-poly" points="' + pts + '" fill="rgba(227,178,124,0.28)" stroke="#e3b27c" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<text x="110" y="20" text-anchor="middle" fill="rgba(246,240,230,0.72)" font-size="10" font-family="monospace">ACIDITY</text>' +
      '<text x="202" y="113" text-anchor="middle" fill="rgba(246,240,230,0.72)" font-size="10" font-family="monospace">SWEET</text>' +
      '<text x="110" y="206" text-anchor="middle" fill="rgba(246,240,230,0.72)" font-size="10" font-family="monospace">BODY</text>' +
      '<text x="18" y="113" text-anchor="middle" fill="rgba(246,240,230,0.72)" font-size="10" font-family="monospace">BITTER</text>' +
      '</svg>' +
      '<div class="traits">' + Object.keys(r.traits).map(function (k) {
        return '<div class="trait"><span class="label">' + k + '</span>' + pips(r.traits[k]) +
          '<span class="visually-hidden">' + r.traits[k] + ' out of 5</span></div>';
      }).join('') + '</div></div>';
    panel.setAttribute('aria-label', r.name + ' roast profile');
  }

  CBS.roving(tabs, '.roast-tab', 'aria-selected', function (el) {
    showRoast(parseInt(el.dataset.i, 10));
  });
  showRoast(1);

  /* ======================= 2. Interactive 2D Extraction Compass =========== */
  const FIXES = [
    {
      id: 'sour', name: 'Sour', x: 20, y: 42,
      cause: 'Under-extracted',
      why: 'Water ran through too fast or too cool, pulling sharp fruit acids before the sugars could balance them.',
      tries: ['Grind one or two clicks finer.', 'Raise water temperature to 94–96 °C.', 'Extend brew time or pour more slowly.', 'Increase water ratio slightly if the shot is choked.']
    },
    {
      id: 'bitter', name: 'Bitter', x: 82, y: 38,
      cause: 'Over-extracted',
      why: 'Water extracted too far into the harsh, astringent compounds that dissolve late in a brew.',
      tries: ['Grind coarser so flow speeds up.', 'Shorten brew time or cut the espresso shot earlier.', 'Drop water temperature to 90–92 °C.', 'Clean basket, shower screen, or carafe—old oils turn rancid.']
    },
    {
      id: 'weak', name: 'Weak', x: 46, y: 82,
      cause: 'Too much water (low strength)',
      why: 'The brew may be evenly extracted, but diluted past its sweet spot.',
      tries: ['Weigh your coffee rather than eyeballing scoops.', 'Tighten your ratio (e.g., from 1:17 down to 1:15).', 'Grind slightly finer to increase resistance.']
    },
    {
      id: 'harsh', name: 'Dry & harsh', x: 76, y: 20,
      cause: 'Channeling / uneven extraction',
      why: 'Uneven particle sizes or a cracked espresso puck let water over-extract one path while under-extracting the rest.',
      tries: ['Upgrade from a blade grinder to a burr grinder.', 'Level the coffee bed before pouring or tamping.', 'Pour gently in circles instead of blasting one spot.', 'Use filtered water rather than overly hard tap water.']
    },
    {
      id: 'flat', name: 'Flat', x: 32, y: 74,
      cause: 'Stale beans or papery filter',
      why: 'Volatile aromatics escape quickly after roasting and within minutes of grinding.',
      tries: ['Buy whole beans roasted within the past 2–4 weeks.', 'Grind right before brewing.', 'Store sealed away from sunlight and heat.', 'Rinse paper filters thoroughly with hot water before dosing.']
    }
  ];

  const chipsBox = $('#fix-chips'), fixPanel = $('#fix-panel');
  const compass = $('#compass-box'), dot = $('#compass-dot');

  chipsBox.innerHTML = FIXES.map(function (f) {
    return '<button type="button" class="chip" role="radio" aria-checked="false" data-i="' + f.id + '">' + f.name + '</button>';
  }).join('');

  function showFix(id, customX, customY) {
    const f = FIXES.find(function (x) { return x.id === id; });
    if (!f) return;
    chipsBox.querySelectorAll('.chip').forEach(function (c) {
      const on = c.dataset.i === id;
      c.setAttribute('aria-checked', String(on));
      c.tabIndex = on ? 0 : -1;
    });
    if (dot) {
      dot.style.left = (customX != null ? customX : f.x) + '%';
      dot.style.top = (customY != null ? customY : f.y) + '%';
    }
    fixPanel.innerHTML =
      '<p class="eyebrow">' + f.name + ' cup</p>' +
      '<h3 style="margin-top:.4rem">' + f.cause + '</h3>' +
      '<p>' + f.why + '</p>' +
      '<h4>Try one change at a time</h4>' +
      '<ul>' + f.tries.map(function (t) { return '<li><span>' + t + '</span></li>'; }).join('') + '</ul>';
  }

  CBS.roving(chipsBox, '.chip', 'aria-checked', function (el) {
    showFix(el.dataset.i);
  });

  if (compass) {
    compass.addEventListener('click', function (e) {
      const r = compass.getBoundingClientRect();
      const px = Math.min(94, Math.max(6, ((e.clientX - r.left) / r.width) * 100));
      const py = Math.min(94, Math.max(6, ((e.clientY - r.top) / r.height) * 100));

      // Center sweet spot
      if (Math.hypot(px - 50, py - 50) < 13) {
        if (dot) { dot.style.left = px + '%'; dot.style.top = py + '%'; }
        chipsBox.querySelectorAll('.chip').forEach(function (c) { c.setAttribute('aria-checked', 'false'); });
        fixPanel.innerHTML =
          '<p class="eyebrow">Sweet spot</p>' +
          '<h3 style="margin-top:.4rem">Balanced extraction</h3>' +
          '<p>Sweet, clean, and structured—write down your exact grind click, dose, water temperature, and total time so you can repeat it tomorrow.</p>';
        return;
      }

      // Pick nearest diagnostic zone
      let best = FIXES[0], bestDist = Infinity;
      FIXES.forEach(function (f) {
        const d = Math.hypot(px - f.x, py - f.y);
        if (d < bestDist) { bestDist = d; best = f; }
      });
      showFix(best.id, px, py);
    });
  }

  // Default state: show Sour so the compass and panel look active immediately
  showFix('sour');
})();
