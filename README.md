# Naiam Studio — Website

English-language marketing site for **Naiam Studio**, a software factory building
immersive 3D experiences for real estate, automotive dealerships, yachts and
other interactive product experiences.

Dark Showroom concept, brand colors only: black, white, mint/teal and violet
from the Naiam Studio logo.

## Stack

Static site, no build step: vanilla HTML, CSS and JavaScript with relative
paths, ready for GitHub Pages or Cloudflare Pages.

## Preview locally

```sh
cd naiam-studio-site
python3 -m http.server 8000
# open http://localhost:8000
```

## Structure

- `index.html` — all sections (hero, what we do, industries, playground,
  how we work, studio, contact)
- `styles.css` — dark showroom design system, responsive, reduced-motion aware
- `script.js` — mobile nav, scroll reveal, contact form via `mailto:`
- `assets/logo-naiam-studio.png` — new logo, cropped, transparent background
  (rendered small: 40px tall in the nav, 44px in the footer)
- `assets/hero-showroom.webp` — hero image
- `assets/favicon.png` — isotipo favicon

Live demo linked from the site: https://democar.naiamstudio.com
Contact: naiam.founders@gmail.com
