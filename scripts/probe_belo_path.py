#!/usr/bin/env python3
"""Analytic scanline probe for an SVG path (no rasterisation needed).

Parses the Airbnb Bélo path, flattens cubic beziers, and reports the filled
x-intervals of the shape at any y, using the nonzero winding rule.
"""
import re

BELO = (
    "M12.001 18.275c-1.353-1.697-2.148-3.184-2.413-4.457-.263-1.027-.16-1.848.291-2.465"
    ".477-.71 1.188-1.056 2.121-1.056s1.643.345 2.12 1.063c.446.61.558 1.432.286 2.465"
    "-.291 1.298-1.085 2.785-2.412 4.458zm9.601 1.14c-.185 1.246-1.034 2.28-2.2 2.783"
    "-2.253.98-4.483-.583-6.392-2.704 3.157-3.951 3.74-7.028 2.385-9.018-.795-1.14-1.933"
    "-1.695-3.394-1.695-2.944 0-4.563 2.49-3.927 5.382.37 1.565 1.352 3.343 2.917 5.332"
    "-.98 1.085-1.91 1.856-2.732 2.333-.636.344-1.245.558-1.828.609-2.679.399-4.778-2.2"
    "-3.825-4.88.132-.345.395-.98.845-1.961l.025-.053c1.464-3.178 3.242-6.79 5.285-10.795"
    "l.053-.132.58-1.116c.45-.822.635-1.19 1.351-1.643.346-.21.77-.315 1.246-.315.954 0"
    " 1.698.558 2.016 1.007.158.239.345.557.582.953l.558 1.089.08.159c2.041 4.004 3.821"
    " 7.608 5.279 10.794l.026.025.533 1.22.318.764c.243.613.294 1.222.213 1.858zm1.22"
    "-2.39c-.186-.583-.505-1.271-.9-2.094v-.03c-1.889-4.006-3.642-7.608-5.307-10.844"
    "l-.111-.163C15.317 1.461 14.468 0 12.001 0c-2.44 0-3.476 1.695-4.535 3.898l-.081.16"
    "c-1.669 3.236-3.421 6.843-5.303 10.847v.053l-.559 1.22c-.21.504-.317.768-.345.847"
    "C-.172 20.74 2.611 24 5.98 24c.027 0 .132 0 .265-.027h.372c1.75-.213 3.554-1.325"
    " 5.384-3.317 1.829 1.989 3.635 3.104 5.382 3.317h.372c.133.027.239.027.265.027"
    " 3.37.003 6.152-3.261 4.802-6.975z"
)

TOKEN = re.compile(r"[MmLlHhVvCcSsZz]|-?\d*\.?\d+(?:[eE][-+]?\d+)?")
TOKEN = re.compile(r"[MmLlHhVvCcSsZz]|-?\d*\.?\d+(?:[eE][-+]?\d+)?")
TOKEN = re.compile(r"[MmLlHhVvCcSsZz]|-?\d*\.?\d+(?:[eE][-+]?\d+)?")
ARGC = {"M": 2, "L": 2, "H": 1, "V": 1, "C": 6, "S": 4, "Z": 0}


