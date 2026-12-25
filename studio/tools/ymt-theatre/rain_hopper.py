"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ymt-theatre/rain_hopper.py -- src/landmarks/ymt-theatre/close/rain-hopper.js
Sculpted 1895 Red Brick Building Victorian moulded rectangular/trapezoidal cast-iron rainwater hopper head
& pipe socket (19.jpg, 42.jpg, 44.jpg — flat-fronted moulded rectangular box, NOT a smooth conical funnel).
Local coords: (0,0,0) at center of wall backplate; pipe axis at d = +0.12 m, hopper y = -0.26..+0.24 m.
"""
import sys

sys.dont_write_bytecode = True

from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from moulding import Builder

b = Builder()

# 1. Crisp rectangular/trapezoidal Victorian cast-iron hopper body with flat front face & stepped moulded cornice
levels = [
    # (y, half_u, d_back, d_front)
    (-0.26, 0.064, 0.056, 0.184),  # bottom pipe socket lip
    (-0.22, 0.074, 0.046, 0.194),  # socket collar bead
    (-0.18, 0.066, 0.054, 0.186),  # socket neck
    (-0.12, 0.105, 0.015, 0.215),  # crisp angular lower hopper step
    (-0.04, 0.148, 0.000, 0.242),  # main lower box shoulder
    (0.135, 0.156, 0.000, 0.252),  # flat-fronted rectangular/trapezoidal main box
    (0.155, 0.178, 0.000, 0.274),  # stepped moulded cornice fillet
    (0.185, 0.184, 0.000, 0.280),  # crisp upper cornice fascia
    (0.220, 0.200, 0.000, 0.296),  # projecting top rim overhang
    (0.242, 0.192, 0.000, 0.288),  # top bevelled cap lip
]

rows = []
for y, hu, db, df in levels:
    # Sharp crisp cast-iron corners (small 7 mm bevel) so the box reads unmistakably rectangular!
    ch = min(0.007, hu * 0.12)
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

# 2. Crisp recessed rectangular front panel mouldings & horizontal Victorian rib bead
b.box(0.0, 0.055, 0.254, 0.26, 0.135, 0.014)
b.box(0.0, 0.055, 0.264, 0.20, 0.090, 0.010)
b.box(0.0, -0.035, 0.246, 0.31, 0.022, 0.016)  # lower shoulder astragal rib

# 3. Left & right cast-iron wall mounting lug flanges bolting the rectangular box to the brick wall
for s in (-1, 1):
    b.box(s * 0.188, 0.085, 0.014, 0.068, 0.11, 0.028)
    b.box(s * 0.198, 0.085, 0.032, 0.024, 0.024, 0.016)

# 4. Lower pipe collar ring below hopper
b.lathe([
    (-0.34, 0.062),
    (-0.32, 0.078),
    (-0.29, 0.078),
    (-0.27, 0.064),
], u0=0.0, d0=0.12, segs=16)

b.export("YmtRainHopper", "ymtRainHopper", bevel=0.0, split_angle=0.38, stable=True)
