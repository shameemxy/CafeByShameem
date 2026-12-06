# Coffee by Shameem

Static specialty cafe menu, ratio lab, and field notes with full-page per-item studio themes, per-recipe typography pairings, interactive counter instruments, and a 3D tilt studio bench footer.

## Pages
- `index.html` — Full-page Kumo-inspired cafe stage, scroll-interactive extraction showcase (zero-buffer `<canvas>` frame-scrubber ready), Editorial Hover-Index / Photo Gallery switcher, and 3D tilt footer.
- `recipes.html` — Eleven studio-photographed recipes with custom font personalities (`Bodoni Moda`, `Fraunces`, `Space Grotesk`, `Cormorant Garamond`), live serving scaler, checkable ingredients, and full-page theme sync.
- `brew-lab.html` — Ratio Glass Calculator, Radial SVG Brew Timer (with Web Audio stage chimes), and procedural Macro Grind Particle Loupe.
- `notes.html` — Animated SVG Roast Flavor Radar, clickable 2D Extraction Compass, and practical brewing defaults.

## Adding a Zero-Buffer Scroll Brew Video
Export a studio brewing clip to 96 WebP frames into `assets/brew-frames/`:
```bash
ffmpeg -i brew.mp4 -vf "fps=24,scale=1280:-1" -q:v 82 assets/brew-frames/frame_%03d.webp
```
`js/home.js` automatically detects `frame_001.webp` and preloads all frames into memory for lag-free 60fps scroll scrubbing.
