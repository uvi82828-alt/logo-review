"""Generate original editorial image assets for the Netflix logo case page.

Output: public/images/inspiration/entertainment/netflix/
  - netflix-logo-hero.png           (1536x1024)
  - netflix-logo-evolution.png      (1536x1024)
  - netflix-logo-application-01.png (1536x1024)

All artwork is drawn from primitives. No official Netflix trademark artwork,
photography, or assets are reproduced.
"""
from pathlib import Path
import math

from PIL import Image, ImageDraw, ImageFilter, ImageFont

OUT = Path('/root/projects/logo-review/public/images/inspiration/entertainment/netflix')
OUT.mkdir(parents=True, exist_ok=True)

W, H = 1536, 1024

RED = (229, 9, 20)          # Netflix Red      #E50914
DARK_RED = (178, 7, 16)     # Symbol Dark Red  #B20710
CREASE = (120, 4, 11)
PURE_BLACK = (0, 0, 0)
NEAR_BLACK = (20, 20, 20)   # #141414 interface canvas
WHITE = (255, 255, 255)
PAPER = (247, 245, 243)
INK = (26, 22, 24)

_BOLD = ['/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',
         '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf']
_REG = ['/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',
        '/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf']
_SERIF = ['/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf',
          '/usr/share/fonts/truetype/liberation/LiberationSerif-Bold.ttf']


def _load(paths, size):
    for p in paths:
        try:
            return ImageFont.truetype(p, size)
        except Exception:
            continue
    return ImageFont.load_default()


bold = lambda s: _load(_BOLD, s)
reg = lambda s: _load(_REG, s)
serif = lambda s: _load(_SERIF, s)


def text_c(d, text, font, cx, cy, fill):
    """Draw `text` centred on (cx, cy)."""
    w = d.textlength(text, font=font)
    asc, desc = font.getmetrics()
    d.text((cx - w / 2.0, cy - (asc + desc) / 2.0), text, font=font, fill=fill)


def radial_glow(base, cx, cy, radius, color, alpha, steps=26):
    layer = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    for i in range(steps, 0, -1):
        f = i / steps
        rad = radius * f
        a = int(alpha * (1 - f) ** 1.6)
        d.ellipse((cx - rad, cy - rad, cx + rad, cy + rad),
                  fill=(color[0], color[1], color[2], max(0, a)))
    return layer.filter(ImageFilter.GaussianBlur(radius * 0.14))


def _n_strokes(d, x_l, x_r, y_t, y_b, t, fill):
    d.line([(x_l, y_t), (x_l, y_b)], fill=fill, width=int(t))
    d.line([(x_l, y_t), (x_r, y_b)], fill=fill, width=int(t * 0.94))
    rr = t / 2.0
    for px, py in ((x_l, y_t), (x_l, y_b), (x_r, y_b),
                   ((x_l + x_r) / 2.0, (y_t + y_b) / 2.0)):
        d.ellipse((px - rr, py - rr, px + rr, py + rr), fill=fill)


def draw_ribbon_n(layer, cx, cy, height, main=RED, fold=DARK_RED,
                  shadow=True, alpha=255):
    """A folded-ribbon 'N': left bar + diagonal in the primary tone, right bar
    in the darker tone, capped by a primary-tone fold -> two-tone dimension."""
    width = height * 0.66
    t = width * 0.305
    x_l = cx - width / 2.0 + t / 2.0
    x_r = cx + width / 2.0 - t / 2.0
    y_t = cy - height / 2.0 + t / 2.0
    y_b = cy + height / 2.0 - t / 2.0

    if shadow:
        sh = Image.new('RGBA', (W, H), (0, 0, 0, 0))
        _n_strokes(ImageDraw.Draw(sh), x_l, x_r, y_t, y_b, t, (0, 0, 0, 190))
        layer.alpha_composite(sh.filter(ImageFilter.GaussianBlur(20)),
                              (int(height * 0.035), int(height * 0.045)))

    d = ImageDraw.Draw(layer)
    _n_strokes(d, x_l, x_r, y_t, y_b, t, (main[0], main[1], main[2], alpha))

    d.line([(x_r, y_t), (x_r, y_b)], fill=(*fold, alpha), width=int(t))
    rr = t / 2.0
    for yy in (y_t, y_b):
        d.ellipse((x_r - rr, yy - rr, x_r + rr, yy + rr), fill=(*fold, alpha))

    fold_h = height * 0.20
    d.line([(x_r, y_t), (x_r, y_t + fold_h)], fill=(*main, alpha),
           width=int(t))
    d.ellipse((x_r - rr, y_t - rr, x_r + rr, y_t + rr), fill=(*main, alpha))

    crease_y = y_t + fold_h + t * 0.10
    d.line([(x_r - t * 0.5, crease_y), (x_r + t * 0.5, crease_y)],
           fill=(*CREASE, alpha), width=max(2, int(t * 0.055)))


