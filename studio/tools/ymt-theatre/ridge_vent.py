"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ymt-theatre/ridge_vent.py -- src/landmarks/ymt-theatre/close/ridge-vent.js
Sculpted 1930 Yau Ma Tei Theatre rooftop circular ridge ventilator cowl with conical rain hat
(photos 04_HK_YaumatiTheatre_2012.JPG, 08_Yau_Ma_Tei_Theatre_2017.jpg, 15_..._June_2024.jpg).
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

# 1. Square saddle skirt straddling the pitched roof ridge (zero gaps at base)
# Build vertical extrusion from ridge-hugging bottom curve up to flat square collar at y = 0.16
S = 0.56
ring_bot = []
ring_top = []
# Perimeter of square around (0, 0) in (u, d) plane with 16 points so it bends cleanly over ridge u=0
perim = [
    (-S, -S), (0.0, -S), (S, -S),
    (S, 0.0), (S, S), (0.0, S),
    (-S, S), (-S, 0.0),
]
for u, d in perim:
    y_roof = -abs(u) * PITCH - 0.06  # embed 6 cm into roof slope for watertight seating
    ring_bot.append((u, y_roof, d))
    ring_top.append((u * 0.90, 0.16, d * 0.90))
b.loft([b.row(ring_bot), b.row(ring_top)], closed=False, cap_ends=True)

# 2. Circular base collar, louvered throat drum, and flanged upper ring (y = 0.15 .. 0.56 m)
drum_profile = [
    (0.15, 0.50),
    (0.19, 0.52),
    (0.22, 0.45),
    (0.26, 0.48),  # louver rib 1
    (0.29, 0.44),
    (0.34, 0.48),  # louver rib 2
    (0.37, 0.44),
    (0.42, 0.48),  # louver rib 3
    (0.45, 0.44),
    (0.50, 0.49),
    (0.54, 0.42),
]
b.lathe(drum_profile, segs=22)

# 3. Four vertical ventilator hood support struts connecting throat drum to conical rain hat
for k in range(4):
    ang = pi / 4 + k * pi / 2
    u0, d0 = 0.45 * cos(ang), 0.45 * sin(ang)
    b.box(u0, 0.55, d0, 0.055, 0.16, 0.055)

# 4. Wide curved conical rain cowl hood with rolled drip rim & finial cap (y = 0.51 .. 1.08 m)
hat_profile = [
    (0.55, 0.40),  # underside inner throat
    (0.51, 0.80),  # underside flare
    (0.51, 0.86),  # rolled drip edge bottom
    (0.55, 0.87),  # rolled drip edge rim
    (0.60, 0.81),  # outer lower flare
    (0.71, 0.58),  # mid conical slope (gentle concave ogee sweep)
    (0.84, 0.32),  # upper conical slope
    (0.95, 0.12),  # apex collar
    (0.99, 0.06),  # finial neck
    (1.04, 0.085), # finial bulb
    (1.08, 0.015), # finial point
]
b.lathe(hat_profile, segs=24)

b.export("YmtRidgeVent", "ymtRidgeVent", bevel=0.0, split_angle=0.55)
