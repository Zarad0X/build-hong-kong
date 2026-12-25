"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ymt-theatre/sconce_lamp.py -- src/landmarks/ymt-theatre/close/sconce-lamp.js
Sculpted vintage gooseneck wall sconce lamp mounted on Yau Ma Tei Theatre Reclamation St pilasters
(photos 04_HK_YaumatiTheatre_2012.JPG, 13_..._2023.jpg, 15_..._June_2024.jpg).
Local coords: (0,0,0) at wall backplate center; +Z (+d) projects outward from pilaster face.
"""
import sys

sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from moulding import Builder

b = Builder()

# 1. Moulded circular cast wall mounting rosette (d = -0.02 .. +0.05 m)
ros_rows = []
for d, r in ((-0.02, 0.105), (0.018, 0.105), (0.032, 0.085), (0.048, 0.055), (0.055, 0.032)):
    ros_rows.append(b.row([(r * cos(2 * pi * i / 14), r * sin(2 * pi * i / 14), d) for i in range(14)]))
b.loft(ros_rows, closed=False, cap_ends=True)

# 2. Gracefully curved S-shape gooseneck tubular bracket arm projecting +0.58 m outward
arm_pts = [
    (0.0, 0.00, 0.03),
    (0.0, 0.03, 0.10),
    (0.0, 0.12, 0.18),
    (0.0, 0.24, 0.28),
    (0.0, 0.32, 0.39),
    (0.0, 0.33, 0.50),
    (0.0, 0.27, 0.57),
    (0.0, 0.16, 0.59),
    (0.0, 0.05, 0.59),
]
b.tube_path(arm_pts, 0.022, segs=10, cap_ends=True)

# 3. Turned socket neck & flared heritage bell enamel lamp shade centered at (0, y, 0.59)
shade_profile = [
    (0.07, 0.036),  # top threaded collar
    (0.03, 0.052),  # socket housing
    (-0.02, 0.058), # shade neck
    (-0.05, 0.095), # upper bell shoulder
    (-0.10, 0.155), # mid flared bell
    (-0.16, 0.205), # lower wide skirt
    (-0.18, 0.218), # rolled outer rim
    (-0.19, 0.208), # rim underside lip
    (-0.15, 0.175), # inner reflector skirt
    (-0.06, 0.070), # inner reflector cone
]
b.lathe(shade_profile, u0=0.0, d0=0.59, segs=18)

# 4. Warm lamp diffuser bulb nestled inside the shade mouth
bulb_profile = [
    (-0.08, 0.035),
    (-0.12, 0.062),
    (-0.16, 0.068),
    (-0.20, 0.052),
    (-0.22, 0.018),
]
b.lathe(bulb_profile, u0=0.0, d0=0.59, segs=12)

b.export("YmtSconceLamp", "ymtSconceLamp", bevel=0.0, split_angle=0.58)