# ------------------------------------------------------------------- hero

def hero():
    img = Image.new('RGB', (W, H), (6, 4, 5))
    cx, cy = W * 0.575, H * 0.515
    img = Image.alpha_composite(
        img.convert('RGBA'), radial_glow(img, cx, cy, 570, RED, 138)
    ).convert('RGB')

    band = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    hor = int(H * 0.795)
    ImageDraw.Draw(band).rectangle((0, hor, W, hor + 3), fill=(*RED, 72))
    img = Image.alpha_composite(img.convert('RGBA'),
                                band.filter(ImageFilter.GaussianBlur(3))
                                ).convert('RGB')

    layer = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    rh = H * 0.30
    refl = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    _n_strokes(ImageDraw.Draw(refl), cx - rh * 0.66 / 2 + 10,
               cx + rh * 0.66 / 2 - 10, H * 0.725, H * 0.725 + rh,
               rh * 0.66 * 0.305, (*RED, 62))
    layer.alpha_composite(refl.filter(ImageFilter.GaussianBlur(18)))
    draw_ribbon_n(layer, cx, cy, H * 0.60)
    img = Image.alpha_composite(img.convert('RGBA'), layer).convert('RGB')

    d = ImageDraw.Draw(img)
    d.text((96, 92), 'THE RED N', font=bold(34), fill=(238, 238, 240))
    d.text((96, 140), 'Netflix identity / editorial study',
           font=reg(24), fill=(158, 152, 154))
    d.rectangle((96, 194, 170, 197), fill=RED)
    d.text((96, H - 116), 'OWNING A LETTER OF THE ALPHABET',
           font=bold(20), fill=(126, 121, 123))
    img.save(OUT / 'netflix-logo-hero.png', quality=95)


# -------------------------------------------------------------- evolution

