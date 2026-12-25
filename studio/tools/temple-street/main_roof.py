"""blender -b --factory-startup --python-exit-code 1 -P studio/tools/temple-street/main_roof.py -- src/landmarks/temple-street/close/main-roof.js
Sculpted central jade-green glazed ceramic tile hip roof (中樓綠琉璃筒瓦飛簷頂) of Temple Street Archway (2010).
Features concave 4-slope roof deck, 21 front/back & 7 side segmented cylindrical glazed tile ribs (筒瓦) with
embossed rimmed eave medallions (瓦當), scalloped pointed triangular drip tiles (滴水), upturned flying corner
eaves (飛簷翹角), beaded ornamental main ridge (正脊), and twin openwork double-scrolled dragon-tail ridge finials
(捲尾吻獸) with sculpted cloud volutes & pearl medallions reaching +1.28 m above soffit (world y = 10.52 m).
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

RX = 2.02     # half ridge length along X
EX = 2.54     # half eave width along X
EZ = 1.18     # half eave depth along Z
RH = 0.76     # ridge base height above soffit


def roof_pt(s, t, side_z=1.0):
    ridge_lift = 0.05 * (s * s)
    corner = max(0.0, (abs(s) - 0.62) / 0.38) ** 2
    u_ridge = s * RX
    u_eave = s * (EX + 0.16 * corner)
    u = u_ridge + (u_eave - u_ridge) * t
    d = side_z * (EZ + 0.11 * corner) * t
    y_slope = (RH + ridge_lift) * (max(0.0, 1.0 - t) ** 1.48)
    y_upturn = (0.04 + 0.24 * corner) * (t ** 2.6)
    return (u, y_slope + y_upturn, d)


def hip_end_pt(s, t, side_x=1.0):
    corner = max(0.0, (abs(s) - 0.50) / 0.50) ** 2
    u = side_x * (RX + (EX - RX + 0.16 * corner) * t)
    d = s * (EZ + 0.11 * corner) * t
    y_slope = (RH + 0.05) * (max(0.0, 1.0 - t) ** 1.48)
    y_upturn = (0.04 + 0.24 * corner) * (t ** 2.6)
    return (u, y_slope + y_upturn, d)


def add_slope_shell(eval_fn, side_sign, n_s, n_t, thick=0.055):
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


def add_drip_tile_z(mu, my, md, side_z, half_w=0.068, drop_h=0.095):
    """Sculpt a crisp pointed triangular ceramic 滴水 drip tile hanging along the front/back eave."""
    z_in = md + side_z * 0.005
    z_out = md + side_z * 0.036
    pts_in = [
        (mu - half_w, my + 0.004, z_in),
        (mu + half_w, my + 0.004, z_in),
        (mu, my - drop_h, z_in),
    ]
    pts_out = [(u, y, z_out) for u, y, _ in pts_in]
    b.loft([b.row(pts_in), b.row(pts_out)], closed=False, cap_ends=True)


def add_drip_tile_x(mu, my, md, side_x, half_w=0.064, drop_h=0.088):
    """Sculpt a crisp pointed triangular ceramic 滴水 drip tile hanging along the east/west hip eave."""
    x_in = mu + side_x * 0.005
    x_out = mu + side_x * 0.034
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

# 2. 19 sculpted segmented cylindrical glazed tile ribs (筒瓦) + embossed 瓦當 + pointed triangular 滴水!
n_ribs_fb = 19
for side_z in (1.0, -1.0):
    for k in range(n_ribs_fb):
        s = -0.92 + 1.84 * k / (n_ribs_fb - 1)
        pts = []
        rads = []
        for j in range(7):
            t = 0.04 + 0.96 * j / 6.0
            u, y, d = roof_pt(s, t, side_z)
            step_bump = 0.006 if (j % 2 == 1 and j < 6) else 0.0
            pts.append((u, y + 0.044 + step_bump * 0.5, d))
            rads.append(0.050 + step_bump)
        b.poly_tube(pts, rads, segs=6, cap=True)
        # Embossed circular 瓦當 medallion + pointed triangular 滴水 drip tile
        eu, ey, ed = pts[-1]
        b.tube((eu, ey - 0.006, ed - side_z * 0.012), (eu, ey - 0.010, ed + side_z * 0.044), 0.060, 0.056, segs=7, cap=True)
        if k < n_ribs_fb - 1:
            s_mid = -0.92 + 1.84 * (k + 0.5) / (n_ribs_fb - 1)
            mu, my, md = roof_pt(s_mid, 1.0, side_z)
            add_drip_tile_z(mu, my, md, side_z, half_w=0.072, drop_h=0.095)

# 3. 7 cylindrical tile ribs + 瓦當 + triangular 滴水 on each East & West hipped end slope
n_ribs_ew = 7
for side_x in (1.0, -1.0):
    for k in range(n_ribs_ew):
        s = -0.78 + 1.56 * k / (n_ribs_ew - 1)
        pts = []
        for j in range(6):
            t = 0.08 + 0.92 * j / 5.0
            u, y, d = hip_end_pt(s, t, side_x)
            pts.append((u, y + 0.042, d))
        b.poly_tube(pts, 0.046, segs=6, cap=True)
        eu, ey, ed = pts[-1]
        b.tube((eu - side_x * 0.012, ey - 0.006, ed), (eu + side_x * 0.040, ey - 0.010, ed), 0.054, 0.050, segs=7, cap=True)
        if k < n_ribs_ew - 1:
            s_mid = -0.78 + 1.56 * (k + 0.5) / (n_ribs_ew - 1)
            mu, my, md = hip_end_pt(s_mid, 1.0, side_x)
            add_drip_tile_x(mu, my, md, side_x, half_w=0.064, drop_h=0.086)

# 4. Four bold hip ridges (垂脊) sweeping outward and curling gracefully into upturned flying corner horns (飛簷)
for sx in (-1.0, 1.0):
    for sz in (-1.0, 1.0):
        hip_pts, hip_r = [], []
        for j in range(10):
            t = j / 9.0
            u, y, d = roof_pt(sx, t, sz)
            hip_pts.append((u, y + 0.072, d))
            hip_r.append(0.070 - 0.016 * t)
        u_end, y_end, d_end = hip_pts[-1]
        hip_pts.extend([
            (u_end + sx * 0.14, y_end + 0.07, d_end + sz * 0.08),
            (u_end + sx * 0.24, y_end + 0.19, d_end + sz * 0.12),
            (u_end + sx * 0.22, y_end + 0.27, d_end + sz * 0.10),
            (u_end + sx * 0.15, y_end + 0.28, d_end + sz * 0.07),
        ])
        hip_r.extend([0.050, 0.040, 0.030, 0.020])
        b.poly_tube(hip_pts, hip_r, segs=7, cap=True)

# 5. Ornamental glazed main ridge beam (正脊) with stepped molding & scalloped tile cresting!
ridge_pts = []
for i in range(19):
    s = -1.0 + 2.0 * i / 18.0
    ridge_pts.append((s * RX, RH + 0.06 + 0.05 * (s * s), 0.0))
b.poly_ribbon(ridge_pts, 0.20, 0.16, cap=True)
ridge_top = [(u, y + 0.105, 0.0) for u, y, _ in ridge_pts]
b.poly_ribbon(ridge_top, 0.13, 0.085, cap=True)
# Decorative glazed ridge-crest scallops along top of 正脊
for i in range(11):
    s = -0.76 + 1.52 * i / 10.0
    ru = s * RX
    ry = RH + 0.18 + 0.05 * (s * s)
    b.tube((ru, ry, -0.052), (ru, ry, 0.052), 0.044, 0.044, segs=5, cap=True)

# 6. Twin ornate Lingnan openwork curled dragon-tail ridge finials (捲尾正脊吻獸 — NO spiky toothpicks!)
for sx in (-1.0, 1.0):
    # Sweeping main curved dragon tail arcing outward, rising high, and curling tightly inward around lotus pearl
    base_curve = [
        (-0.18, 0.02, 0.086),
        (0.02, 0.05, 0.092),
        (0.20, 0.14, 0.088),
        (0.35, 0.27, 0.082),
        (0.43, 0.43, 0.074),
        (0.38, 0.56, 0.066),
        (0.24, 0.61, 0.058),
        (0.09, 0.56, 0.052),
        (0.03, 0.44, 0.046),
        (0.10, 0.34, 0.042),
        (0.22, 0.36, 0.036),
        (0.24, 0.45, 0.030),
    ]
    finial_pts = [(sx * (RX - 0.10 + du), RH + 0.11 + dy, 0.0) for du, dy, _ in base_curve]
    finial_r = [rad for _, _, rad in base_curve]
    b.poly_tube(finial_pts, finial_r, segs=8, cap=True)

    # Raised embossed floral/pearl medallion nested inside the dragon-tail spiral (01.jpg!)
    cx = sx * (RX + 0.08)
    cy = RH + 0.52
    b.tube((cx, cy, -0.072), (cx, cy, 0.072), 0.082, 0.082, segs=10, cap=True)
    b.tube((cx, cy, -0.086), (cx, cy, 0.086), 0.044, 0.044, segs=8, cap=True)

    # Sculpted openwork inner cloud-scroll flourish hugging the ridge crest
    scroll_in = [
        (sx * (RX - 0.44), RH + 0.17, 0.0),
        (sx * (RX - 0.28), RH + 0.23, 0.0),
        (sx * (RX - 0.14), RH + 0.33, 0.0),
        (sx * (RX - 0.10), RH + 0.44, 0.0),
        (sx * (RX - 0.18), RH + 0.49, 0.0),
        (sx * (RX - 0.24), RH + 0.42, 0.0),
    ]
    b.poly_tube(scroll_in, [0.052, 0.048, 0.044, 0.038, 0.032, 0.024], segs=6, cap=True)

    # Three sculpted curved ceramic cloud/flame volutes hugging the outer spiral back (graceful curls, NOT sticks!)
    volutes = [
        [(0.34, 0.20, 0.038), (0.45, 0.26, 0.034), (0.50, 0.36, 0.028), (0.45, 0.42, 0.020)],
        [(0.40, 0.40, 0.036), (0.50, 0.49, 0.030), (0.48, 0.60, 0.024), (0.39, 0.62, 0.018)],
        [(0.28, 0.58, 0.034), (0.28, 0.69, 0.028), (0.18, 0.72, 0.022), (0.12, 0.65, 0.018)],
    ]
    for v_pts in volutes:
        pts3 = [(sx * (RX - 0.10 + du), RH + 0.11 + dy, 0.0) for du, dy, _ in v_pts]
        rads = [r for _, _, r in v_pts]
        b.poly_tube(pts3, rads, segs=5, cap=True)

b.export("TempleStreetMainRoof", "tsMainRoof", bevel=0.0, split_angle=0.68)
