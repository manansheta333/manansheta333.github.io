# Homnest Privacy Policy Website

Official Privacy Policy directory and app-specific policy pages for Android applications published by **Homnest** on Google Play.

- **Live Site:** https://manansheta333.github.io/
- **Google Play Developer:** https://play.google.com/store/apps/developer?id=Homnest

## Structure

- `index.html` — Searchable and filterable directory of all 20 published Android apps.
- `privacy/index.html` — General Homnest Privacy Policy overview and direct URL index.
- `privacy/<app-slug>.html` — Individual app-specific Privacy Policy pages.
- `assets/styles.css` & `assets/app.js` — Shared responsive styling, light/dark theme switcher, navigation, and filtering.
- `data/apps.json` & `scripts/build.mjs` — Single source of truth and static generator (`node scripts/build.mjs`).
- `sitemap.xml`, `robots.txt`, `.nojekyll` — SEO and static GitHub Pages configuration.

## Rebuilding

```bash
node scripts/build.mjs
```
