"""Render the stylised dove mark as ASCII so the shape can be inspected in a
terminal (no vision model available in this environment).

Usage: python3 scripts/preview_dove_shape.py [cols] [rows]
"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from PIL import Image, ImageDraw  # noqa: E402

import dove_mark  # noqa: E402


def render(width=100, height=42, flip=False, scale=6.0):
    img = Image.new("L", (int(dove_mark.BOX_W * scale), int(dove_mark.BOX_H * scale)), 255)
    d = ImageDraw.Draw(img)
    for shape in dove_mark.dove_points(scale=scale, flip=flip):
        d.polygon(shape, fill=0)
    img = img.resize((width, height), Image.LANCZOS)
    px = img.load()
    ramp = "@%#*+=-:. "
    return "\n".join(
        "".join(ramp[min(len(ramp) - 1, px[x, y] * len(ramp) // 256)] for x in range(width))
        for y in range(height)
    )


if __name__ == "__main__":
    w = int(sys.argv[1]) if len(sys.argv) > 1 else 100
    h = int(sys.argv[2]) if len(sys.argv) > 2 else 42
    print("=== facing right ===")
    print(render(w, h, flip=False))
    print("\n=== facing left ===")
    print(render(w, h, flip=True))
