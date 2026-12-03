"""Structural verification for the Dove case image assets.

No vision model is available in this environment, so this checks the things a
human reviewer would otherwise eyeball: file presence, dimensions, and that each
expected colour region of the drawn timeline actually contains ink.
"""
from collections import Counter
from pathlib import Path

from PIL import Image

BASE = Path("/root/projects/logo-review/public/images/inspiration/health-beauty/dove")

EXPECTED = {
    "dove-logo-hero.png": (1586, 992),
    "dove-logo-evolution.png": (1536, 1024),
    "dove-logo-application-01.png": (1672, 941),
}

BLUE = (0, 62, 126)
GOLD = (213, 180, 112)
GOLD_DEEP = (192, 156, 88)


def near(px, target, tol=26):
    return all(abs(a - b) <= tol for a, b in zip(px[:3], target))


def report(path):
    img = Image.open(path).convert("RGB")
    print(f"\n{path.name}  {img.size[0]}x{img.size[1]}  {path.stat().st_size} bytes")
    ok = True
    if EXPECTED.get(path.name) and img.size != EXPECTED[path.name]:
        print(f"  !! dimension mismatch, expected {EXPECTED[path.name]}")
        ok = False
    if path.name == "dove-logo-evolution.png":
        # the 1955 card (index 0) must contain a solid blue panel
        card_w = (1536 - 128 - 3 * 28) // 4
        x0 = 64 + 10
        box = img.crop((x0, 196 + 112, x0 + card_w - 20, 196 + 400))
        px = list(box.getdata())
        blue = sum(1 for p in px if near(p, BLUE))
        gold = sum(1 for p in px if near(p, GOLD, 30) or near(p, GOLD_DEEP, 30))
        print(f"  1955 card panel: {blue} blue px, {gold} gold px of {len(px)}")
        if blue < 5000 or gold < 2000:
            print("  !! 1955 panel is missing its blue field or gold band")
            ok = False
        # the 2012 card (index 3) must contain gold ink on white
        x3 = 64 + 3 * (card_w + 28)
        box3 = img.crop((x3 + 10, 196 + 112, x3 + card_w - 10, 196 + 400))
        px3 = list(box3.getdata())
        gold3 = sum(1 for p in px3 if near(p, GOLD_DEEP, 34))
        print(f"  2012 card panel: {gold3} deep-gold px of {len(px3)}")
        if gold3 < 800:
            print("  !! 2012 panel is missing its deepened gold dove")
            ok = False
    top = Counter(img.resize((160, 100)).getdata()).most_common(4)
    print("  dominant colours:", top)
    return ok


if __name__ == "__main__":
    all_ok = True
    for name in EXPECTED:
        p = BASE / name
        if not p.exists():
            print(f"MISSING: {p}")
            all_ok = False
            continue
        all_ok &= report(p)
    print("\nVERIFY:", "PASS" if all_ok else "FAIL")
    raise SystemExit(0 if all_ok else 1)
