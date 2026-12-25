"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/blue-house/huatuo_canopy.py -- src/landmarks/blue-house/close/huatuo-canopy.js
Sculpted emerald-green glazed Chinese barrel-tile (筒瓦) & concave pan-tile (板瓦) hipped canopy
with ornate scalloped floral drip tiles (滴水瓦), circular eave medallions (瓦當), smooth upturned
hip ridges (垂脊) & wrapped side-return drip tiles over the Wah To Hospital (華陀醫院) entrance on
No. 72 Stone Nullah Lane (King Sing Street flank).
Evidence: HK WC 灣仔 Wan Chai 石水渠街 Stone Nullah Street 華陀醫院 blue house clinic January 2021 SS2 18.jpg,
          T-shaped street signs at King Sing Street, Wan Chai in October 2025.jpg
Local coords: u along King Sing St (-2.46..+2.46 m), y up from curved white plaster soffit base (0..0.60 m), d outward (0..0.90 m).
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import Builder

b = Builder()

# Compact authentic hipped canopy geometry (4.84 m eave width, 3.88 m ridge, 0.84 m projection).
# Mounted at yCanopy = 3.38 m so ridge beam top sits at y = 3.96 m — cleanly 0.24 m BELOW
# the y = 4.26 m King Sing St white string course (01.jpg, 51.jpg & 52.jpg)!
W_EAVE = 3.05
W_RIDGE = 2.54
D_BACK = 0.02
D_EAVE = 0.84
Y_EAVE = 0.14
Y_RIDGE = 0.54


def add_scalloped_drip(u_c, y_top, d_front, half_w=0.095, drop=0.095, thickness=0.026):
    """Crisp 9-point scalloped lotus-leaf green glazed drip tile (滴水瓦) with raised embossed floral boss."""
    poly = [
        (u_c - half_w, y_top),
        (u_c + half_w, y_top),
        (u_c + half_w * 0.92, y_top - drop * 0.34),
        (u_c + half_w * 0.62, y_top - drop * 0.68),
        (u_c + half_w * 0.28, y_top - drop * 0.82),
        (u_c, y_top - drop),
        (u_c - half_w * 0.28, y_top - drop * 0.82),
        (u_c - half_w * 0.62, y_top - drop * 0.68),
        (u_c - half_w * 0.92, y_top - drop * 0.34),
    ]
    b.prism_d(poly, d_front - thickness, d_front)
    # Raised inner decorative trefoil relief ridge on front face (clearly visible in 51.jpg!)
    relief = [
        (u_c - half_w * 0.56, y_top - drop * 0.14),
        (u_c + half_w * 0.56, y_top - drop * 0.14),
        (u_c + half_w * 0.34, y_top - drop * 0.52),
        (u_c, y_top - drop * 0.72),
        (u_c - half_w * 0.34, y_top - drop * 0.52),
    ]
    b.prism_d(relief, d_front - 0.002, d_front + 0.014)


def add_wadang(u_c, y_c, d_c, rad=0.054):
    """Smooth 12-sided circular eave-end tile medallion (瓦當) with raised rim & inner floral boss."""
    segs = 12
    r0 = b.row([(u_c + rad * cos(2 * pi * j / segs), y_c + rad * sin(2 * pi * j / segs), d_c - 0.036) for j in range(segs)])
    r1 = b.row([(u_c + rad * 1.04 * cos(2 * pi * j / segs), y_c + rad * 1.04 * sin(2 * pi * j / segs), d_c + 0.012) for j in range(segs)])
    r2 = b.row([(u_c + rad * 0.72 * cos(2 * pi * j / segs), y_c + rad * 0.72 * sin(2 * pi * j / segs), d_c + 0.006) for j in range(segs)])
    r3 = b.row([(u_c + rad * 0.44 * cos(2 * pi * j / segs), y_c + rad * 0.44 * sin(2 * pi * j / segs), d_c + 0.022) for j in range(segs)])
    b.loft([r0, r1, r2, r3], closed=False, cap_ends=True)


# 1. Thin sloped pan-tile backing deck tucked neatly above the curved white plaster soffit
r_back = b.row([
    (-W_RIDGE, Y_RIDGE - 0.045, D_BACK),
    (W_RIDGE, Y_RIDGE - 0.045, D_BACK),
    (W_RIDGE, Y_RIDGE - 0.005, D_BACK),
    (-W_RIDGE, Y_RIDGE - 0.005, D_BACK),
])
r_mid = b.row([
    (-(W_RIDGE + W_EAVE) * 0.5, (Y_RIDGE + Y_EAVE) * 0.5 - 0.068, (D_BACK + D_EAVE) * 0.5),
    ((W_RIDGE + W_EAVE) * 0.5, (Y_RIDGE + Y_EAVE) * 0.5 - 0.068, (D_BACK + D_EAVE) * 0.5),
    ((W_RIDGE + W_EAVE) * 0.5, (Y_RIDGE + Y_EAVE) * 0.5 - 0.026, (D_BACK + D_EAVE) * 0.5),
    (-(W_RIDGE + W_EAVE) * 0.5, (Y_RIDGE + Y_EAVE) * 0.5 - 0.026, (D_BACK + D_EAVE) * 0.5),
])
r_front = b.row([
    (-W_EAVE + 0.02, Y_EAVE - 0.020, D_EAVE - 0.02),
    (W_EAVE - 0.02, Y_EAVE - 0.020, D_EAVE - 0.02),
    (W_EAVE, Y_EAVE + 0.015, D_EAVE),
    (-W_EAVE, Y_EAVE + 0.015, D_EAVE),
])
b.loft([r_back, r_mid, r_front], closed=False, cap_ends=True)

