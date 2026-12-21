"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/lai-tak-tsuen/pie_balcony.py -- src/landmarks/lai-tak-tsuen/close/pie-balcony.js
Sculpted 36-degree pie-slice curved exterior balcony spandrel, recessed drip lip, metal
drying guard rail, and corner window-type AC condenser housing for Lai Kit Lau & Tak Chuen Lau.
Verified in HK Tai Hang Lai Tak Tsuen Road Bus Terminus view January 2021 SSG.jpg & LTT2.jpg.
Local coords: origin at cylinder center at floor level (y=0), sector spans -15.6..+15.6 deg around +Z,
R=13.24..13.66 m (framed on either side by radial shear-wall concrete fins at +/-18 deg).
"""
import sys

sys.dont_write_bytecode = True

from math import pi, sin, cos
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from geom import Builder

b = Builder()

A_SPAN = (15.6 * pi / 180.0)  # leaves crisp reveal inside +/-18 deg radial shear-wall piers

# 1. Curved recessed concrete balcony parapet spandrel with top window sill & bottom drip molding
# Swept cleanly across 5 arc segments so cylinder curves stay completely smooth close up
b.sweep_arc([
    (13.22, 0.04),
    (13.52, 0.04),
    (13.54, 0.14),
    (13.52, 0.96),
    (13.58, 1.03),
    (13.56, 1.10),
    (13.22, 1.10),
], -A_SPAN, A_SPAN, segs=5, closed=False)

# 2. Curved metal balcony guard / laundry drying rail above parapet (y=1.28 m, R=13.54 m)
rail_pts = []
for i in range(6):
    a = -A_SPAN * 0.90 + (2.0 * A_SPAN * 0.90) * (i / 5.0)
    rail_pts.append((13.56 * sin(a), 1.30, 13.56 * cos(a)))
for i in range(len(rail_pts) - 1):
    b.strut(rail_pts[i], rail_pts[i + 1], 0.022, segs=4)
for a_post in (-A_SPAN * 0.85, 0.0, A_SPAN * 0.85):
    b.strut((13.50 * sin(a_post), 1.09, 13.50 * cos(a_post)),
            (13.56 * sin(a_post), 1.30, 13.56 * cos(a_post)), 0.020, segs=4)

# 3. Protruding window-type AC condenser box & angled wall bracket at right corner of balcony bay
# Matches the rhythmic staggered white/grey AC boxes visible in 08_bus_terminus.jpg & 15_ltt2.jpg
a_ac = A_SPAN * 0.62
b.radial_box(a_ac, 13.10, 13.66, 2.02, 2.42, 0.27)
# Sloped top rain hood over AC unit
b.radial_box(a_ac, 13.12, 13.70, 2.43, 2.47, 0.30)

# 4. Upper concrete transom drip eyebrow just under next floor slab (y=2.48..2.62 m)
b.sweep_arc([
    (13.18, 2.48),
    (13.48, 2.48),
    (13.48, 2.60),
    (13.18, 2.60),
], -A_SPAN, A_SPAN, segs=5, closed=False)

b.export("LaiTakPieBalcony", "lttPieBalcony", bevel=0.0, split_angle=0.58)
