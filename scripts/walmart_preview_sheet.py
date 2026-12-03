#!/usr/bin/env python3
"""Build one contact sheet of the 3 new Walmart page images for quick review."""
from PIL import Image

BASE = "/root/projects/logo-review/public/images/inspiration/retail/walmart"
EVID = f"{BASE}/evidence-20260913"
FILES = [
    ("Hero", f"{BASE}/walmart-logo-hero.png"),
    ("Evolution", f"{BASE}/walmart-logo-evolution.png"),
    ("Application", f"{BASE}/walmart-logo-application-01.png"),
]

W = 1500
PAD = 20
tiles = []
for label, p in FILES:
    im = Image.open(p).convert("RGB")
    im = im.resize((W, max(1, int(im.height * W / im.width))), Image.LANCZOS)
    tiles.append((label, im))

H = sum(t.height for _, t in tiles) + PAD * (len(tiles) + 1)
sheet = Image.new("RGB", (W, H), (245, 245, 247))
y = PAD
for label, t in tiles:
    sheet.paste(t, (0, y))
    y += t.height + PAD

out = f"{EVID}/new-images-preview-sheet.png"
sheet.save(out, "PNG", optimize=True)
print(f"wrote {out} {sheet.size}")
