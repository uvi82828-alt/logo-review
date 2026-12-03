#!/usr/bin/env python3
"""Generate the three original editorial assets for the Target logo analysis page.

Outputs (authored as SVG, rasterised with rsvg-convert):
  public/images/inspiration/retail/target/target-logo-hero.png           1536x1024
  public/images/inspiration/retail/target/target-logo-evolution.png      1536x512
  public/images/inspiration/retail/target/target-logo-application-01.png 1536x864

These are original in-house vector illustrations for editorial / design-analysis
commentary. No official Target artwork, font file or photograph is reused; the
bullseye is redrawn from the publicly described construction rule (two rings of
equal width, centre circle at twice the ring width, transparent inner ring).
"""
from pathlib import Path
import subprocess
import textwrap

OUT = Path('/root/projects/logo-review/public/images/inspiration/retail/target')
OUT.mkdir(parents=True, exist_ok=True)

# ---- palette -------------------------------------------------------------
RED = '#CC0000'          # Target Red, Pantone 186
RED_DARK = '#9A0000'
RED_DEEP = '#6B0000'
RED_SOFT = '#FFE8E8'
INK = '#111111'
WHITE = '#FFFFFF'
PAPER = '#FAFAFA'
LINE = '#E4E5E9'
MUTED = '#6B7280'
SOFT = '#F1F1F3'
GLASS_HI = '#5A7285'
GLASS_MID = '#2F3D47'
GLASS_LO = '#1B242B'
CAR = '#E8E9EE'

SANS = "'Liberation Sans', Arial, 'DejaVu Sans', Helvetica, sans-serif"
ROUND = "Quicksand, 'Liberation Sans', Arial, sans-serif"


def esc(s):
    """Escape XML special characters so raw text can be embedded in SVG."""
    return (str(s).replace('&', '&amp;').replace('<', '&lt;')
            .replace('>', '&gt;').replace('"', '&quot;'))


def svg_wrap(w, h, title, desc, body):
    return textwrap.dedent(f'''\
<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}" role="img" aria-labelledby="title desc">
  <title id="title">{esc(title)}</title>
  <desc id="desc">{esc(desc)}</desc>
{body}
</svg>
''')


def bullseye(cx, cy, r, ring=RED, dot=RED, width_ratio=0.18, opacity=1.0):
    """Target bullseye redraw: two rings of equal width, centre dot at 2x width.

    The gap between the outer ring and the centre dot is deliberately left
    unpainted so whatever surface sits behind the mark shows through.
    """
    w = r * width_ratio
    return (
        f'<g opacity="{opacity}">'
        f'<circle cx="{cx}" cy="{cy}" r="{round(r - w / 2, 2)}" fill="none" '
        f'stroke="{ring}" stroke-width="{round(w, 2)}"/>'
        f'<circle cx="{cx}" cy="{cy}" r="{round(w, 2)}" fill="{dot}"/>'
        f'</g>'
    )


def text(x, y, s, size=24, fill=INK, weight=400, family=SANS, anchor='start',
         spacing='0', style='normal', opacity=1.0):
    return (f'<text x="{x}" y="{y}" font-family="{family}" font-size="{size}" '
            f'font-weight="{weight}" font-style="{style}" fill="{fill}" '
            f'letter-spacing="{spacing}" text-anchor="{anchor}" opacity="{opacity}">{esc(s)}</text>')


