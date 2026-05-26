# MainCrafts — Premium Landing Page

This repository contains a single-file landing page prototype (HTML/CSS/JS) for a premium tech startup called **MainCrafts**. The design emphasizes a dark, glassmorphism aesthetic with glowing gradients, animated hero, floating mockup, and smooth micro-interactions.

Files
- [index.html](index.html) — main markup and inline SVG mockup frame.
- [styles.css](styles.css) — complete styling: gradients, glass, responsive layout, and animations.
- [script.js](script.js) — particles, parallax, carousel, ripples and micro-interactions.
- `images/vasant.jpg.jpeg` — your mockup image used inside the framed mockup.

Quick preview
1. Open `index.html` directly in your browser (double-click) for a quick visual preview.
2. Or run a simple static server from the project folder for correct CORS behavior and a cleaner dev loop:

```bash
# from the project root
python -m http.server 8000
# then open http://localhost:8000 in your browser
```

What you can edit
- Visuals & layout: [styles.css](styles.css). Change colors, gradients and spacing here.
- Hero image alignment: adjust the `object-position` and `top/height` values for `.mockup-img` in [styles.css](styles.css) to move the photo inside the frame (e.g. `object-position: 50% 60%`).
- Frame stroke and thickness: open the SVG in [index.html](index.html) and tweak the `stroke-width` or gradient stops.
- Animations & behavior: modify [script.js](script.js) for particle density, carousel timing, and mouse parallax intensity.

Design notes & tips
- The mockup uses an SVG neon stroke over a full-bleed image. If you want a visible inner gap, add a padded inner rect in the SVG or change `.mockup-img` margins.
- For different gradient palettes, swap `--accent1` / `--accent2` variables in the `:root` section of [styles.css](styles.css). I recommend picking a palette from Coolors.co for a cohesive look.
- Fonts are loaded from Google Fonts in [index.html](index.html). Replace `Sora` / `Inter` with your preferred fonts if desired.

Accessibility & performance
- This is a visual prototype — for production, add semantic HTML roles, focus states, and aria attributes to interactive elements.
- Reduce or disable particle animations on low-power or mobile devices by detecting `prefers-reduced-motion` or screen size within `script.js`.

Next steps I can help with
- Produce an optimized production build (minified CSS/JS) and an `index.min.html` bundle.
- Replace the SVG mockup with a real 3D-rendered mockup image or add interactive hotspots.
- Export a ZIP of the project or create a GitHub repository and push the files.

If you want any of these, tell me which task to do next.

— MainCrafts design kit
