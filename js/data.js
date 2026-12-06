/* ==========================================================================
   Recipe data with dedicated studio photography, full-page themes, and
   individual font personalities (`fontClass`: rf-italian, rf-craft, rf-modern,
   rf-botanical). Classic script so the site works straight from disk too.
   ========================================================================== */
(function () {
  'use strict';
  const CBS = (window.CBS = window.CBS || {});

  CBS.icons = {
    arrow: '<svg class="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h8"/></svg>',
    minus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true"><path d="M6 12h12"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true"><path d="M12 6v12M6 12h12"/></svg>'
  };

  CBS.categories = ['Espresso', 'Milk', 'Filter', 'Cold', 'Cafe'];

  CBS.recipes = [
    {
      id: 'espresso', theme: 'espresso', fontClass: 'rf-italian',
      photo: 'assets/cafe/recipe-espresso.webp', timerMethod: 'espresso',
      name: 'Espresso', category: 'Espresso',
      blurb: 'A concentrated shot with hazel crema. Everything else on the menu starts here.',
      time: '5 min', level: 'Technical', ratio: '1:2', base: 1, yieldLabel: 'shot',
      ingredients: [
        { q: 18, u: 'g', n: 'finely ground coffee' },
        { q: 36, u: 'g', n: 'espresso in the cup (1:2 yield)' },
        { q: null, n: 'filtered water, machine at roughly 93 °C' }
      ],
      steps: [
        'Run a blank shot to warm the group head, then warm your cup.',
        'Dose 18 g into the portafilter, level it, and tamp evenly.',
        'Start the shot with the cup on a scale. Stop when the cup holds 36 g, about 25 to 30 seconds.',
        'Under 20 seconds means grind finer; over 35 means grind coarser.',
        'Serve right away while the crema is still intact.'
      ],
      tip: 'Change one variable at a time. Grind size first, dose second.'
    },
    {
      id: 'cappuccino', theme: 'espresso', fontClass: 'rf-italian',
      photo: 'assets/cafe/recipe-cappuccino.webp', timerMethod: 'espresso',
      name: 'Cappuccino', category: 'Milk',
      blurb: 'Equal thirds: espresso, steamed milk, and a dense cap of microfoam.',
      time: '8 min', level: 'Intermediate', ratio: '1:1:1', base: 1, yieldLabel: 'cup',
      ingredients: [
        { q: 30, u: 'ml', n: 'espresso (one single shot)' },
        { q: 100, u: 'ml', n: 'cold milk, whole or barista oat' }
      ],
      steps: [
        'Pull a single shot into a pre-warmed 150 to 180 ml cup.',
        'Steam the cold milk. Let in air for 3 to 4 seconds so it grows by a third, then sink the wand to swirl.',
        'Stop at 60 to 65 °C, when the jug is hot but still comfortable to hold.',
        'Tap the jug, swirl, and pour. Spoon the remaining foam over the top.',
        'Optional: a light dusting of raw cocoa.'
      ],
      tip: 'Fresh, cold milk foams best. Purge and wipe the wand immediately after steaming.'
    },
    {
      id: 'flat-white', theme: 'espresso', fontClass: 'rf-italian',
      photo: 'assets/cafe/recipe-flat-white.webp', timerMethod: 'espresso',
      name: 'Flat White', category: 'Milk',
      blurb: 'Less foam than a cappuccino, more espresso. Silky microfoam poured thin.',
      time: '8 min', level: 'Intermediate', ratio: '1:3', base: 1, yieldLabel: 'cup',
      ingredients: [
        { q: 36, u: 'g', n: 'double espresso' },
        { q: 120, u: 'ml', n: 'cold whole milk' }
      ],
      steps: [
        'Pull a double shot into a 160 to 190 ml tulip cup.',
        'Steam the milk with a short burst of air, about 2 seconds, then spin smooth to 60–65 °C.',
        'Swirl the jug until the surface looks like glossy wet paint.',
        'Pour low and close to the surface so milk and crema merge into a thin velvety layer.'
      ],
      tip: 'If you see visible bubbles, too much air entered early. Tap and swirl hard before pouring.'
    },
    {
      id: 'iced-latte', theme: 'espresso', fontClass: 'rf-modern',
      photo: 'assets/cafe/recipe-iced-latte.webp', timerMethod: 'espresso',
      name: 'Iced Latte', category: 'Cold',
      blurb: 'Cold milk, freshly pulled double espresso, and clear ice. Clean in five minutes.',
      time: '5 min', level: 'Easy', ratio: '1:3.5', base: 1, yieldLabel: 'glass',
      ingredients: [
        { q: 60, u: 'ml', n: 'espresso (double shot, ~36 g)' },
        { q: 200, u: 'ml', n: 'cold milk, dairy or oat' },
        { q: 150, u: 'g', n: 'clear ice cubes' },
        { q: 15, u: 'ml', n: 'simple syrup (optional)' }
      ],
      steps: [
        'Pull the double espresso and let it settle 30 seconds.',
        'Fill a tall clear glass with ice, then pour in the cold milk.',
        'Pour the espresso slowly over an ice cube so amber ribbons cascade cleanly through the milk.',
        'Stir gently and drink immediately.'
      ],
      tip: 'Pouring espresso onto milk over ice—rather than ice onto hot espresso—keeps the milk crisp and prevents harsh dilution.'
    },
    {
      id: 'affogato', theme: 'mocha', fontClass: 'rf-italian',
      photo: 'assets/cafe/recipe-affogato.webp', timerMethod: 'espresso',
      name: 'Affogato', category: 'Espresso',
      blurb: 'Dessert and espresso in one chilled coupe. The hot shot melts gelato at the table.',
      time: '5 min', level: 'Easy', ratio: '1 shot : 1 scoop', base: 1, yieldLabel: 'coupe',
      ingredients: [
        { q: 80, u: 'g', n: 'vanilla bean gelato (one generous scoop)' },
        { q: 36, u: 'g', n: 'hot espresso (double ristretto or single shot)' },
        { q: null, n: 'dark chocolate curls (optional)' }
      ],
      steps: [
        'Chill a glass coupe or bowl in the freezer for 10 minutes.',
        'Add a firm scoop of vanilla bean gelato.',
        'Pull the espresso and pour it directly over the gelato right at serving.',
        'Finish with dark chocolate curls and serve with a cold spoon.'
      ],
      tip: 'Use a chocolatey, medium-dark espresso roast. Bright citrusy shots clash with vanilla cream.'
    },
    {
      id: 'v60', theme: 'filter', fontClass: 'rf-modern',
      photo: 'assets/cafe/recipe-v60.webp', timerMethod: 'v60',
      name: 'V60 Pour-over', category: 'Filter',
      blurb: 'A clean, tea-like cup with three steady pours. Sync it with the Radial Timer.',
      time: '4 min', level: 'Intermediate', ratio: '1:16', base: 1, yieldLabel: 'server',
      ingredients: [
        { q: 20, u: 'g', n: 'medium-fine ground coffee' },
        { q: 320, u: 'g', n: 'water at 94 °C' },
        { q: null, n: 'V60 paper filter, rinsed' }
      ],
      steps: [
        'Rinse the paper filter with hot water, discard rinse water, add coffee, and level the bed.',
        'Bloom: pour 60 g of water (3× coffee weight) and let degas for 45 seconds.',
        'At 0:45, pour in slow concentric circles up to 192 g.',
        'At 1:30, pour up to 320 g total and give one gentle swirl.',
        'Draw down cleanly between 2:45 and 3:15.'
      ],
      tip: 'Draining before 2:30? Grind finer. Stalling past 3:45 and tasting dry? Grind coarser.'
    },
    {
      id: 'french-press', theme: 'filter', fontClass: 'rf-craft',
      photo: 'assets/cafe/recipe-french-press.webp', timerMethod: 'press',
      name: 'French Press', category: 'Filter',
      blurb: 'Full-bodied, forgiving immersion brewing with heavy texture and zero paper filters.',
      time: '6 min', level: 'Easy', ratio: '1:15', base: 2, yieldLabel: 'cups',
      ingredients: [
        { q: 30, u: 'g', n: 'coarse ground coffee' },
        { q: 450, u: 'g', n: 'water at 94 °C' }
      ],
      steps: [
        'Add coarse grounds to the glass carafe and pour in all water at once.',
        'Stir gently, place the lid on with plunger up, and steep for 4 minutes.',
        'Break the top crust with a spoon and skim off floating foam for a cleaner cup.',
        'Press down slowly and decant immediately so it stops extracting.'
      ],
      tip: 'Let the cup rest 1 minute after pouring so fine sediment settles at the bottom.'
    },
    {
      id: 'cold-brew', theme: 'cold', fontClass: 'rf-modern',
      photo: 'assets/cafe/recipe-cold-brew.webp', timerMethod: 'press',
      name: 'Cold Brew', category: 'Cold',
      blurb: 'Low-acid, syrupy concentrate steeped cold overnight and poured over a clear ice block.',
      time: '14 h', level: 'Easy', ratio: '1:8', base: 4, yieldLabel: 'glasses',
      ingredients: [
        { q: 100, u: 'g', n: 'coarse ground coffee' },
        { q: 800, u: 'g', n: 'cold filtered water' },
        { q: null, n: 'large ice block & orange twist, to serve' }
      ],
      steps: [
        'Combine coarse coffee and cold filtered water in a glass jar; stir until fully saturated.',
        'Seal and steep in the refrigerator for 12 to 16 hours.',
        'Strain through a fine mesh and then a paper filter for ruby clarity.',
        'Serve 1:1 over a big ice cube with filtered water or cold milk; garnish with expressed orange peel.'
      ],
      tip: 'Taste at 12 hours—steeping past 18 hours pulls woody, papery bitterness.'
    },
    {
      id: 'filter-kaapi', theme: 'kaapi', fontClass: 'rf-craft',
      photo: 'assets/cafe/recipe-filter-kaapi.webp', timerMethod: 'kaapi',
      name: 'Filter Kaapi', category: 'Milk',
      blurb: 'South Indian brass-filter decoction pulled high with steaming milk into golden froth.',
      time: '25 min', level: 'Easy', ratio: '1:2.5', base: 2, yieldLabel: 'tumblers',
      ingredients: [
        { q: 24, u: 'g', n: '80/20 Arabica-chicory filter powder' },
        { q: 120, u: 'ml', n: 'off-boil water (90 °C)' },
        { q: 300, u: 'ml', n: 'steaming full-fat milk' },
        { q: null, n: 'raw cane sugar or jaggery, to taste' }
      ],
      steps: [
        'Warm the upper brass chamber, add the 80/20 coffee powder, and rest the perforated plunger lightly on top.',
        'Pour in off-boil water, cover, and let gravity drip 15–20 minutes into the lower chamber.',
        'Bring full-fat milk just to a boil and sweeten to taste.',
        'Measure 60 ml thick first-press decoction into the brass tumbler and top with 150 ml hot milk.',
        'Pull high between tumbler and davara 3–4 times until crowned with a thick golden head.'
      ],
      tip: 'Never stir the upper chamber while dripping. Patience gives syrupy first-press decoction.'
    },
    {
      id: 'matcha', theme: 'matcha', fontClass: 'rf-botanical',
      photo: 'assets/cafe/recipe-matcha.webp', timerMethod: 'v60',
      name: 'Ceremonial Matcha Latte', category: 'Cafe',
      blurb: 'First-harvest stone-milled matcha whisked at 75 °C and floated cleanly over cold milk.',
      time: '4 min', level: 'Easy', ratio: '3g : 50 ml', base: 1, yieldLabel: 'glass',
      ingredients: [
        { q: 3, u: 'g', n: 'ceremonial grade matcha, sifted' },
        { q: 50, u: 'ml', n: 'warm water (75 °C)' },
        { q: 160, u: 'ml', n: 'cold oat or whole milk' },
        { q: null, n: 'clear ice cubes' }
      ],
      steps: [
        'Sift the matcha through a fine mesh into a pre-warmed chawan bowl.',
        'Add 15 ml of 75 °C water and work into a glossy jade paste with a bamboo chasen.',
        'Pour the remaining 35 ml water and whisk briskly in a W-motion until tight microfoam forms.',
        'Fill a clear glass with ice and chilled milk, then float the whisked matcha smoothly on top.'
      ],
      tip: 'Never use boiling water on matcha—anything over 80 °C scorches the umami sweetness into bitterness.'
    },
    {
      id: 'mocha', theme: 'mocha', fontClass: 'rf-craft',
      photo: 'assets/cafe/recipe-mocha.webp', timerMethod: 'espresso',
      name: 'Spiced Dark Cacao Mocha', category: 'Cafe',
      blurb: 'Double espresso melted directly onto 70% dark cacao, finished with chilled cocoa cream.',
      time: '5 min', level: 'Medium', ratio: '1:2 + cacao', base: 1, yieldLabel: 'glass',
      ingredients: [
        { q: 18, u: 'g', n: 'espresso beans, finely ground' },
        { q: 15, u: 'g', n: '70% dark chocolate, finely chopped' },
        { q: 150, u: 'ml', n: 'cold whole milk' },
        { q: 1, u: 'pinch', n: 'flaky sea salt & Ceylon cinnamon' }
      ],
      steps: [
        'Pull a 36 g double espresso directly onto chopped 70% dark chocolate, sea salt, and cinnamon.',
        'Swirl briskly until melted into a glossy, dark ganache base.',
        'Fill a clear glass with ice and cold milk, then pour in the chocolate espresso.',
        'Crown with lightly whipped cocoa cream and a fine dusting of raw cacao powder.'
      ],
      tip: 'Real melted dark chocolate integrates with espresso crema far cleaner than commercial syrups.'
    }
  ];

  CBS.byId = function (id) {
    return CBS.recipes.find(function (r) { return r.id === id; });
  };

  CBS.fmt = function (n) {
    const r = Math.round(n * 10) / 10;
    return (r % 1 === 0 ? r.toFixed(0) : r.toFixed(1)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  };

  CBS.recipeBody = function (r, servings) {
    const f = servings / r.base;
    const ing = r.ingredients.map(function (i, idx) {
      const amt = i.q == null
        ? '<span class="amt amt--free">as needed</span>'
        : '<span class="amt">' + CBS.fmt(i.q * f) + '<small>' + (i.u || '') + '</small></span>';
      return '<li><label class="ing"><input type="checkbox" data-ing="' + idx + '"><span class="ing-box" aria-hidden="true"></span>' +
        amt + '<span class="ing-name">' + i.n + '</span></label></li>';
    }).join('');
    const steps = r.steps.map(function (s) { return '<li>' + s + '</li>'; }).join('');
    return { ingredients: ing, steps: steps };
  };
})();
