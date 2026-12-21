"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/murray-house/mh_ionic_column.py -- src/landmarks/murray-house/close/mh-ionic-column.js
1846 monolithic granite 2/F 4-way Scamozzi Ionic volute veranda column for Murray House.
Matches the diagonal four-corner scroll volutes documented in 2025/2026 Murray House photos.
Origin at base of square plinth (0, 0, 0), total height 3.75 m (+Y).
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import MeshBuilder

b = MeshBuilder()

# Moulded square granite plinth (0.00..0.14 m)
b.box(0.0, 0.070, 0.0, 0.60, 0.140, 0.60)

# Revolved Attic base + slender entasis shaft + echinus cushion (0.14..3.58 m)
profile = [
    (0.140, 0.268),
    (0.165, 0.278),
    (0.200, 0.258),
    (0.225, 0.236),
    (0.255, 0.222),
    (0.285, 0.242),
    (0.315, 0.218),
    (0.350, 0.204),
    (0.400, 0.198),
    (1.250, 0.195),
    (2.100, 0.187),
    (2.850, 0.176),
    (3.260, 0.166),
    (3.295, 0.174),
    (3.330, 0.190),  # astragal ring
    (3.360, 0.172),
    (3.410, 0.194),  # echinus lower flare
    (3.465, 0.232),  # ovolo cushion
    (3.525, 0.242),
    (3.575, 0.228),
]
b.lathe_y(profile, 0.0, 0.0, segs=22)

# Four-way diagonal Scamozzi Ionic volute scrolls projecting at 45°, 135°, 225°, 315°
# (so every facade and corner column displays crisp twin curling scrolls from all directions)
def add_corner_volute(angle):
    ca, sa = cos(angle), sin(angle)
    # Tangential vector perpendicular to radial direction
    tu, td = -sa, ca
    # Curved cantilevered scroll arm sweeping outward along radial axis (r = 0.17..0.33 m)
    arm_rows = []
    steps = 10
    for k in range(steps + 1):
        t = k / steps
        rad = 0.16 + 0.17 * t
        yc = 3.555 - 0.085 * (t * t)
        hh = 0.082 * (1.0 - 0.25 * t)
        hw = 0.068 * (1.0 - 0.12 * t)
        ring = []
        for sgn_t, sgn_y in [(-1, -1), (1, -1), (1, 1), (-1, 1)]:
            u = rad * ca + sgn_t * hw * tu
            d = rad * sa + sgn_t * hw * td
            y = yc + sgn_y * hh
            ring.append((u, y, d))
        arm_rows.append(b.row(ring))
    b.loft(arm_rows, closed=False, cap_ends=True)

    # Sculpted curled cylindrical scroll drum at the volute eye (axis perpendicular to radial)
    eye_r = 0.315
    eye_y = 3.455
    drum_rows = []
    drum_segs = 14
    for sgn_w, scale_r in [(-0.086, 0.082), (-0.068, 0.094), (0.0, 0.084), (0.068, 0.094), (0.086, 0.082)]:
        ring = []
        for i in range(drum_segs):
            th = 2.0 * pi * i / drum_segs
            dr = scale_r * cos(th)
            dy = scale_r * sin(th)
            u = (eye_r + dr) * ca + sgn_w * tu
            d = (eye_r + dr) * sa + sgn_w * td
            ring.append((u, eye_y + dy, d))
        drum_rows.append(b.row(ring))
    b.loft(drum_rows, closed=False, cap_ends=True)

    # Raised spiral eye button on both scroll cheeks
    for side in (-1.0, 1.0):
        btn_rows = []
        for off, rr in [(0.086, 0.044), (0.102, 0.030)]:
            ring = []
            for i in range(10):
                th = 2.0 * pi * i / 10
                u = (eye_r + rr * cos(th)) * ca + side * off * tu
                d = (eye_r + rr * cos(th)) * sa + side * off * td
                ring.append((u, eye_y + rr * sin(th), d))
            btn_rows.append(b.row(ring))
        b.loft(btn_rows, closed=False, cap_ends=True)

for idx in range(4):
    add_corner_volute(pi / 4.0 + idx * pi / 2.0)

# Moulded concave-sided square Ionic abacus cap (3.58..3.75 m)
b.box(0.0, 3.635, 0.0, 0.56, 0.080, 0.56)
b.box(0.0, 3.712, 0.0, 0.64, 0.075, 0.64)

b.export("MurrayIonicColumn", "mhIonicColumn", bevel=0.004, split_angle=0.58)
