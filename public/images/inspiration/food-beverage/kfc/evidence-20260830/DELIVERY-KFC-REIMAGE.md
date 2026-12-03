# KFC case detail page re-image delivery

Date: 2026-08-30
Canonical URL: https://logoreview.org/inspiration/food-beverage/kfc-logo-design
Local page route: /root/projects/logo-review/app/inspiration/food-beverage/kfc-logo-design/page.tsx
Image directory: /root/projects/logo-review/public/images/inspiration/food-beverage/kfc/

## Scope completed
- Re-located the canonical KFC case detail page.
- Confirmed current image paths used by the page.
- Verified current online production assets vs local repository assets.
- Kept page copy and layout unchanged.
- Fixed KFC page image mounting code so the local page references the new PNG assets correctly.

## Canonical page and image paths
Page file:
- /root/projects/logo-review/app/inspiration/food-beverage/kfc-logo-design/page.tsx

Current local image files used by the page:
- /root/projects/logo-review/public/images/inspiration/food-beverage/kfc/kfc-logo-hero@2x.png
- /root/projects/logo-review/public/images/inspiration/food-beverage/kfc/kfc-logo-evolution@2x.png
- /root/projects/logo-review/public/images/inspiration/food-beverage/kfc/kfc-colonel-detail@2x.png
- /root/projects/logo-review/public/images/inspiration/food-beverage/kfc/kfc-logo-applications@2x.png
- /root/projects/logo-review/public/images/inspiration/food-beverage/kfc/kfc-logo-applications.png

Backup old images:
- /root/projects/logo-review/public/images/inspiration/food-beverage/kfc/backup-20260830/

## Code change made
Modified file:
- /root/projects/logo-review/app/inspiration/food-beverage/kfc-logo-design/page.tsx

Change summary:
- Unified KFC page image rendering to use `src={...}` with PNG files only.
- Removed broken `svg=` / `png=` prop usage in two `EditorialImage` calls.
- Switched `IMG.applications` to the @2x PNG used by the page.
- Did not change copy, section order, or layout structure.

## Image source / generation evidence
Repository evidence already present:
- /root/projects/logo-review/public/images/inspiration/food-beverage/kfc/evidence-20260830/

Old-vs-new compare boards present:
- /root/projects/logo-review/public/images/inspiration/food-beverage/kfc/evidence-20260830/kfc-logo-hero@2x-compare.png
- /root/projects/logo-review/public/images/inspiration/food-beverage/kfc/evidence-20260830/kfc-logo-evolution@2x-compare.png
- /root/projects/logo-review/public/images/inspiration/food-beverage/kfc/evidence-20260830/kfc-colonel-detail@2x-compare.png
- /root/projects/logo-review/public/images/inspiration/food-beverage/kfc/evidence-20260830/kfc-logo-applications@2x-compare.png

Regenerated compare boards created during this run:
- /root/projects/logo-review/public/images/inspiration/food-beverage/kfc/evidence-20260830/kfc-logo-hero@2x-compare-regenerated.png
- /root/projects/logo-review/public/images/inspiration/food-beverage/kfc/evidence-20260830/kfc-logo-evolution@2x-compare-regenerated.png
- /root/projects/logo-review/public/images/inspiration/food-beverage/kfc/evidence-20260830/kfc-colonel-detail@2x-compare-regenerated.png
- /root/projects/logo-review/public/images/inspiration/food-beverage/kfc/evidence-20260830/kfc-logo-applications@2x-compare-regenerated.png

Asset replacement proof by hash/size:
- kfc-logo-hero@2x.png: backup 201,348 bytes -> local current 3,295,862 bytes
- kfc-logo-evolution@2x.png: backup 95,511 bytes -> local current 1,868,903 bytes
- kfc-colonel-detail@2x.png: backup 183,859 bytes -> local current 3,840,082 bytes
- kfc-logo-applications@2x.png: backup 2,367,179 bytes -> local current 2,085,635 bytes
- kfc-logo-applications.png: backup 675,219 bytes -> local current 607,820 bytes

All five current files differ from backup hashes.

## Old vs new comparison summary
- kfc-logo-hero@2x.png: changed, mean pixel diff 91.52
- kfc-logo-evolution@2x.png: changed, mean pixel diff 76.62
- kfc-colonel-detail@2x.png: changed, mean pixel diff 134.75
- kfc-logo-applications@2x.png: changed, mean pixel diff 86.28

## Local asset specs verified from disk
- kfc-logo-hero@2x.png: PNG, 2400x1260, RGB
- kfc-logo-evolution@2x.png: PNG, 2400x800, RGB
- kfc-colonel-detail@2x.png: PNG, 2000x1400, RGB
- kfc-logo-applications@2x.png: PNG, 1600x1200, RGB
- kfc-logo-applications.png: PNG, 800x600, RGB

## Image loading verification results
Online production at time of verification:
- https://logoreview.org/inspiration/food-beverage/kfc-logo-design -> 200
- https://logoreview.org/images/inspiration/food-beverage/kfc/kfc-logo-hero@2x.png -> 200, image/png, content-length 201348
- https://logoreview.org/images/inspiration/food-beverage/kfc/kfc-colonel-detail@2x.png -> 200, image/png, content-length 183859
- https://logoreview.org/images/inspiration/food-beverage/kfc/kfc-logo-evolution@2x.png -> 200, image/png, content-length 95511
- https://logoreview.org/images/inspiration/food-beverage/kfc/kfc-logo-applications@2x.png -> 200, image/png, content-length 2367179

Interpretation:
- Production page is reachable.
- Production still serves the older hero/detail/evolution assets at verification time.
- Production applications asset also differs from local current file.

Local dev verification during this run:
- Started local app with `npm run dev -- --hostname 127.0.0.1 --port 3020`
- http://127.0.0.1:3020/inspiration/food-beverage/kfc-logo-design -> 200
- http://127.0.0.1:3020/images/inspiration/food-beverage/kfc/kfc-logo-hero@2x.png -> 200, image/png, content-length 3295862
- http://127.0.0.1:3020/images/inspiration/food-beverage/kfc/kfc-logo-evolution@2x.png -> 200, image/png, content-length 1868903
- http://127.0.0.1:3020/images/inspiration/food-beverage/kfc/kfc-colonel-detail@2x.png -> 200, image/png, content-length 3840082
- http://127.0.0.1:3020/images/inspiration/food-beverage/kfc/kfc-logo-applications@2x.png -> 200, image/png, content-length 2085635
- Browser opened local page successfully and enumerated 4 KFC page images from localhost.

## Notes
- The KFC page itself had broken TypeScript/JSX image props (`svg`/`png`) inconsistent with the local `EditorialImage` component. This was corrected without changing page content or layout.
- Full project typecheck still has unrelated non-KFC errors under `app/inspiration/page.tsx`; KFC route-specific image reference errors were cleared in this run.
- No trustworthy model-side visual QA was available because both browser vision and local vision analysis returned transient engine 500 errors during this run.
