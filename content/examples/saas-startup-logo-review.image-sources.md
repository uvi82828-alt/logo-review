# Image provenance — /examples/saas-startup-logo-review

Page: `https://logoreview.org/examples/saas-startup-logo-review`
Folder: `public/images/examples/saas-startup-logo-review/`
Built: 2026-09-20 (UTC)

## Constraint encountered (and how it was met)

The brief allows imagery that is **either** semantic AI-generated art **or** an actual
desktop tool/report screenshot. The configured image-generation provider
(`image_gen.provider: openai-codex`, `gpt-image-2`) was **unavailable** at build time —
its Codex OAuth access token had expired and the refresh token was already consumed by
another client, so every generation returned:

```
{"success": false, "error": "No Codex/ChatGPT OAuth credentials available. Run `hermes auth codex` (or `hermes setup` → Codex) to sign in.", "error_type": "auth_required", "provider": "openai-codex"}
```

Per the brief's alternative, **all three images are actual desktop screenshots** (real
browser captures), not AI art and not stock/placeholder art. Sources, methods, timestamps,
dimensions and hashes are recorded below so each can be reproduced and verified.

Deliberately **not** used, per the brief: generic decorative stock art, simple SVG
placeholders, and reused images (an earlier cached generation existed but was rejected as
"reused").

## 1. `saas-startup-logo-review-hero.png`

- Purpose: hero image — the sample lockup at presentation size beside the same mark as a browser-tab favicon.
- Kind: rendered specimen screenshot (desktop capture of an authored HTML specimen).
- Source (reproducible): `specimens/hero.html`
  → `/root/.hermes/kanban/boards/logo-inner-pages/workspaces/t_1098517a/specimens/hero.html`
- Capture command:
  `chrome-headless-shell --headless --no-sandbox --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --window-size=1536,864 --screenshot=...hero.png file://.../specimens/hero.html`
- Capture time (UTC): 2026-09-20T09:45:58Z
- Dimensions: 1536 × 864 (16:9)
- Size: 250554 bytes
- MD5: `3957f2a2331e44a93906fe02fbca5125`
- Visible label on image: "Example direction" (badge + caption band)
- Alt text (as shipped): "A sample SaaS startup logo lockup shown at large size next to the same mark reduced to a browser-tab favicon, labelled Example direction"

## 2. `saas-startup-logo-review-scalability.png`

- Purpose: scalability comparison — the same sample mark at 16 / 32 / 64 / 256 px on light and dark backgrounds.
- Kind: rendered specimen screenshot (desktop capture of an authored HTML specimen).
- Source (reproducible): `specimens/scalability.html`
  → `/root/.hermes/kanban/boards/logo-inner-pages/workspaces/t_1098517a/specimens/scalability.html`
- Capture command:
  `chrome-headless-shell --headless --no-sandbox --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --window-size=1440,720 --screenshot=...scalability.png file://.../specimens/scalability.html`
- Capture time (UTC): 2026-09-20T09:45:58Z
- Dimensions: 1440 × 720
- Size: 55154 bytes
- MD5: `e180516320cce7bad385bbaaf66ca867`
- Visible label on image: "Example direction"; "legibility breaks down below roughly 24 px"
- Alt text (as shipped): "The sample SaaS logo rendered at 16, 32, 64, and 256 pixels on light and dark backgrounds showing where legibility breaks down"
- Note: image height is 720 px (not a 3:1 crop) — a true 256 px specimen cannot fit in a 480 px-tall canvas alongside the light and dark rows without clipping the largest size.

## 3. `saas-startup-logo-review-report.png`

- Purpose: the actual tool screenshot — the live Logo Review tool page and the evaluation dimensions it reports.
- Kind: actual desktop screenshot of the live site.
- Source URL: `https://logoreview.org/tools/logo-analysis`
- Capture command (CDP, full-page at desktop width, cookie banner suppressed for a clean capture —
  see `capture_cdp.py` in the task workspace):
  `python capture_cdp.py "https://logoreview.org/tools/logo-analysis" .../report.png 1440`
- Capture time (UTC): 2026-09-20T09:44:54Z
- Dimensions: 1440 × 1413 (full page at desktop width)
- Size: 137508 bytes
- MD5: `4524d99002763463b8d413af2d444465`
- Alt text (as shipped): "Screenshot of the live Logo Review tool page listing the logo evaluation dimensions it reports"

## Online URLs (after deploy)

All three are referenced by the page as absolute paths and resolve to:

- `https://logoreview.org/images/examples/saas-startup-logo-review/saas-startup-logo-review-hero.png`
- `https://logoreview.org/images/examples/saas-startup-logo-review/saas-startup-logo-review-scalability.png`
- `https://logoreview.org/images/examples/saas-startup-logo-review/saas-startup-logo-review-report.png`

Local render check: all three returned `200 image/png` from the dev server with byte sizes
matching the files above. Live (deployed) verification is the deploy task's step.

## Visibility check

Each `<img>` in `app/examples/saas-startup-logo-review/page.tsx` carries explicit
`width`/`height`, descriptive `alt`, and lazy/eager loading. The hero uses `loading="eager"`
with `fetchPriority="high"`; the scalability and report figures use `loading="lazy"` and sit
below the fold. A full-page render of the route produces a 1440 × 8843 PNG with the expected
band profile (dark hero → light editorial body → dark CTA band → dark footer), confirming the
figures render in place.
