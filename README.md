# komyagin.github.io

[![pages-build-deployment](https://github.com/komyagin/komyagin.github.io/actions/workflows/pages/pages-build-deployment/badge.svg)](https://github.com/komyagin/komyagin.github.io/actions/workflows/pages/pages-build-deployment)

Personal portfolio of Semyon Komyagin — Principal Software Test Automation Engineer building backend systems, test automation, and a small home lab to run them in.

## Local preview

No installation or build step is required. From the repository root, run:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Structure

- `index.html` — semantic page content and metadata
- `style.css` — responsive layout, design tokens, and interaction states
- `src/main.js` — motion controls and section navigation
- `favicon.svg` — geometric site icon
- `projects/` — preserved early JavaScript experiments
- `certificates/` — certificates page

Be Vietnam Pro and IBM Plex Mono are loaded from Google Fonts. GSAP 3.13.0 is loaded from jsDelivr for the optional geometric animation. The site respects `prefers-reduced-motion` and remains readable if animation is unavailable.
