"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/monster-bldg/rooftop_dome.py -- src/landmarks/monster-bldg/close/rooftop-dome.js
Sculpted cylindrical rooftop water-tank & spherical fiberglass dome housing with flanged collar rim,
crown ventilator cap, perimeter concrete plinth, and vertical steel access ladder with safety hoops.
Verified at 3 distinct positions on Fook Cheong, Yick Fat NE, and Oceanic Mansion roofs in LandsD Z19 orthophoto.
Local coords: centered at roof deck origin (0, 0, 0), radius ~2.05 m, total height 3.95 m (+Y up).
"""
import sys

sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from geom import Builder

b = Builder()

SEGS = 20

# 1. Stepped cylindrical concrete base plinth + main tank cylinder + flanged collar + ribbed hemispherical dome
profile = [
    (0.00, 2.08),
    (0.32, 2.08),
    (0.34, 1.90),
    (2.05, 1.90),
    (2.08, 2.04),  # bolted flange rim
    (2.18, 2.04),
    (2.20, 1.92),
]
# Hemispherical dome profile (6 smooth latitudinal rings)
R_DOME = 1.92
for k in range(1, 7):
    ang = (pi * 0.5) * (k / 6.0)
    r = max(0.28, R_DOME * cos(ang))
    y = 2.20 + 1.38 * sin(ang)
    profile.append((y, r))
# Crown mushroom ventilator cap
profile.extend([
    (3.66, 0.28),
    (3.72, 0.50),
    (3.84, 0.44),
    (3.92, 0.14),
])

rows = []
for y, r in profile:
    pts = [(r * cos(2.0 * pi * i / SEGS), y, r * sin(2.0 * pi * i / SEGS)) for i in range(SEGS)]
    rows.append(b.row(pts))
b.loft(rows, closed=False, cap_ends=True)

# 2. 6 raised radial stiffening ribs over the dome shell
for k in range(6):
    ang = k * pi / 3.0
    ca, sa = cos(ang), sin(ang)
    for j in range(5):
        a0 = (pi * 0.46) * (j / 5.0)
        a1 = (pi * 0.46) * ((j + 1) / 5.0)
        p0 = ((R_DOME + 0.04) * cos(a0) * ca, 2.20 + (1.38 + 0.04) * sin(a0), (R_DOME + 0.04) * cos(a0) * sa)
        p1 = ((R_DOME + 0.04) * cos(a1) * ca, 2.20 + (1.38 + 0.04) * sin(a1), (R_DOME + 0.04) * cos(a1) * sa)
        b.strut(p0, p1, 0.032, segs=4)

# 3. Vertical steel maintenance ladder on +Z side (d = 2.18) with rungs & 2 safety hoop rings
for lu in (-0.24, 0.24):
    b.strut((lu, 0.0, 2.16), (lu, 2.55, 2.16), 0.022, segs=6)
    b.strut((lu, 0.35, 1.90), (lu, 0.35, 2.16), 0.018, segs=6)
    b.strut((lu, 2.12, 1.96), (lu, 2.12, 2.16), 0.018, segs=6)
for ry in (0.35, 0.70, 1.05, 1.40, 1.75, 2.10, 2.45):
    b.strut((-0.24, ry, 2.16), (0.24, ry, 2.16), 0.015, segs=6)

# Side vertical riser standpipe with elbow into drum
b.strut((-2.02, 0.0, 0.35), (-2.02, 1.72, 0.35), 0.055, segs=8)
b.strut((-2.02, 1.72, 0.35), (-1.85, 1.72, 0.35), 0.055, segs=8)

b.export("MonsterRooftopDome", "mbRooftopDome", bevel=0.0, split_angle=0.58)
