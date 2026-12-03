"""Generate the missing editorial asset for the Dove logo case page.

Output: public/images/inspiration/health-beauty/dove/
  - dove-logo-evolution.png   (1536x1024, four-stage editorial timeline)

Every mark is drawn from primitives as a stylised editorial approximation of the
historical stages described in the case study's own copy. No official Dove
trademark artwork, photography or source files are reproduced or redistributed.

Run with `--audit` to print measured text widths against their available boxes
instead of writing the PNG (used because no vision model is available here).
"""
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

import dove_mark

OUT = Path("/root/projects/logo-review/public/images/inspiration/health-beauty/dove")
OUT.mkdir(parents=True, exist_ok=True)

W, H = 1536, 1024

# ------------------------------------------------------------------ palette
PAPER = (247, 246, 243)
GRID = (241, 240, 237)
CARD = (255, 255, 255)
RULE = (223, 221, 216)
MUTED = (110, 110, 116)
FAINT = (150, 150, 156)
BLUE = (0, 62, 126)          # Dove Blue   #003E7E
BLUE_EDGE = (199, 212, 228)
GOLD = (213, 180, 112)       # Dove Gold   #D5B470
GOLD_DEEP = (192, 156, 88)
GOLD_LIGHT = (232, 208, 154)

FONT_DIR = "/usr/share/fonts/truetype/"
SCRIPT = [FONT_DIR + "freefont/FreeSerifItalic.ttf",
          FONT_DIR + "liberation/LiberationSerif-Italic.ttf",
          FONT_DIR + "dejavu/DejaVuSerif.ttf"]
SEMI = [FONT_DIR + "dejavu/DejaVuSans-Bold.ttf",
        FONT_DIR + "liberation/LiberationSans-Bold.ttf"]
REG = [FONT_DIR + "dejavu/DejaVuSans.ttf",
       FONT_DIR + "liberation/LiberationSans-Regular.ttf"]


def _load(cands, size):
    for p in cands:
        try:
            return ImageFont.truetype(p, size)
        except Exception:
            continue
    return ImageFont.load_default()


def script(size):
    return _load(SCRIPT, size)


def semi(size):
    return _load(SEMI, size)


def reg(size):
    return _load(REG, size)


def text_w(d, s, font):
    box = d.textbbox((0, 0), s, font=font)
    return box[2] - box[0]


def wrap(d, s, font, max_w):
    words, lines, cur = s.split(), [], ""
    for word in words:
        trial = f"{cur} {word}".strip()
        if cur and text_w(d, trial, font) > max_w:
            lines.append(cur)
            cur = word
        else:
            cur = trial
    if cur:
        lines.append(cur)
    return lines


def center_lines(d, cx, top, lines, font, fill, leading=None):
    lead = leading or int(font.size * 1.28)
    for i, line in enumerate(lines):
        d.text((cx - text_w(d, line, font) / 2.0, top + i * lead), line, font=font, fill=fill)
    return len(lines) * lead


# ------------------------------------------------------------------- stages
STAGES = [
    {
        "years": "1955–1969",
        "name": "The original",
        "note": "Blue panel, white cursive, gold band",
        "panel": "blue",
        "dove": "top",
        "flip": False,
        "word": "white",
    },
    {
        "years": "1969–2004",
        "name": "The inversion",
        "note": "Blue wordmark on white; gold dove turned",
        "panel": "white",
        "dove": "top",
        "flip": True,
        "word": "blue",
    },
    {
        "years": "2004–2012",
        "name": "The repositioning",
        "note": "Dove moved below the wordmark",
        "panel": "white",
        "dove": "bottom",
        "flip": True,
        "word": "blue",
    },
    {
        "years": "2012–present",
        "name": "The refinement",
        "note": "Deeper gold, shorter “D” curve",
        "panel": "white",
        "dove": "bottom",
        "flip": True,
        "word": "blue",
    },
]

HEADER_KICKER = "DOVE — WORDMARK EVOLUTION"
HEADER_LEDE = (
    "Four stages, one bird: a stylised editorial timeline of the core elements "
    "described in this case study."
)
FOOTER_NOTE = (
    "Stylised editorial comparison drawn from the documented stages in this case study "
    "— not official Dove artwork."
)

MARGIN = 64
GAP = 28


def measure():
    """Print every text block's measured width against its available box."""
    probe = Image.new("RGB", (10, 10))
    d = ImageDraw.Draw(probe)
    card_w = (W - 2 * MARGIN - 3 * GAP) // 4
    inner = card_w - 48
    rows = [
        ("header kicker", HEADER_KICKER, semi(20), W - 2 * MARGIN),
        ("header lede", HEADER_LEDE, reg(19), W - 2 * MARGIN),
        ("footer note", FOOTER_NOTE, reg(18), W - 2 * MARGIN - 140),
    ]
    for stage in STAGES:
        rows.append((f"years {stage['years']}", stage["years"], semi(21), inner))
        rows.append((f"name {stage['name']}", stage["name"], reg(19), inner))
        rows.append(("note wrapped", stage["note"], reg(17), card_w - 40, True))
    rows.append(("wordmark", "Dove", script(58), card_w - 52))

    bad = 0
    for row in rows:
        label, s, font, avail = row[:4]
        wrapped = len(row) > 4
        if wrapped:
            lines = wrap(d, s, font, avail)
            worst = max(text_w(d, ln, font) for ln in lines)
            detail = f"{len(lines)} lines, widest {worst:.0f}px"
            width = worst
        else:
            width = text_w(d, s, font)
            detail = s[:46]
        flag = "OK " if width <= avail else "OVERFLOW"
        if width > avail:
            bad += 1
        print(f"{flag:8} {label:26} {width:5.0f}px / {avail:4d}px   {detail}")
    print(f"\noverflowing blocks: {bad}")
    return bad


