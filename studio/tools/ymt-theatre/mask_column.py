"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ymt-theatre/mask_column.py -- src/landmarks/ymt-theatre/close/mask-column.js
Entrance column of Yau Ma Tei Theatre. The shaft is covered with low masks of comedy and tragedy whose
eyes, brows and lips run on into winding raised bands, all the way round and up
(https://commons.wikimedia.org/wiki/File:Yau_Ma_Tei_Theatre.JPG).
Local coords: y = 0 at plinth bottom (terrace level) to y = 3.85 m at abacus top; +Z faces street (+d).
"""
import sys

sys.dont_write_bytecode = True

from math import cos, sin, pi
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


# 4. Shaft with winding raised bands, under two centimetres proud, flat on top and steep at the sides.
SHAFT = 0.262
EYES = [(-0.55, 2.98), (0.62, 2.80), (0.10, 2.20), (-0.75, 2.02), (0.80, 1.74), (-0.20, 1.36), (0.66, 1.05), (-0.62, 0.86)]
EYES += [(a + pi, y - 0.31) for a, y in EYES if y > 1.0]


def step(a, b0, x):
    t = max(0.0, min(1.0, (x - a) / (b0 - a)))
    return t * t * (3 - 2 * t)


def relief(ang, y):
    # Whole numbers in front of ang close the pattern round the back.
    f = sin(2 * pi * (y / 0.31 + 0.92 * sin(ang * 2 + y * 4.3) + 0.55 * sin(ang * 3 - y * 7.9 + 1.3) + 0.12 * sin(ang * 5 + y * 13.0)))
    h = step(0.05, 0.50, f)
    for ea, ey in EYES:
        da = (ang - ea + pi) % (2 * pi) - pi
        d = ((da * SHAFT) ** 2 + ((y - ey) * 0.86) ** 2) ** 0.5
        # An eye: a disc, a groove round it, a ring; the bands stop at the ring.
        eye = max(1 - step(0.016, 0.028, d), step(0.040, 0.052, d) * (1 - step(0.070, 0.084, d)))
        h = h * step(0.088, 0.112, d) + eye * (1 - step(0.084, 0.10, d))
    return 0.017 * h * step(0.44, 0.52, y) * (1 - step(3.27, 3.35, y))


SEGS_A, SEGS_Y, Y0, Y1 = 66, 122, 0.42, 3.38
rows = []
for iy in range(SEGS_Y + 1):
    y = Y0 + (Y1 - Y0) * iy / SEGS_Y
    ring = []
    for ia in range(SEGS_A):
        ang = -pi + 2 * pi * ia / SEGS_A
        r = SHAFT - 0.008 * iy / SEGS_Y + relief(ang, y)
        ring.append((r * sin(ang), y, r * cos(ang)))
    rows.append(b.row(ring))

b.loft(rows, closed=False, cap_ends=True)

b.export("YmtMaskColumn", "ymtMaskColumn", bevel=0.0, split_angle=0.9)
