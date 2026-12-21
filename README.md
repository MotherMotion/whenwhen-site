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
- [x] Signals page at /signals/ (all signals, filters, week picker)
- [ ] "Read past issues" link (monthly email archive)
- [ ] Weekly Signals task writes `signals/latest.json`

## Weekly signals

Each Monday:
1. Add `signals/YYYY-Www.json` (all signals of the week, same shape as `2026-W52.json`).
2. Add the week at the **top** of `signals/weeks.json`.
3. Replace `signals/latest.json` with the 6 front-page highlights (4 strongest risks + 2 good news).