def evolution():
    img = Image.new('RGB', (W, H), PAPER)
    d = ImageDraw.Draw(img)

    d.text((88, 64), 'FROM FILM REEL TO FOLDED RIBBON', font=bold(42), fill=INK)
    d.text((90, 122), 'Five eras of one streaming identity, simplified for study',
           font=reg(24), fill=(122, 114, 116))
    d.rectangle((90, 172, 186, 176), fill=RED)

    y = 566
    x0, x1 = 168, W - 168
    d.line((x0, y, x1, y), fill=(212, 206, 208), width=4)
    step = (x1 - x0) / 4.0
    xs = [x0 + i * step for i in range(5)]
    for x in xs:
        d.ellipse((x - 11, y - 11, x + 11, y + 11), fill=RED)

    cw, ch = 252, 214
    top = y - 42 - ch

    def card(i):
        bx0 = xs[i] - cw / 2
        return bx0, top, bx0 + cw, top + ch

    # 01 · 1997-2000 film-reel wordmark
    bx0, by0, bx1, by1 = card(0)
    d.rounded_rectangle((bx0, by0, bx1, by1), radius=16, fill=WHITE,
                        outline=(222, 217, 217), width=2)
    f = serif(31)
    w_net = d.textlength('Net', font=f)
    w_flix = d.textlength('Flix', font=f)
    reel_d = 46
    total = w_net + 10 + reel_d + 10 + w_flix
    sx = bx0 + (cw - total) / 2.0
    cy = by0 + ch / 2.0 - 4
    d.text((sx, cy - 24), 'Net', font=f, fill=(30, 24, 34))
    rx = sx + w_net + 10 + reel_d / 2.0
    d.ellipse((rx - reel_d / 2, cy - 2 - reel_d / 2, rx + reel_d / 2,
               cy - 2 + reel_d / 2), outline=(72, 40, 92), width=5)
    for ang in (0, 90, 180, 270):
        r = math.radians(ang)
        d.ellipse((rx + 11 * math.cos(r) - 5, cy - 2 + 11 * math.sin(r) - 5,
                   rx + 11 * math.cos(r) + 5, cy - 2 + 11 * math.sin(r) + 5),
                  fill=(72, 40, 92))
    d.text((sx + w_net + 10 + reel_d + 10, cy - 24), 'Flix', font=f,
           fill=(30, 24, 34))

    # 02 · 2000-2001 dot-com oval
    bx0, by0, bx1, by1 = card(1)
    d.rounded_rectangle((bx0, by0, bx1, by1), radius=16, fill=WHITE,
                        outline=(222, 217, 217), width=2)
    ox0, oy0, ox1, oy1 = bx0 + 34, by0 + 70, bx1 - 34, by1 - 70
    d.ellipse((ox0, oy0, ox1, oy1), fill=(18, 18, 20))
    text_c(d, 'Netflix', bold(26), (ox0 + ox1) / 2, (oy0 + oy1) / 2 - 2,
           (255, 255, 255))
    d.arc((ox0 - 24, oy0 - 10, ox1 + 24, oy1 + 10), 108, 252,
          fill=(240, 198, 38), width=5)
    d.rectangle(((ox0 + ox1) / 2 + 42, (oy0 + oy1) / 2 - 34,
                 (ox0 + ox1) / 2 + 52, (oy0 + oy1) / 2 - 24),
                fill=(240, 198, 38))

    # 03 · 2001-2014 cinematic arch (shadow drawn first, white on top)
    bx0, by0, bx1, by1 = card(2)
    d.rounded_rectangle((bx0, by0, bx1, by1), radius=16, fill=(198, 16, 24))
    d.rectangle((bx0, by1 - 34, bx1, by1 - 16), fill=(168, 12, 20))
    cx = (bx0 + bx1) / 2.0
    cy = by0 + ch / 2.0 - 4
    text_c(d, 'NETFLIX', bold(34), cx + 3, cy + 3, (120, 8, 14))
    text_c(d, 'NETFLIX', bold(34), cx, cy, (255, 255, 255))

    # 04 · 2014-2016 flat red wordmark
    bx0, by0, bx1, by1 = card(3)
    d.rounded_rectangle((bx0, by0, bx1, by1), radius=16, fill=WHITE,
                        outline=(222, 217, 217), width=2)
    text_c(d, 'NETFLIX', bold(34), (bx0 + bx1) / 2.0, by0 + ch / 2.0 - 4, RED)

    # 05 · 2016-now folded ribbon N
    bx0, by0, bx1, by1 = card(4)
    d.rounded_rectangle((bx0, by0, bx1, by1), radius=16, fill=(9, 7, 8))
    mini = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    draw_ribbon_n(mini, xs[4], by0 + ch / 2.0 - 4, ch * 0.56, shadow=False)
    img = Image.alpha_composite(img.convert('RGBA'), mini).convert('RGB')
    d = ImageDraw.Draw(img)

    labels = [
        ('01', '1997-2000', 'Film reel wordmark'),
        ('02', '2000-2001', 'Dot-com oval'),
        ('03', '2001-2014', 'Cinematic arch'),
        ('04', '2014-2016', 'Flat red wordmark'),
        ('05', '2016-now', 'Folded ribbon N'),
    ]
    for i, (num, period, name) in enumerate(labels):
        x = xs[i] - cw / 2 + 4
        d.text((x, y + 36), num, font=bold(22), fill=RED)
        d.text((x, y + 68), period, font=bold(23), fill=(34, 29, 31))
        d.text((x, y + 102), name, font=reg(20), fill=(122, 114, 116))

    d.text((88, H - 72),
           'Original educational illustration. Eras are stylised '
           'approximations, not official Netflix artwork.',
           font=reg(19), fill=(142, 136, 138))
    img.save(OUT / 'netflix-logo-evolution.png', quality=95)


# ------------------------------------------------------------ application