def build():
    img = Image.new("RGB", (W, H), PAPER)
    d = ImageDraw.Draw(img)

    for gx in range(0, W, 64):
        d.line([(gx, 0), (gx, H)], fill=GRID, width=1)
    for gy in range(0, H, 64):
        d.line([(0, gy), (W, gy)], fill=GRID, width=1)

    # ---------------------------------------------------------- header
    top = 54
    d.text((MARGIN, top), HEADER_KICKER, font=semi(20), fill=BLUE)
    d.text((MARGIN, top + 32), HEADER_LEDE, font=reg(19), fill=MUTED)
    d.line([(MARGIN, top + 78), (W - MARGIN, top + 78)], fill=RULE, width=2)

    # ---------------------------------------------------------- cards
    card_top, card_h = 196, 512
    card_w = (W - 2 * MARGIN - 3 * GAP) // 4

    for i, stage in enumerate(STAGES):
        x0 = MARGIN + i * (card_w + GAP)
        x1 = x0 + card_w
        cx = (x0 + x1) / 2.0

        d.rounded_rectangle([x0, card_top, x1, card_top + card_h], radius=20, fill=CARD,
                            outline=RULE, width=2)

        d.text((x0 + 24, card_top + 22), stage["years"], font=semi(21), fill=BLUE)
        d.text((x0 + 24, card_top + 54), stage["name"], font=reg(19), fill=MUTED)
        d.line([(x0 + 24, card_top + 90), (x1 - 24, card_top + 90)], fill=RULE, width=1)

        p_top = card_top + 112
        p_bot = card_top + card_h - 112
        p_x0, p_x1 = x0 + 26, x1 - 26
        word_font = script(58)

        if stage["panel"] == "blue":
            d.rounded_rectangle([p_x0, p_top, p_x1, p_bot], radius=14, fill=BLUE)
            band_h = int((p_bot - p_top) * 0.32)
            d.rounded_rectangle([p_x0, p_top, p_x1, p_top + band_h], radius=14, fill=GOLD)
            d.rectangle([p_x0, p_top + band_h - 14, p_x1, p_top + band_h], fill=GOLD)
            dove_mark.draw_dove(d, cx, p_top + 18, band_h - 38, (255, 255, 255), flip=False)
            d.text(
                (cx - text_w(d, "Dove", word_font) / 2.0, p_top + band_h + 46),
                "Dove",
                font=word_font,
                fill=(255, 255, 255),
            )
        else:
            d.rounded_rectangle([p_x0, p_top, p_x1, p_bot], radius=14, fill=(255, 255, 255),
                                outline=BLUE_EDGE, width=2)
            if stage["dove"] == "top":
                dove_mark.draw_dove(d, cx, p_top + 26, 78, GOLD, flip=stage["flip"])
                d.text(
                    (cx - text_w(d, "Dove", word_font) / 2.0, p_top + 142),
                    "Dove",
                    font=word_font,
                    fill=BLUE,
                )
            else:
                d.text(
                    (cx - text_w(d, "Dove", word_font) / 2.0, p_top + 52),
                    "Dove",
                    font=word_font,
                    fill=BLUE,
                )
                dy = p_top + 142
                if stage["years"].startswith("2004"):
                    # two-tone suggestion of the 2004 gradient treatment
                    dove_mark.draw_dove(d, cx, dy, 72, GOLD_LIGHT, flip=stage["flip"])
                    dove_mark.draw_dove(d, cx, dy + 14, 48, GOLD_DEEP, flip=stage["flip"])
                else:
                    dove_mark.draw_dove(d, cx, dy, 72, GOLD_DEEP, flip=stage["flip"])

        # caption below the panel, wrapped and centred
        note_font = reg(17)
        lines = wrap(d, stage["note"], note_font, card_w - 40)
        center_lines(d, cx, p_bot + 20, lines, note_font, MUTED)

    # ---------------------------------------------------------- footer
    foot = card_top + card_h + 46
    d.line([(MARGIN, foot), (W - MARGIN, foot)], fill=RULE, width=2)
    d.text((MARGIN, foot + 22), FOOTER_NOTE, font=reg(18), fill=FAINT)

    key_x = W - MARGIN - 128
    for j, (colour, label) in enumerate([(BLUE, "#003E7E"), (GOLD, "#D5B470")]):
        ky = foot + 24 + j * 26
        d.rectangle([key_x, ky, key_x + 20, ky + 16], fill=colour)
        d.text((key_x + 28, ky - 2), label, font=reg(17), fill=FAINT)

    path = OUT / "dove-logo-evolution.png"
    img.save(path, "PNG", optimize=True)
    print("written:", path, path.stat().st_size, "bytes", img.size)
    return path


if __name__ == "__main__":
    if "--audit" in sys.argv:
        sys.exit(1 if measure() else 0)
    build()
