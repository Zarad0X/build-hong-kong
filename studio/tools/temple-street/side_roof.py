"""blender -b --factory-startup --python-exit-code 1 -P studio/tools/temple-street/side_roof.py -- src/landmarks/temple-street/close/side-roof.js
Sculpted lower side-wing jade-green glazed ceramic roof (左右次樓綠琉璃筒瓦飛簷頂) of Temple Street Archway (2010).
Features 11 front/back & 6 outer segmented barrel tiles (筒瓦), embossed 瓦當 medallions, pointed scalloped
triangular 滴水 drip tiles, scalloped beaded ridge, and ornate Lingnan openwork double-scrolled dragon-tail
finial (捲尾吻獸) with sculpted cloud volutes & pearl medallion (matching 01.jpg & 46.jpg!).
Right-wing canonical orientation (+u runs outward from central hanging post toward outer flying eave at u = +1.36 m).
"""
import sys

sys.dont_write_bytecode = True

from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from mesh_util import MeshBuilder

b = MeshBuilder()

U_IN = -1.14
U_RIDGE = 0.72
U_EAVE = 1.18
EZ = 0.96
RH = 0.62


def fb_pt(s, t, side_z=1.0):
    corner = max(0.0, (s - 0.55) / 0.45) ** 2
    u_r = U_IN + (U_RIDGE - U_IN) * s
    u_e = U_IN + (U_EAVE - U_IN + 0.14 * corner) * s
    u = u_r + (u_e - u_r) * t
    d = side_z * (EZ + 0.10 * corner) * t
    ridge_lift = 0.04 * (s * s)
    y_slope = (RH + ridge_lift) * (max(0.0, 1.0 - t) ** 1.48)
    y_upturn = (0.03 + 0.22 * corner) * (t ** 2.6)
    return (u, y_slope + y_upturn, d)


def outer_hip_pt(s, t):
    corner = max(0.0, (abs(s) - 0.45) / 0.55) ** 2
    u = U_RIDGE + (U_EAVE - U_RIDGE + 0.14 * corner) * t
    d = s * (EZ + 0.10 * corner) * t
    y_slope = (RH + 0.04) * (max(0.0, 1.0 - t) ** 1.48)
    y_upturn = (0.03 + 0.22 * corner) * (t ** 2.6)
    return (u, y_slope + y_upturn, d)


def add_shell(eval_fn, s0, s1, n_s, n_t, thick=0.05):
    top_grid, bot_grid = [], []
    for i in range(n_s + 1):
        s = s0 + (s1 - s0) * i / n_s
        tr, br = [], []
        for j in range(n_t + 1):
            t = j / n_t
            u, y, d = eval_fn(s, t)
            tr.append((u, y, d))
            br.append((u, y - thick, d))
        top_grid.append(b.row(tr))
        bot_grid.append(b.row(br))
    for i in range(n_s):
        for j in range(n_t):
            b.faces.append([top_grid[i][j], top_grid[i + 1][j], top_grid[i + 1][j + 1], top_grid[i][j + 1]])
            b.faces.append([bot_grid[i][j], bot_grid[i][j + 1], bot_grid[i + 1][j + 1], bot_grid[i + 1][j]])
    for i in range(n_s):
        b.faces.append([top_grid[i][n_t], top_grid[i + 1][n_t], bot_grid[i + 1][n_t], bot_grid[i][n_t]])


def add_drip_z(mu, my, md, side_z, half_w=0.062, drop_h=0.088):
    z_in = md + side_z * 0.005
    z_out = md + side_z * 0.034
    pts_in = [
        (mu - half_w, my + 0.004, z_in),
        (mu + half_w, my + 0.004, z_in),
        (mu + half_w * 0.62, my - drop_h * 0.45, z_in),
        (mu, my - drop_h, z_in),
        (mu - half_w * 0.62, my - drop_h * 0.45, z_in),
    ]
    pts_out = [(u, y, z_out) for u, y, _ in pts_in]
    b.loft([b.row(pts_in), b.row(pts_out)], closed=False, cap_ends=True)


