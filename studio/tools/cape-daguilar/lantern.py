"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/cape-daguilar/lantern.py -- src/landmarks/cape-daguilar/close/lantern.js
1975 Cape D'Aguilar Lighthouse (HK-158) automated Marine Department cylindrical dioptric
Fresnel lantern housing: bolted mounting flange, base drum, 11 horizontal protective glazing
rings, 4 vertical structural ribs, and beveled weather cap.
Origin at base center of lantern mounting flange (sits atop cylindrical white roof pedestal).
"""
import sys

sys.dont_write_bytecode = True

from math import cos, pi, sin
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from geo_util import MeshKit

kit = MeshKit()

# 1. Bolted circular steel mounting base & lower solid white lantern drum (y = 0.00..0.24 m)
#    Verified from AMO DM080_5.jpg (amo_5_lantern.jpg)
base_profile = [
    (0.000, 0.345),  # wide circular base mounting plate
    (0.026, 0.345),
    (0.032, 0.315),  # stepped collar flange
    (0.055, 0.315),
    (0.062, 0.278),  # main lower white cylindrical housing drum
    (0.225, 0.278),
    (0.238, 0.290),  # lower glazing sill ring lip
    (0.252, 0.256),  # inner optical sill
    (0.252, 0.210),
]
kit.lathe(base_profile, segs=36, cap_bot=True, cap_top=True)

# 8 perimeter anchor bolt bosses on the circular mounting flange
for k in range(8):
    ang = 2.0 * pi * k / 8.0 + pi / 8.0
    bx, bz = 0.318 * sin(ang), 0.318 * cos(ang)
    kit.lathe([(0.024, 0.015), (0.048, 0.015), (0.052, 0.011)], u0=bx, d0=bz, segs=6)

# 2. Eleven crisp horizontal protective glazing / guard rings around the Fresnel lens drum
#    Clearly counted in amo_5_lantern.jpg (DM080_5.jpg): 11 horizontal white rings y = 0.29..0.97 m
for i in range(11):
    yc = 0.295 + i * 0.066
    ring_prof = [
        (yc - 0.011, 0.254),
        (yc - 0.011, 0.284),
        (yc - 0.005, 0.289),
        (yc + 0.005, 0.289),
        (yc + 0.011, 0.284),
        (yc + 0.011, 0.254),
        (yc - 0.011, 0.254),
    ]
    rows = []
    segs = 36
    for s in range(segs):
        a = 2.0 * pi * s / segs
        ca, sa = cos(a), sin(a)
        rows.append(kit.row([(r * sa, y, r * ca) for y, r in ring_prof[:-1]]))
    kit.loft(rows, closed=True, cap_ends=False)

# 3. Four vertical structural glazing mullions connecting base collar to top cap
for k in range(4):
    ang = k * pi * 0.5 + pi * 0.25
    ca, sa = cos(ang), sin(ang)
    # Build rotated vertical rib spanning y = 0.23..1.01 m
    r_in, r_out = 0.252, 0.293
    hw = 0.019
    tx, tz = ca * hw, -sa * hw  # tangent offset
    r0 = kit.row(
        [
            (r_in * sa - tx, 0.23, r_in * ca - tz),
            (r_out * sa - tx, 0.23, r_out * ca - tz),
            (r_out * sa + tx, 0.23, r_out * ca + tz),
            (r_in * sa + tx, 0.23, r_in * ca + tz),
        ]
    )
    r1 = kit.row(
        [
            (r_in * sa - tx, 1.01, r_in * ca - tz),
            (r_out * sa - tx, 1.01, r_out * ca - tz),
            (r_out * sa + tx, 1.01, r_out * ca + tz),
            (r_in * sa + tx, 1.01, r_in * ca + tz),
        ]
    )
    kit.loft([r0, r1], closed=False, cap_ends=True)

# 4. Gently domed beveled white weather cap crowning the lantern drum (y = 0.99..1.08 m)
cap_profile = [
    (0.990, 0.252),
    (0.995, 0.296),
    (1.025, 0.298),
    (1.045, 0.282),
    (1.066, 0.215),
    (1.078, 0.110),
    (1.082, 0.012),
]
kit.lathe(cap_profile, segs=36, cap_bot=True, cap_top=True)

kit.export("CapeDaguilarLantern", "cdLantern", bevel=0.0, split_angle=0.58)
