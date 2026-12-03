"""Generate original editorial image assets for the Coursera logo case page.

Output: public/images/inspiration/education/coursera/
  - coursera-logo-hero.png          (1536x1024)
  - coursera-logo-evolution.png     (1536x1024)
  - coursera-logo-application-01.png(1536x1024)

Every mark is drawn from primitives as a stylised editorial approximation of the
identity described in the case study. No official Coursera trademark artwork,
photography, or source files are reproduced or redistributed.
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

OUT = Path('/root/projects/logo-review/public/images/inspiration/education/coursera')
OUT.mkdir(parents=True, exist_ok=True)

W, H = 1536, 1024

# ---------------------------------------------------------------- palette
BLUE = (0, 86, 210)            # Coursera Blue #0056D2
BLUE_DEEP = (0, 58, 143)       # deeper arc, for the two-arc overlap
BLUE_LIGHT = (77, 148, 232)
BLUE_TINT = (233, 240, 251)    # pale blue surface tint
BLUE_TINT_2 = (214, 227, 248)
WHITE = (255, 255, 255)
PAPER = (247, 248, 250)
PAPER_2 = (240, 243, 247)
INK = (16, 20, 26)
CHAR = (34, 40, 48)
GREY = (122, 130, 140)
GREY_2 = (160, 167, 176)
RULE = (222, 227, 234)
SHADOW = (60, 72, 92)

FONT_DIR = '/usr/share/fonts/truetype/'
WORD_CANDIDATES = [FONT_DIR + 'liberation/LiberationSans-Regular.ttf',
                   FONT_DIR + 'dejavu/DejaVuSans.ttf']
BOLD_CANDIDATES = [FONT_DIR + 'liberation/LiberationSans-Bold.ttf',
                   FONT_DIR + 'dejavu/DejaVuSans-Bold.ttf']
REG_CANDIDATES = [FONT_DIR + 'liberation/LiberationSans-Regular.ttf',
                  FONT_DIR + 'dejavu/DejaVuSans.ttf']


def _load(candidates, size):
    for path in candidates:
        try:
            return ImageFont.truetype(path, size)
        except Exception:
            continue
    return ImageFont.load_default()


def word(size):
    """Neutral humanist sans, used for the Coursera wordmark treatment."""
    return _load(WORD_CANDIDATES, size)


def bold(size):
    return _load(BOLD_CANDIDATES, size)


def reg(size):
    return _load(REG_CANDIDATES, size)


def text_w(d, s, font):
    box = d.textbbox((0, 0), s, font=font)
    return box[2] - box[0]


def text_h(d, s, font):
    box = d.textbbox((0, 0), s, font=font)
    return box[3] - box[1]


def center_text(d, cx, y, s, font, fill):
    d.text((cx - text_w(d, s, font) / 2.0, y), s, font=font, fill=fill)


def radial_glow(base, cx, cy, radius, color, alpha, size=(W, H)):
    layer = Image.new('RGBA', size, (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    steps = 30
    for i in range(steps, 0, -1):
        f = i / steps
        rad = radius * f
        a = int(alpha * (1 - f) ** 1.7)
        d.ellipse((cx - rad, cy - rad, cx + rad, cy + rad),
                  fill=(color[0], color[1], color[2], max(0, a)))
    return layer.filter(ImageFilter.GaussianBlur(radius * 0.13))


# ---------------------------------------------------------------- marks
def draw_c(d, cx, cy, size, color=BLUE, weight=0.22, gap=44, deep=False):
    """The Coursera 'C': a bold geometric ring with an opening on the right,
    built from two overlapping circular arcs (a deep arc over the main one)."""
    t = max(3, int(size * weight))
    r = size / 2.0 - t / 2.0
    box = (cx - r, cy - r, cx + r, cy + r)
    # main arc: open to the right (opening centred on 0 deg)
    d.arc(box, gap, 360 - gap, fill=color, width=t)
    if deep:
        # a second, slightly deeper arc offset toward the upper-left so the two
        # curves overlap the way the brand's arcs do (book / cap reading)
        rt = max(2, int(t * 0.52))
        r2 = size / 2.0 - t * 0.18
        box2 = (cx - r2, cy - r2, cx + r2, cy + r2)
        d.arc(box2, 118, 300, fill=BLUE_DEEP, width=rt)


def draw_wordmark(d, cx, cy, size, color=INK):
    """The 'Coursera' wordmark, set in a clean humanist sans."""
    font = word(size)
    s = 'Coursera'
    w = text_w(d, s, font)
    h = text_h(d, s, font)
    d.text((cx - w / 2.0, cy - h / 2.0 - size * 0.16), s, font=font, fill=color)
    return w, h


def draw_lockup(img, cx, cy, size, mark_color=BLUE, word_color=INK, deep=True):
    """Vertical lockup: the C above the Coursera wordmark."""
    mark = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    md = ImageDraw.Draw(mark)
    draw_c(md, cx, cy - size * 0.30, size, mark_color, deep=deep)
    img.alpha_composite(mark)
    d = ImageDraw.Draw(img)
    draw_wordmark(d, cx, cy + size * 0.52, int(size * 0.30), word_color)
    return img


def soft_shadow(img, box, radius, blur=26, alpha=52, offset=(0, 16)):
    """Drop a soft shadow under a rounded-rect shape."""
    sh = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    sd = ImageDraw.Draw(sh)
    x0, y0, x1, y1 = box
    sd.rounded_rectangle((x0 + offset[0], y0 + offset[1], x1 + offset[0], y1 + offset[1]),
                         radius=radius, fill=(SHADOW[0], SHADOW[1], SHADOW[2], alpha))
    sh = sh.filter(ImageFilter.GaussianBlur(blur))
    img.alpha_composite(sh)
    return img


# ---------------------------------------------------------------- artefacts
def hero():
    img = Image.new('RGB', (W, H), PAPER)
    # pale blue tint wash + a soft blue pool behind the laptop
    tint = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    td = ImageDraw.Draw(tint)
    td.rectangle((0, 0, W, H), fill=(PAPER[0], PAPER[1], PAPER[2], 255))
    for gx, gy, rr, col, al in ((W * 0.30, H * 0.24, 620, BLUE_TINT_2, 120),
                                (W * 0.80, H * 0.30, 520, BLUE_TINT_2, 90),
                                (W * 0.62, H * 0.86, 640, BLUE_TINT_2, 80)):
        g = radial_glow(img, gx, gy, rr, col, al)
        img = Image.alpha_composite(img.convert('RGBA'), g).convert('RGB')
    img = Image.alpha_composite(img.convert('RGBA'), tint).convert('RGB')

    d = ImageDraw.Draw(img)
    d.text((92, 78), 'EDUCATION BRAND IDENTITY', font=bold(22), fill=GREY)
    d.rectangle((92, 118, 92 + 88, 122), fill=BLUE)
    d.text((92, 156), 'Coursera', font=bold(50), fill=INK)
    d.text((94, 220), 'The C that became a door', font=reg(26), fill=GREY)

    # ---- laptop
    img = img.convert('RGBA')
    body_x0, body_y0, body_x1, body_y1 = 500, 196, 1446, 780
    img = soft_shadow(img, (body_x0, body_y0, body_x1, body_y1), 26, blur=34, alpha=70, offset=(0, 22))
    d = ImageDraw.Draw(img)
    # screen bezel
    d.rounded_rectangle((body_x0, body_y0, body_x1, body_y1), radius=24, fill=(226, 230, 236),
                        outline=(206, 212, 220), width=2)
    # display
    sx0, sy0, sx1, sy1 = body_x0 + 16, body_y0 + 16, body_x1 - 16, body_y1 - 16
    d.rounded_rectangle((sx0, sy0, sx1, sy1), radius=12, fill=WHITE)

    # screen contents (drawn on its own layer then composited)
    sc = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    sd = ImageDraw.Draw(sc)
    # top nav
    sd.rectangle((sx0, sy0, sx1, sy0 + 54), fill=WHITE)
    sd.line((sx0, sy0 + 54, sx1, sy0 + 54), fill=RULE, width=2)
    draw_c(sd, sx0 + 46, sy0 + 27, 26, BLUE, weight=0.24)
    sd.text((sx0 + 68, sy0 + 15), 'Coursera', font=bold(21), fill=INK)
    # nav links
    for i, t in enumerate(('Catalog', 'Degrees', 'Certificates', 'For Business')):
        sd.text((sx0 + 250 + i * 168, sy0 + 17), t, font=reg(18), fill=GREY)
    # search pill
    sd.rounded_rectangle((sx1 - 250, sy0 + 14, sx1 - 20, sy0 + 42), radius=14,
                         fill=(244, 246, 249), outline=RULE, width=1)
    sd.text((sx1 - 234, sy0 + 19), 'Search courses', font=reg(16), fill=GREY_2)
    # hero banner
    hb_y = sy0 + 74
    sd.rounded_rectangle((sx0 + 26, hb_y, sx1 - 26, hb_y + 168), radius=12, fill=BLUE_TINT)
    sd.text((sx0 + 58, hb_y + 34), 'Learn without limits', font=bold(30), fill=INK)
    sd.text((sx0 + 58, hb_y + 78), 'Courses, certificates and degrees from 375+ universities',
            font=reg(18), fill=CHAR)
    sd.rounded_rectangle((sx0 + 58, hb_y + 112, sx0 + 232, hb_y + 148), radius=10, fill=BLUE)
    center_text(sd, sx0 + 145, hb_y + 121, 'Join for free', bold(16), WHITE)
    draw_c(sd, sx1 - 150, hb_y + 92, 128, BLUE, weight=0.20)
    # course grid — 2 rows x 4 columns, sized to sit inside the display
    gy = hb_y + 200
    cw, ch, gapx, gapy = 196, 120, 26, 16
    for row in range(2):
        for col in range(4):
            cx0 = sx0 + 26 + col * (cw + gapx)
            cy0 = gy + row * (ch + gapy)
            if cx0 + cw > sx1 - 26 or cy0 + ch > sy1 - 20:
                continue
            sd.rounded_rectangle((cx0, cy0, cx0 + cw, cy0 + ch), radius=10,
                                 fill=WHITE, outline=RULE, width=2)
            sd.rounded_rectangle((cx0 + 10, cy0 + 10, cx0 + cw - 10, cy0 + 56), radius=8,
                                 fill=BLUE_TINT_2)
            sd.text((cx0 + 22, cy0 + 24),
                    ('Google', 'IBM', 'Meta', 'Stanford', 'Yale', 'DeepMind')[ (row * 3 + col) % 6 ],
                    font=bold(15), fill=BLUE_DEEP)
            sd.rounded_rectangle((cx0 + 12, cy0 + 68, cx0 + int(cw * 0.78), cy0 + 78), radius=5, fill=(226, 230, 236))
            sd.rounded_rectangle((cx0 + 12, cy0 + 88, cx0 + int(cw * 0.54), cy0 + 97), radius=5, fill=(236, 240, 245))
    img = Image.alpha_composite(img, sc)

    d = ImageDraw.Draw(img)
    # screen glass sheen
    sheen = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    shd = ImageDraw.Draw(sheen)
    shd.polygon([(sx0 + 10, sy0 + 10), (sx0 + 420, sy0 + 10), (sx0 + 10, sy0 + 470)],
                fill=(255, 255, 255, 26))
    img = Image.alpha_composite(img, sheen.filter(ImageFilter.GaussianBlur(6)))
    d = ImageDraw.Draw(img)
    # laptop base / deck
    d.rounded_rectangle((body_x0 - 70, body_y1, body_x1 + 70, body_y1 + 26), radius=12,
                        fill=(216, 221, 228))
    d.rounded_rectangle((body_x0 - 8, body_y1, body_x1 + 8, body_y1 + 12), radius=6,
                        fill=(200, 206, 214))
    # hinge notch
    d.rounded_rectangle(((body_x0 + body_x1) / 2 - 60, body_y1 - 2,
                         (body_x0 + body_x1) / 2 + 60, body_y1 + 10), radius=5, fill=(190, 197, 206))

    d.text((92, H - 96), 'Original editorial illustration for design analysis.',
           font=reg(19), fill=GREY)
    d.text((92, H - 70), 'Stylised approximation, not official Coursera artwork.',
           font=reg(19), fill=GREY_2)
    img.convert('RGB').save(OUT / 'coursera-logo-hero.png', quality=95)


def evolution():
    img = Image.new('RGB', (W, H), (243, 246, 251))
    d = ImageDraw.Draw(img)
    d.text((88, 70), 'TWO WORDMARKS, ONE IDEA', font=bold(44), fill=INK)
    d.text((90, 132), 'The 2012 launch identity and the 2020-2021 refinement, side by side',
           font=reg(24), fill=GREY)
    d.rectangle((90, 182, 90 + 96, 186), fill=BLUE)

    # two panels
    pw, ph = 560, 470
    py0 = 268
    panels = [
        (158, '2012', 'Launch identity',
         ('Heavier, rounder arcs', 'Wider letter spacing')),
        (W - 158 - pw, '2020-2021', 'Refined identity',
         ('Thinner stroke, tighter fit', 'Better optical balance')),
    ]
    for (px0, year, name, note) in panels:
        px1, py1 = px0 + pw, py0 + ph
        img = img.convert('RGBA')
        img = soft_shadow(img, (px0, py0, px1, py1), 22, blur=28, alpha=44, offset=(0, 16))
        d = ImageDraw.Draw(img)
        d.rounded_rectangle((px0, py0, px1, py1), radius=22, fill=WHITE,
                            outline=RULE, width=2)
        d.text((px0 + 34, py0 + 30), year, font=bold(34), fill=BLUE)
        d.text((px0 + 36, py0 + 78), name, font=bold(22), fill=INK)
        # the mark
        lock = Image.new('RGBA', (W, H), (0, 0, 0, 0))
        draw_c(ImageDraw.Draw(lock), px0 + pw / 2, py0 + 250, 186, BLUE,
               weight=0.20 if year == '2012' else 0.17, deep=year != '2012')
        img.alpha_composite(lock)
        d = ImageDraw.Draw(img)
        wf = word(46 if year == '2012' else 44)
        s = 'Coursera'
        ww = text_w(d, s, wf)
        d.text((px0 + pw / 2 - ww / 2, py0 + 344), s, font=wf, fill=INK)
        d.text((px0 + 36, py1 - 64), note[0], font=reg(17), fill=GREY_2)
        d.text((px0 + 36, py1 - 40), note[1], font=reg(17), fill=GREY_2)
        img = img.convert('RGB')
        d = ImageDraw.Draw(img)

    # timeline bar across the bottom
    y = 860
    x0, x1 = 300, W - 300
    d.line((x0, y, x1, y), fill=(206, 216, 231), width=4)
    for x in (x0, x1):
        d.ellipse((x - 12, y - 12, x + 12, y + 12), fill=BLUE)
    d.text((x0 - 40, y + 34), '2012', font=bold(24), fill=INK)
    d.text((x0 - 40, y + 68), 'Founded by Ng & Koller', font=reg(18), fill=GREY)
    d.text((x1 - 96, y + 34), '2020-2021', font=bold(24), fill=INK)
    d.text((x1 - 150, y + 68), 'Brand evolution · C as entry point', font=reg(18), fill=GREY)

    d.text((88, H - 60),
           'Original educational illustration. Stages are stylised approximations '
           'of publicly documented eras, not official Coursera artwork.',
           font=reg(19), fill=GREY_2)
    img.save(OUT / 'coursera-logo-evolution.png', quality=95)


def application():
    img = Image.new('RGB', (W, H), PAPER)
    for gx, gy, rr, al in ((W * 0.26, H * 0.30, 560, 110), (W * 0.76, H * 0.62, 620, 100)):
        g = radial_glow(img, gx, gy, rr, BLUE_TINT_2, al)
        img = Image.alpha_composite(img.convert('RGBA'), g).convert('RGB')
    d = ImageDraw.Draw(img)

    d.text((88, 74), 'ONE IDENTITY, EVERY TOUCHPOINT', font=bold(38), fill=INK)
    d.text((90, 128), 'Blue on white across app, certificate, cap and book',
           font=reg(23), fill=GREY)

    # ---- phone with the app
    img = img.convert('RGBA')
    px0, py0, px1, py1 = 130, 250, 452, 812
    img = soft_shadow(img, (px0, py0, px1, py1), 46, blur=30, alpha=64, offset=(0, 18))
    d = ImageDraw.Draw(img)
    d.rounded_rectangle((px0, py0, px1, py1), radius=46, fill=(28, 34, 44))
    d.rounded_rectangle((px0 + 14, py0 + 14, px1 - 14, py1 - 14), radius=36, fill=WHITE)
    pc = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    pd = ImageDraw.Draw(pc)
    pcx = (px0 + px1) / 2.0
    draw_c(pd, pcx, py0 + 128, 96, BLUE, weight=0.21)
    wf = word(34)
    s = 'Coursera'
    pd.text((pcx - text_w(pd, s, wf) / 2, py0 + 190), s, font=wf, fill=INK)
    pd.rounded_rectangle((px0 + 44, py0 + 254, px1 - 44, py0 + 296), radius=12,
                         fill=(244, 246, 249), outline=RULE, width=1)
    pd.text((px0 + 62, py0 + 264), 'Search courses', font=reg(18), fill=GREY_2)
    for i in range(3):
        cy0 = py0 + 316 + i * 80
        pd.rounded_rectangle((px0 + 44, cy0, px1 - 44, cy0 + 66), radius=12,
                             fill=WHITE, outline=RULE, width=1)
        pd.rounded_rectangle((px0 + 56, cy0 + 10, px0 + 102, cy0 + 56), radius=10, fill=BLUE_TINT_2)
        pd.rounded_rectangle((px0 + 116, cy0 + 18, px1 - 76, cy0 + 30), radius=6, fill=(228, 232, 238))
        pd.rounded_rectangle((px0 + 116, cy0 + 40, px1 - 120, cy0 + 50), radius=5, fill=(238, 242, 247))
    img = Image.alpha_composite(img, pc)

    # ---- laptop showing a certificate
    img = img.convert('RGBA')
    lx0, ly0, lx1, ly1 = 596, 236, 1214, 690
    img = soft_shadow(img, (lx0, ly0, lx1, ly1), 22, blur=30, alpha=58, offset=(0, 18))
    d = ImageDraw.Draw(img)
    d.rounded_rectangle((lx0, ly0, lx1, ly1), radius=22, fill=(224, 229, 236),
                        outline=(204, 210, 219), width=2)
    d.rounded_rectangle((lx0 + 14, ly0 + 14, lx1 - 14, ly1 - 14), radius=12, fill=WHITE)
    cc = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    cd = ImageDraw.Draw(cc)
    sx0, sy0, sx1, sy1 = lx0 + 14, ly0 + 14, lx1 - 14, ly1 - 14
    # certificate sheet
    cd.rounded_rectangle((sx0 + 46, sy0 + 40, sx1 - 46, sy1 - 40), radius=10, fill=WHITE,
                         outline=RULE, width=2)
    cd.rectangle((sx0 + 46, sy0 + 40, sx1 - 46, sy0 + 62), fill=BLUE)
    cd.text((sx0 + 78, sy0 + 84), 'COURSE CERTIFICATE', font=bold(17), fill=BLUE)
    cd.text((sx0 + 78, sy0 + 122), 'Machine Learning', font=bold(34), fill=INK)
    cd.text((sx0 + 78, sy0 + 172), 'Andrew Ng · Stanford University', font=reg(19), fill=GREY)
    cd.line((sx0 + 78, sy0 + 214, sx1 - 78, sy0 + 214), fill=RULE, width=2)
    for i in range(3):
        cd.rounded_rectangle((sx0 + 78, sy0 + 236 + i * 26, sx0 + 470 - i * 40, sy0 + 248 + i * 26),
                             radius=6, fill=(230, 234, 240))
    draw_c(cd, sx1 - 150, sy0 + 300, 96, BLUE, weight=0.20)
    cd.text((sx0 + 78, sy1 - 96), 'Verified · Coursera', font=reg(17), fill=GREY_2)
    cd.line((sx0 + 78, sy1 - 74, sx0 + 300, sy1 - 74), fill=(210, 216, 224), width=2)
    img = Image.alpha_composite(img, cc)
    d = ImageDraw.Draw(img)
    d.rounded_rectangle((lx0 - 60, ly1, lx1 + 60, ly1 + 22), radius=10, fill=(214, 220, 228))
    d.rounded_rectangle((lx0 - 6, ly1, lx1 + 6, ly1 + 10), radius=5, fill=(198, 205, 214))

    # ---- graduation cap
    img = img.convert('RGBA')
    gx, gy = 1350, 424
    img = soft_shadow(img, (gx - 132, gy - 36, gx + 132, gy + 190), 18, blur=26, alpha=54, offset=(0, 16))
    d = ImageDraw.Draw(img)
    d.polygon([(gx, gy - 30), (gx + 128, gy + 30), (gx, gy + 90), (gx - 128, gy + 30)],
              fill=BLUE_DEEP)
    d.polygon([(gx, gy - 16), (gx + 112, gy + 30), (gx, gy + 76), (gx - 112, gy + 30)],
              fill=BLUE)
    # cap band
    d.polygon([(gx - 84, gy + 54), (gx + 84, gy + 54), (gx + 70, gy + 138), (gx - 70, gy + 138)],
              fill=BLUE_DEEP)
    d.rounded_rectangle((gx - 70, gy + 134, gx + 70, gy + 162), radius=12, fill=BLUE_DEEP)
    # tassel
    d.line((gx + 112, gy + 30, gx + 128, gy + 122), fill=(240, 200, 60), width=6)
    d.ellipse((gx + 118, gy + 120, gx + 140, gy + 168), fill=(240, 200, 60))

    # ---- open book
    img = img.convert('RGBA')
    bx, by = 1214, 742
    img = soft_shadow(img, (bx - 190, by - 20, bx + 190, by + 150), 14, blur=24, alpha=48, offset=(0, 14))
    d = ImageDraw.Draw(img)
    d.polygon([(bx - 190, by + 40), (bx - 14, by), (bx - 14, by + 130), (bx - 190, by + 160)],
              fill=WHITE, outline=RULE)
    d.polygon([(bx + 14, by), (bx + 190, by + 40), (bx + 190, by + 160), (bx + 14, by + 130)],
              fill=(250, 251, 253), outline=RULE)
    for i in range(5):
        d.line((bx - 172, by + 54 + i * 20, bx - 34, by + 40 + i * 20), fill=(224, 229, 236), width=2)
        d.line((bx + 34, by + 40 + i * 20, bx + 172, by + 54 + i * 20), fill=(228, 233, 239), width=2)
    d.line((bx, by + 6, bx, by + 128), fill=(214, 220, 228), width=3)

    d = ImageDraw.Draw(img)
    d.text((88, H - 66),
           'Original editorial scene. No official Coursera product or campaign '
           'imagery is reproduced.',
           font=reg(19), fill=GREY_2)
    img.convert('RGB').save(OUT / 'coursera-logo-application-01.png', quality=95)


if __name__ == '__main__':
    hero()
    evolution()
    application()
    for p in sorted(OUT.glob('*.png')):
        with Image.open(p) as im:
            print(f'{p.name}: {im.size[0]}x{im.size[1]} {p.stat().st_size} bytes')
