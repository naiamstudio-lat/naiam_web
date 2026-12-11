# Naiam Studio — Website

English-language immersive scroll site for **Naiam Studio**, a software
factory building immersive 3D experiences for real estate, automotive
dealerships, yachts and other interactive product experiences.

Chosen concept: **V1 — Cinematic pinned showroom** (Dark Showroom). A sticky
full-screen stage where scrolling zooms/parallaxes the showroom, crossfades
industry scenes (Real Estate → Automotive → Yachts) and ends in a CTA.
Brand colors only: black, white, mint/teal and violet from the logo.

Preview: https://naiamstudio-lat.github.io/naiam_web/

Alternate variants kept for comparison: `/v1/` (same as root), `/v2/`
(orbit/configurator), `/v3/` (depth tunnel).

## Stack

Static site, no build step. The root `index.html` is self-contained
(inline CSS/JS, Google Fonts only) with relative asset paths, ready for
GitHub Pages or Cloudflare Pages. `styles.css` / `script.js` are leftovers
from the earlier hero-only version and are no longer referenced by the root.

## Preview locally

```sh
cd naiam-studio-site
python3 -m http.server 8000
# open http://localhost:8000
```

## Structure

- `index.html` — V1 cinematic pinned showroom (the live site)
- `v1/index.html`, `v2/index.html`, `v3/index.html` — comparison variants
- `assets/logo-naiam-studio.png` — new logo, cropped, transparent background
  (rendered small: 38px tall in the nav, 34px on mobile)
- `assets/hero-showroom.webp` — showroom image
- `assets/favicon.png` — isotipo favicon

Live demo linked from the site: https://democar.naiamstudio.com
Contact buttons (Contact / Start a project) open WhatsApp:
https://wa.me/5493517873780 — email fallback: naiam.founders@gmail.com
