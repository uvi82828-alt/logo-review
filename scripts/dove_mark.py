"""Geometry for the stylised editorial dove mark used by the Dove case assets.

The mark is drawn from cubic ribbons — a deliberately simplified, geometric
approximation of a dove in flight, made for an editorial diagram. It is not
official Dove artwork and is not intended to reproduce the trademark.
"""
import math

# Local design box: 200 x 150, bird faces right by default.
BOX_W, BOX_H = 200.0, 150.0


def bezier2(p0, p1, p2, steps=40):
    pts = []
    for i in range(steps + 1):
        t = i / float(steps)
        u = 1.0 - t
        pts.append(
            (
                u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0],
                u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1],
            )
        )
    return pts


def bezier3(p0, p1, p2, p3, steps=48):
    pts = []
    for i in range(steps + 1):
        t = i / float(steps)
        u = 1.0 - t
        pts.append(
            (
                u**3 * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t**3 * p3[0],
                u**3 * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t**3 * p3[1],
            )
        )
    return pts


def ribbon(root_a, c1a, c2a, tip, c1b, c2b, root_b):
    """Tapered cubic ribbon: leading edge root->tip, trailing edge tip->root."""
    lead = bezier3(root_a, c1a, c2a, tip)
    trail = bezier3(tip, c1b, c2b, root_b)
    return lead + trail


def ellipse(cx, cy, rx, ry, steps=48):
    return [
        (cx + rx * math.cos(-math.pi / 2 + 2 * math.pi * i / steps),
         cy + ry * math.sin(-math.pi / 2 + 2 * math.pi * i / steps))
        for i in range(steps + 1)
    ]


def _shapes():
    shapes = []

    # ---- body: a soft lens from tail to shoulder, nose slightly raised
    top = bezier3((150.0, 70.0), (122.0, 74.0), (92.0, 84.0), (62.0, 90.0))
    bottom = bezier3((62.0, 102.0), (104.0, 100.0), (134.0, 94.0), (150.0, 84.0))
    shapes.append(top + bottom)

    # ---- tail: a rounded fan sweeping back and down
    tail = bezier3((64.0, 88.0), (48.0, 106.0), (30.0, 120.0), (6.0, 114.0))
    tail_back = bezier3((6.0, 114.0), (26.0, 106.0), (42.0, 99.0), (62.0, 101.0))
    shapes.append(tail + tail_back)

    # ---- neck + head: a rounded skull sitting on the shoulder
    shapes.append(ellipse(154.0, 56.0, 14.0, 13.0, steps=40))
    shapes.append([(140.0, 62.0), (156.0, 48.0), (168.0, 62.0), (146.0, 76.0)])

    # ---- beak: small, pointed, slightly down-tilted
    shapes.append([(164.0, 50.0), (184.0, 57.0), (163.0, 63.0)])

    # ---- near wing: broad ribbon rising forward over the shoulder
    shapes.append(
        ribbon(
            (138.0, 62.0), (158.0, 40.0), (178.0, 22.0), (188.0, 6.0),
            (166.0, 26.0), (144.0, 46.0), (122.0, 78.0),
        )
    )

    # ---- far wing: broad ribbon rising back over the body
    shapes.append(
        ribbon(
            (126.0, 66.0), (100.0, 44.0), (62.0, 24.0), (28.0, 12.0),
            (76.0, 40.0), (110.0, 54.0), (112.0, 82.0),
        )
    )

    return shapes


def dove_points(scale=1.0, flip=False):
    out = []
    for shape in _shapes():
        pts = [(x * scale, y * scale) for (x, y) in shape]
        if flip:
            pts = [(BOX_W * scale - x, y) for (x, y) in pts]
        out.append(pts)
    return out


def draw_dove(d, cx, top, height, fill, flip=False):
    """Draw the dove mark centred on cx with its top edge at `top`."""
    scale = height / BOX_H
    left = cx - (BOX_W * scale) / 2.0
    for shape in dove_points(scale=scale, flip=flip):
        d.polygon([(left + x, top + y) for (x, y) in shape], fill=fill)