def add_drip_x(mu, my, md, half_w=0.060, drop_h=0.082):
    x_in = mu + 0.005
    x_out = mu + 0.032
    pts_in = [
        (x_in, my + 0.004, md - half_w),
        (x_in, my + 0.004, md + half_w),
        (x_in, my - drop_h * 0.45, md + half_w * 0.62),
        (x_in, my - drop_h, md),
        (x_in, my - drop_h * 0.45, md - half_w * 0.62),
    ]
    pts_out = [(x_out, y, d) for _, y, d in pts_in]
    b.loft([b.row(pts_in), b.row(pts_out)], closed=False, cap_ends=True)


add_shell(lambda s, t: fb_pt(s, t, 1.0), 0.0, 1.0, 14, 7)
add_shell(lambda s, t: fb_pt(s, t, -1.0), 0.0, 1.0, 14, 7)
add_shell(outer_hip_pt, -1.0, 1.0, 8, 6)

# Inner gable end cap at u = U_IN
gable_pts = []
for k in range(7):
    gable_pts.append(fb_pt(0.0, 1.0 - k / 6.0, -1.0))
for k in range(1, 7):
    gable_pts.append(fb_pt(0.0, k / 6.0, 1.0))
gable_bot = [(u, y - 0.05, d) for u, y, d in gable_pts]
b.faces.append(b.row(gable_pts))
b.faces.append(b.row(gable_bot)[::-1])

# 11 segmented cylindrical glazed ceramic tile ribs (筒瓦) + embossed 瓦當 + pointed triangular 滴水!
n_ribs = 11
for side_z in (1.0, -1.0):
    for k in range(n_ribs):
        s = 0.04 + 0.90 * k / (n_ribs - 1)
        pts, rads = [], []
        for j in range(8):
            t = 0.05 + 0.95 * j / 7.0
            u, y, d = fb_pt(s, t, side_z)
            step_bump = 0.006 if (j % 2 == 1 and j < 7) else 0.0
            pts.append((u, y + 0.040 + step_bump * 0.5, d))
            rads.append(0.046 + step_bump)
        b.poly_tube(pts, rads, segs=7, cap=True)
        eu, ey, ed = pts[-1]
        b.tube((eu, ey - 0.006, ed - side_z * 0.012), (eu, ey - 0.010, ed + side_z * 0.040), 0.056, 0.054, segs=8, cap=True)
        b.tube((eu, ey - 0.010, ed + side_z * 0.036), (eu, ey - 0.011, ed + side_z * 0.052), 0.025, 0.018, segs=6, cap=True)
        if k < n_ribs - 1:
            s_mid = 0.04 + 0.90 * (k + 0.5) / (n_ribs - 1)
            mu, my, md = fb_pt(s_mid, 1.0, side_z)
            add_drip_z(mu, my, md, side_z, half_w=0.062, drop_h=0.088)

# 6 cylindrical tile ribs + triangular drip tiles on outer hip slope
for k in range(6):
    s = -0.76 + 1.52 * k / 5.0
    pts = []
    for j in range(6):
        t = 0.08 + 0.92 * j / 5.0
        u, y, d = outer_hip_pt(s, t)
        pts.append((u, y + 0.038, d))
    b.poly_tube(pts, 0.044, segs=7, cap=True)
    eu, ey, ed = pts[-1]
    b.tube((eu - 0.012, ey - 0.006, ed), (eu + 0.036, ey - 0.010, ed), 0.052, 0.050, segs=8, cap=True)
    if k < 5:
        s_mid = -0.76 + 1.52 * (k + 0.5) / 5.0
        mu, my, md = outer_hip_pt(s_mid, 1.0)
        add_drip_x(mu, my, md, half_w=0.060, drop_h=0.082)

# Outer pair of sweeping hip ridges (垂脊) curling gracefully up into flying eave horns
for sz in (-1.0, 1.0):
    hpts, hr = [], []
    for j in range(9):
        t = j / 8.0
        u, y, d = fb_pt(1.0, t, sz)
        hpts.append((u, y + 0.066, d))
        hr.append(0.064 - 0.014 * t)
    u_end, y_end, d_end = hpts[-1]
    hpts.extend([
        (u_end + 0.14, y_end + 0.07, d_end + sz * 0.07),
        (u_end + 0.24, y_end + 0.19, d_end + sz * 0.11),
        (u_end + 0.21, y_end + 0.27, d_end + sz * 0.09),
        (u_end + 0.14, y_end + 0.27, d_end + sz * 0.06),
    ])
    hr.extend([0.046, 0.036, 0.026, 0.018])
    b.poly_tube(hpts, hr, segs=7, cap=True)

