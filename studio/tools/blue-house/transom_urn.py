"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/blue-house/transom_urn.py -- src/landmarks/blue-house/close/transom-urn.js
Sculpted classical Cantonese stone/plaster carved baluster urn (花瓶托座) set inside the left & right
transom windows flanking the Wah To Hospital entrance on No. 72 Stone Nullah Lane.
Evidence: HK WC 灣仔 Wan Chai 石水渠街 Stone Nullah Street 華陀醫院 blue house clinic January 2021 SS2 18.jpg
Local coords: centered on urn axis (u=0, d=0), y from sill base (0) to lintel capital (0.58 m).
"""
import sys
sys.dont_write_bytecode = True

from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import Builder

b = Builder()

# Moulded square plinth base & stepped Corinthian-inspired abacus cap
b.box(0.0, 0.032, 0.0, 0.34, 0.064, 0.18)
b.box(0.0, 0.078, 0.0, 0.28, 0.030, 0.16)
b.box(0.0, 0.548, 0.0, 0.36, 0.064, 0.18)
b.box(0.0, 0.500, 0.0, 0.30, 0.034, 0.16)

# Lathe-turned bulbous Cantonese classical urn / vase baluster profile (y, radius)
urn_profile = [
    (0.090, 0.112),   # base torus foot
    (0.118, 0.125),   # lower torus bulge
    (0.145, 0.095),   # scotia waist
    (0.180, 0.072),   # narrow stem neck
    (0.225, 0.092),   # lower belly flare
    (0.275, 0.128),   # widest carved urn belly
    (0.320, 0.122),   # upper shoulder
    (0.358, 0.090),   # upper necking
    (0.388, 0.082),   # astragal ring below capital
    (0.410, 0.104),   # astragal collar
    (0.445, 0.122),   # flared lotus bell capital
    (0.484, 0.142),   # capital rim meeting abacus
]
b.lathe(urn_profile, u0=0.0, d0=0.0, segs=18)

# Sculpted shallow vertical fluting ribs on the upper bell (8 flutes around perimeter)
from math import cos, sin, pi
for i in range(8):
    a = 2 * pi * i / 8
    ca, sa = cos(a), sin(a)
    b.tube_path([
        (0.092 * ca, 0.23, 0.092 * sa),
        (0.130 * ca, 0.28, 0.130 * sa),
        (0.100 * ca, 0.35, 0.100 * sa),
    ], 0.011, segs=5, closed=False)

b.export("BlueHouseTransomUrn", "blueHouseTransomUrn", bevel=0.0, split_angle=0.55)
