"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/lee-tung-ave/lamp.py -- src/landmarks/lee-tung-ave/close/lamp.js
Lee Tung Avenue 5.2 m heritage gas-style cast-iron streetlamp with octagonal fluted pedestal,
scrolled cross-arms for hanging lanterns/flower baskets, 4-rib lantern cage & flared saucer hood.
Evidenced by 27_cny_2026_06.jpg, 13_lanterns_night_03.jpg, 15_lanterns_benefit.jpg, 02_avenue_201701.jpg.
Local coords: origin at pavement base (0, 0, 0), height 5.20 m, cross-arm spans +/-X by 0.44 m.
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from meshkit import MeshKit

k = MeshKit()

# 1. Stepped octagonal-fluted cast-iron Victorian pedestal (0.00 .. 1.05 m) & tapered fluted shaft (1.05 .. 4.25 m)
pole_profile = [
    (0.00, 0.225),
    (0.08, 0.225),
    (0.14, 0.195),
    (0.20, 0.205),
    (0.28, 0.168),
    (0.62, 0.142),
    (0.76, 0.165),
    (0.84, 0.158),
    (0.92, 0.128),
    (1.02, 0.142),
    (1.10, 0.105),
    (2.35, 0.086),
    (3.60, 0.068),
    (3.76, 0.095),   # decorative lower collar ring
    (3.84, 0.072),
    (4.06, 0.070),
    (4.14, 0.108),   # capital collar beneath lantern cage
    (4.22, 0.092),
    (4.30, 0.064),
]
k.lathe(pole_profile, segs=16, flute_amp=0.052, flute_n=8)

# 2. Forged-iron twin cross-arms (at y=3.92 m, +/-0.44 m along X) with C-scroll braces for lanterns & flower baskets
k.tube_path([(-0.44, 3.92, 0.0), (0.44, 3.92, 0.0)], 0.020, segs=8)
for sx in (-1.0, 1.0):
    # Finial bud at end of crossbar
    k.lathe([(3.89, 0.008), (3.92, 0.036), (3.96, 0.008)], u0=sx * 0.45, d0=0.0, segs=8)
    # Lower scroll brace curling from pole (y=3.52) up to crossbar (x=+/-0.34, y=3.92)
    scroll = [
        (sx * 0.07, 3.52, 0.0),
        (sx * 0.17, 3.60, 0.0),
        (sx * 0.25, 3.74, 0.0),
        (sx * 0.22, 3.84, 0.0),
        (sx * 0.34, 3.91, 0.0),
    ]
    k.tube_path(scroll, 0.015, segs=6)
    # Upper S-scroll crest rising from crossbar to collar (y=4.16)
    crest = [
        (sx * 0.30, 3.93, 0.0),
        (sx * 0.24, 4.04, 0.0),
        (sx * 0.15, 4.08, 0.0),
        (sx * 0.08, 4.16, 0.0),
    ]
    k.tube_path(crest, 0.013, segs=6)

# 3. Four-rib curved Victorian lantern cage rising from y=4.28 to the saucer hood at y=4.82
for i in range(4):
    a = pi / 4 + i * pi / 2
    ca, sa = cos(a), sin(a)
    rib = [
        (0.08 * ca, 4.28, 0.08 * sa),
        (0.16 * ca, 4.44, 0.16 * sa),
        (0.21 * ca, 4.64, 0.21 * sa),
        (0.23 * ca, 4.82, 0.23 * sa),
    ]
    k.tube_path(rib, 0.012, segs=6)

# Mid retaining ring around lantern glass
ring_pts = [(0.195 * cos(2 * pi * i / 16), 4.58, 0.195 * sin(2 * pi * i / 16)) for i in range(17)]
k.tube_path(ring_pts, 0.010, segs=6, cap_ends=False)

# 4. Wide flared heritage saucer hood (y=4.80..4.94, r=0.36 m) + stepped dome cap & finial tip (to 5.20 m)
#    (Glowing warm gas-style glass bulb sits at y=4.34..4.78 in Three.js!)
hood_profile = [
    (4.80, 0.220),
    (4.82, 0.365),   # iconic wide overhanging circular saucer brim
    (4.85, 0.372),   # rolled brim lip
    (4.88, 0.310),
    (4.92, 0.215),
    (4.97, 0.148),
    (5.03, 0.092),
    (5.08, 0.048),
    (5.13, 0.022),
    (5.16, 0.032),   # finial orb
    (5.20, 0.005),   # spire tip
]
k.lathe(hood_profile, segs=20)

k.export("LtaLamp", "ltaLamp", bevel=0.0, split_angle=0.65)
