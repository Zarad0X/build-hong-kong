"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/lai-tak-tsuen/pie_balcony.py -- src/landmarks/lai-tak-tsuen/close/pie-balcony.js
Sculpted narrow curved exterior balcony spandrel, recessed drip lip, metal guard rail,
and upper concrete transom eyebrow for 17-sector Lai Kit Lau & Tak Chuen Lau cylinders.
Sized cleanly for 16 exterior bays per ring (~6-7 bays visible across the front semicircle,
framed between wide blush-pink structural piers as verified in 04.jpg & 08.jpg).
Local coords: origin at cylinder center at floor level (y=0), sector spans -6.6..+6.6 deg around +Z,
R=13.18..13.58 m.
"""
import sys

sys.dont_write_bytecode = True

from math import pi, sin, cos
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from geom import Builder

b = Builder()

A_SPAN = (6.65 * pi / 180.0)  # fits cleanly between 17-sector wide blush-pink radial wall piers (04.jpg!)

# 1. Curved recessed concrete balcony parapet spandrel with top sill & bottom drip molding (2 segs = 6.65 deg/seg)
b.sweep_arc([
    (13.18, 0.04),
    (13.54, 0.06),
    (13.54, 1.00),
    (13.58, 1.10),
    (13.18, 1.12),
], -A_SPAN, A_SPAN, segs=2, closed=False)

# 2. Curved metal balcony guard / drying rail above parapet (y=1.32 m, R=13.56 m)
rail_pts = []
for i in range(3):
    a = -A_SPAN * 0.90 + (2.0 * A_SPAN * 0.90) * (i / 2.0)
    rail_pts.append((13.56 * sin(a), 1.32, 13.56 * cos(a)))
for i in range(len(rail_pts) - 1):
    b.strut(rail_pts[i], rail_pts[i + 1], 0.019, segs=3)
for a_post in (-A_SPAN * 0.85, A_SPAN * 0.85):
    b.strut((13.50 * sin(a_post), 1.11, 13.50 * cos(a_post)),
            (13.56 * sin(a_post), 1.32, 13.56 * cos(a_post)), 0.017, segs=3)

# 3. Upper concrete transom drip eyebrow just under next floor slab (y=2.48..2.60 m)
b.sweep_arc([
    (13.16, 2.48),
    (13.51, 2.48),
    (13.51, 2.60),
    (13.16, 2.60),
], -A_SPAN, A_SPAN, segs=2, closed=False)

b.export("LaiTakPieBalcony", "lttPieBalcony", bevel=0.0, split_angle=0.58)
