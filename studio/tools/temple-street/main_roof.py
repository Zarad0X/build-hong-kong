"""blender -b --factory-startup --python-exit-code 1 -P studio/tools/temple-street/main_roof.py -- src/landmarks/temple-street/close/main-roof.js
Sculpted central jade-green glazed ceramic tile hip roof (中樓綠琉璃筒瓦飛簷頂) of Temple Street Archway (2010).
Features concave 4-slope roof deck, 19 front/back & 7 side cylindrical glazed tile ribs (筒瓦) with circular eave
medallions (瓦當), upturned flying corner eaves (飛簷翹角), main decorative ridge (正脊), and twin inward-curling
sculpted dragon/scroll ridge finials (龍鳳捲尾吻獸) reaching +1.26 m above soffit (world y = 10.50 m).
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

# Parametric dimensions verified from 2024-2025 Jordan Rd archway photos (05, 07, 10)
RX = 2.02     # half ridge length along X
EX = 2.54     # half eave width along X
EZ = 1.18     # half eave depth along Z
RH = 0.76     # ridge base height above soffit


def roof_pt(s, t, side_z=1.0):
    """Evaluate point on front (+1) or back (-1) concave hipped roof slope.
    s in [-1, 1] along X, t in [0, 1] from ridge (0) to eave (1).
    """
    # Ridge dips slightly in center, curves gently up toward ends
    ridge_lift = 0.05 * (s * s)
    # Corner eave upturn near |s| -> 1 and t -> 1
    corner = max(0.0, (abs(s) - 0.62) / 0.38) ** 2
    u_ridge = s * RX
    u_eave = s * (EX + 0.16 * corner)
    u = u_ridge + (u_eave - u_ridge) * t
    d = side_z * (EZ + 0.11 * corner) * t
    # Traditional Chinese concave catenary roof curve + corner flying eave upturn
    y_slope = (RH + ridge_lift) * (max(0.0, 1.0 - t) ** 1.48)
    y_upturn = (0.04 + 0.24 * corner) * (t ** 2.6)
    return (u, y_slope + y_upturn, d)


def hip_end_pt(s, t, side_x=1.0):
    """Evaluate point on East (+1) or West (-1) hipped end slope.
    s in [-1, 1] along Z, t in [0, 1] from ridge end (0) to side eave (1).
    """
    corner = max(0.0, (abs(s) - 0.50) / 0.50) ** 2
    u = side_x * (RX + (EX - RX + 0.16 * corner) * t)
    d = s * (EZ + 0.11 * corner) * t
    y_slope = (RH + 0.05) * (max(0.0, 1.0 - t) ** 1.48)
    y_upturn = (0.04 + 0.24 * corner) * (t ** 2.6)
    return (u, y_slope + y_upturn, d)


# 1. Thick curved roof substrate shell (solid underside + concave top) so zero gaps from any angle
def add_slope_shell(eval_fn, side_sign, n_s, n_t, thick=0.055):
    top_grid = []
    bot_grid = []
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
            # Top surface
            b.faces.append([top_grid[i][j], top_grid[i + 1][j], top_grid[i + 1][j + 1], top_grid[i][j + 1]])
            # Bottom surface
            b.faces.append([bot_grid[i][j], bot_grid[i][j + 1], bot_grid[i + 1][j + 1], bot_grid[i + 1][j]])
    # Eave fascia edge (j = n_t)
    for i in range(n_s):
        b.faces.append([top_grid[i][n_t], top_grid[i + 1][n_t], bot_grid[i + 1][n_t], bot_grid[i][n_t]])


add_slope_shell(roof_pt, 1.0, 20, 7)
add_slope_shell(roof_pt, -1.0, 20, 7)
add_slope_shell(hip_end_pt, 1.0, 10, 7)
add_slope_shell(hip_end_pt, -1.0, 10, 7)

# 2. 19 sculpted cylindrical glazed ceramic tile ribs (筒瓦) + eave medallions (瓦當) on BOTH front & back slopes
n_ribs_fb = 19
for side_z in (1.0, -1.0):
    for k in range(n_ribs_fb):
        s = -0.92 + 1.84 * k / (n_ribs_fb - 1)
        pts = []
        for j in range(7):
            t = 0.04 + 0.96 * j / 6.0
            u, y, d = roof_pt(s, t, side_z)
            pts.append((u, y + 0.042, d))
        b.poly_tube(pts, 0.048, segs=6, cap=True)
        # Circular 瓦當 eaves-end medallion + 滴水 lip
        eu, ey, ed = pts[-1]
        b.tube((eu, ey - 0.008, ed - side_z * 0.015), (eu, ey - 0.012, ed + side_z * 0.036), 0.056, 0.054, segs=8, cap=True)

# 3. 7 cylindrical tile ribs on each East & West hipped end slope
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
        b.tube((eu - side_x * 0.015, ey - 0.008, ed), (eu + side_x * 0.034, ey - 0.012, ed), 0.052, 0.050, segs=7, cap=True)

# 4. Four bold hip ridges (垂脊) sweeping outward and curling upward into flying corner horns (飛簷)
for sx in (-1.0, 1.0):
    for sz in (-1.0, 1.0):
        hip_pts = []
        hip_r = []
        for j in range(9):
            t = j / 8.0
            u, y, d = roof_pt(sx, t, sz)
            hip_pts.append((u, y + 0.068, d))
            hip_r.append(0.068 - 0.014 * t)
        # Sculpted upturned dragon-horn tip extending past the corner
        u_end, y_end, d_end = hip_pts[-1]
        hip_pts.extend([
            (u_end + sx * 0.14, y_end + 0.08, d_end + sz * 0.08),
            (u_end + sx * 0.22, y_end + 0.18, d_end + sz * 0.12),
            (u_end + sx * 0.18, y_end + 0.24, d_end + sz * 0.09),
        ])
        hip_r.extend([0.048, 0.038, 0.026])
        b.poly_tube(hip_pts, hip_r, segs=7, cap=True)

# 5. Ornamental main ridge beam (正脊) with central beaded frieze bar
ridge_pts = []
for i in range(17):
    s = -1.0 + 2.0 * i / 16.0
    ridge_pts.append((s * RX, RH + 0.06 + 0.05 * (s * s), 0.0))
b.poly_ribbon(ridge_pts, 0.18, 0.15, cap=True)
ridge_top = [(u, y + 0.095, 0.0) for u, y, _ in ridge_pts]
b.poly_ribbon(ridge_top, 0.12, 0.075, cap=True)

# 6. Twin monumental curled scrolling dragon/cloud ridge finials (龍鳳捲尾正脊吻獸) at x = ±RX
for sx in (-1.0, 1.0):
    # Sweeping main curved dragon body arcing outward then curling sharply inward
    finial_pts = []
    finial_r = []
    # Base sweep from ridge outward & upward
    base_curve = [
        (0.00, 0.00, 0.085),
        (0.14, 0.04, 0.088),
        (0.28, 0.14, 0.085),
        (0.38, 0.28, 0.078),
        (0.41, 0.43, 0.070),
        (0.35, 0.54, 0.062),
        (0.22, 0.57, 0.055),
        (0.10, 0.51, 0.048),
        (0.06, 0.39, 0.042),
        (0.14, 0.31, 0.038),
        (0.24, 0.35, 0.034),
    ]
    for du, dy, rad in base_curve:
        finial_pts.append((sx * (RX - 0.14 + du), RH + 0.11 + dy, 0.0))
        finial_r.append(rad)
    b.poly_tube(finial_pts, finial_r, segs=8, cap=True)

    # Central floral/pearl medallion inside the curl (visible in crop_arch_top.jpg!)
    cx = sx * (RX + 0.04)
    cy = RH + 0.51
    b.tube((cx, cy, -0.068), (cx, cy, 0.068), 0.072, 0.072, segs=10, cap=True)

    # Secondary inner lower cloud scroll hugging the ridge
    scroll2 = [
        (sx * (RX - 0.36), RH + 0.16, 0.0),
        (sx * (RX - 0.20), RH + 0.24, 0.0),
        (sx * (RX - 0.08), RH + 0.32, 0.0),
        (sx * (RX - 0.14), RH + 0.42, 0.0),
    ]
    b.poly_tube(scroll2, [0.052, 0.048, 0.042, 0.032], segs=6, cap=True)

    # Decorative dorsal crest spines along the outer curl
    for k in range(5):
        ang = -0.35 + k * 0.42
        px = sx * (RX + 0.06 + 0.36 * cos(ang))
        py = RH + 0.38 + 0.22 * sin(ang)
        qx = sx * (RX + 0.06 + 0.48 * cos(ang))
        qy = RH + 0.38 + 0.31 * sin(ang)
        b.tube((px, py, 0.0), (qx, qy, 0.0), 0.026, 0.012, segs=5, cap=True)

b.export("TempleStreetMainRoof", "tsMainRoof", bevel=0.0, split_angle=0.65)
