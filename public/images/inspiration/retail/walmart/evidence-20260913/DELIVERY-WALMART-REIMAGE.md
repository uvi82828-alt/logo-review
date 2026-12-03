# Walmart page image re-image delivery (brand consistency fix)

Date: 2026-09-13
Task: kanban t_39a50f00 — 修复 Walmart 内页配图品牌 Logo 统一性
Canonical page: https://logoreview.org/inspiration/retail/walmart-logo-design
Local route file: /root/projects/logo-review/app/inspiration/retail/walmart-logo-design/page.tsx
Image dir: /root/projects/logo-review/public/images/inspiration/retail/walmart/
STATUS: local only — NOT deployed. Awaiting acceptance.

## Why the old images failed the brief
- hero (old): acceptable mark but a flat digital render, alt said "Walmart-style".
- evolution (old): a FLAT SVG-style board that renamed the brand — signs read "VALUE" /
  "VALUE-MART" / "value spark" instead of Walmart. Violation: SVG 简笔画 + 改名复用 + wrong variant.
- application (old): storefront sign read "BrightMart" — a renamed generic imitation.
  Violation: 泛化 Walmart-style + 改名复用.

## What shipped
Three fresh AI-generated PHOTOREALISTIC PNGs. All three now show the canonical Walmart
wordmark (lowercase, rounded heavy blue) with the yellow six-point spark, in Walmart blue
and spark yellow, and no renamed/imitation variants.

| # | file | role | WxH | bytes | SHA256 |
|---|------|------|-----|-------|--------|
| 1 | walmart-logo-hero.png | hero | 1586x992 | 2,151,344 | 7a25fd803049a20ec3c3e692f2063e1e27604bf2961e4e0f0d6cb5209722cbc0 |
| 2 | walmart-logo-evolution.png | evolution | 2172x724 | 1,372,636 | 67a0ea40ae104efbc446d71be49081d14ee71ed9a81ebff85c7822a6fa9361b7 |
| 3 | walmart-logo-application-01.png | application | 1672x941 | 1,962,590 | 37ee9b788985776ebd68ce15c60699caf1f5152178fd67d1e3e88a203fe202a7 |

Absolute paths:
- /root/projects/logo-review/public/images/inspiration/retail/walmart/walmart-logo-hero.png
- /root/projects/logo-review/public/images/inspiration/retail/walmart/walmart-logo-evolution.png
- /root/projects/logo-review/public/images/inspiration/retail/walmart/walmart-logo-application-01.png

Format: PNG, 8-bit RGB, non-interlaced, optimized. Aspect ratios unchanged from the old
slots (16:10 / 3:1 / 16:9) so the page layout is untouched.

## Old -> new proof (hash + size)
| file | old bytes | old SHA256 | new bytes | new SHA256 |
|------|-----------|------------|-----------|------------|
| hero | 1,141,364 | 4fe2cfbfeb393a0e0b49a6f5f9ca13d82f33a24a77d63d957196e82451738c6f | 2,151,344 | 7a25fd80…22cbc0 |
| evolution | 2,064,358 | 47078db0d7315fc50bc6ed057e471eef631fe90c497ed40f4e9ec76857ee0d2d | 1,372,636 | 67a0ea40…9361b7 |
| application | 2,070,916 | 2a6bd1352c164c346d12bd6dc295ca4f679b18851fec875fbcd84f0bc9b93de2 | 1,962,590 | 37ee9b78…e202a7 |
All three files differ from the old assets. Old files preserved at
/root/projects/logo-review/public/images/inspiration/retail/walmart/backup-20260913/

## What each new image shows (vision QA)
- hero: real photograph of a Walmart store exterior on a bright day — large blue facade sign
  with the lowercase blue "Walmart" wordmark and the yellow six-point spark above the glazing,
  shoppers with carts, parking lot. Only text in frame: "Walmart".
- evolution: real photograph of a brand-archive wall with four physical sign panels in a row —
  1962 "WALMART", hyphenated "Wal-Mart", "Wal★Mart" star lockup, and the modern blue "Walmart"
  + yellow spark. All four strings spelled correctly; no other text.
