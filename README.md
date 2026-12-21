# when!when! website

The site for whenwhen.agency. Plain HTML, CSS and JavaScript, no build step. Cloudflare Pages publishes every change to `main`.

## Files

- `index.html` — the page
- `style.css` — colours, fonts and layout (palette at the top)
- `script.js` — project texts (`PROJECTS`), cards, signals and newsletter sign-up
- `signals/latest.json` — this week's 6 signals; a dated copy (`2026-W52.json`) is kept as the archive
- `images/` — pictures (heart, bench photo, project images)
- `_redirects` — old Squarespace addresses → new sections
- `404.html` — page-not-found

## Still to do

- [ ] Heart image (artist's permission) → `images/heart.jpg`
- [x] Quote photo: images/walker.jpg (Charles Puaud, Unsplash)
- [ ] Project images
- [ ] Brevo form URL → `BREVO_FORM_URL` in `script.js`
- [ ] "See the full map", "Past weeks" and "Read past issues" links
- [ ] Weekly Signals task writes `signals/latest.json`
