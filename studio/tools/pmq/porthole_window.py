"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/pmq/porthole_window.py -- src/landmarks/pmq/close/porthole-window.js
Iconic 1951 Streamline Moderne circular teal-green framed louvered porthole window mounted in
vertical stacks on all four inner corner stair towers of PMQ's Staunton and Hollywood Blocks.
Ref: Glass_ceiling.jpg, HK_SW_Aberdeen_Street_PMQ_name_sign_n_tree_May_2022_Px3_01.jpg, aerial 2009.
Local coords: centered at (0, 0, 0) on the wall face, projects outward to +d = 0.09 m, recessed to -d = 0.16 m,
outer diameter 0.92 m (radius 0.46 m).
"""
import sys

sys.dont_write_bytecode = True

from math import sqrt
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from craft import Craft

c = Craft()

R_OUT = 0.46
R_MID = 0.40
R_IN = 0.36

# 1. Deep stepped moulded circular outer surround proud of wall face
c.ring_d(0.0, 0.0, R_MID, R_OUT, -0.04, 0.06, segs=28)
# Chamfered inner lip projecting slightly further
c.ring_d(0.0, 0.0, R_IN, R_MID + 0.01, -0.14, 0.09, segs=28)

# 2. Inner cylindrical backing collar sealing into wall opening
c.ring_d(0.0, 0.0, R_IN - 0.025, R_IN, -0.18, 0.03, segs=24)

# 3. Slanted horizontal louvered ventilation blades clipped cleanly inside the circular aperture
N_SLATS = 9
for i in range(N_SLATS):
    y_slat = -0.30 + 0.60 * i / (N_SLATS - 1)
    chord_half = sqrt(max(0.01, (R_IN - 0.015) ** 2 - y_slat * y_slat))
    # Tilted louver blade (downward-outward rain shedding profile)
    poly_blade = [
        (-chord_half, y_slat + 0.022),
        (chord_half, y_slat + 0.022),
        (chord_half, y_slat + 0.008),
        (-chord_half, y_slat + 0.008),
    ]
    # Extrude sloped louver from recessed inner edge to forward drip edge
    r0 = c.row([
        (-chord_half, y_slat + 0.024, -0.09),
        (chord_half, y_slat + 0.024, -0.09),
        (chord_half, y_slat + 0.010, -0.09),
        (-chord_half, y_slat + 0.010, -0.09),
    ])
    r1 = c.row([
        (-chord_half, y_slat - 0.014, 0.02),
        (chord_half, y_slat - 0.014, 0.02),
        (chord_half, y_slat - 0.028, 0.02),
        (-chord_half, y_slat - 0.028, 0.02),
    ])
    c.loft([r0, r1], closed=False, cap_ends=True)

# 4. Central vertical louver stiffener bar
c.box(0.0, 0.0, -0.035, 0.024, 2.0 * (R_IN - 0.01), 0.06)

c.export("PortholeWindow", "pmqPortholeWindow", bevel=0.0, split_angle=0.58)
