# BL-06 image sources and verification

Both editorial images are original, hand-authored SVG diagrams created for this article and served from the local `public/images/blog/logo-handoff-package-contents/` directory. They contain no external image or font dependency and load online through the site’s static asset path.

| Asset | Semantic use and English alt | Declared dimensions | SHA-256 |
| --- | --- | --- | --- |
| `/images/blog/logo-handoff-package-contents/logo-handoff-package-map.svg` | Hero map of the minimum package layers; alt: “Minimum logo handoff package map showing approved artwork, usage notes, editable source, and clear boundaries” | 1600 × 1000 | `bd444cb49b20fdbbea2460ef7696a89f93f71e91b4f6e1e2629b5297fbdcdadb` |
| `/images/blog/logo-handoff-package-contents/logo-handoff-recipient-test.svg` | In-article recipient checklist; alt: “Logo handoff recipient test checklist asking which file to use, how to use it, and who to contact” | 1600 × 1000 | `0f58b9c48f523b6cd9e1341916d17ff53378494cc0a921c9cb36ebfbdd80a5f2` |

Verification command: `python3 scripts/verify_bl06_assets.py` (run before handoff; the temporary verifier is not part of the deliverable).