# Ornamental main side ridge beam (正脊) + scalloped ridge cresting
rpts = []
for i in range(13):
    s = i / 12.0
    rpts.append((U_IN + (U_RIDGE - U_IN) * s, RH + 0.055 + 0.04 * (s * s), 0.0))
b.poly_ribbon(rpts, 0.18, 0.14, cap=True)
b.poly_ribbon([(u, y + 0.090, 0.0) for u, y, _ in rpts], 0.11, 0.075, cap=True)
for i in range(8):
    s = 0.10 + 0.66 * i / 7.0
    ru = U_IN + (U_RIDGE - U_IN) * s
    ry = RH + 0.16 + 0.04 * (s * s)
    b.tube((ru, ry, -0.046), (ru, ry, 0.046), 0.040, 0.040, segs=6, cap=True)

# Monumental Lingnan openwork curled dragon-tail finial (捲尾正脊吻獸 — matches 01.jpg!)
finial_curve = [
    (-0.16, 0.02, 0.082),
    (0.02, 0.05, 0.086),
    (0.20, 0.14, 0.082),
    (0.35, 0.27, 0.076),
    (0.42, 0.43, 0.068),
    (0.37, 0.56, 0.060),
    (0.23, 0.60, 0.054),
    (0.09, 0.54, 0.048),
    (0.03, 0.42, 0.042),
    (0.10, 0.33, 0.038),
    (0.22, 0.35, 0.032),
    (0.23, 0.44, 0.026),
]
fpts = [(U_RIDGE - 0.10 + du, RH + 0.10 + dy, 0.0) for du, dy, _ in finial_curve]
frad = [rad for _, _, rad in finial_curve]
b.poly_tube(fpts, frad, segs=8, cap=True)

# Embossed concentric lotus-pearl medallion inside the dragon-tail spiral
cx, cy = U_RIDGE + 0.08, RH + 0.50
b.tube((cx, cy, -0.068), (cx, cy, 0.068), 0.078, 0.078, segs=10, cap=True)
b.tube((cx, cy, -0.082), (cx, cy, 0.082), 0.042, 0.042, segs=8, cap=True)

# Openwork inner cloud scroll hugging the ridge
b.poly_tube([
    (U_RIDGE - 0.42, RH + 0.15, 0.0),
    (U_RIDGE - 0.26, RH + 0.22, 0.0),
    (U_RIDGE - 0.13, RH + 0.32, 0.0),
    (U_RIDGE - 0.10, RH + 0.42, 0.0),
    (U_RIDGE - 0.18, RH + 0.47, 0.0),
    (U_RIDGE - 0.23, RH + 0.40, 0.0),
], [0.048, 0.044, 0.040, 0.034, 0.028, 0.022], segs=6, cap=True)

# Three sculpted curving cloud/flame volute curls along outer crest (NO spiky toothpicks!)
for v_pts in [
    [(0.33, 0.19, 0.034), (0.44, 0.25, 0.030), (0.48, 0.35, 0.024), (0.43, 0.40, 0.018)],
    [(0.39, 0.39, 0.032), (0.48, 0.48, 0.028), (0.46, 0.59, 0.022), (0.37, 0.60, 0.016)],
    [(0.27, 0.57, 0.030), (0.27, 0.67, 0.026), (0.17, 0.70, 0.020), (0.11, 0.63, 0.016)],
]:
    pts3 = [(U_RIDGE - 0.10 + du, RH + 0.10 + dy, 0.0) for du, dy, _ in v_pts]
    rads = [r for _, _, r in v_pts]
    b.poly_tube(pts3, rads, segs=6, cap=True)

b.export("TempleStreetSideRoof", "tsSideRoof", bevel=0.0, split_angle=0.68)