# =========================================================================
# 1. HERO — store entrance, bright day, bullseye above the doors
# =========================================================================
def hero():
    defs = textwrap.dedent(f'''\
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#C8E0FF"/>
        <stop offset="55%" stop-color="#E8F2FF"/>
        <stop offset="100%" stop-color="#FBFDFF"/>
      </linearGradient>
      <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#FFFFFF"/>
        <stop offset="100%" stop-color="#EFEFF2"/>
      </linearGradient>
      <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="{GLASS_HI}"/>
        <stop offset="42%" stop-color="{GLASS_MID}"/>
        <stop offset="100%" stop-color="{GLASS_LO}"/>
      </linearGradient>
      <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#E7E7EA"/>
        <stop offset="100%" stop-color="#D6D7DC"/>
      </linearGradient>
      <linearGradient id="sun" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.55"/>
        <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
      </linearGradient>
      <filter id="softshadow" x="-15%" y="-15%" width="130%" height="150%">
        <feDropShadow dx="0" dy="16" stdDeviation="22" flood-color="#0B1220" flood-opacity="0.18"/>
      </filter>
      <filter id="blur24"><feGaussianBlur stdDeviation="24"/></filter>
      <filter id="blur10"><feGaussianBlur stdDeviation="10"/></filter>
    </defs>''')

    body = [defs]
    # sky + haze
    body.append('<rect width="1536" height="1024" fill="url(#sky)"/>')
    body.append('<circle cx="1180" cy="150" r="210" fill="#FFFFFF" opacity="0.45" filter="url(#blur24)"/>')
    body.append('<ellipse cx="330" cy="120" rx="260" ry="90" fill="#FFFFFF" opacity="0.5" filter="url(#blur24)"/>')

    # ground / parking pad
    body.append('<rect y="872" width="1536" height="152" fill="url(#floor)"/>')
    body.append('<rect y="872" width="1536" height="9" fill="#CFD0D6"/>')
    body.append('<rect x="0" y="972" width="1536" height="6" fill="#C6C7CE" opacity="0.7"/>')

    # building shell
    body.append('<rect x="104" y="188" width="1328" height="684" fill="url(#wall)" stroke="#E2E3E8" stroke-width="3" filter="url(#softshadow)"/>')
    # parapet
    body.append('<rect x="104" y="188" width="1328" height="34" fill="#EDEDF0"/>')
    body.append('<rect x="104" y="216" width="1328" height="6" fill="#D8D9DE"/>')

    # ---- left signage banner (red) with a white bullseye
    body.append('<rect x="176" y="286" width="252" height="212" rx="10" fill="' + RED + '"/>')
    body.append('<rect x="176" y="286" width="252" height="10" rx="5" fill="' + RED_DARK + '"/>')
    body.append(bullseye(302, 372, 52, ring=WHITE, dot=WHITE))
    body.append('<rect x="212" y="446" width="180" height="13" rx="6" fill="#FFFFFF" opacity="0.92"/>')
    body.append('<rect x="240" y="470" width="124" height="10" rx="5" fill="#FFFFFF" opacity="0.62"/>')

    # ---- right signage panel (white with red border)
    body.append('<rect x="1108" y="286" width="252" height="212" rx="10" fill="#FFFFFF" stroke="' + RED + '" stroke-width="7"/>')
    body.append(bullseye(1234, 372, 52))
    body.append('<rect x="1146" y="446" width="176" height="13" rx="6" fill="' + RED + '" opacity="0.9"/>')
    body.append('<rect x="1172" y="470" width="124" height="10" rx="5" fill="' + RED + '" opacity="0.45"/>')

    # ---- bullseye mounted on the wall above the doors
    body.append('<ellipse cx="768" cy="560" rx="150" ry="18" fill="#9AA0AA" opacity="0.16" filter="url(#blur10)"/>')
    body.append(bullseye(768, 442, 122))

    # ---- canopy over the entrance
    body.append('<rect x="520" y="592" width="496" height="30" rx="6" fill="' + RED + '"/>')
    body.append('<rect x="520" y="620" width="496" height="12" rx="4" fill="' + RED_DARK + '"/>')
    body.append('<rect x="520" y="592" width="496" height="6" rx="3" fill="#E24B4B" opacity="0.7"/>')

    # ---- side glazing (left / right)
    for x0, x1 in ((176, 528), (1008, 1360)):
        body.append(f'<rect x="{x0}" y="640" width="{x1 - x0}" height="222" rx="6" fill="url(#glass)" stroke="#C9CCD3" stroke-width="4"/>')
        # mullion
        mx = (x0 + x1) / 2
        body.append(f'<rect x="{mx - 4}" y="640" width="8" height="222" fill="#C9CCD3"/>')
        # reflections
        body.append(f'<polygon points="{x0 + 14},{640} {x0 + 96},{640} {x0 + 34},{862} {x0 + 14},{862}" fill="#FFFFFF" opacity="0.13"/>')
        body.append(f'<polygon points="{x1 - 74},{640} {x1 - 40},{640} {x1 - 60},{862} {x1 - 94},{862}" fill="#FFFFFF" opacity="0.09"/>')
        # window base
        body.append(f'<rect x="{x0}" y="856" width="{x1 - x0}" height="6" fill="#BFC2CA"/>')

    # ---- entrance doors
    body.append('<rect x="576" y="632" width="384" height="230" rx="6" fill="url(#glass)"/>')
    body.append('<rect x="576" y="632" width="384" height="230" rx="6" fill="none" stroke="' + RED + '" stroke-width="10"/>')
    body.append('<rect x="764" y="632" width="8" height="230" fill="' + RED + '"/>')
    # door glazing reflection
    body.append('<polygon points="600,632 700,632 646,858 600,858" fill="#FFFFFF" opacity="0.14"/>')
    body.append('<polygon points="790,632 862,632 820,858 790,858" fill="#FFFFFF" opacity="0.09"/>')
    # push bars
    body.append('<rect x="612" y="736" width="138" height="12" rx="6" fill="#FFFFFF" opacity="0.78"/>')
    body.append('<rect x="786" y="736" width="138" height="12" rx="6" fill="#FFFFFF" opacity="0.78"/>')
    # interior glow behind the glass
    body.append('<rect x="600" y="648" width="152" height="196" rx="4" fill="#FFB27A" opacity="0.13"/>')
    body.append('<rect x="792" y="648" width="152" height="196" rx="4" fill="#FFB27A" opacity="0.13"/>')

    # ---- entry mat / floor stripe
    body.append('<rect x="576" y="862" width="384" height="16" fill="' + RED + '" opacity="0.85"/>')

    # ---- bollards on the left of the entrance
    for bx in (500, 1040):
        body.append(f'<rect x="{bx - 7}" y="796" width="14" height="76" rx="7" fill="{RED}"/>')
        body.append(f'<rect x="{bx - 7}" y="806" width="14" height="9" fill="#FFFFFF" opacity="0.8"/>')

    # ---- shopping cart (left foreground)
    body.append('<g transform="translate(196,700) scale(1.05)">')
    body.append(f'<polygon points="14,44 156,44 140,120 30,120" fill="{RED}"/>')
    body.append(f'<polygon points="26,56 146,56 136,106 36,106" fill="#FFFFFF" opacity="0.92"/>')
    body.append(bullseye(86, 81, 20))
    body.append(f'<path d="M 14 44 L 0 0 L -20 0" fill="none" stroke="{RED}" stroke-width="9" stroke-linecap="round"/>')
    body.append(f'<path d="M 156 44 L 196 8 L 218 8" fill="none" stroke="{RED}" stroke-width="9" stroke-linecap="round"/>')
    body.append(f'<circle cx="46" cy="146" r="13" fill="{INK}"/>')
    body.append(f'<circle cx="128" cy="146" r="13" fill="{INK}"/>')
    body.append('</g>')

    # ---- second cart, pushed back and faded
    body.append('<g transform="translate(1180,742) scale(0.9)" opacity="0.9">')
    body.append(f'<polygon points="14,44 156,44 140,120 30,120" fill="{RED_DARK}"/>')
    body.append('<polygon points="26,56 146,56 136,106 36,106" fill="#FFFFFF" opacity="0.9"/>')
    body.append(bullseye(86, 81, 20))
    body.append(f'<path d="M 156 44 L 196 8 L 218 8" fill="none" stroke="{RED_DARK}" stroke-width="9" stroke-linecap="round"/>')
    body.append(f'<circle cx="46" cy="146" r="13" fill="{INK}"/>')
    body.append(f'<circle cx="128" cy="146" r="13" fill="{INK}"/>')
    body.append('</g>')

    # sun wash
    body.append('<rect width="1536" height="1024" fill="url(#sun)"/>')

    return svg_wrap(
        1536, 1024,
        'Target store entrance with the red bullseye mounted above the doors',
        'Original editorial illustration of a Target storefront on a bright day: a white facade, a red canopy over glass entrance doors, the red bullseye mounted above the entrance, and red-and-white signage, carts and bollards carrying the brand palette across the storefront.',
        '\n'.join(body))


