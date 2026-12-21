"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/flagstaff-house/ionic_column.py -- src/landmarks/flagstaff-house/close/ionic-column.js
Greek Revival Ionic column for the North facade 1/F recessed verandah of Flagstaff House:
Attic circular base, slender entasis shaft, carved echinus cushion, front/back twin spiral
volutes with horizontal bolster rolls, and stepped square abacus.
Local coords: origin at column base center (0, 0, 0), height 3.92 m (+Y), volutes face +/-Z.
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import MeshBuilder

b = MeshBuilder()

# 1. Square base pad + revolved Attic base + slender entasis shaft + echinus (0..3.64 m)
b.box(0.0, 0.055, 0.0, 0.54, 0.11, 0.54)
profile = [
    (0.110, 0.245),
    (0.145, 0.258),  # lower torus
    (0.180, 0.236),
    (0.215, 0.214),  # scotia
    (0.250, 0.236),  # upper torus
    (0.285, 0.210),
    (0.320, 0.194),  # shaft foot
    (1.100, 0.192),  # subtle entasis
    (2.000, 0.184),
    (2.850, 0.174),
    (3.400, 0.165),  # neck
    (3.435, 0.184),  # astragal ring
    (3.465, 0.168),
    (3.520, 0.186),  # echinus swell
    (3.580, 0.228),  # echinus ovolo
    (3.640, 0.246),
]
b.lathe_y(profile, 0.0, 0.0, segs=20)

# 2. Ionic capital cushion block & side bolsters (cylindrical scroll barrels running along +/-Z)
b.box(0.0, 3.685, 0.0, 0.48, 0.14, 0.36)
for sx in (-1.0, 1.0):
    u_center = sx * 0.235
    y_center = 3.655
    # Horizontal bolster barrel oriented along d (+/-Z)
    bolster_prof = [
        (-0.215, 0.118),
        (-0.185, 0.128),
        (-0.120, 0.106),
        (0.000, 0.094),
        (0.120, 0.106),
        (0.185, 0.128),
        (0.215, 0.118),
    ]
    b.lathe_d(bolster_prof, u_center, y_center, segs=16)

    # Raised spiral volute scroll coil on BOTH front (+d) and back (-d) faces of each bolster
    for sd in (-1.0, 1.0):
        spiral_pts = []
        steps = 22
        for k in range(steps + 1):
            t = k / steps
            ang = t * 2.15 * pi
            rad = 0.112 * (1.0 - 0.72 * t)
            su = u_center + sx * rad * cos(ang)
            sy = y_center + rad * sin(ang)
            spiral_pts.append((su, sy))
        sec = [(-0.015, sd * 0.205), (0.015, sd * 0.205), (0.011, sd * 0.238), (-0.011, sd * 0.238)]
        b.sweep_uy(spiral_pts, sec, closed=False)
        # Central volute eye button
        b.lathe_d([(sd * 0.215, 0.028), (sd * 0.244, 0.022)], u_center, y_center, segs=10)

# 3. Moulded upper channel (canalis) linking the twin scrolls & stepped abacus (3.75..3.92 m)
b.box(0.0, 3.785, 0.0, 0.56, 0.075, 0.44)
b.box(0.0, 3.850, 0.0, 0.50, 0.055, 0.50)
b.box(0.0, 3.900, 0.0, 0.56, 0.044, 0.56)

b.export("FlagstaffIonicColumn", "fhIonicColumn", bevel=0.003, split_angle=0.58)
