"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/blue-house/huatuo_canopy.py -- src/landmarks/blue-house/close/huatuo-canopy.js
Sculpted emerald-green glazed Chinese barrel-tile hipped canopy over the Wah To Hospital (華陀醫院)
entrance on No. 72 Stone Nullah Lane (King Sing Street flank).
Evidence: HK WC 灣仔 Wan Chai 石水渠街 Stone Nullah Street 華陀醫院 blue house clinic January 2021 SS2 18.jpg
Local coords: u along King Sing St (-2.46..+2.46 m), y up from canopy soffit (0..0.68 m), d outward (0..0.94 m).
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import Builder

b = Builder()

# Hipped Chinese canopy roof deck dimensions (4.92 m wide at eave, 3.84 m ridge, 0.92 m projection)
W_EAVE = 2.44
W_RIDGE = 1.90
D_BACK = 0.02
D_EAVE = 0.88
Y_SOFFIT = 0.00
Y_EAVE = 0.09
Y_RIDGE = 0.56

# 1. Under-tile sloped roof substrate slab (trapezoidal hipped wedge with crisp eave fascia)
r_back = b.row([
    (-W_RIDGE, Y_SOFFIT, D_BACK),
    (W_RIDGE, Y_SOFFIT, D_BACK),
    (W_RIDGE, Y_RIDGE - 0.02, D_BACK),
    (-W_RIDGE, Y_RIDGE - 0.02, D_BACK),
])
r_front = b.row([
    (-W_EAVE, Y_SOFFIT, D_EAVE - 0.04),
    (W_EAVE, Y_SOFFIT, D_EAVE - 0.04),
    (W_EAVE, Y_EAVE, D_EAVE),
    (-W_EAVE, Y_EAVE, D_EAVE),
])
b.loft([r_back, r_front], closed=False, cap_ends=True)

# 2. Horizontal main ridge beam (正脊) with subtle raised central camber and end upturned kicks
ridge_pts = []
for i in range(15):
    t = -1.0 + 2.0 * i / 14
    u = t * (W_RIDGE + 0.04)
    kick = 0.032 * (t * t * t * t)
    ridge_pts.append((u, Y_RIDGE + 0.038 + kick, D_BACK + 0.075))
b.tube_path(ridge_pts, 0.046, segs=8, closed=False)

# Lower ridge collar strip
b.box(0.0, Y_RIDGE + 0.005, D_BACK + 0.075, W_RIDGE * 2.02, 0.055, 0.09)

# 3. 19 sculpted cylindrical bamboo-jointed Chinese barrel tiles (筒瓦) + scalloped drip eaves (瓦當 & 滴水)
N_TILES = 19
for idx in range(N_TILES):
    frac = idx / (N_TILES - 1)
    u_top = -W_RIDGE + 2.0 * W_RIDGE * frac
    u_bot = -W_EAVE + 2.0 * W_EAVE * frac
    # Slightly fanned barrel rib with 5 segmented bamboo-tile overlaps
    pts = []
    radii = []
    for k in range(11):
        s = k / 10.0
        u = u_top + (u_bot - u_top) * s
        d = D_BACK + 0.08 + (D_EAVE + 0.04 - (D_BACK + 0.08)) * s
        # Concave Chinese roof sag curve (舉折)
        sag = -0.045 * sin(pi * s)
        y = Y_RIDGE + (Y_EAVE - Y_RIDGE) * s + sag + 0.032
        # Subtle tile-step modulation
        r = 0.044 + (0.006 if k % 2 == 1 else 0.0)
        pts.append((u, y, d))
        radii.append(r)
    b.tube_path(pts, radii, segs=7, closed=False)

    # Circular eave-end tile medallion (瓦當) at the front tip of each barrel tile
    u_e = u_bot
    y_e = Y_EAVE + 0.022
    d_e = D_EAVE + 0.052
    ring0 = b.row([
        (u_e + 0.052 * cos(2 * pi * j / 8), y_e + 0.052 * sin(2 * pi * j / 8), d_e - 0.032)
        for j in range(8)
    ])
    ring1 = b.row([
        (u_e + 0.054 * cos(2 * pi * j / 8), y_e + 0.054 * sin(2 * pi * j / 8), d_e + 0.014)
        for j in range(8)
    ])
    b.loft([ring0, ring1], closed=False, cap_ends=True)

    # Triangular glazed drip lip (滴水) suspended between barrel tiles
    if idx < N_TILES - 1:
        u_mid = (u_bot + (-W_EAVE + 2.0 * W_EAVE * ((idx + 1) / (N_TILES - 1)))) / 2
        drip_poly = [
            (u_mid - 0.088, Y_EAVE - 0.005),
            (u_mid + 0.088, Y_EAVE - 0.005),
            (u_mid + 0.050, Y_EAVE - 0.058),
            (u_mid, Y_EAVE - 0.084),
            (u_mid - 0.050, Y_EAVE - 0.058),
        ]
        b.prism_d(drip_poly, D_EAVE - 0.005, D_EAVE + 0.038)

# 4. Left & right sloped hip ridges (垂脊) curving gracefully out to upturned eaves corners
for side in (-1.0, 1.0):
    hip_pts = []
    for k in range(8):
        s = k / 7.0
        u = side * (W_RIDGE + (W_EAVE + 0.08 - W_RIDGE) * s)
        d = D_BACK + 0.08 + (D_EAVE + 0.06 - (D_BACK + 0.08)) * s
        sag = -0.032 * sin(pi * s) + 0.035 * (s ** 3)
        y = Y_RIDGE + 0.035 + (Y_EAVE - Y_RIDGE + 0.01) * s + sag
        hip_pts.append((u, y, d))
    b.tube_path(hip_pts, 0.048, segs=7, closed=False)

    # 3 short side-return hip tiles descending down each flank
    for m in range(3):
        f = 0.25 + 0.28 * m
        d_s = D_BACK + 0.14 + 0.56 * f
        u_in = side * (W_RIDGE + (W_EAVE - W_RIDGE) * f)
        u_out = side * (W_EAVE + 0.04)
        y_top = Y_RIDGE + (Y_EAVE - Y_RIDGE) * f + 0.015
        y_low = Y_EAVE + 0.01
        b.tube_path([
            (u_in, y_top, d_s),
            ((u_in + u_out) * 0.5, (y_top + y_low) * 0.5 - 0.015, d_s + 0.02),
            (u_out, y_low, d_s + 0.03),
        ], 0.036, segs=6, closed=False)

b.export("BlueHouseHuatuoCanopy", "blueHouseHuatuoCanopy", bevel=0.0, split_angle=0.62)
