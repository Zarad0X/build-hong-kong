"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ymt-theatre/rain_hopper.py -- src/landmarks/ymt-theatre/close/rain-hopper.js
Sculpted 1895 Red Brick Building Victorian cast-iron rainwater hopper head & pipe socket
(AAB #185 & photos 22/23/24/26/27).
Local coords: (0,0,0) at center of wall backplate; pipe axis at d = +0.12 m, hopper y = -0.26..+0.24 m.
"""
import sys

sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from moulding import Builder

b = Builder()

# 1. Stepped Victorian cast-iron hopper body lofted from bottom pipe socket up to flared moulded cornice rim
# Cross-section transitions smoothly from octagonal/rectangular tapered funnel to stepped rectangular box.
levels = [
    # (y, half_u, d_back, d_front)
    (-0.26, 0.068, 0.052, 0.188),  # bottom pipe socket lip
    (-0.21, 0.076, 0.044, 0.196),  # socket collar bead
    (-0.18, 0.068, 0.052, 0.188),  # socket neck
    (-0.10, 0.105, 0.020, 0.215),  # tapered funnel lower
    (-0.02, 0.140, 0.000, 0.235),  # ogee shoulder
    (0.14,  0.148, 0.000, 0.242),  # main rectangular hopper box
    (0.165, 0.175, 0.000, 0.272),  # stepped cornice fillet
    (0.215, 0.185, 0.000, 0.282),  # projecting cornice crown
    (0.240, 0.172, 0.000, 0.268),  # top bevelled rim
]

rows = []
for y, hu, db, df in levels:
    # Chamfered rectangular ring (8 verts) for crisp Victorian cast-iron edges
    ch = min(0.022, hu * 0.25)
    ring = [
        (-hu + ch, y, db),
        (hu - ch,  y, db),
        (hu,       y, db + ch),
        (hu,       y, df - ch),
        (hu - ch,  y, df),
        (-hu + ch, y, df),
        (-hu,      y, df - ch),
        (-hu,      y, db + ch),
    ]
    rows.append(b.row(ring))
b.loft(rows, closed=False, cap_ends=True)

# 2. Decorative recessed front panel frame + raised Victorian cast rosette boss on front face
b.box(0.0, 0.06, 0.244, 0.22, 0.12, 0.018)
b.box(0.0, 0.06, 0.256, 0.17, 0.08, 0.012)
# Central cast diamond boss
b.prism([
    (0.0, 0.095),
    (0.042, 0.060),
    (0.0, 0.025),
    (-0.042, 0.060),
], 0.258, 0.274)

# 3. Left & right cast-iron wall mounting ears (lug flanges) bolting hopper to brick wall
for s in (-1, 1):
    b.box(s * 0.185, 0.09, 0.014, 0.065, 0.095, 0.028)
    b.box(s * 0.195, 0.09, 0.032, 0.022, 0.022, 0.016)  # hex bolt head

# 4. Lower decorative flanged pipe collar below hopper
b.lathe([
    (-0.34, 0.062),
    (-0.32, 0.078),
    (-0.29, 0.078),
    (-0.27, 0.064),
], u0=0.0, d0=0.12, segs=16)

b.export("YmtRainHopper", "ymtRainHopper", bevel=0.0, split_angle=0.55)