def parse(path):
    """Return a list of subpaths, each a closed list of (x, y) points."""
    tokens = TOKEN.findall(path)
    i = 0
    subpaths = []
    pts = []
    cx = cy = 0.0
    start = (0.0, 0.0)
    prev_c2 = None
    cmd = None
    while i < len(tokens):
        tok = tokens[i]
        if tok.isalpha():
            cmd = tok
            i += 1
            if cmd in "Zz":
                if pts:
                    pts.append(pts[0])
                    subpaths.append(pts)
                    pts = []
                cx, cy = start
                prev_c2 = None
                continue
        n = ARGC[cmd.upper()]
        args = [float(t) for t in tokens[i:i + n]]
        i += n
        rel = cmd.islower()
        up = cmd.upper()
        if up == "M":
            cx, cy = (cx + args[0], cy + args[1]) if rel else (args[0], args[1])
            if pts:
                subpaths.append(pts)
            pts = [(cx, cy)]
            start = (cx, cy)
            cmd = "l" if rel else "L"  # implicit lineto after moveto
        elif up == "L":
            cx, cy = (cx + args[0], cy + args[1]) if rel else (args[0], args[1])
            pts.append((cx, cy))
        elif up == "H":
            cx = cx + args[0] if rel else args[0]
            pts.append((cx, cy))
        elif up == "V":
            cy = cy + args[0] if rel else args[0]
            pts.append((cx, cy))
        elif up in ("C", "S"):
            if up == "C":
                c1 = (cx + args[0], cy + args[1]) if rel else (args[0], args[1])
                c2 = (cx + args[2], cy + args[3]) if rel else (args[2], args[3])
                end = (cx + args[4], cy + args[5]) if rel else (args[4], args[5])
            else:
                c1 = (2 * cx - prev_c2[0], 2 * cy - prev_c2[1]) if prev_c2 else (cx, cy)
                c2 = (cx + args[0], cy + args[1]) if rel else (args[0], args[1])
                end = (cx + args[2], cy + args[3]) if rel else (args[2], args[3])
            for s in range(1, 41):
                t = s / 40.0
                mt = 1 - t
                x = (mt ** 3) * cx + 3 * (mt ** 2) * t * c1[0] + 3 * mt * (t ** 2) * c2[0] + (t ** 3) * end[0]
                y = (mt ** 3) * cy + 3 * (mt ** 2) * t * c1[1] + 3 * mt * (t ** 2) * c2[1] + (t ** 3) * end[1]
                pts.append((x, y))
            prev_c2 = c2
            cx, cy = end
        if up not in ("C", "S"):
            prev_c2 = None
    if pts:
        subpaths.append(pts)
    return subpaths


SUBS = parse(BELO)


def intervals(y):
    """Filled x-intervals at height y, nonzero winding."""
    crossings = []
    for pts in SUBS:
        for (x1, y1), (x2, y2) in zip(pts, pts[1:]):
            if y1 == y2:
                continue
            if (y1 <= y < y2) or (y2 <= y < y1):
                t = (y - y1) / (y2 - y1)
                crossings.append((x1 + t * (x2 - x1), 1 if y2 > y1 else -1))
    crossings.sort()
    out, wind, start = [], 0, None
    for x, d in crossings:
        prev = wind
        wind += d
        if prev == 0 and wind != 0:
            start = x
        elif prev != 0 and wind == 0 and start is not None:
            out.append((start, x))
    return out


xs = [p[0] for s in SUBS for p in s]
ys = [p[1] for s in SUBS for p in s]
print(f"path bbox: x {min(xs):.3f}..{max(xs):.3f}   y {min(ys):.3f}..{max(ys):.3f} (24-unit space)")

print("\nfilled runs (units) — key heights:")
for y in [0.5, 1, 2, 3, 3.5, 4, 6, 8, 10, 12, 12.5, 14, 16, 17, 18, 19, 19.5, 20, 21, 22, 23, 23.5, 23.8, 23.95]:
    print(f"  y={y:5.2f}  " + "  ".join(f"[{a:.2f},{b:.2f}]" for a, b in intervals(y)))

print("\ncentre column x=12.0 filled y-intervals:", end=" ")
col, on = 12.0, []
y = 0.0
while y <= 24.0:
    if any(a <= col <= b for a, b in intervals(y)):
        on.append(round(y, 2))
    y += 0.05
if on:
    segs, s0, pv = [], on[0], on[0]
    for v in on[1:]:
        if v - pv > 0.06:
            segs.append((s0, pv))
            s0 = v
        pv = v
    segs.append((s0, pv))
    print(", ".join(f"{a:.2f}–{b:.2f}" for a, b in segs))
else:
    print("(none)")