# =========================================================================
# 2. EVOLUTION — 1962 / 1968 / 1974 / 2004
# =========================================================================
def evolution():
    W, H = 1536, 512
    body = [f'<rect width="{W}" height="{H}" fill="{PAPER}"/>']
    body.append(f'<rect x="0" y="0" width="{W}" height="7" fill="{RED}"/>')
    body.append(text(72, 76, 'The mark that subtracted itself', 34, INK, 700))
    body.append(text(72, 112, 'Four stages of the Target bullseye — each revision removed something, and each removal made the mark stronger', 18, MUTED))

    # axis
    body.append(f'<line x1="150" y1="252" x2="1400" y2="252" stroke="#D5D6DB" stroke-width="4"/>')
    body.append(f'<polygon points="1400,252 1378,243 1378,261" fill="#C4C6CC"/>')

    centers = [286, 612, 938, 1264]

    # --- 1962: three rings + black italic wordmark arched across the centre
    x = centers[0]
    body.append(f'<circle cx="{x}" cy="252" r="30" fill="{RED_SOFT}"/>')
    for r in (54, 37, 20):
        body.append(f'<circle cx="{x}" cy="252" r="{r}" fill="none" stroke="{RED}" stroke-width="8"/>')
    body.append(f'<rect x="{x - 60}" y="238" width="120" height="28" rx="4" fill="#FFFFFF" opacity="0.86"/>')
    body.append(text(x, 261, 'TARGET', 25, INK, 700, family=SANS, anchor='middle', spacing='1', style='italic'))

    # --- 1968: outer ring + centre dot, wordmark moved outside the symbol
    x = centers[1]
    body.append(f'<circle cx="{x}" cy="252" r="30" fill="{RED_SOFT}"/>')
    body.append(bullseye(x - 52, 252, 54))
    body.append(text(x + 24, 263, 'TARGET', 30, INK, 700, spacing='2.5'))

    # --- 1974: bolder, cleaner all-caps wordmark lockup
    x = centers[2]
    body.append(f'<circle cx="{x}" cy="252" r="30" fill="{RED_SOFT}"/>')
    body.append(bullseye(x - 62, 252, 48))
    body.append(text(x + 6, 244, 'TARGET', 36, INK, 800, spacing='3'))
    body.append(f'<rect x="{x + 6}" y="258" width="196" height="9" rx="4" fill="{RED}"/>')

    # --- 2004: the current bullseye, standing alone
    x = centers[3]
    body.append(f'<circle cx="{x}" cy="252" r="30" fill="{RED_SOFT}"/>')
    body.append(bullseye(x - 40, 252, 62))

    # --- year + copy under each stage
    labels = [
        ('1962', 'Three rings, one word',
         ['A literal target: three concentric red', 'rings with “TARGET” in black italic across', 'the centre. Clever, but busy — and hard to', 'reproduce in coarse monochrome newsprint.']),
        ('1968', 'The split that freed the mark',
         ['Two rings and a centre dot, with the', 'wordmark moved outside the symbol so the', 'bullseye could finally stand on its own.', 'This is the version people picture today.']),
        ('1974', 'The quieter wordmark',
         ['The type is reset bolder and cleaner so it', 'reads at small sizes — a refinement rather', 'than a reinvention, and a sign the company', 'trusted the visual language it had found.']),
        ('2004', 'Proportions tuned, then left alone',
         ['The current lockup: generous spacing,', 'two rings of equal width, a centre dot at', 'twice that width and a transparent inner', 'ring. Unchanged for two decades.']),
    ]
    for i, (x, (year, head, lines)) in enumerate(zip(centers, labels)):
        body.append(f'<line x1="{x}" y1="190" x2="{x}" y2="228" stroke="#D5D6DB" stroke-width="4"/>')
        body.append(f'<circle cx="{x}" cy="252" r="0"/>')
        body.append(text(x, 336, year, 30, RED, 800, anchor='middle'))
        body.append(text(x - 128, 372, head.upper(), 14, INK, 700, anchor='start', spacing='1.4'))
        for j, ln in enumerate(lines):
            body.append(text(x - 128, 398 + j * 21, ln, 14, MUTED, 400, anchor='start'))
        if i < 3:
            body.append(f'<line x1="{x + 148}" y1="252" x2="{centers[i + 1] - 148}" y2="252" stroke="{RED}" stroke-width="3" opacity="0.35" stroke-dasharray="7 9"/>')

    body.append(text(72, 486, 'Editorial redraw for design analysis — no official Target artwork, font file or logo file reused.', 13, '#9CA3AF'))
    return svg_wrap(
        W, H,
        'Target logo evolution from the 1962 three-ring bullseye to the current 2004 bullseye',
        'Editorial timeline of four Target logo stages rendered in Target Red: the 1962 three-ring bullseye with a black italic wordmark across the centre, the 1968 two-ring bullseye with the wordmark separated to the side, the 1974 cleaner all-caps wordmark lockup, and the current 2004 bullseye standing alone.',
        '\n'.join(body))


