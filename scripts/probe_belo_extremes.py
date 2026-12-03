#!/usr/bin/env python3
"""Silhouette probe for the Airbnb Bélo (ASCII PGM parse, robust)."""
import subprocess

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

N = 624  # 24 px per unit; viewBox spans 26 units
SVG = (
    f'<svg xmlns="http://www.w3.org/2000/svg" width="{N}" height="{N}" viewBox="-1 -1 26 26">'
    f'<rect x="-1" y="-1" width="26" height="26" fill="#ffffff"/>'
    f'<path d="{BELO}" fill="#FF0000"/></svg>'
)
open("/tmp/belo_fast.svg", "w").write(SVG)
subprocess.run(["rsvg-convert", "-o", "/tmp/belo_fast.png", "/tmp/belo_fast.svg"], check=True)
out = subprocess.run(["convert", "/tmp/belo_fast.png", "-colorspace", "gray", "-depth", "8",
                      "-compress", "none", "pgm:-"], capture_output=True, check=True).stdout
toks = out.split()
assert toks[0] == b"P2", toks[0]
W, H, MAXV = int(toks[1]), int(toks[2]), int(toks[3])
vals = [int(v) for v in toks[4:4 + W * H]]
K = N / 26.0


def u(px):
    return px / K - 1.0


def runs_at(ypx):
    row = vals[ypx * W:(ypx + 1) * W]
    xs = [x for x, v in enumerate(row) if v < 200]
    if not xs:
        return []
    runs, start, prev = [], xs[0], xs[0]
    for x in xs[1:]:
        if x - prev > 1:
            runs.append((start, prev))
            start = x
        prev = x
    runs.append((start, prev))
    return [(u(a), u(b)) for a, b in runs]


ink_y = [y for y in range(H) if any(v < 200 for v in vals[y * W:(y + 1) * W])]
print(f"ink y span: {u(ink_y[0]):.3f} .. {u(ink_y[-1]):.3f} units")
print("BOTTOM:")
for yu in [20.0, 21.0, 22.0, 22.5, 23.0, 23.3, 23.6, 23.8, 23.95]:
    print(f"  y={yu:5.2f}  " + " ".join(f"[{a:.2f},{b:.2f}]" for a, b in runs_at(int(round((yu + 1) * K)))))
print("TOP:")
for yu in [0.02, 0.2, 0.5, 1.0, 1.5, 2.0]:
    print(f"  y={yu:5.2f}  " + " ".join(f"[{a:.2f},{b:.2f}]" for a, b in runs_at(int(round((yu + 1) * K)))))
print("MID (where a callout for the inner loop can land):")
for yu in [9.0, 9.5, 10.0, 10.5, 11.0, 17.0, 18.0, 19.0, 19.5, 20.0]:
    print(f"  y={yu:5.2f}  " + " ".join(f"[{a:.2f},{b:.2f}]" for a, b in runs_at(int(round((yu + 1) * K)))))
col = int(round((12.0 + 1) * K))
on = [y for y in range(H) if vals[y * W + col] < 200]
iv, start, prev = [], on[0], on[0]
for y in on[1:]:
    if y - prev > 1:
        iv.append((start, prev))
        start = y
    prev = y
iv.append((start, prev))
print("centre column x=12.0 ink intervals:", ", ".join(f"{u(a):.2f}-{u(b):.2f}" for a, b in iv))
