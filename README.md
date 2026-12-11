# Naiam Studio — Website

English-language, **hero-only** site (single viewport, no scroll) for
**Naiam Studio**, a software factory building immersive 3D experiences for
real estate, automotive dealerships, yachts and other interactive product
experiences.

Dark Showroom concept, brand colors only: black, white, mint/teal and violet
from the Naiam Studio logo.

## Stack

Static site, no build step: vanilla HTML, CSS and JavaScript with relative
paths, ready for GitHub Pages or Cloudflare Pages.

Preview: https://naiamstudio-lat.github.io/naiam_web/

## Preview locally

```sh
cd naiam-studio-site
python3 -m http.server 8000
# open http://localhost:8000
```

## Structure

- `index.html` — the single hero: nav, headline, CTAs, industry tags, footer strip
- `styles.css` — dark showroom design, 100dvh layout with `overflow: hidden`,
  responsive (showroom image becomes the backdrop on mobile), reduced-motion aware
- `script.js` — footer year only
- `assets/logo-naiam-studio.png` — new logo, cropped, transparent background
  (rendered small: 40px tall in the nav, 34px on mobile)
- `assets/hero-showroom.webp` — hero image
- `assets/favicon.png` — isotipo favicon

Live demo linked from the site: https://democar.naiamstudio.com
Contact: naiam.founders@gmail.com
