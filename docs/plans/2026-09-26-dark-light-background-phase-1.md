# Dark / Light Background Test — Phase 1 Plan

**Goal:** Add a dedicated background-readiness section that reuses the locally generated logo previews on four existing surfaces and presents an explicitly labeled sample result without making an AI judgment.

**Architecture:** Keep image preprocessing unchanged and reuse `background_white`, `background_light_neutral`, `background_mid_gray`, and `background_dark` from `LogoImagePreprocessing.variants`. Move the existing four-surface preview out of the general context gallery into a dedicated module, initially showing “Not assessed”; a deliberate action reveals an unmistakably sample/mock result. Do not add an API, network request, database write, or visual-model call in this phase.

**Tech Stack:** Next.js App Router, React client component, TypeScript, existing `node:test` pattern.

---

## Scope and boundaries

- User-facing website text remains English.
- Use the four surfaces already created in the browser pipeline; do not create a second raster pipeline.
- Keep the sample result hidden until the user selects “View example result”. Label it as an example that is not based on the uploaded logo.
- Do not infer or compute contrast thresholds, WCAG text compliance, or actual PASS/WARNING/FAIL for a user logo in this UI phase.
- AI/API integration and acceptance thresholds are a later phase.

## Task 1: Define the surface contract and sample fixture

**Files:**
- Create `lib/logo-check/background-readiness.ts`
- Create `lib/logo-check/background-readiness.test.ts`

Define the fixed surface order and a typed sample fixture with a clearly disclosed example outcome. Verify exactly the four existing variant IDs are represented and the sample statuses use only `pass | warning | fail`.

Run the project TypeScript test pattern by compiling the test and dependencies to `/tmp`, then invoke Node's test runner.

## Task 2: Build the dedicated preview and Mock UI

**Files:**
- Create `components/background-readiness-test.tsx`
- Modify `components/file-readiness-panel.tsx`
- Modify `components/logo-context-previews.tsx`

Render the four existing images on their intended surfaces, with labels and responsive 2×2/4-column layout. The default state is “Not assessed” and clearly explains that these are visual previews only. Add an explicit button that reveals the sample fixture with a persistent “Example only — not based on your logo” disclosure. Make no fetch/API request.

Remove the complete duplicate “Background contrast” group from `LogoContextPreviews`; retain grayscale/one-color, avatar, and header groups.

## Task 3: Verify

Run:
- Targeted `node --test` via temporary CommonJS compilation
- ESLint on all changed TS/TSX files
- `tsc --noEmit --pretty false`
- `npm run build`
- `git diff --check` for tracked edits and inspect new-file whitespace

Confirm mobile-friendly layout, keyboard-operable sample toggle, no network call, no duplicate background group, and no claim that a mock is an analysis of the uploaded image. Do not deploy from a workspace with unrelated pending changes.
