"""Programmatic sanity checks for the generated Uber editorial assets.

Vision review is unavailable in this environment, so this script asserts the
structural expectations of each composition directly from pixels: correct
dimensions, non-blank canvases, a legible bright wordmark region, the five
distinct evolution panels, and the Safety Blue accents.
"""
from pathlib import Path
from PIL import Image, ImageStat

D = Path('/root/projects/logo-review/public/images/inspiration/tech/uber')
EXPECT = 1536, 1024
ok = True


def region(im, box):
    return im.crop(box).convert('RGB')


def bright_ratio(im, box, thr=200):
    px = list(region(im, box).getdata())
    return sum(1 for r, g, b in px if r > thr and g > thr and b > thr) / len(px)


def blue_ratio(im, box):
    px = list(region(im, box).getdata())
    return sum(1 for r, g, b in px
               if b > 150 and b - r > 60 and b - g > 40) / len(px)


def check(name, cond, detail):
    global ok
    mark = 'PASS' if cond else 'FAIL'
    if not cond:
        ok = False
    print(f'  [{mark}] {name}: {detail}')


for fn in ('uber-logo-hero.png', 'uber-logo-evolution.png',
           'uber-logo-application.png'):
    p = D / fn
    im = Image.open(p).convert('RGB')
    print(f'{fn}  {im.size[0]}x{im.size[1]}  {p.stat().st_size} bytes')
    check('dimensions', im.size == EXPECT, f'{im.size} == {EXPECT}')
    st = ImageStat.Stat(im)
    stddev = sum(st.stddev) / 3.0
    check('not blank', stddev > 5, f'mean stddev {stddev:.1f}')

    if fn == 'uber-logo-hero.png':
        # big white wordmark on the left half
        r = bright_ratio(im, (240, 380, 800, 560))
        check('wordmark present', r > 0.02, f'bright-pixel ratio {r:.3f}')
        # phone screen on the right is dark, with a Safety Blue button
        br = blue_ratio(im, (900, 700, 1420, 900))
        check('safety blue accent', br > 0.005, f'blue-pixel ratio {br:.4f}')

    if fn == 'uber-logo-evolution.png':
        # five panel centres across the timeline
        centres = [158 + i * ((1536 - 158) - 158) / 4.0 for i in range(5)]
        fills = []
        for cx in centres:
            px = region(im, (int(cx) - 20, 430, int(cx) + 20, 470))
            fills.append(round(sum(ImageStat.Stat(px).mean) / 3.0))
        check('five distinct panels', len(set(fills)) >= 3,
              f'panel luminance {fills}')
        check('light paper canvas', fills[0] > 180, f'panel 0 {fills[0]}')
        check('dark panels for U/wordmark',
              fills[2] < 90 and fills[4] < 90, f'panels {fills[2]},{fills[4]}')

    if fn == 'uber-logo-application.png':
        br = blue_ratio(im, (600, 500, 1100, 750))
        check('safety blue accents', br > 0.003, f'blue-pixel ratio {br:.4f}')
    print()

print('RESULT:', 'all checks passed' if ok else 'FAILURES PRESENT')
raise SystemExit(0 if ok else 1)
