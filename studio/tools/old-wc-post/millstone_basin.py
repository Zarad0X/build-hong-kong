"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/old-wc-post/millstone_basin.py -- src/landmarks/old-wc-post/close/millstone-basin.js
Preserved carved circular granite millstone water fountain basin mounted into the dark Chinese green-brick (青磚)
retaining wall in the Old Wan Chai Post Office rear heritage courtyard (2017/2019 Commons photos).
Local coords: centered on millstone axis (u=0, d=0), y=0 at underside of basin, pouring spout projecting along +d.
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import MeshBuilder

b = MeshBuilder()

# 1. Outer hand-carved granite ring trough with recessed annular catch channel
# Revolved cross-section (y, r) from center bottom out, up outer rim, down into water trough, and up inner millstone disc!
segs = 32
R_OUT = 0.42
R_IN_WALL = 0.34
R_DISC = 0.285

# Solid lower basin slab (y=0.0..0.095 m)
b.lathe_y([
    (0.00, 0.005),
    (0.00, R_OUT - 0.015),
    (0.025, R_OUT),
    (0.095, R_OUT),
    (0.095, 0.005),
], segs=segs)

# Outer raised stone rim ring leaving an open U-gap at the front (+d, angles around pi/2) for the pouring spout!
n_rim = 26
# Angle a=0 is +u, a=pi/2 is +d (spout direction!). Leave gap from 0.38*pi to 0.62*pi.
a_start = 0.61 * pi
a_end = 2.39 * pi
rim_rows = []
for i in range(n_rim + 1):
    a = a_start + (a_end - a_start) * i / n_rim
    ca, sa = cos(a), sin(a)
    rim_rows.append(b.row([
        (R_IN_WALL * ca, 0.092, R_IN_WALL * sa),
        (R_OUT * ca, 0.092, R_OUT * sa),
        (R_OUT * ca, 0.185, R_OUT * sa),
        (R_IN_WALL * ca, 0.185, R_IN_WALL * sa),
    ]))
b.loft(rim_rows, closed=False, cap_ends=True)

# 2. Projecting rectangular carved granite pouring spout (+d from d=0.33 to 0.62 m) with open water trough
# Spout floor
b.box(0.0, 0.052, 0.475, 0.24, 0.095, 0.31)
# Left and right thick carved stone spout cheeks
for s in (-1.0, 1.0):
    b.box(s * 0.092, 0.140, 0.475, 0.056, 0.092, 0.31)

# 3. Inner raised circular granite grinding millstone disc with central axle pivot boss
b.lathe_y([
    (0.092, R_DISC),
    (0.188, R_DISC),
    (0.194, R_DISC - 0.012),
    (0.194, 0.035),
    (0.228, 0.028),
    (0.232, 0.004),
], segs=28)

b.export("OWCPMillstoneBasin", "owcpMillstoneBasin", bevel=0.0, split_angle=0.58)
