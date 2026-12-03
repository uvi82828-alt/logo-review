#!/usr/bin/env python3
"""Prove the three regenerated Walmart page images are visually distinct.
Downsample each to 16x16 RGB and report pairwise mean-abs-diff (0-255)."""
from itertools import combinations
from PIL import Image

BASE = "/root/projects/logo-review/public/images/inspiration/retail/walmart"
FILES = {
    "hero": f"{BASE}/walmart-logo-hero.png",
    "evolution": f"{BASE}/walmart-logo-evolution.png",
    "application": f"{BASE}/walmart-logo-application-01.png",
}

grids = {}
for k, p in FILES.items():
    im = Image.open(p).convert("RGB").resize((16, 16), Image.LANCZOS)
    grids[k] = list(im.getdata())

for a, b in combinations(FILES, 2):
    pa, pb = grids[a], grids[b]
    diff = sum(abs(x - y) for t1, t2 in zip(pa, pb) for x, y in zip(t1, t2)) / (16 * 16 * 3)
    print(f"{a:12s} vs {b:12s}  mean_abs_diff = {diff:6.2f}")
