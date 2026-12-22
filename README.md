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
- [ ] Share the Signals 2027 map publicly so visitors can open it
- [ ] "Read past issues" link (monthly email archive)
- [ ] Weekly Signals task writes `signals/latest.json`

## Weekly signals

Each Monday, replace `signals/latest.json` with the 6 front-page highlights (4 strongest risks + 2 good news) and keep a dated copy (`YYYY-Www.json`). The full map is the Signals 2027 artifact, linked as `SIGNALS_MAP_URL` in `script.js`.

## Signals 2027

`signals/` holds the Signals 2027 map (`signals/index.html`). The Monday scan replaces `signals/data.json` and adds `signals/archive/YYYY-Www.json`. The six highlights on the homepage come from `signals/latest.json`.
