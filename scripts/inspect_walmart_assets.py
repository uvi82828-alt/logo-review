#!/usr/bin/env python3
"""Inspect the Walmart page image assets: size, mode, SHA256, dominant colors."""
import hashlib
import os
from collections import Counter

try:
    from PIL import Image
except Exception as e:  # pragma: no cover
    raise SystemExit(f"PIL import failed: {e}")

paths = [
    "public/images/inspiration/retail/walmart/walmart-logo-hero.png",
    "public/images/inspiration/retail/walmart/walmart-logo-evolution.png",
    "public/images/inspiration/retail/walmart/walmart-logo-application-01.png",
]

for p in paths:
    if not os.path.exists(p):
        print(f"MISSING: {p}")
        continue
    ap = os.path.abspath(p)
    size = os.path.getsize(p)
    h = hashlib.sha256(open(p, "rb").read()).hexdigest()
    im = Image.open(p)
    print(f"PATH: {ap}")
    print(f"  bytes={size}  sha256={h}")
    print(f"  size={im.size}  mode={im.mode}  format={im.format}")
    # dominant colors (downscaled, quantized)
    small = im.convert("RGB").resize((160, 160))
    q = small.quantize(colors=12, method=Image.MEDIANCUT).convert("RGB")
    counts = Counter(q.getdata())
    top = counts.most_common(8)
    print("  top colors:", ", ".join(f"#{r:02x}{g:02x}{b:02x}({c})" for (r, g, b), c in top))
    print(f"  unique_colors_full={len(set(im.convert('RGB').resize((400,400)).getdata()))}")
    print()