# =========================================================================
# 3. APPLICATION — cart / bag / app icon / badge + surface strip
# =========================================================================
def application():
    W, H = 1536, 864
    body = [f'''    <defs>
      <linearGradient id="studio" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#FFFFFF"/>
        <stop offset="60%" stop-color="#F6F6F8"/>
        <stop offset="100%" stop-color="#ECEDF1"/>
      </linearGradient>
      <linearGradient id="redgrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#D81414"/>
        <stop offset="100%" stop-color="#B00000"/>
      </linearGradient>
      <filter id="objshadow" x="-20%" y="-20%" width="140%" height="150%">
        <feDropShadow dx="0" dy="14" stdDeviation="18" flood-color="#0B1220" flood-opacity="0.16"/>
      </filter>
      <filter id="blur18"><feGaussianBlur stdDeviation="18"/></filter>
      <pattern id="weave" width="16" height="16" patternUnits="userSpaceOnUse">
        <rect width="16" height="16" fill="#8A8F98"/>
        <path d="M0 0 L16 16 M16 0 L0 16" stroke="#9AA0A8" stroke-width="2" opacity="0.7"/>
      </pattern>
      <pattern id="confetti" width="34" height="34" patternUnits="userSpaceOnUse">
        <rect width="34" height="34" fill="#F3F4F6"/>
        <circle cx="8" cy="9" r="3.4" fill="{RED}" opacity="0.5"/>
        <circle cx="25" cy="24" r="3" fill="{RED}" opacity="0.35"/>
      </pattern>
    </defs>''']
    body.append(f'<rect width="{W}" height="{H}" fill="url(#studio)"/>')
    body.append(text(72, 74, 'One mark, every surface in the store', 34, INK, 700))
    body.append(text(72, 110, 'Two rings, one colour and a deliberately transparent inner ring — the same bullseye works on red, on white and on a busy photographic surface', 17, MUTED))

    def card(x, y, w, h, label):
        body.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="26" fill="#FFFFFF" stroke="{LINE}" stroke-width="2"/>')
        body.append(text(x + 34, y + 52, label.upper(), 14, RED, 700, spacing='1.5'))

    # --- card 1: shopping cart
    card(72, 148, 660, 336, 'Shopping cart · red field')
    body.append('<g transform="translate(150,236) scale(1.3)">')
    body.append(f'<polygon points="16,52 176,52 158,138 34,138" fill="url(#redgrad)"/>')
    body.append('<polygon points="30,66 164,66 152,122 42,122" fill="#FFFFFF"/>')
    body.append(bullseye(97, 94, 24))
    body.append(f'<path d="M 16 52 L 0 4 L -26 4" fill="none" stroke="{RED}" stroke-width="10" stroke-linecap="round"/>')
    body.append(f'<path d="M 176 52 L 222 10 L 248 10" fill="none" stroke="{RED}" stroke-width="10" stroke-linecap="round"/>')
    body.append(f'<circle cx="52" cy="170" r="15" fill="{INK}"/>')
    body.append(f'<circle cx="146" cy="170" r="15" fill="{INK}"/>')
    body.append('</g>')
    body.append(text(470, 300, 'Red as a', 22, INK, 700))
    body.append(text(470, 330, 'surface, not', 22, INK, 700))
    body.append(text(470, 360, 'an accent', 22, INK, 700))
    body.append(text(470, 400, 'The basket itself', 15, MUTED))
    body.append(text(470, 422, 'carries the mark', 15, MUTED))

    # --- card 2: white paper bag
    card(804, 148, 660, 336, 'Paper bag · white field')
    body.append('<g transform="translate(900,222)">')
    body.append('<path d="M 34 44 Q 34 0 96 0 Q 158 0 158 44" fill="none" stroke="#C9CBD2" stroke-width="9" stroke-linecap="round"/>')
    body.append('<rect x="0" y="40" width="192" height="204" rx="10" fill="#FFFFFF" stroke="#E2E3E8" stroke-width="3" filter="url(#objshadow)"/>')
    body.append('<rect x="0" y="40" width="192" height="9" fill="#F1F1F3"/>')
    body.append(f'<rect x="0" y="120" width="192" height="26" fill="{RED}"/>')
    body.append(bullseye(96, 176, 44))
    body.append('</g>')
    body.append(text(1180, 300, 'Transparent', 22, INK, 700))
    body.append(text(1180, 330, 'inner ring', 22, INK, 700))
    body.append(text(1180, 400, 'The gap lets the', 15, MUTED))
    body.append(text(1180, 422, 'surface read through', 15, MUTED))

    # --- card 3: app icon on a phone
    card(72, 508, 660, 300, 'App icon · digital')
    body.append('<g transform="translate(150,536) rotate(-6)">')
    body.append('<rect x="0" y="0" width="210" height="252" rx="30" fill="#1B1D21" stroke="#3A3E45" stroke-width="4" filter="url(#objshadow)"/>')
    body.append('<rect x="12" y="12" width="186" height="228" rx="22" fill="#0F1114"/>')
    body.append(f'<rect x="30" y="34" width="150" height="150" rx="36" fill="url(#redgrad)"/>')
    body.append(bullseye(105, 109, 52, ring=WHITE, dot=WHITE))
    body.append('<rect x="30" y="198" width="112" height="12" rx="6" fill="#3A3E45"/>')
    body.append('<rect x="30" y="218" width="72" height="10" rx="5" fill="#2A2D33"/>')
    body.append('</g>')
    body.append(text(470, 640, '16-pixel proof', 22, INK, 700))
    body.append(text(470, 672, 'Two rings and one dot stay', 15, MUTED))
    body.append(text(470, 694, 'crisp from favicon to', 15, MUTED))
    body.append(text(470, 716, 'building-sized sign', 15, MUTED))
    body.append(f'<rect x="{470}" y="742" width="46" height="46" rx="11" fill="{RED}"/>')
    body.append(bullseye(493, 765, 15, ring=WHITE, dot=WHITE))

    # --- card 4: employee badge + store sign
    card(804, 508, 660, 300, 'Badge & signage · physical retail')
    body.append('<g transform="translate(880,556)">')
    body.append('<path d="M 60 0 L 60 -22 M 96 0 L 96 -22" stroke="#B9BCC4" stroke-width="6" stroke-linecap="round"/>')
    body.append(f'<rect x="0" y="-4" width="300" height="196" rx="16" fill="url(#redgrad)" filter="url(#objshadow)"/>')
    body.append(bullseye(74, 92, 42, ring=WHITE, dot=WHITE))
    body.append('<rect x="140" y="66" width="126" height="15" rx="7" fill="#FFFFFF" opacity="0.94"/>')
    body.append('<rect x="140" y="94" width="94" height="11" rx="5" fill="#FFFFFF" opacity="0.7"/>')
    body.append('<rect x="140" y="118" width="60" height="10" rx="5" fill="#FFFFFF" opacity="0.45"/>')
    body.append('</g>')
    body.append(text(1180, 640, 'Three colour', 22, INK, 700))
    body.append(text(1180, 672, 'ways only', 22, INK, 700))
    body.append(text(1180, 712, 'Target Red, black,', 15, MUTED))
    body.append(text(1180, 734, 'or white — nothing else', 15, MUTED))
    body.append(text(1180, 766, 'is permitted', 15, MUTED))

    body.append(text(72, 846, 'Editorial illustration for design analysis — redraw of the published bullseye construction; no official Target artwork or photograph reused.', 13, '#9CA3AF'))
    return svg_wrap(
        W, H,
        'Target bullseye applied to a shopping cart, paper bag, phone app icon and employee badge',
        'Editorial application scene showing the Target red bullseye across retail touchpoints: a red shopping cart with the mark on its basket, a white paper bag with the mark and a red band, a smartphone displaying the red app icon with a white bullseye, and a red employee name badge and store signage, all in the red-and-white brand palette.',
        '\n'.join(body))


# =========================================================================
assets = {
    'target-logo-hero.svg': (hero(), 1536, 1024),
    'target-logo-evolution.svg': (evolution(), 1536, 512),
    'target-logo-application-01.svg': (application(), 1536, 864),
}

for name, (svg, pw, ph) in assets.items():
    svg_path = OUT / name
    svg_path.write_text(svg, encoding='utf-8')
    png_path = OUT / name.replace('.svg', '.png')
    subprocess.run(['rsvg-convert', '-w', str(pw), '-h', str(ph), '-o', str(png_path), str(svg_path)], check=True)

print(f'Wrote assets to {OUT}')
for p in sorted(OUT.iterdir()):
    print(' ', p.name, p.stat().st_size)