- application: real still-life on a light surface — blue reusable tote printed "Walmart" + spark,
  white private-label grocery box with blue wordmark + spark, phone showing the Walmart app icon
  (blue tile + yellow spark), and a blue delivery van in soft focus. Only text: "Walmart".

## Generation record
- Tool: image_generate (image_gen toolset), aspect_ratio=landscape, 1536x1024.
- Model: openai/gpt-5.4-image-2 (openai-compatible provider via OpenRouter), quality low.
- Each sheet was cropped to the slot aspect and LANCZOS-resized to the exact page dimensions.
- Processing script: /root/projects/logo-review/scripts/process_walmart_images.py
- Source generations (cache):
  - hero: /root/.hermes/profiles/tu-shilang/cache/images/openai_compat_openai_gpt-5.4-image-2_low_20260913_002319_35eff6ec.png
  - evolution: /root/.hermes/profiles/tu-shilang/cache/images/openai_compat_openai_gpt-5.4-image-2_low_20260913_002411_6165730c.png
  - application: /root/.hermes/profiles/tu-shilang/cache/images/openai_compat_openai_gpt-5.4-image-2_low_20260913_002426_6ecd5e2d.png

## Brand QA (OpenRouter google/gemini-2.5-flash — profile vision_analyze is broken)
QA script: /root/projects/logo-review/scripts/walmart_vision_check.py
Verdicts on the FINAL cropped files: all three are "real photograph", the Walmart wordmark is
lowercase rounded heavy blue with the yellow six-point spark set apart, colors match Walmart
blue (#0071CE) and spark yellow (#FFC220), no wrong letterforms and no generic "Walmart-style"
imitation, no garbled/misspelled text, and each crop keeps the subject fully visible.

## Semantic distinctness (no reuse)
Script: /root/projects/logo-review/scripts/walmart_distinctness.py (16x16 RGB mean abs diff)
- hero vs evolution: 74.81
- hero vs application: 60.96
- evolution vs application: 67.94
All far above the >20 distinctness threshold — the three images are independent scenes.

## Alt text (accurate English, "Walmart-style" removed everywhere)
- hero: "Walmart storefront with the blue Walmart wordmark and yellow six-point spark on the facade sign above the entrance"
- evolution: "Walmart logo evolution display showing the 1962 WALMART sign, the hyphenated Wal-Mart sign, the Wal★Mart star lockup, and the modern blue Walmart wordmark with the yellow spark"
- application: "Walmart blue and yellow identity applied to a reusable shopping bag, private-label grocery packaging, the Walmart mobile app icon, and a delivery van"

## Local preview
- Dev server: npx next dev --hostname 127.0.0.1 --port 3021 (running from /root/projects/logo-review)
- Page: http://127.0.0.1:3021/inspiration/retail/walmart-logo-design -> 200
- Static assets verified 200 image/png with byte sizes matching the table above.
- Rendered HTML contains exactly the three new alt strings and no "Walmart-style".
- Screenshot: evidence-20260913/local-page-preview.png

## Compare boards (old | new)
- evidence-20260913/walmart-logo-hero-compare.png
- evidence-20260913/walmart-logo-evolution-compare.png
- evidence-20260913/walmart-logo-application-compare.png

## Code / copy changes
- app/inspiration/retail/walmart-logo-design/page.tsx — updated the 3 <img> alt strings, the
  openGraph image alt, and the 3 figcaptions so they describe the new photorealistic assets and
  drop the "Walmart-style" / "illustration" / "simplified approximations" wording. Section copy,
  layout, SVG-free <img> usage, and image paths are unchanged.
- content/inspiration/retail/walmart-logo-design.md — updated hero_image_alt and the three image
  requirement blocks (Content / Style / Source note / Alt) to match the delivered assets.
- No deployment was run.

## Notes / caveats
- The site is an editorial logo-analysis page; the images are AI-generated photorealistic
  editorial depictions for analysis, not official Walmart assets.
- The evolution crop is 3:1 (slot unchanged); all four signs remain fully visible.
- Pre-existing repo-wide eslint issues (unescaped apostrophes, next/img warnings) are unchanged
  in count by this work; next.config.ts sets typescript.ignoreBuildErrors, so builds are unaffected.