def application():
    img = Image.new('RGB', (W, H), (16, 11, 13))
    img = Image.alpha_composite(
        img.convert('RGBA'),
        radial_glow(img, W * 0.28, H * 0.50, 540, RED, 96)
    ).convert('RGB')
    d = ImageDraw.Draw(img)

    d.text((88, 76), 'ONE IDENTITY, EVERY SCREEN', font=bold(38),
           fill=(240, 238, 240))
    d.text((90, 128), 'A red mark travels from the living room to the pocket',
           font=reg(23), fill=(158, 152, 154))

    # ---- living-room television
    tvx0, tvy0, tvx1, tvy1 = 118, 252, 812, 648
    d.rounded_rectangle((tvx0 - 16, tvy0 - 16, tvx1 + 16, tvy1 + 16),
                        radius=22, fill=(58, 55, 59))
    d.rounded_rectangle((tvx0, tvy0, tvx1, tvy1), radius=9, fill=(30, 29, 32))
    d.rounded_rectangle((tvx0 + 12, tvy0 + 12, tvx1 - 12, tvy1 - 12),
                        radius=6, fill=(13, 12, 14))
    d.text((tvx0 + 34, tvy0 + 26), 'N', font=bold(42), fill=RED)
    d.text((tvx0 + 84, tvy0 + 40), 'Series', font=bold(19), fill=(200, 198, 202))
    d.text((tvx0 + 34, tvy0 + 92), 'Continue watching', font=bold(19),
           fill=(232, 230, 232))
    posters = [((60, 150, 118, 326), (96, 40, 44)),
               ((146, 150, 204, 326), (34, 64, 86)),
               ((232, 150, 290, 326), (98, 66, 30)),
               ((318, 150, 376, 326), (38, 78, 58)),
               ((404, 150, 462, 326), (74, 40, 82)),
               ((490, 150, 548, 326), (62, 62, 70))]
    for (px0, py0, px1, py1), c in posters:
        d.rounded_rectangle((tvx0 + px0, tvy0 + py0, tvx0 + px1, tvy0 + py1),
                            radius=6, fill=c)
        d.rounded_rectangle((tvx0 + px0 + 8, tvy0 + py1 - 26,
                             tvx0 + px1 - 8, tvy0 + py1 - 18), radius=4,
                            fill=(52, 52, 58))
    d.rounded_rectangle((tvx0 + 60, tvy0 + 312, tvx0 + 118, tvy0 + 320),
                        radius=4, fill=(74, 48, 50))
    d.rounded_rectangle((tvx0 + 60, tvy0 + 312, tvx0 + 94, tvy0 + 320),
                        radius=4, fill=RED)

    # ---- smartphone with app icon
    phx0, phy0, phx1, phy1 = 872, 302, 1128, 710
    d.rounded_rectangle((phx0, phy0, phx1, phy1), radius=36, fill=(56, 53, 58))
    d.rounded_rectangle((phx0 + 12, phy0 + 26, phx1 - 12, phy1 - 26),
                        radius=22, fill=(17, 16, 18))
    icon = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    draw_ribbon_n(icon, (phx0 + phx1) / 2.0, phy0 + 128, 118, shadow=False)
    img = Image.alpha_composite(img.convert('RGBA'), icon).convert('RGB')
    d = ImageDraw.Draw(img)
    for i in range(3):
        d.rounded_rectangle((phx0 + 36, phy0 + 228 + i * 76,
                             phx1 - 36, phy0 + 278 + i * 76), radius=11,
                            fill=(42, 41, 45))

    # ---- laptop trailer bumper
    lx0, ly0, lx1, ly1 = 1152, 252, 1462, 470
    d.rounded_rectangle((lx0, ly0, lx1, ly1), radius=13, fill=(30, 29, 32),
                        outline=(72, 69, 74), width=3)
    laptop = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    draw_ribbon_n(laptop, (lx0 + lx1) / 2.0, (ly0 + ly1) / 2.0, 152,
                  shadow=False)
    img = Image.alpha_composite(img.convert('RGBA'), laptop).convert('RGB')
    d = ImageDraw.Draw(img)
    d.polygon([(lx0 - 38, ly1 + 8), (lx1 + 38, ly1 + 8),
               (lx1 + 8, ly1 + 34), (lx0 - 8, ly1 + 34)], fill=(64, 61, 66))

    # ---- surface + ambient pools of light
    floor = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    fd = ImageDraw.Draw(floor)
    fd.rectangle((0, H - 246, W, H), fill=(30, 25, 27, 205))
    for gx, ga in ((430, 78), (1000, 52), (1300, 40)):
        fd.ellipse((gx - 215, H - 250, gx + 215, H - 126),
                   fill=(*RED, ga))
    img = Image.alpha_composite(img.convert('RGBA'),
                                floor.filter(ImageFilter.GaussianBlur(46))
                                ).convert('RGB')

    d = ImageDraw.Draw(img)
    d.text((88, H - 82),
           'Original editorial scene. No official Netflix campaign or product '
           'imagery is reproduced.',
           font=reg(19), fill=(128, 123, 125))
    img.save(OUT / 'netflix-logo-application-01.png', quality=95)


if __name__ == '__main__':
    hero()
    evolution()
    application()
    for p in sorted(OUT.glob('*.png')):
        with Image.open(p) as im:
            print(f'{p.name}: {im.size[0]}x{im.size[1]} {p.stat().st_size} bytes')