# 2. Horizontal main ridge beam (正脊) with smooth gently upturned ends
ridge_pts = []
for i in range(17):
    t = -1.0 + 2.0 * i / 16
    u = t * (W_RIDGE + 0.04)
    kick = 0.028 * (t ** 4)
    ridge_pts.append((u, Y_RIDGE + 0.036 + kick, D_BACK + 0.08))
b.tube_path(ridge_pts, 0.044, segs=10, closed=False)
b.box(0.0, Y_RIDGE + 0.004, D_BACK + 0.08, W_RIDGE * 2.02, 0.056, 0.085)

# 3. 19 smooth bamboo-jointed cylindrical green barrel tiles (筒瓦), concave pan valleys (板瓦),
#    circular floral eave medallions (瓦當) & ornate scalloped lotus drip tiles (滴水瓦)
N_TILES = 21
for idx in range(N_TILES):
    frac = idx / (N_TILES - 1)
    u_top = -W_RIDGE + 2.0 * W_RIDGE * frac
    u_bot = -W_EAVE + 2.0 * W_EAVE * frac
    pts = []
    radii = []
    for k in range(13):
        s = k / 12.0
        u = u_top + (u_bot - u_top) * s
        d = D_BACK + 0.08 + (D_EAVE + 0.045 - (D_BACK + 0.08)) * s
        sag = -0.042 * sin(pi * s)
        y = Y_RIDGE + (Y_EAVE - Y_RIDGE) * s + sag + 0.038
        # Subtle traditional segmented bamboo-joint ridges along barrel tile
        r = 0.044 + (0.006 if k % 2 == 1 else 0.0)
        pts.append((u, y, d))
        radii.append(r)
    b.tube_path(pts, radii, segs=10, closed=False)
    add_wadang(u_bot, Y_EAVE + 0.030, D_EAVE + 0.050, rad=0.052)

    # Ornate scalloped drip tile hanging cleanly over the curved white plaster soffit edge!
    if idx < N_TILES - 1:
        u_next = -W_EAVE + 2.0 * W_EAVE * ((idx + 1) / (N_TILES - 1))
        u_mid = (u_bot + u_next) * 0.5
        half_w = min(0.115, (u_next - u_bot) * 0.44)
        add_scalloped_drip(u_mid, Y_EAVE + 0.012, D_EAVE + 0.044, half_w=half_w, drop=0.098, thickness=0.028)

# 4. Left & right smooth upturned hip ridges (垂脊) + wrapped side-return barrel tiles & side drip tiles (51.jpg!)
for side in (-1.0, 1.0):
    hip_pts = []
    hip_r = []
    for k in range(14):
        s = k / 13.0
        u = side * (W_RIDGE + (W_EAVE + 0.065 - W_RIDGE) * s)
        d = D_BACK + 0.08 + (D_EAVE + 0.055 - (D_BACK + 0.08)) * s
        sag = -0.030 * sin(pi * s) + 0.036 * (s ** 3)
        y = Y_RIDGE + 0.032 + (Y_EAVE - Y_RIDGE + 0.012) * s + sag
        hip_pts.append((u, y, d))
        hip_r.append(0.048 - 0.008 * s + 0.012 * (s ** 4))
    b.tube_path(hip_pts, hip_r, segs=10, closed=False)
    # Upturned curved lotus corner cap medallion at end of hip ridge
    add_wadang(side * (W_EAVE + 0.068), Y_EAVE + 0.058, D_EAVE + 0.060, rad=0.048)

    # 4 smooth curved side-return barrel tiles wrapping neatly along the flank return (51.jpg right edge!)
    n_side = 4
    for m in range(n_side):
        f = 0.18 + 0.21 * m
        d_s = D_BACK + 0.14 + (D_EAVE - 0.16) * f
        u_in = side * (W_RIDGE + (W_EAVE - W_RIDGE) * f)
        u_out = side * (W_EAVE + 0.015 - 0.14 * (1.0 - f))
        y_top = Y_RIDGE + (Y_EAVE - Y_RIDGE) * f + 0.018
        y_low = Y_EAVE + 0.012
        s_pts = []
        for q in range(7):
            t = q / 6.0
            s_pts.append((
                u_in + (u_out - u_in) * t,
                y_top + (y_low - y_top) * t - 0.014 * sin(pi * t),
                d_s + 0.012 * t,
            ))
        b.tube_path(s_pts, 0.034, segs=9, closed=False)
        # Side-return scalloped vertical drip tile hanging right along the right/left edge of the white soffit (51.jpg!)
        y_dr = Y_EAVE + 0.008
        poly_side = [
            (y_dr, d_s - 0.075),
            (y_dr, d_s + 0.075),
            (y_dr - 0.036, d_s + 0.064),
            (y_dr - 0.068, d_s + 0.032),
            (y_dr - 0.088, d_s),
            (y_dr - 0.068, d_s - 0.032),
            (y_dr - 0.036, d_s - 0.064),
        ]
        u0 = u_out - side * 0.010
        u1 = u_out + side * 0.022
        b.prism_u(poly_side, min(u0, u1), max(u0, u1))

b.export("BlueHouseHuatuoCanopy", "blueHouseHuatuoCanopy", bevel=0.0, split_angle=0.58)
