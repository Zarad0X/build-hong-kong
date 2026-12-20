"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/lkf/lamp.py -- src/landmarks/lkf/close/lamp.js
Lan Kwai Fong ornate Victorian-style black cast-iron streetlamp with scrolled bracket & heritage globe hood.
Evidenced by 01_dec2023_01.jpg, 02_dec2023_02.jpg, 12_feb2023_ct01.jpg, 24_ct_night_street.jpg, 41_lkf_night_classic.jpg.
Local coords: origin at base on pavement (0,0,0), pole height 4.45 m, bracket reaches +Z by 0.68 m.
"""
from math import cos, sin, pi
from pathlib import Path
import sys
import bpy

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
from meshkit import MeshKit

k = MeshKit()

# 1. Fluted cast-iron Victorian pedestal + tapered pole shaft (0 .. 4.35 m)
pole_profile = [
    (0.00, 0.205),
    (0.06, 0.205),
    (0.11, 0.175),
    (0.16, 0.185),
    (0.22, 0.155),
    (0.45, 0.135),
    (0.72, 0.122),
    (0.82, 0.145),
    (0.88, 0.152),
    (0.94, 0.130),
    (1.00, 0.102),
    (1.06, 0.112),
    (1.12, 0.088),
    (2.40, 0.072),
    (3.60, 0.058),
    (3.85, 0.072),
    (3.92, 0.056),
    (4.22, 0.052),
    (4.28, 0.075),
    (4.36, 0.044),
    (4.46, 0.018),
    (4.52, 0.004),
]
k.lathe(pole_profile, u0=0.0, d0=0.0, segs=16, flute_amp=0.045, flute_n=8)

# Crossbar banner mounting arms (seen in 12_feb2023_ct01.jpg & 26_street_sign.jpg)
for y_bar in (2.55, 3.48):
    k.tube_path([(-0.34, y_bar, 0.0), (0.34, y_bar, 0.0)], 0.016, segs=8)
    for sx in (-0.34, 0.34):
        k.lathe([(y_bar - 0.025, 0.006), (y_bar, 0.028), (y_bar + 0.025, 0.006)], u0=sx, d0=0.0, segs=8)

# 2. Swept curved gooseneck bracket arm reaching outward (+Z) to the lantern
arm_pts = [
    (0.0, 3.88, 0.04),
    (0.0, 4.02, 0.18),
    (0.0, 4.18, 0.36),
    (0.0, 4.24, 0.54),
    (0.0, 4.19, 0.67),
    (0.0, 4.06, 0.72),
]
k.tube_path(arm_pts, [0.030, 0.026, 0.024, 0.022, 0.022, 0.024], segs=10)

# Decorative forged-iron C-scroll brace under the gooseneck arm
scroll_pts = [
    (0.0, 3.42, 0.06),
    (0.0, 3.58, 0.17),
    (0.0, 3.74, 0.25),
    (0.0, 3.89, 0.21),
    (0.0, 3.96, 0.34),
    (0.0, 4.14, 0.48),
]
k.tube_path(scroll_pts, 0.015, segs=8)

# Small decorative inner spiral ring
ring_pts = [
    (0.0, 3.76 + 0.075 * sin(2 * pi * i / 12), 0.18 + 0.075 * cos(2 * pi * i / 12))
    for i in range(13)
]
k.tube_path(ring_pts, 0.011, segs=6, cap_ends=False)

# 3. Stepped heritage dome lamp hood + top finial at lantern position (0, 3.98, 0.72)
#    (The glowing amber globe sits directly beneath y=3.86..3.52 inside Three.js so it can emit warm light!)
hood_profile = [
    (3.84, 0.245),   # wide overhanging drip rim
    (3.87, 0.255),   # rolled edge bead
    (3.91, 0.225),   # lower dome curve
    (3.97, 0.172),   # mid dome
    (4.02, 0.115),   # upper stepped collar
    (4.06, 0.075),   # neck ring
    (4.11, 0.048),   # crown socket
    (4.18, 0.028),   # finial stem
    (4.24, 0.036),   # finial orb
    (4.30, 0.005),   # tip
]
k.lathe(hood_profile, u0=0.0, d0=0.72, segs=18)

# Bottom retaining collar ring below the hood (frame around top of glass globe)
collar_profile = [
    (3.79, 0.155),
    (3.84, 0.175),
]
k.lathe(collar_profile, u0=0.0, d0=0.72, segs=16)

k.export("LkfLamp", "lkfLamp", bevel=0.0, split_angle=0.65)
