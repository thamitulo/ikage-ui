"""Draws the iKage "circle of turns" logo: six members' arcs around the shared pool, the gold one is
whose turn it is. Writes SVGs; PNGs are rendered with headless Chrome by render.sh."""
import math
import os
import sys

OUT = sys.argv[1]
os.makedirs(OUT, exist_ok=True)

NAVY_TOP = "#2a5596"     # a touch lighter than --brand-600, for depth
NAVY_BOTTOM = "#0f2547"  # --brand-900
NAVY = "#1c3d70"         # --brand-700
GOLD = "#f4b63f"
WHITE = "#ffffff"


def arc(cx, cy, r, start_deg, end_deg):
    """SVG path for a circular arc, clockwise from start to end (0 deg = 12 o'clock)."""
    def pt(a):
        rad = math.radians(a - 90)
        return cx + r * math.cos(rad), cy + r * math.sin(rad)
    (x1, y1), (x2, y2) = pt(start_deg), pt(end_deg)
    large = 1 if (end_deg - start_deg) % 360 > 180 else 0
    return f"M{x1:.2f} {y1:.2f} A{r} {r} 0 {large} 1 {x2:.2f} {y2:.2f}"


def ring(cx=256, cy=256, r=116, stroke=40, gap=29, head_r=31, head_at=178, pool=50, on_dark=True):
    """Six members around the pool, holding hands: each is a head above an arc of shoulders and arms
    that nearly meets the neighbours'. The gold member is the one whose turn it is to be paid."""
    span = 60 - gap
    member = WHITE if on_dark else NAVY
    parts = []
    for i in range(6):
        centre = i * 60
        colour = GOLD if i == 0 else member
        start = centre - span / 2
        if span > 0:
            parts.append(f'<path d="{arc(cx, cy, r, start, start + span)}" fill="none" stroke="{colour}" '
                         f'stroke-width="{stroke}" stroke-linecap="round"/>')
        rad = math.radians(centre - 90)
        parts.append(f'<circle cx="{cx + head_at * math.cos(rad):.2f}" cy="{cy + head_at * math.sin(rad):.2f}" '
                     f'r="{head_r}" fill="{colour}"/>')
    if pool:
        parts.append(f'<circle cx="{cx}" cy="{cy}" r="{pool}" fill="{GOLD}"/>')
    return "\n  ".join(parts)


GRADIENT = f"""<defs>
    <linearGradient id="ikg-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="{NAVY_TOP}"/>
      <stop offset="1" stop-color="{NAVY_BOTTOM}"/>
    </linearGradient>
  </defs>"""


def write(name, body, view="0 0 512 512", extra=""):
    svg = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{view}"{extra}>\n  {body}\n</svg>\n'
    with open(os.path.join(OUT, name), "w", encoding="utf-8", newline="\n") as f:
        f.write(svg)


# 1. The mark: rounded tile, for the toolbar, the web and press downloads.
write("ikage-mark.svg", f"""<title>iKage</title>
  {GRADIENT}
  <rect width="512" height="512" rx="116" fill="url(#ikg-bg)"/>
  {ring()}""")

# 2. Full-bleed square for app icons: iOS and Android cut their own corners.
write("ikage-icon-square.svg", f"""{GRADIENT}
  <rect width="512" height="512" fill="url(#ikg-bg)"/>
  {ring(r=108, stroke=38, head_r=29, head_at=166, pool=46)}""")

# 3. Small sizes (favicon): only the six heads around the pool; arms blur below 32 px.
write("ikage-favicon.svg", f"""{GRADIENT}
  <rect width="512" height="512" rx="120" fill="url(#ikg-bg)"/>
  {ring(gap=60, head_r=54, head_at=158, pool=62)}""")

# 4. The ring alone, navy on light backgrounds (no tile).
write("ikage-symbol.svg", f"""<title>iKage</title>
  {ring(on_dark=False)}""", view="56 56 400 400")

# 5. Horizontal lockup: mark + wordmark. Inter 800, as the app's toolbar; outline the text for print.
WORD = ('<text x="600" y="338" font-family="Inter, \'Segoe UI\', Roboto, Arial, sans-serif" font-size="250" '
        'font-weight="800" letter-spacing="-6" fill="{c}">i<tspan fill="{k}">K</tspan>age</text>')
write("ikage-logo.svg", f"""<title>iKage</title>
  {GRADIENT}
  <rect width="512" height="512" rx="116" fill="url(#ikg-bg)"/>
  {ring()}
  {WORD.format(c=NAVY, k=NAVY)}""", view="0 0 1300 512")
write("ikage-logo-white.svg", f"""<title>iKage</title>
  {GRADIENT}
  <rect width="512" height="512" rx="116" fill="url(#ikg-bg)"/>
  {ring()}
  {WORD.format(c=WHITE, k=WHITE)}""", view="0 0 1300 512")

print("svgs written to", OUT)
