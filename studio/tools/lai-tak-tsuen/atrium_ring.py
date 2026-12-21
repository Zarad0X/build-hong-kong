"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/lai-tak-tsuen/atrium_ring.py -- src/landmarks/lai-tak-tsuen/close/atrium-ring.js
Sculpted concentric circular atrium ring corridor slab, curved parapet wall with beveled
mosaic coping lip, and 12-o'clock projecting fire-riser pier block for Lai Kit Lau & Tak Chuen Lau.
Verified in File:Lai_Tak_Tsuen.jpg (Eugene Lim interior circular atrium photograph).
Local coords: origin at cylinder center at floor slab top (y=0), R_in=4.44 m, R_corridor=6.04 m.
Fire-riser block sits at angle=0 (+Z) along the cylinder-to-cylinder bridge axis.
"""
import sys

sys.dont_write_bytecode = True

from math import pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from geom import Builder

b = Builder()

# 1. Main circular cantilevered ring corridor slab + upturned curved solid parapet wall (44 segs)
# Profile matches File:Lai_Tak_Tsuen.jpg: clean circular soffit, inner wall, sloped blue-mosaic coping rim
b.sweep_arc([
    (4.46, -0.26),   # inner soffit edge
    (6.06, -0.26),   # corridor outer ceiling meet
    (6.06, 0.00),    # corridor walking deck outer edge
    (4.72, 0.00),    # parapet inner foot
    (4.72, 1.02),    # parapet corridor side
    (4.76, 1.08),    # coping outer overhang
    (4.68, 1.15),    # coping top outer
    (4.46, 1.13),    # coping top inner (slight drainage slope inward)
    (4.40, 1.06),    # coping inner drip lip
    (4.46, 0.99),    # inner face top
], 0.0, 2.0 * pi, segs=44, closed=True)

# 2. Iconic projecting concrete fire-riser pier block at angle=0 (+Z, 12 o'clock spine in Lai_Tak_Tsuen.jpg)
# Bridges the open lightwell rim at every single floor where the red vertical fire main pipe runs!
b.box(0.0, 0.44, 4.30, 0.88, 1.38, 0.68)
# Upper bevel cap & pipe clamp bracket on inner face
b.box(0.0, 1.15, 4.28, 0.92, 0.06, 0.72)
b.box(0.0, 0.56, 3.92, 0.16, 0.12, 0.14)

b.export("LaiTakAtriumRing", "lttAtriumRing", bevel=0.0, split_angle=0.58)
