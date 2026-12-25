"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/cape-daguilar/lantern.py -- src/landmarks/cape-daguilar/close/lantern.js
1975 Cape D'Aguilar Lighthouse (HK-158) automated Marine Department cylindrical dioptric
Fresnel lantern housing: leveled steel mounting flange with spacer feet, base drum,
11 SLIM delicate white horizontal protective guard rings (leaving ~85% clear glazing!),
4 slender vertical ribs, and shallow domed weather cap.
Calibrated directly to AMO DM080_5 (17.jpg).
Origin at base center of lantern mounting plate (sits atop cylindrical white roof pedestal).
"""
import sys

sys.dont_write_bytecode = True

from math import cos, pi, sin
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from geo_util import MeshKit

kit = MeshKit()

# 1. Stepped circular mounting flange + lower solid white cylindrical lantern drum (y = 0.00..0.245 m)
#    Verified from AMO DM080_5 (17.jpg): thin base plate on low leveling pads + bolted ring collar!
base_profile = [
    (0.000, 0.320),  # lower pedestal mounting flange plate
    (0.014, 0.320),
    (0.018, 0.280),  # narrow recess between double flanges (clearly visible in 17.jpg!)
    (0.042, 0.280),
    (0.046, 0.322),  # upper bolted flange rim
    (0.062, 0.322),
    (0.066, 0.264),  # main lower solid white cylindrical housing drum
    (0.228, 0.264),
    (0.238, 0.274),  # slim lower glazing sill lip
    (0.248, 0.252),  # inner optical sill
    (0.248, 0.210),
]
kit.lathe(base_profile, segs=36, cap_bot=True, cap_top=True)

# 4 low leveling mounting tabs under the base flange (visible in 17.jpg)
for k in range(4):
    ang = k * pi * 0.5 + pi * 0.25
    bx, bz = 0.300 * sin(ang), 0.300 * cos(ang)
    kit.box(bx, 0.028, bz, 0.055, 0.056, 0.055)

# 2. Eleven SLIM delicate horizontal white protective guard rings around the clear Fresnel glass drum
#    Calibrated to 17.jpg: ~8.5 mm thin bands (NOT thick plastic louvers!) so clear prism glass dominates!
for i in range(11):
    yc = 0.288 + i * 0.066
    ring_prof = [
        (yc - 0.0042, 0.256),
        (yc - 0.0042, 0.276),
        (yc + 0.0042, 0.276),
        (yc + 0.0042, 0.256),
        (yc - 0.0042, 0.256),
    ]
    rows = []
    segs = 36
    for s in range(segs):
        a = 2.0 * pi * s / segs
        ca, sa = cos(a), sin(a)
        rows.append(kit.row([(r * sa, y, r * ca) for y, r in ring_prof[:-1]]))
    kit.loft(rows, closed=True, cap_ends=False)

# 3. Four SLENDER vertical glazing ribs connecting base collar to top cap (13 mm wide, slim as in 17.jpg!)
for k in range(4):
    ang = k * pi * 0.5 + pi * 0.25
    ca, sa = cos(ang), sin(ang)
    r_in, r_out = 0.254, 0.279
    hw = 0.0075
    tx, tz = ca * hw, -sa * hw
    r0 = kit.row(
        [
            (r_in * sa - tx, 0.232, r_in * ca - tz),
            (r_out * sa - tx, 0.232, r_out * ca - tz),
            (r_out * sa + tx, 0.232, r_out * ca + tz),
            (r_in * sa + tx, 0.232, r_in * ca + tz),
        ]
    )
    r1 = kit.row(
        [
            (r_in * sa - tx, 0.992, r_in * ca - tz),
            (r_out * sa - tx, 0.992, r_out * ca - tz),
            (r_out * sa + tx, 0.992, r_out * ca + tz),
            (r_in * sa + tx, 0.992, r_in * ca + tz),
        ]
    )
    kit.loft([r0, r1], closed=False, cap_ends=True)

# 4. Crisp shallow domed white weather cap crowning the lantern drum (y = 0.985..1.045 m)
cap_profile = [
    (0.985, 0.248),
    (0.990, 0.280),
    (1.012, 0.281),
    (1.026, 0.264),
    (1.038, 0.195),
    (1.044, 0.095),
    (1.046, 0.012),
]
kit.lathe(cap_profile, segs=36, cap_bot=True, cap_top=True)

kit.export("CapeDaguilarLantern", "cdLantern", bevel=0.0, split_angle=0.60)
