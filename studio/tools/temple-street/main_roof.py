"""blender -b --factory-startup --python-exit-code 1 -P studio/tools/temple-street/main_roof.py -- src/landmarks/temple-street/close/main-roof.js
Sculpted central jade-green glazed ceramic tile hip roof (中樓綠琉璃筒瓦飛簷頂) of Temple Street Archway (2010).
Proportioned to dated photos 01.jpg & 04.jpg: main eave span ~4.72 m (~2/3 of 7.09 m outer pillar-to-pillar span),
gentle upturned Lingnan corner eaves (飛簷), 17 front/back & 7 side segmented glazed barrel tiles (筒瓦) with
embossed 瓦當 medallions and triangular 滴水 drip tiles, beaded main ridge (正脊), and twin compact openwork
double-scrolled dragon-tail finials (捲尾吻獸) reaching world y = 10.50 m.
Local coords: origin (0,0,0) centered on top of central white plaster eaves soffit (world y = 9.24 m).
"""
import sys

sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from mesh_util import MeshBuilder

b = MeshBuilder()

# Main eave span ~2/3 of 7.09 m outer pillar-to-pillar distance (01.jpg & 04.jpg!)
RX = 1.76     # half ridge length along X
EX = 2.24     # half eave width along X (with +0.07 corner flare -> 4.62 m eave span, ~2/3 of 7.09 m!)
EZ = 0.88     # sleek half eave depth along Z matching thin soffit so sky shines between dougong!
RH = 0.72     # ridge base height above soffit


def roof_pt(s, t, side_z=1.0):
    ridge_lift = 0.025 * (s * s)
    corner = max(0.0, (abs(s) - 0.66) / 0.34) ** 2
    u_ridge = s * RX
    u_eave = s * (EX + 0.07 * corner)
    u = u_ridge + (u_eave - u_ridge) * t
    d = side_z * (EZ + 0.05 * corner) * t
    y_slope = (RH + ridge_lift) * (max(0.0, 1.0 - t) ** 1.44)
    # Gentle authentic Lingnan eave sweep (01.jpg & 04.jpg — subtle corner lift, never high hooks!)
    y_upturn = (0.015 + 0.082 * corner) * (t ** 2.4)
    return (u, y_slope + y_upturn, d)


def hip_end_pt(s, t, side_x=1.0):
    corner = max(0.0, (abs(s) - 0.54) / 0.46) ** 2
    u = side_x * (RX + (EX - RX + 0.07 * corner) * t)
    d = s * (EZ + 0.05 * corner) * t
    y_slope = (RH + 0.025) * (max(0.0, 1.0 - t) ** 1.44)
    y_upturn = (0.015 + 0.082 * corner) * (t ** 2.4)
    return (u, y_slope + y_upturn, d)


def add_slope_shell(eval_fn, side_sign, n_s, n_t, thick=0.052):
    top_grid, bot_grid = [], []
    for i in range(n_s + 1):
        s = -1.0 + 2.0 * i / n_s
        t_row, b_row = [], []
        for j in range(n_t + 1):
            t = j / n_t
            u, y, d = eval_fn(s, t, side_sign)
            t_row.append((u, y, d))
            b_row.append((u, y - thick, d))
        top_grid.append(b.row(t_row))
        bot_grid.append(b.row(b_row))
    for i in range(n_s):
        for j in range(n_t):
            b.faces.append([top_grid[i][j], top_grid[i + 1][j], top_grid[i + 1][j + 1], top_grid[i][j + 1]])
            b.faces.append([bot_grid[i][j], bot_grid[i][j + 1], bot_grid[i + 1][j + 1], bot_grid[i + 1][j]])
    for i in range(n_s):
        b.faces.append([top_grid[i][n_t], top_grid[i + 1][n_t], bot_grid[i + 1][n_t], bot_grid[i][n_t]])


def add_drip_tile_z(mu, my, md, side_z, half_w=0.064, drop_h=0.088):
    """Sculpt a crisp pointed triangular ceramic 滴水 drip tile hanging along the front/back eave."""
    z_in = md + side_z * 0.005
    z_out = md + side_z * 0.034
    pts_in = [
        (mu - half_w, my + 0.004, z_in),
        (mu + half_w, my + 0.004, z_in),
        (mu, my - drop_h, z_in),
    ]
    pts_out = [(u, y, z_out) for u, y, _ in pts_in]
    b.loft([b.row(pts_in), b.row(pts_out)], closed=False, cap_ends=True)


