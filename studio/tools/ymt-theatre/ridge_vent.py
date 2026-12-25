"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ymt-theatre/ridge_vent.py -- src/landmarks/ymt-theatre/close/ridge-vent.js
Sculpted 1930 Yau Ma Tei Theatre rooftop circular ridge ventilator cowl with sturdy wide
louvered cylinder drum and conical rain hat
(photos HK_YaumatiTheatre_2012.JPG, Yau_Ma_Tei_Theatre_2017.jpg, Yaumati_Theatre_night_June_2024_R12S_03.jpg).
Local coords: (0,0,0) at roof ridge line; ridge runs along Z, roof slopes down in +-X at 26 deg.
"""
import sys

sys.dont_write_bytecode = True

from math import tan, radians, cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from moulding import Builder

b = Builder()

PITCH = tan(radians(26.0))

# 1. Wide square saddle skirt straddling the pitched roof ridge (zero gaps at base)
S = 0.68
ring_bot = []
ring_top = []
perim = [
    (-S, -S), (0.0, -S), (S, -S),
    (S, 0.0), (S, S), (0.0, S),
    (-S, S), (-S, 0.0),
]
for u, d in perim:
    y_roof = -abs(u) * PITCH - 0.06  # embed 6 cm into roof slope for watertight seating
    ring_bot.append((u, y_roof, d))
    ring_top.append((u * 0.92, 0.17, d * 0.92))
b.loft([b.row(ring_bot), b.row(ring_top)], closed=False, cap_ends=True)

# 2. Thickened circular base collar, louvered cylindrical drum shaft, and upper collar (y = 0.16 .. 0.62 m)
drum_profile = [
    (0.16, 0.64),
    (0.20, 0.66),
    (0.23, 0.58),
    (0.27, 0.63),  # louver rib 1
    (0.31, 0.57),
    (0.36, 0.63),  # louver rib 2
    (0.40, 0.57),
    (0.45, 0.63),  # louver rib 3
    (0.49, 0.57),
    (0.54, 0.63),  # louver rib 4
    (0.58, 0.56),
    (0.62, 0.59),
]
b.lathe(drum_profile, segs=24)

# 3. Four vertical ventilator hood support struts connecting thickened drum to conical rain hat
for k in range(4):
    ang = pi / 4 + k * pi / 2
    u0, d0 = 0.57 * cos(ang), 0.57 * sin(ang)
    b.box(u0, 0.62, d0, 0.065, 0.16, 0.065)

# 4. Wide curved conical rain cowl hood with rolled drip rim & finial cap (y = 0.56 .. 1.12 m)
hat_profile = [
    (0.61, 0.52),  # underside inner throat
    (0.56, 0.84),  # underside flare
    (0.56, 0.90),  # rolled drip edge bottom
    (0.60, 0.91),  # rolled drip edge rim
    (0.65, 0.85),  # outer lower flare
    (0.76, 0.62),  # mid conical slope
    (0.88, 0.35),  # upper conical slope
    (0.99, 0.13),  # apex collar
    (1.03, 0.065), # finial neck
    (1.08, 0.090), # finial bulb
    (1.12, 0.015), # finial point
]
b.lathe(hat_profile, segs=24)

b.export("YmtRidgeVent", "ymtRidgeVent", bevel=0.0, split_angle=0.55)
