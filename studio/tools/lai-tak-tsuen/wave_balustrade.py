"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/lai-tak-tsuen/wave_balustrade.py -- src/landmarks/lai-tak-tsuen/close/wave-balustrade.js
Sculpted 4.6 m bay of the iconic mint-green swooping curved-wave metal pedestrian railing
along the Lai Tak Plaza (勵德坊) elevated retail promenade & stairways.
Verified in File:HK_Tai_Hang_Lai_Tak_Tsuen_Road_Crosswalk.JPG & Oct-2014_mall_lobby.jpg.
Local coords: origin at bottom-center of railing panel (x=-2.30..+2.30 m, y=0..1.12 m, z=0).
"""
import sys

sys.dont_write_bytecode = True

from math import cos, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from geom import Builder

b = Builder()

W = 4.60
HW = W * 0.5
H = 1.12

# 1. Perimeter square-tube frame (end posts, center divider post, twin top & bottom rails)
for px in (-HW, 0.0, HW):
    b.box(px, H * 0.5, 0.0, 0.075, H, 0.075)
b.box(0.0, H - 0.035, 0.0, W + 0.04, 0.070, 0.085)  # top handrail
b.box(0.0, H - 0.17, 0.0, W, 0.045, 0.055)           # upper sub-rail
b.box(0.0, 0.08, 0.0, W, 0.055, 0.060)               # bottom rail

# 2. Two symmetric curved-wave bays (left half -HW..0, right half 0..+HW)
# Each half has a graceful swooping catenary-like curved ribbon + vertical harp bars (20_mall_lobby.jpg!)
for side in (-1.0, 1.0):
    x_start = 0.05 if side > 0 else -HW + 0.05
    x_end = HW - 0.05 if side > 0 else -0.05
    span = x_end - x_start
    # Two nested swooping curved wave bars (upper & lower dip matching 24_crosswalk.jpg)
    for y_edge, y_mid in ((0.90, 0.24), (0.86, 0.42)):
        pts = []
        segs = 10
        for i in range(segs + 1):
            t = i / segs
            xx = x_start + span * t
            # Smooth catenary/cosine dip toward center of sub-bay
            dip = 0.5 * (1.0 - cos(2.0 * pi * t))
            yy = y_edge - (y_edge - y_mid) * dip
            pts.append((xx, yy, 0.0))
        for i in range(segs):
            b.strut(pts[i], pts[i + 1], 0.020, segs=4)
    # 9 crisp vertical inner pickets spanning between bottom rail & upper sub-rail
    for k in range(1, 10):
        xx = x_start + span * (k / 10.0)
        b.box(xx, 0.51, 0.0, 0.022, 0.84, 0.022)

b.export("LaiTakWaveBalustrade", "lttWaveBalustrade", bevel=0.0, split_angle=0.58)
