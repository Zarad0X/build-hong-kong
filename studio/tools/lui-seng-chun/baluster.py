"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/lui-seng-chun/baluster.py -- src/landmarks/lui-seng-chun/close/baluster.js
Sculpted 1931 bottle-shaped (flask-shaped) classical concrete verandah baluster (花瓶式古典欄杆柱).
Evidence: Lui_Seng_Chun_part_2_in_April_2022.jpg, HK_MK...December_2022_Px3_01.jpg,
HK_MK...December_2022_Px3_16.jpg (etched profile on HK Government heritage plaque).
Local coords: centered at (0, 0), height y = 0.00..0.72 m between lower plinth rail and coping rail.
"""
import sys
sys.dont_write_bytecode = True

from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import Builder

b = Builder()

# Square lower plinth base (0..0.065 m)
b.box(0.0, 0.0325, 0.0, 0.128, 0.065, 0.128)
b.box(0.0, 0.075, 0.0, 0.112, 0.022, 0.112)

# Turned classical bottle/flask shaft (y = 0.082..0.640 m) matching 1931 Lui Seng Chun silhouette
profile = [
    (0.082, 0.056),  # lower torus ring
    (0.100, 0.058),
    (0.118, 0.044),  # lower pinched ankle
    (0.145, 0.048),  # rise into flask belly
    (0.185, 0.064),
    (0.235, 0.074),  # widest bulbous belly
    (0.285, 0.072),
    (0.340, 0.061),  # graceful upward taper
    (0.400, 0.048),
    (0.455, 0.038),  # slender neck waist
    (0.495, 0.036),
    (0.525, 0.044),
    (0.548, 0.054),  # crisp astragal neck collar
    (0.568, 0.046),
    (0.595, 0.052),  # flared upper echinus cup
    (0.625, 0.060),
    (0.642, 0.058),
]
b.lathe(profile, u0=0.0, d0=0.0, segs=14)

# Square abacus cap (0.640..0.720 m)
b.box(0.0, 0.654, 0.0, 0.114, 0.026, 0.114)
b.box(0.0, 0.692, 0.0, 0.128, 0.056, 0.128)

b.export("LuiSengChunBaluster", "luiSengChunBaluster", bevel=0.0, split_angle=0.72)
