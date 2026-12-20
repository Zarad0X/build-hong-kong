"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ymt-theatre/mask_column.py -- src/landmarks/ymt-theatre/close/mask-column.js
Sculpted 1930 Yau Ma Tei Theatre classical entrance column with bold carved Art Deco
Comedy & Tragedy theatrical mask relief wrapping the cylindrical shaft (AAB #229 & photos 05/07/14).
Local coords: y = 0 at plinth bottom (terrace level) to y = 3.85 m at abacus top; +Z faces street (+d).
"""
import sys

sys.dont_write_bytecode = True

from math import cos, sin, pi, exp
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from moulding import Builder

b = Builder()

# 1. Square plinth base & stepped abacus capital
b.box(0.0, 0.07, 0.0, 0.64, 0.14, 0.64)
b.box(0.0, 3.775, 0.0, 0.66, 0.15, 0.66)
b.box(0.0, 3.685, 0.0, 0.58, 0.04, 0.58)

# 2. Attic circular moulded base (y = 0.14 .. 0.42 m)
base_profile = [
    (0.14, 0.305),
    (0.17, 0.322),
    (0.21, 0.318),
    (0.24, 0.285),
    (0.28, 0.272),
    (0.32, 0.298),
    (0.36, 0.296),
    (0.39, 0.274),
    (0.42, 0.268),
]
b.lathe(base_profile, segs=24)

# 3. Circular necking astragal & Tuscan/Art Deco bell capital (y = 3.38 .. 3.68 m)
cap_profile = [
    (3.38, 0.258),
    (3.41, 0.282),
    (3.45, 0.280),
    (3.48, 0.260),
    (3.52, 0.268),
    (3.57, 0.294),
    (3.62, 0.328),
    (3.66, 0.342),
    (3.68, 0.336),
]
b.lathe(cap_profile, segs=24)


# 4. Sculpted cylindrical shaft (y = 0.42 .. 3.38 m) with bold carved Art Deco Comedy & Tragedy masks
# Crisp negative-incised contour channels + proud 3.5 cm relief ridges catch real raking shadows (07 & 14).
def mask_relief(ang, y):
    """Return radial emboss height (m) for angle ang in [-pi, pi] (0 = +Z front) and height y."""
    if abs(ang) > 1.82 or y < 0.48 or y > 3.32:
        return 0.0
    fade_a = 1.0 - max(0.0, (abs(ang) - 1.56) / 0.26) ** 2
    fade_y = min(1.0, (y - 0.48) / 0.09, (3.32 - y) / 0.09)
    if fade_a <= 0.0 or fade_y <= 0.0:
        return 0.0

    # Recessed Art Deco panel field (-0.012 m) framed by bold raised fillets (+0.022 m)
    val = -0.012
    if abs(abs(ang) - 1.56) < 0.085 or abs(y - 0.56) < 0.055 or abs(y - 3.24) < 0.055:
        val = 0.024

    # Two stacked theatrical mask medallions: upper Comedy (y=2.36), lower Tragedy (y=1.30)
    for yc, smile in ((2.36, 1.0), (1.30, -1.0)):
        dy = (y - yc) / 0.44
        da = ang / 0.90
        r2 = da * da + dy * dy
        if r2 < 1.55:
            # Outer oval mask border ridge
            rim = exp(-((r2 ** 0.5 - 0.92) / 0.11) ** 2) * 0.038
            # Bold arched Art Deco eyebrows
            brow_y = 0.35 + 0.14 * cos(abs(da) * 3.1) - 0.10 * smile * abs(da)
            brow = exp(-((dy - brow_y) / 0.10) ** 2) * exp(-((abs(da) - 0.38) / 0.28) ** 2) * 0.042
            # Deep carved almond eyes with crisp raised eyelids
            ey_d = ((abs(da) - 0.36) / 0.22) ** 2 + ((dy - 0.08) / 0.14) ** 2
            eye_rim = exp(-((ey_d ** 0.5 - 0.88) / 0.24) ** 2) * 0.036
            eye_cut = -exp(-(ey_d / 0.34)) * 0.026
            # Sculptural nose bridge
            nose = exp(-((da / 0.12) ** 2)) * exp(-(((dy + 0.08) / 0.28) ** 2)) * 0.034
            # Dramatic comedy (up-curved) or tragedy (down-curved) mouth arch
            m_y = -0.44 + smile * (0.16 * da * da - 0.07)
            mouth_rim = exp(-((dy - m_y) / 0.11) ** 2) * exp(-((da / 0.50) ** 2)) * 0.040
            mouth_cut = -exp(-(((dy - (m_y - 0.08 * smile)) / 0.07) ** 2)) * exp(-((da / 0.38) ** 2)) * 0.020
            # Swirling forehead & chin scroll borders
            scroll = exp(-((abs(dy) - 0.72 - 0.14 * cos(da * 4.4)) / 0.09) ** 2) * exp(-((da / 0.88) ** 2)) * 0.032
            feat = -0.012 + rim + brow + eye_rim + nose + mouth_rim + scroll + eye_cut + mouth_cut
            val = max(val, feat) if feat > -0.012 else min(val, feat)

    # Swirling Art Deco wave/cloud bands at bottom (0.76), mid-shaft (1.83), and top (3.02)
    for ys in (0.76, 1.83, 3.02):
        dy_s = (y - ys) / 0.17
        if abs(dy_s) < 1.35:
            wave = 0.38 * sin(ang * 4.2)
            ribbon = -0.012 + exp(-((dy_s - wave) / 0.30) ** 2) * 0.034
            val = max(val, ribbon)

    return val * fade_a * fade_y


SEGS_A = 40
SEGS_Y = 50
Y0, Y1 = 0.42, 3.38
rows = []
for iy in range(SEGS_Y + 1):
    t = iy / SEGS_Y
    y = Y0 + (Y1 - Y0) * t
    r_base = 0.268 - 0.010 * t + 0.004 * sin(pi * t)
    ring = []
    for ia in range(SEGS_A):
        ang = -pi + 2 * pi * ia / SEGS_A
        r = r_base + mask_relief(ang, y)
        ring.append((r * sin(ang), y, r * cos(ang)))
    rows.append(b.row(ring))

b.loft(rows, closed=False, cap_ends=True)

b.export("YmtMaskColumn", "ymtMaskColumn", bevel=0.0, split_angle=0.45)
