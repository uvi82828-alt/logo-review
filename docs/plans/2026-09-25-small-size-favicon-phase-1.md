# Small-size & Favicon Test — Phase 1 Implementation Plan

**Goal:** Complete the local-only upload and preview flow for 128px, 64px, 32px, and 16px logo variants, show each at true CSS pixel size and as a nearest-neighbor enlarged preview, and exercise the final result layout with explicitly labeled mock results.

**Architecture:** Reuse Complete Logo Check's existing client-side file validation and single-decode Canvas pipeline. Generate exact-size transparent PNG blobs without stretching or additional inset, retain the image data URLs for immediate rendering, and mount a dedicated Small-size & Favicon section in the existing file-readiness result panel. A typed mock result exercises PASS/WARNING/FAIL UI but is clearly disclosed as sample data; no API, AI request, database, payment, or deployment is included in this phase.

**Tech Stack:** Next.js App Router 16, React client components, TypeScript, Canvas 2D, existing `node:test` tests and project lint/build scripts.

---

## Existing Code Reuse and Constraints

- Upload and validation live in `components/file-readiness-tool.tsx` and `lib/logo-check/image-pipeline.ts`.
- Existing preprocessing already restricts formats to PNG/JPG/SVG, rejects empty files and files over 5 MB before decoding, checks pixel dimensions, uses an object URL, and revokes it in `finally`.
- Existing `size_128`, `size_64`, `size_32`, `size_16` data URLs are generated inside the pipeline, but currently use an extra 8% inset. The new small-size variants must use exact contain scaling (no extra padding), while the other application-context variants retain existing padding behavior.
- `components/logo-context-previews.tsx` currently displays a basic small-size group. Remove that duplicate group once the dedicated module is integrated; retain its other visual-context previews.
- Keep all user-facing website copy in English. Do not conflate the local file check with the homepage AI review.
- Current files include untracked prior work. Modify only the feature files and plan/tests listed below; do not stage or overwrite unrelated files.

## Task 1: Add typed sizes and mock result contract

**Files:**
- Create: `lib/logo-check/small-size.ts`
- Test: `lib/logo-check/small-size.test.ts`

Define the fixed size list `[128, 64, 32, 16]`, per-size result types, overall result shape, and a deterministic sample result with 128/64 PASS, 32 WARNING, 16 FAIL, overall WARNING, summary, and recommendation. The mock data must have a clear UI label and must never be presented as an actual visual-model finding.

**Verify:** Add `node:test` cases asserting the exact four sizes and valid ordering/status/sample issue fields. Run with the repository's established TypeScript test invocation or the temporary CommonJS compilation approach already used for logo-check tests.

## Task 2: Generate exact-size PNG blobs and source preview

**Files:**
- Modify: `lib/logo-check/image-pipeline.ts`
- Test: `lib/logo-check/image-pipeline.test.ts` (unit-level helpers where practical; browser verifies actual raster output)

For each fixed size, draw the already-decoded working image into a square transparent canvas using `Math.min(size / width, size / height)`, center it, and do not add the current 8% inset. Export a PNG `Blob` and preserve a renderable image URL for immediate client display. Include a bounded preview of the source artwork. Keep existing validation, source aspect ratio, and `URL.revokeObjectURL` lifecycle intact. Leave all non-small-size context variant generation unchanged.

**Verify:** TypeScript and tests pass. In browser verification, inspect each generated PNG's decoded natural dimensions and the actual-size `<img>` rendered width/height.

## Task 3: Build the dedicated four-size UI

**Files:**
- Create: `components/small-size-test.tsx`
- Modify: `components/file-readiness-panel.tsx`
- Modify: `components/logo-context-previews.tsx`

Render the original artwork and four editorial, thin-rule-separated size columns on desktop, switching to a 2×2 layout on mobile. Each size shows:
- Actual Size, with CSS width and height exactly equal to its target size (never enlarged).
- Magnified Preview, capped to a practical display size with `image-rendering: pixelated` and an explicit magnification label.
- PASS/WARNING/FAIL plus the concise mock issue when applicable.

Below the grid show overall WARNING, “What we found,” and “Recommended fix.” Explicitly mark the data as a mock/sample pending visual-model integration. Do not add score numbers, icon clutter, animation, or database behavior. Remove the old duplicate small-size preview group only; retain the background, monochrome, avatar, and header previews.

## Task 4: Preserve validation and disclose local/mock behavior

**Files:**
- Modify only if needed: `components/file-readiness-tool.tsx`

Verify missing/empty input, unsupported MIME/extension, >5MB, decode failure, and SVG decode failure all stop before any network call. Keep `accept` limited to PNG/JPG/JPEG/SVG. Existing copy that says the file remains local must stay accurate in this phase; disclose that statuses are mock data and no AI analysis has run.

## Task 5: Run regression and browser verification

Run:
- `./node_modules/.bin/tsc --noEmit --pretty false`
- Targeted ESLint on all changed TS/TSX files
- Logo Check unit tests, including the new small-size contract tests
- `git diff --check`
- `npm run build`
- Browser smoke upload using a generated PNG at desktop and mobile widths; verify four exact variants, actual-size dimensions, nearest-neighbor enlarged previews, mock states, no overflow, no page errors, and no request to the AI endpoint.

Do not deploy. Stop at this phase: API route, Contact Sheet, visual-model invocation, structured AI parsing, retry logic, and 5–10-logo calibration are later steps and must not be added until the UI phase is reviewed.
