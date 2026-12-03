#!/usr/bin/env python3
"""Process the 3 generated Walmart page images into the final page slots.

- crop the 1536x1024 generation to the target aspect ratio (centre crop)
- resize (LANCZOS) to the exact dimensions the page already references
- back up the current public files
- write old/new compare boards into the evidence dir
- print dims, bytes, sha256 for the manifest
"""
import hashlib
import os
import shutil
from PIL import Image

BASE = "/root/projects/logo-review/public/images/inspiration/retail/walmart"
CACHE = "/root/.hermes/profiles/tu-shilang/cache/images"
STAMP = "20260913"
BACKUP = os.path.join(BASE, f"backup-{STAMP}")
EVID = os.path.join(BASE, f"evidence-{STAMP}")

JOBS = [
    # (source, dest name, target (w,h), slug)
    (f"{CACHE}/openai_compat_openai_gpt-5.4-image-2_low_20260913_002319_35eff6ec.png",
     "walmart-logo-hero.png", (1586, 992), "hero"),
    (f"{CACHE}/openai_compat_openai_gpt-5.4-image-2_low_20260913_002411_6165730c.png",
     "walmart-logo-evolution.png", (2172, 724), "evolution"),
    (f"{CACHE}/openai_compat_openai_gpt-5.4-image-2_low_20260913_002426_6ecd5e2d.png",
     "walmart-logo-application-01.png", (1672, 941), "application"),
]

os.makedirs(BACKUP, exist_ok=True)
os.makedirs(EVID, exist_ok=True)


def center_crop_to_ratio(im, ratio):
    w, h = im.size
    cur = w / h
    if cur > ratio:  # too wide -> crop width
        nw = int(round(h * ratio))
        x = (w - nw) // 2
        return im.crop((x, 0, x + nw, h))
    if cur < ratio:  # too tall -> crop height
        nh = int(round(w / ratio))
        y = (h - nh) // 2
        return im.crop((0, y, w, y + nh))
    return im


def sha256(p):
    return hashlib.sha256(open(p, "rb").read()).hexdigest()


rows = []
for src, name, target, slug in JOBS:
    dst = os.path.join(BASE, name)
    old = os.path.join(BACKUP, name)
    if os.path.exists(dst) and not os.path.exists(old):
        shutil.copy2(dst, old)

    im = Image.open(src).convert("RGB")
    w, h = target
    im2 = center_crop_to_ratio(im, w / h).resize((w, h), Image.LANCZOS)
    im2.save(dst, "PNG", optimize=True)

    # compare board: old | new, scaled to a common height
    old_im = Image.open(old).convert("RGB") if os.path.exists(old) else None
    H = 520
    def fit(i):
        return i.resize((max(1, int(i.width * H / i.height)), H), Image.LANCZOS)
    new_f = fit(im2)
    panels = ([fit(old_im), new_f] if old_im else [new_f])
    gap = 24
    cw = sum(p.width for p in panels) + gap * (len(panels) - 1)
    board = Image.new("RGB", (cw, H), (32, 32, 36))
    x = 0
    for p in panels:
        board.paste(p, (x, 0))
        x += p.width + gap
    board.save(os.path.join(EVID, f"walmart-logo-{slug}-compare.png"), "PNG", optimize=True)

    rows.append((name, dst, im2.size, os.path.getsize(dst), sha256(dst),
                 old, (os.path.getsize(old) if os.path.exists(old) else 0),
                 (sha256(old) if os.path.exists(old) else "n/a")))

print("name | path | WxH | bytes | sha256 | old_bytes | old_sha256")
for r in rows:
    print(f"{r[0]} | {r[1]} | {r[2][0]}x{r[2][1]} | {r[3]} | {r[4]} | {r[6]} | {r[7]}")