def add_drip_tile_x(mu, my, md, side_x, half_w=0.060, drop_h=0.082):
    """Sculpt a crisp pointed triangular ceramic 滴水 drip tile hanging along the east/west hip eave."""
    x_in = mu + side_x * 0.005
    x_out = mu + side_x * 0.032
    pts_in = [
        (x_in, my + 0.004, md - half_w),
        (x_in, my + 0.004, md + half_w),
        (x_in, my - drop_h, md),
    ]
    pts_out = [(x_out, y, d) for _, y, d in pts_in]
    b.loft([b.row(pts_in), b.row(pts_out)], closed=False, cap_ends=True)


add_slope_shell(roof_pt, 1.0, 18, 6)
add_slope_shell(roof_pt, -1.0, 18, 6)
add_slope_shell(hip_end_pt, 1.0, 8, 6)
add_slope_shell(hip_end_pt, -1.0, 8, 6)

# 2. 17 sculpted segmented cylindrical glazed tile ribs (筒瓦) + embossed 瓦當 + pointed triangular 滴水
n_ribs_fb = 17
for side_z in (1.0, -1.0):
    for k in range(n_ribs_fb):
        s = -0.92 + 1.84 * k / (n_ribs_fb - 1)
        pts = []
        rads = []
        for j in range(7):
            t = 0.04 + 0.96 * j / 6.0
            u, y, d = roof_pt(s, t, side_z)
            step_bump = 0.0055 if (j % 2 == 1 and j < 6) else 0.0
            pts.append((u, y + 0.042 + step_bump * 0.5, d))
            rads.append(0.048 + step_bump)
        b.poly_tube(pts, rads, segs=6, cap=True)
        eu, ey, ed = pts[-1]
        b.tube((eu, ey - 0.006, ed - side_z * 0.012), (eu, ey - 0.010, ed + side_z * 0.042), 0.056, 0.052, segs=7, cap=True)
        if k < n_ribs_fb - 1:
            s_mid = -0.92 + 1.84 * (k + 0.5) / (n_ribs_fb - 1)
            mu, my, md = roof_pt(s_mid, 1.0, side_z)
            add_drip_tile_z(mu, my, md, side_z, half_w=0.068, drop_h=0.088)

# 3. 7 cylindrical tile ribs + 瓦當 + triangular 滴水 on each East & West hipped end slope
n_ribs_ew = 7
for side_x in (1.0, -1.0):
    for k in range(n_ribs_ew):
        s = -0.78 + 1.56 * k / (n_ribs_ew - 1)
        pts = []
        for j in range(6):
            t = 0.08 + 0.92 * j / 5.0
            u, y, d = hip_end_pt(s, t, side_x)
            pts.append((u, y + 0.040, d))
        b.poly_tube(pts, 0.044, segs=6, cap=True)
        eu, ey, ed = pts[-1]
        b.tube((eu - side_x * 0.012, ey - 0.006, ed), (eu + side_x * 0.038, ey - 0.010, ed), 0.052, 0.048, segs=7, cap=True)
        if k < n_ribs_ew - 1:
            s_mid = -0.78 + 1.56 * (k + 0.5) / (n_ribs_ew - 1)
            mu, my, md = hip_end_pt(s_mid, 1.0, side_x)
            add_drip_tile_x(mu, my, md, side_x, half_w=0.060, drop_h=0.080)

# 4. Four hip ridges (垂脊) sweeping outward into compact gentle upturned corner tips (01.jpg & 04.jpg!)
for sx in (-1.0, 1.0):
    for sz in (-1.0, 1.0):
        hip_pts, hip_r = [], []
        for j in range(10):
            t = j / 9.0
            u, y, d = roof_pt(sx, t, sz)
            hip_pts.append((u, y + 0.068, d))
            hip_r.append(0.066 - 0.016 * t)
        u_end, y_end, d_end = hip_pts[-1]
        hip_pts.extend([
            (u_end + sx * 0.055, y_end + 0.020, d_end + sz * 0.03),
            (u_end + sx * 0.085, y_end + 0.065, d_end + sz * 0.045),
            (u_end + sx * 0.070, y_end + 0.095, d_end + sz * 0.038),
        ])
        hip_r.extend([0.042, 0.030, 0.018])
        b.poly_tube(hip_pts, hip_r, segs=7, cap=True)

