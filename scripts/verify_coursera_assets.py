"""Programmatic verification of the generated Coursera editorial assets.

Renders a coarse ASCII luminance preview and reports colour composition so the
layout can be checked without a vision model.
"""
from pathlib import Path

from PIL import Image

OUT = Path('/root/projects/logo-review/public/images/inspiration/education/coursera')
RAMP = ' .:-=+*#%@'


def ascii_preview(path, cols=104, rows=34):
    with Image.open(path) as im:
        g = im.convert('L').resize((cols, rows))
        px = list(g.getdata())
        print(path.name)
        for r in range(rows):
            line = ''.join(RAMP[min(len(RAMP) - 1, px[r * cols + c] * len(RAMP) // 256)]
                           for c in range(cols))
            print('  ' + line)
        print()


def colour_report(path):
    with Image.open(path) as im:
        rgb = im.convert('RGB').resize((192, 128))
        px = list(rgb.getdata())
    n = len(px)
    blue = sum(1 for r, g, b in px if b > r + 40 and b > 110)
    deep = sum(1 for r, g, b in px if b > r + 40 and b < 120)
    white = sum(1 for r, g, b in px if r > 240 and g > 240 and b > 240)
    dark = sum(1 for r, g, b in px if r < 60 and g < 60 and b < 60)
    print(f'{path.name}: blue-ish {blue*100//n}%  deep-blue {deep*100//n}%  '
          f'white {white*100//n}%  dark {dark*100//n}%')


if __name__ == '__main__':
    for name in ('coursera-logo-hero.png',
                 'coursera-logo-evolution.png',
                 'coursera-logo-application-01.png'):
        p = OUT / name
        colour_report(p)
        ascii_preview(p)
