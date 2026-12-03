"""Generate original editorial image assets for the Uber logo case page.

Output: public/images/inspiration/tech/uber/
  - uber-logo-hero.png          (1536x1024)
  - uber-logo-evolution.png     (1536x1024)
  - uber-logo-application.png   (1536x1024)

Every mark is drawn from primitives as a stylised editorial approximation of the
historical stages described in the case study. No official Uber trademark
artwork, photography, or source files are reproduced or redistributed.
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

OUT = Path('/root/projects/logo-review/public/images/inspiration/tech/uber')
OUT.mkdir(parents=True, exist_ok=True)

W, H = 1536, 1024

# ---------------------------------------------------------------- palette
BLACK = (0, 0, 0)
NEAR_BLACK = (10, 10, 11)
INK = (17, 17, 19)
CARD_DARK = (23, 23, 26)
WHITE = (255, 255, 255)
OFF_WHITE = (244, 244, 246)
GREY = (152, 152, 158)
DIM = (98, 98, 104)
FAINT = (60, 60, 66)
BLUE = (39, 110, 241)          # Safety Blue #276EF1
BLUE_DEEP = (22, 58, 132)
LEGACY_RED = (199, 32, 44)     # early UberCab red direction
SILVER = (179, 184, 191)
PAPER = (247, 246, 244)
RULE = (214, 212, 210)
CHAR = (38, 36, 38)

FONT_DIR = '/usr/share/fonts/truetype/'
WORD_CANDIDATES = [FONT_DIR + 'quicksand/Quicksand-Bold.ttf',
                   FONT_DIR + 'dejavu/DejaVuSans-Bold.ttf']
BOLD_CANDIDATES = [FONT_DIR + 'dejavu/DejaVuSans-Bold.ttf',
                   FONT_DIR + 'liberation/LiberationSans-Bold.ttf']
REG_CANDIDATES = [FONT_DIR + 'dejavu/DejaVuSans.ttf',
                  FONT_DIR + 'liberation/LiberationSans-Regular.ttf']


def _load(candidates, size):
    for path in candidates:
        try:
            return ImageFont.truetype(path, size)
        except Exception:
            continue
    return ImageFont.load_default()


def word(size):
    """Geometric-rounded display face, used for the wordmark treatment."""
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


def radial_glow(base, cx, cy, radius, color, alpha):
    layer = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    steps = 28
    for i in range(steps, 0, -1):
        f = i / steps
        rad = radius * f
        a = int(alpha * (1 - f) ** 1.7)
        d.ellipse((cx - rad, cy - rad, cx + rad, cy + rad),
                  fill=(color[0], color[1], color[2], max(0, a)))
    return layer.filter(ImageFilter.GaussianBlur(radius * 0.13))


# ---------------------------------------------------------------- marks
def draw_wordmark(d, cx, cy, size, color=WHITE):
    """The 'Uber' wordmark, set in a geometric sans with a tracked, tight fit."""
    font = word(size)
    s = 'Uber'
    w = text_w(d, s, font)
    h = text_h(d, s, font)
    d.text((cx - w / 2.0, cy - h / 2.0 - size * 0.16), s, font=font, fill=color)
    return w, h


def draw_luxury_u(layer, cx, cy, size, color=SILVER):
    """2012-2016 'luxury U': heavy U with terminals curling gently inward."""
    d = ImageDraw.Draw(layer)
    h = size
    w = size * 0.74
    t = max(3, int(size * 0.15))
    x_l = cx - w / 2.0 + t / 2.0
    x_r = cx + w / 2.0 - t / 2.0
    y_t = cy - h / 2.0
    y_b = cy + h / 2.0 - t / 2.0
    d.line([(x_l, y_t), (x_l, y_b)], fill=color, width=t)
    d.line([(x_r, y_t), (x_r, y_b)], fill=color, width=t)
    r = (x_r - x_l) / 2.0 + t / 2.0
    d.arc((x_l - t / 2.0, y_b - r, x_r + t / 2.0, y_b + r), 0, 180,
          fill=color, width=t)
    # inward curls at the open terminals
    cr = size * 0.11
    d.arc((x_l - cr, y_t - cr * 0.2, x_l + cr, y_t + cr * 1.8), 250, 360,
          fill=color, width=max(2, int(t * 0.85)))
    d.arc((x_r - cr, y_t - cr * 0.2, x_r + cr, y_t + cr * 1.8), 180, 290,
          fill=color, width=max(2, int(t * 0.85)))


def draw_bit_atom(layer, cx, cy, size, ring=WHITE, bit=WHITE, bg=None):
    """2016 'bit and atom': a small square bit held inside a simple circle."""
    d = ImageDraw.Draw(layer)
    if bg is not None:
        d.ellipse((cx - size / 2.0, cy - size / 2.0,
                   cx + size / 2.0, cy + size / 2.0), fill=bg)
    t = max(3, int(size * 0.055))
    pad = size * 0.13
    d.ellipse((cx - size / 2.0 + pad, cy - size / 2.0 + pad,
               cx + size / 2.0 - pad, cy + size / 2.0 - pad),
              outline=ring, width=t)
    b = size * 0.30
    d.rounded_rectangle((cx - b / 2.0, cy - b / 2.0, cx + b / 2.0, cy + b / 2.0),
                        radius=max(2, int(b * 0.14)), fill=bit)


# ---------------------------------------------------------------- artefacts
def hero():
    img = Image.new('RGB', (W, H), BLACK)
    glow = radial_glow(img, W * 0.68, H * 0.5, 720, BLUE, 46)
    img = Image.alpha_composite(img.convert('RGBA'), glow).convert('RGB')
    glow2 = radial_glow(img, W * 0.30, H * 0.42, 520, WHITE, 16)
    img = Image.alpha_composite(img.convert('RGBA'), glow2).convert('RGB')

    d = ImageDraw.Draw(img)

    # left column: statement + wordmark
    d.text((96, 132), 'MOBILITY BRAND IDENTITY', font=bold(22), fill=GREY)
    d.rectangle((96, 182, 96 + 86, 186), fill=BLUE)

    wm_layer = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    wd = ImageDraw.Draw(wm_layer)
    draw_wordmark(wd, W * 0.335, H * 0.46, 210, WHITE)
    # faint reflection of the wordmark
    refl = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    rd = ImageDraw.Draw(refl)
    draw_wordmark(rd, W * 0.335, H * 0.60, 210, (255, 255, 255, 34))
    refl = refl.filter(ImageFilter.GaussianBlur(9))
    wm_layer.alpha_composite(refl)
    img = Image.alpha_composite(img.convert('RGBA'), wm_layer).convert('RGB')

    d = ImageDraw.Draw(img)
    d.text((98, H * 0.62), 'Uber Move  ·  wordmark system, 2018',
           font=reg(26), fill=GREY)
    d.text((98, H * 0.62 + 44),
           'Two words of custom type replaced an entire symbol',
           font=reg(26), fill=DIM)
    d.text((98, H - 104), 'BRING BACK THE U', font=bold(20), fill=FAINT)

    # right column: phone showing the app
    ph_x0, ph_y0 = W * 0.60, 118
    ph_x1, ph_y1 = W * 0.915, H - 106
    d.rounded_rectangle((ph_x0, ph_y0, ph_x1, ph_y1), radius=54, fill=(28, 28, 31))
    d.rounded_rectangle((ph_x0 + 16, ph_y0 + 16, ph_x1 - 16, ph_y1 - 16),
                        radius=40, fill=NEAR_BLACK)

    screen = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    sd = ImageDraw.Draw(screen)
    scx = (ph_x0 + ph_x1) / 2.0
    # faint grid suggesting a map
    for gx in range(int(ph_x0 + 40), int(ph_x1 - 30), 62):
        sd.line([(gx, ph_y0 + 40), (gx, ph_y1 - 250)], fill=(30, 34, 44), width=2)
    for gy in range(int(ph_y0 + 60), int(ph_y1 - 240), 62):
        sd.line([(ph_x0 + 40, gy), (ph_x1 - 36, gy)], fill=(30, 34, 44), width=2)
    # route line with a blue dot
    sd.line([(ph_x0 + 70, ph_y1 - 330), (scx - 40, ph_y0 + 300)], fill=BLUE, width=6)
    sd.ellipse((ph_x0 + 56, ph_y1 - 344, ph_x0 + 84, ph_y1 - 316), fill=BLUE)
    draw_wordmark(sd, scx, ph_y0 + 232, 118, WHITE)
    sd.text((ph_x0 + 54, ph_y0 + 316), 'Ride with Uber', font=bold(22), fill=GREY)
    img = Image.alpha_composite(img.convert('RGBA'), screen).convert('RGB')

    d = ImageDraw.Draw(img)
    # bottom sheet + Safety Blue action
    d.rounded_rectangle((ph_x0 + 30, ph_y1 - 216, ph_x1 - 30, ph_y1 - 30),
                        radius=26, fill=(33, 33, 37))
    d.text((ph_x0 + 62, ph_y1 - 192), 'Meet at the corner', font=bold(23), fill=OFF_WHITE)
    d.rounded_rectangle((ph_x0 + 62, ph_y1 - 138, ph_x1 - 62, ph_y1 - 78),
                        radius=16, fill=BLUE)
    btn = 'Confirm pickup'
    bf = bold(22)
    center_text(d, scx, ph_y1 - 120, btn, bf, WHITE)

    d.text((96, H - 62),
           'Original editorial illustration for design analysis. '
           'Stylised approximation, not official Uber artwork.',
           font=reg(18), fill=(84, 84, 90))
    img.save(OUT / 'uber-logo-hero.png', quality=95)


def evolution():
    img = Image.new('RGB', (W, H), PAPER)
    d = ImageDraw.Draw(img)

    d.text((88, 62), 'FROM THE U TO THE WORDMARK', font=bold(42), fill=(26, 24, 26))
    d.text((90, 120), 'Five marks in fifteen years, redrawn for study',
           font=reg(24), fill=(120, 114, 116))
    d.rectangle((90, 168, 90 + 96, 172), fill=BLUE)

    y = 700
    x0, x1 = 158, W - 158
    d.line((x0, y, x1, y), fill=RULE, width=4)

    step = (x1 - x0) / 4.0
    xs = [x0 + i * step for i in range(5)]
    for x in xs:
        d.ellipse((x - 11, y - 11, x + 11, y + 11), fill=BLUE)

    cw, ch = 250, 300
    top = y - 40 - ch

    def panel(i, fill, outline=None, radius=16):
        x = xs[i]
        bx0, by0 = x - cw / 2, top
        bx1, by1 = x + cw / 2, top + ch
        if outline:
            d.rounded_rectangle((bx0, by0, bx1, by1), radius=radius, fill=fill,
                                outline=outline, width=2)
        else:
            d.rounded_rectangle((bx0, by0, bx1, by1), radius=radius, fill=fill)
        return bx0, by0, bx1, by1

    # 01 - 2009-2010 UberCab monogram (red UC above the UberCab word)
    bx0, by0, bx1, by1 = panel(0, WHITE, RULE)
    uc = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    ud = ImageDraw.Draw(uc)
    f_uc = bold(74)
    uw = text_w(ud, 'UC', f_uc)
    ud.text(((bx0 + bx1) / 2 - uw / 2, by0 + 60), 'UC', font=f_uc, fill=LEGACY_RED)
    ud.line([((bx0 + bx1) / 2 - 46, by0 + 152), ((bx0 + bx1) / 2 + 46, by0 + 152)],
            fill=LEGACY_RED, width=4)
    img = Image.alpha_composite(img.convert('RGBA'), uc).convert('RGB')
    d = ImageDraw.Draw(img)
    f_sm = reg(21)
    sm = 'UberCab'
    d.text(((bx0 + bx1) / 2 - text_w(d, sm, f_sm) / 2, by0 + 168), sm,
           font=f_sm, fill=CHAR)

    # 02 - 2011 dropping the C
    bx0, by0, bx1, by1 = panel(1, WHITE, RULE)
    f_u = bold(84)
    uw = text_w(d, 'U', f_u)
    d.text(((bx0 + bx1) / 2 - uw / 2, by0 + 54), 'U', font=f_u, fill=LEGACY_RED)
    d.line([((bx0 + bx1) / 2 - 40, by0 + 158), ((bx0 + bx1) / 2 + 40, by0 + 158)],
           fill=LEGACY_RED, width=4)
    sm = 'Uber'
    d.text(((bx0 + bx1) / 2 - text_w(d, sm, f_sm) / 2, by0 + 174), sm,
           font=f_sm, fill=CHAR)

    # 03 - 2012-2016 the luxury U in a black square
    bx0, by0, bx1, by1 = panel(2, (14, 14, 15))
    d.rounded_rectangle((bx0, by0, bx1, by1), radius=16, fill=(14, 14, 15),
                        outline=(70, 70, 74), width=2)
    lux = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    draw_luxury_u(lux, (bx0 + bx1) / 2, by0 + ch / 2, 168, SILVER)
    img = Image.alpha_composite(img.convert('RGBA'), lux).convert('RGB')
    d = ImageDraw.Draw(img)

    # 04 - Feb 2016 bit and atom
    bx0, by0, bx1, by1 = panel(3, WHITE, RULE)
    bit = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    draw_bit_atom(bit, (bx0 + bx1) / 2, by0 + ch / 2, 168,
                  ring=(18, 18, 20), bit=(18, 18, 20))
    img = Image.alpha_composite(img.convert('RGBA'), bit).convert('RGB')
    d = ImageDraw.Draw(img)
    f_16 = bold(19)
    t16 = 'bit + atom'
    d.text(((bx0 + bx1) / 2 - text_w(d, t16, f_16) / 2, by0 + ch - 44), t16,
           font=f_16, fill=DIM)

    # 05 - Sept 2018 the wordmark
    bx0, by0, bx1, by1 = panel(4, (12, 12, 13))
    wm = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    wd = ImageDraw.Draw(wm)
    draw_wordmark(wd, (bx0 + bx1) / 2, by0 + ch / 2, 86, WHITE)
    img = Image.alpha_composite(img.convert('RGBA'), wm).convert('RGB')
    d = ImageDraw.Draw(img)
    t18 = 'Uber Move'
    d.text(((bx0 + bx1) / 2 - text_w(d, t18, f_16) / 2, by0 + ch - 44), t18,
           font=f_16, fill=(150, 150, 156))

    labels = [
        ('01', '2009-2010', 'UberCab monogram'),
        ('02', '2011', 'Dropping the C'),
        ('03', '2012-2016', 'The luxury U'),
        ('04', 'Feb 2016', 'The simple circle'),
        ('05', 'Sept 2018', 'The wordmark'),
    ]
    for i, (num, period, name) in enumerate(labels):
        x = xs[i] - cw / 2 + 6
        d.text((x, y + 36), num, font=bold(22), fill=BLUE)
        d.text((x, y + 70), period, font=bold(23), fill=(30, 28, 30))
        d.text((x, y + 104), name, font=reg(20), fill=(120, 114, 116))

    d.text((88, H - 66),
           'Original educational illustration. Stages are stylised approximations '
           'of publicly documented eras, not official Uber artwork.',
           font=reg(19), fill=(140, 134, 136))
    img.save(OUT / 'uber-logo-evolution.png', quality=95)


def application():
    img = Image.new('RGB', (W, H), (8, 9, 11))
    glow = radial_glow(img, W * 0.50, H * 0.30, 560, BLUE, 44)
    img = Image.alpha_composite(img.convert('RGBA'), glow).convert('RGB')
    d = ImageDraw.Draw(img)

    d.text((88, 74), 'ONE IDENTITY, EVERY TOUCHPOINT', font=bold(38), fill=(238, 238, 240))
    d.text((90, 126), 'A wordmark that reads the same on glass, screen, and cloth',
           font=reg(23), fill=(150, 150, 156))

    # ---- car window sticker
    wx0, wy0, wx1, wy1 = 108, 230, 620, 470
    d.rounded_rectangle((wx0, wy0, wx1, wy1), radius=18, fill=(20, 22, 26),
                        outline=(58, 60, 66), width=3)
    wm = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    wd = ImageDraw.Draw(wm)
    draw_wordmark(wd, (wx0 + wx1) / 2, (wy0 + wy1) / 2 - 14, 92, WHITE)
    img = Image.alpha_composite(img.convert('RGBA'), wm).convert('RGB')
    d = ImageDraw.Draw(img)
    d.ellipse((wx1 - 74, wy0 + 30, wx1 - 48, wy0 + 56), fill=BLUE)
    d.text((wx0 + 34, wy1 - 52), 'paint-safe decal', font=reg(19), fill=(120, 124, 132))

    # ---- phone mounted on the dashboard
    phx0, phy0, phx1, phy1 = 690, 210, 990, 700
    d.rounded_rectangle((phx0, phy0, phx1, phy1), radius=40, fill=(30, 30, 34))
    d.rounded_rectangle((phx0 + 13, phy0 + 13, phx1 - 13, phy1 - 13),
                        radius=30, fill=(11, 12, 14))
    ph = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    pd = ImageDraw.Draw(ph)
    pcx = (phx0 + phx1) / 2.0
    for gx in range(int(phx0 + 34), int(phx1 - 24), 54):
        pd.line([(gx, phy0 + 40), (gx, phy1 - 230)], fill=(28, 32, 42), width=2)
    pd.line([(phx0 + 60, phy1 - 300), (pcx - 20, phy0 + 210)], fill=BLUE, width=6)
    pd.ellipse((phx0 + 46, phy1 - 314, phx0 + 74, phy1 - 286), fill=BLUE)
    draw_wordmark(pd, pcx, phy0 + 190, 96, WHITE)
    pd.text((phx0 + 46, phy0 + 262), 'Driver arrives in 2 min',
            font=bold(18), fill=GREY)
    img = Image.alpha_composite(img.convert('RGBA'), ph).convert('RGB')
    d = ImageDraw.Draw(img)
    d.rounded_rectangle((phx0 + 26, phy1 - 190, phx1 - 26, phy1 - 30),
                        radius=22, fill=(34, 34, 38))
    d.rounded_rectangle((phx0 + 52, phy1 - 140, phx1 - 52, phy1 - 84),
                        radius=14, fill=BLUE)
    center_text(d, pcx, phy1 - 122, 'Share trip', bold(20), WHITE)
    # dashboard surface under the mount
    d.polygon([(phx0 - 70, phy1 + 6), (phx1 + 70, phy1 + 6),
               (phx1 + 26, phy1 + 40), (phx0 - 26, phy1 + 40)], fill=(44, 46, 52))

    # ---- driver jacket with embroidered mark
    jx0, jy0, jx1, jy1 = 1080, 250, 1440, 700
    d.rounded_rectangle((jx0, jy0, jx1, jy1), radius=26, fill=(38, 39, 44))
    # collar + zip
    d.polygon([((jx0 + jx1) / 2 - 92, jy0 + 8), ((jx0 + jx1) / 2, jy0 + 84),
               ((jx0 + jx1) / 2 + 92, jy0 + 8)], fill=(30, 31, 36))
    d.line([((jx0 + jx1) / 2, jy0 + 96), ((jx0 + jx1) / 2, jy1 - 20)],
           fill=(58, 60, 66), width=4)
    d.rounded_rectangle((jx0 + 30, jy0 + 150, jx0 + 132, jy0 + 226), radius=10,
                        fill=(26, 27, 31))
    jm = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    jd = ImageDraw.Draw(jm)
    draw_wordmark(jd, jx0 + 81, jy0 + 178, 42, (238, 238, 240))
    img = Image.alpha_composite(img.convert('RGBA'), jm).convert('RGB')
    d = ImageDraw.Draw(img)
    d.text((jx0 + 30, jy0 + 250), 'embroidered mark', font=reg(19), fill=(122, 126, 134))

    # ---- floor + ambient pools
    floor = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    fd = ImageDraw.Draw(floor)
    fd.rectangle((0, H - 232, W, H), fill=(18, 19, 23, 190))
    for gx, ga in ((360, 70), (840, 54), (1260, 40)):
        fd.ellipse((gx - 220, H - 232, gx + 220, H - 120),
                   fill=(39, 110, 241, ga))
    floor = floor.filter(ImageFilter.GaussianBlur(48))
    img = Image.alpha_composite(img.convert('RGBA'), floor).convert('RGB')

    d = ImageDraw.Draw(img)
    d.text((88, H - 74),
           'Original editorial scene. No official Uber campaign or product '
           'imagery is reproduced.',
           font=reg(19), fill=(118, 122, 130))
    img.save(OUT / 'uber-logo-application.png', quality=95)


if __name__ == '__main__':
    hero()
    evolution()
    application()
    for p in sorted(OUT.glob('*.png')):
        with Image.open(p) as im:
            print(f'{p.name}: {im.size[0]}x{im.size[1]} {p.stat().st_size} bytes')