# 5. Ornamental glazed main ridge beam (正脊) with stepped molding & scalloped tile cresting
ridge_pts = []
for i in range(19):
    s = -1.0 + 2.0 * i / 18.0
    ridge_pts.append((s * RX, RH + 0.055 + 0.03 * (s * s), 0.0))
b.poly_ribbon(ridge_pts, 0.19, 0.15, cap=True)
ridge_top = [(u, y + 0.098, 0.0) for u, y, _ in ridge_pts]
b.poly_ribbon(ridge_top, 0.12, 0.080, cap=True)
for i in range(11):
    s = -0.76 + 1.52 * i / 10.0
    ru = s * RX
    ry = RH + 0.165 + 0.03 * (s * s)
    b.tube((ru, ry, -0.048), (ru, ry, 0.048), 0.040, 0.040, segs=5, cap=True)

# 6. Twin ornate Lingnan openwork curled dragon-tail ridge finials (捲尾正脊吻獸 — matched to 01.jpg!)
for sx in (-1.0, 1.0):
    base_curve = [
        (-0.16, 0.02, 0.078),
        (0.02, 0.05, 0.082),
        (0.18, 0.13, 0.078),
        (0.30, 0.24, 0.072),
        (0.36, 0.37, 0.064),
        (0.31, 0.48, 0.056),
        (0.19, 0.52, 0.050),
        (0.07, 0.47, 0.044),
        (0.02, 0.37, 0.038),
        (0.08, 0.29, 0.034),
        (0.18, 0.31, 0.030),
        (0.19, 0.38, 0.024),
    ]
    finial_pts = [(sx * (RX - 0.08 + du), RH + 0.09 + dy, 0.0) for du, dy, _ in base_curve]
    finial_r = [rad for _, _, rad in base_curve]
    b.poly_tube(finial_pts, finial_r, segs=8, cap=True)

    cx = sx * (RX + 0.06)
    cy = RH + 0.44
    b.tube((cx, cy, -0.064), (cx, cy, 0.064), 0.072, 0.072, segs=10, cap=True)
    b.tube((cx, cy, -0.076), (cx, cy, 0.076), 0.038, 0.038, segs=8, cap=True)

    scroll_in = [
        (sx * (RX - 0.38), RH + 0.15, 0.0),
        (sx * (RX - 0.24), RH + 0.20, 0.0),
        (sx * (RX - 0.12), RH + 0.29, 0.0),
        (sx * (RX - 0.09), RH + 0.38, 0.0),
        (sx * (RX - 0.16), RH + 0.42, 0.0),
        (sx * (RX - 0.21), RH + 0.36, 0.0),
    ]
    b.poly_tube(scroll_in, [0.046, 0.042, 0.038, 0.032, 0.028, 0.020], segs=6, cap=True)

    volutes = [
        [(0.28, 0.17, 0.034), (0.37, 0.22, 0.028), (0.41, 0.31, 0.022), (0.37, 0.36, 0.016)],
        [(0.33, 0.34, 0.032), (0.41, 0.42, 0.026), (0.39, 0.51, 0.020), (0.31, 0.53, 0.016)],
        [(0.22, 0.49, 0.028), (0.22, 0.58, 0.022), (0.14, 0.60, 0.018), (0.09, 0.54, 0.014)],
    ]
    for v_pts in volutes:
        pts3 = [(sx * (RX - 0.08 + du), RH + 0.09 + dy, 0.0) for du, dy, _ in v_pts]
        rads = [r for _, _, r in v_pts]
        b.poly_tube(pts3, rads, segs=5, cap=True)

b.export("TempleStreetMainRoof", "tsMainRoof", bevel=0.0, split_angle=0.68)
