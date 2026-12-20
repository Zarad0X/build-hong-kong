"""blender -b --factory-startup --python-exit-code 1 -P studio/tools/temple-street/side_roof.py -- src/landmarks/temple-street/close/side-roof.js
Sculpted lower side-wing jade-green glazed ceramic roof (左右次樓綠琉璃筒瓦飛簷頂) of Temple Street Archway (2010).
Right-wing canonical orientation (+u runs outward from central hanging post toward outer flying eave at u = +1.36 m,
world x = +3.10 + 1.36 = +4.46 m -> full archway span 8.92 m). Rotate 180° around Y for the symmetric left wing.
Local coords: origin (0,0,0) on top of side white plaster eaves soffit (world y = 7.62 m, x = ±3.10 m).
"""
import sys

sys.dont_write_bytecode = True

from math import cos, sin
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from mesh_util import MeshBuilder

b = MeshBuilder()

U_IN = -1.14   # inner edge tucking cleanly into square hanging post
U_RIDGE = 0.72 # outer ridge end where the large curled dragon finial sits
U_EAVE = 1.18  # outer roof eave before horn tip
EZ = 0.96      # half eave depth along Z
RH = 0.62      # ridge height above soffit


def fb_pt(s, t, side_z=1.0):
    """Front (+1) or back (-1) slope of side roof. s in [0, 1] from inner post to outer eave."""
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
    """Outer hip slope facing +X. s in [-1, 1] along Z, t in [0, 1] ridge->eave."""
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


add_shell(lambda s, t: fb_pt(s, t, 1.0), 0.0, 1.0, 12, 6)
add_shell(lambda s, t: fb_pt(s, t, -1.0), 0.0, 1.0, 12, 6)
add_shell(outer_hip_pt, -1.0, 1.0, 8, 6)

# Inner gable end cap at u = U_IN so it is watertight where it meets the hanging post
gable_pts = []
for k in range(7):
    t = 1.0 - k / 6.0
    gable_pts.append(fb_pt(0.0, t, -1.0))
for k in range(1, 7):
    t = k / 6.0
    gable_pts.append(fb_pt(0.0, t, 1.0))
gable_bot = [(u, y - 0.05, d) for u, y, d in gable_pts]
b.faces.append(b.row(gable_pts))
b.faces.append(b.row(gable_bot)[::-1])

# 10 cylindrical glazed ceramic tile ribs (筒瓦) + eave medallions (瓦當) front & back
n_ribs = 10
for side_z in (1.0, -1.0):
    for k in range(n_ribs):
        s = 0.04 + 0.90 * k / (n_ribs - 1)
        pts = []
        for j in range(6):
            t = 0.05 + 0.95 * j / 5.0
            u, y, d = fb_pt(s, t, side_z)
            pts.append((u, y + 0.038, d))
        b.poly_tube(pts, 0.044, segs=6, cap=True)
        eu, ey, ed = pts[-1]
        b.tube((eu, ey - 0.008, ed - side_z * 0.015), (eu, ey - 0.010, ed + side_z * 0.034), 0.052, 0.050, segs=7, cap=True)

# 6 cylindrical tile ribs on outer hip slope
for k in range(6):
    s = -0.76 + 1.52 * k / 5.0
    pts = []
    for j in range(6):
        t = 0.08 + 0.92 * j / 5.0
        u, y, d = outer_hip_pt(s, t)
        pts.append((u, y + 0.036, d))
    b.poly_tube(pts, 0.042, segs=6, cap=True)
    eu, ey, ed = pts[-1]
    b.tube((eu - 0.015, ey - 0.008, ed), (eu + 0.032, ey - 0.010, ed), 0.050, 0.048, segs=7, cap=True)

# Outer pair of sweeping hip ridges (垂脊) curling up into flying eave horns (u -> +1.48 m)
for sz in (-1.0, 1.0):
    hpts = []
    hr = []
    for j in range(8):
        t = j / 7.0
        u, y, d = fb_pt(1.0, t, sz)
        hpts.append((u, y + 0.062, d))
        hr.append(0.062 - 0.012 * t)
    u_end, y_end, d_end = hpts[-1]
    hpts.extend([
        (u_end + 0.14, y_end + 0.08, d_end + sz * 0.07),
        (u_end + 0.22, y_end + 0.18, d_end + sz * 0.11),
        (u_end + 0.18, y_end + 0.24, d_end + sz * 0.08),
    ])
    hr.extend([0.044, 0.035, 0.024])
    b.poly_tube(hpts, hr, segs=7, cap=True)

# Main side ridge beam (正脊)
rpts = []
for i in range(11):
    s = i / 10.0
    rpts.append((U_IN + (U_RIDGE - U_IN) * s, RH + 0.055 + 0.04 * (s * s), 0.0))
b.poly_ribbon(rpts, 0.16, 0.13, cap=True)
b.poly_ribbon([(u, y + 0.082, 0.0) for u, y, _ in rpts], 0.10, 0.068, cap=True)

# Monumental curled scrolling dragon/cloud finial at outer ridge end (u = U_RIDGE)
finial_curve = [
    (0.00, 0.00, 0.080),
    (0.14, 0.04, 0.082),
    (0.28, 0.14, 0.080),
    (0.38, 0.28, 0.074),
    (0.41, 0.43, 0.066),
    (0.34, 0.54, 0.058),
    (0.21, 0.57, 0.052),
    (0.09, 0.50, 0.046),
    (0.06, 0.38, 0.040),
    (0.14, 0.30, 0.036),
    (0.23, 0.35, 0.032),
]
fpts = [(U_RIDGE - 0.14 + du, RH + 0.10 + dy, 0.0) for du, dy, _ in finial_curve]
frad = [rad for _, _, rad in finial_curve]
b.poly_tube(fpts, frad, segs=8, cap=True)

# Central floral medallion pearl inside the finial scroll
cx, cy = U_RIDGE + 0.04, RH + 0.49
b.tube((cx, cy, -0.064), (cx, cy, 0.064), 0.068, 0.068, segs=10, cap=True)

# Inner curl flourish
b.poly_tube([
    (U_RIDGE - 0.36, RH + 0.15, 0.0),
    (U_RIDGE - 0.20, RH + 0.23, 0.0),
    (U_RIDGE - 0.08, RH + 0.31, 0.0),
    (U_RIDGE - 0.14, RH + 0.40, 0.0),
], [0.048, 0.044, 0.038, 0.030], segs=6, cap=True)

# Outer crest barbs along dragon scroll
for k in range(5):
    ang = -0.35 + k * 0.42
    px = U_RIDGE + 0.05 + 0.35 * cos(ang)
    py = RH + 0.36 + 0.21 * sin(ang)
    qx = U_RIDGE + 0.05 + 0.46 * cos(ang)
    qy = RH + 0.36 + 0.30 * sin(ang)
    b.tube((px, py, 0.0), (qx, qy, 0.0), 0.024, 0.011, segs=5, cap=True)

b.export("TempleStreetSideRoof", "tsSideRoof", bevel=0.0, split_angle=0.65)
