"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/lai-tak-tsuen/atrium_ring.py -- src/landmarks/lai-tak-tsuen/close/atrium-ring.js
Sculpted concentric circular atrium ring corridor slab, smooth 44-segment curved parapet wall
with beveled mosaic coping lip, and prominent 12-o'clock projecting square concrete fire-riser
clamp block for Lai Kit Lau & Tak Chuen Lau.
Verified in File:Lai_Tak_Tsuen.jpg (Eugene Lim interior circular atrium photograph).
Local coords: origin at cylinder center at floor slab top (y=0), R_in=4.44 m, R_corridor=6.06 m.
Fire-riser square concrete clamp block sits at angle=0 (+Z), projecting cleanly to z=3.54 m
and rising to y=1.22 m (proud of the blue mosaic coping!) to grip the crimson fire main.
"""
import sys

sys.dont_write_bytecode = True

from math import pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from geom import Builder

b = Builder()

# 1. Smooth 40-segment circular cantilevered ring corridor slab + upturned curved solid parapet wall
b.sweep_arc([
    (4.46, -0.26),   # inner soffit edge
    (6.06, -0.26),   # corridor outer ceiling meet
    (6.06, 0.00),    # corridor walking deck outer edge
    (4.72, 0.00),    # parapet inner foot
    (4.72, 1.04),    # parapet corridor side
    (4.68, 1.15),    # coping top outer
    (4.44, 1.13),    # coping top inner (slight drainage slope inward)
    (4.46, 1.00),    # inner face top
], 0.0, 2.0 * pi, segs=40, closed=True)

# 2. Iconic prominent square beige concrete fire-riser clamp block at 12 o'clock (+Z, 10.jpg!)
# Projects strongly out past the circular parapet rim (z=3.54..4.64, top y=1.21 m) so every floor
# reads as a crisp stacked square concrete collar gripping the red vertical fire main pipe!
b.box(0.0, 0.47, 4.09, 0.98, 1.44, 1.10)
# Crisp top bevel cap slightly proud of blue mosaic coping (y=1.19..1.23 m) & pipe clamp bracket
b.box(0.0, 1.21, 4.08, 1.02, 0.06, 1.14)
b.box(0.0, 0.56, 3.51, 0.24, 0.14, 0.12)

b.export("LaiTakAtriumRing", "lttAtriumRing", bevel=0.0, split_angle=0.58)
