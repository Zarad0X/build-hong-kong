"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/lkf/awning.py -- src/landmarks/lkf/close/awning.js
Lan Kwai Fong sculpted bar-terrace retractable curved awning with cassette roller hood,
curved sloped fabric deck, scalloped front valance fringe, and articulated folding support arms.
Evidenced by 06_dec2023_06.jpg, 19_feb2023_lkf25.jpg, 20_feb2023_lkf29.jpg, 43_lkf_may2022_08.jpg.
Local coords: origin at wall mounting line center (u=0, y=0, d=0); width 4.00 m, projects +Z by 1.72 m, drops -0.58 m.
"""
from math import sin, cos, pi
from pathlib import Path
import sys
import bpy

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
from meshkit import MeshKit

k = MeshKit()

W = 4.00
HALF = W / 2.0
PROJ = 1.72
DROP = 0.56

# 1. Wall-mounted curved cassette roller hood at (y=0, d=0..0.18)
hood_poly = [
    (-0.08, 0.0),
    (0.11, 0.0),
    (0.13, 0.08),
    (0.11, 0.16),
    (-0.08, 0.16),
]
# Sweep hood along u in [-HALF, HALF]
r0 = k.row([(-HALF, y, d) for y, d in hood_poly])
r1 = k.row([(HALF, y, d) for y, d in hood_poly])
k.loft([r0, r1], closed=False, cap_ends=True)

# 2. Curved gently-bowed corrugated fabric canopy deck (sag/camber along depth + subtle rib ripples along width)
NU = 24
ND = 10
top_grid = []
bot_grid = []
thick = 0.026
for j in range(ND + 1):
    td = j / ND
    d = 0.12 + (PROJ - 0.12) * td
    # Graceful slight convex curve dropping smoothly to front roller bar
    y_base = 0.06 - DROP * (td ** 1.18) + 0.06 * sin(pi * td)
    row_t = []
    row_b = []
    for i in range(NU + 1):
        tu = i / NU
        u = -HALF + W * tu
        ripple = 0.010 * sin(2 * pi * 6 * tu) * sin(pi * td)
        row_t.append((u, y_base + ripple, d))
        row_b.append((u, y_base + ripple - thick, d))
    top_grid.append(k.row(row_t))
    bot_grid.append(k.row(row_b))

# Stitch top and bottom fabric grids + side & front edges
for j in range(ND):
    for i in range(NU):
        k.faces.append([top_grid[j][i], top_grid[j][i + 1], top_grid[j + 1][i + 1], top_grid[j + 1][i]])
        k.faces.append([bot_grid[j][i], bot_grid[j + 1][i], bot_grid[j + 1][i + 1], bot_grid[j][i + 1]])
for j in range(ND):
    k.faces.append([top_grid[j][0], top_grid[j + 1][0], bot_grid[j + 1][0], bot_grid[j][0]])
    k.faces.append([top_grid[j][NU], bot_grid[j][NU], bot_grid[j + 1][NU], top_grid[j + 1][NU]])
for i in range(NU):
    k.faces.append([top_grid[ND][i], top_grid[ND][i + 1], bot_grid[ND][i + 1], bot_grid[ND][i]])

# 3. Front roller bar + sculpted scalloped hanging valance fringe (10 wave scallops across 4.0 m!)
y_front = 0.06 - DROP
k.tube_path([(-HALF, y_front - 0.02, PROJ), (HALF, y_front - 0.02, PROJ)], 0.028, segs=10)

NS = 40
val_top_f, val_bot_f, val_top_b, val_bot_b = [], [], [], []
for i in range(NS + 1):
    tu = i / NS
    u = -HALF + W * tu
    scallop = 0.24 + 0.075 * abs(sin(pi * 8 * tu))
    val_top_f.append((u, y_front - 0.02, PROJ + 0.018))
    val_bot_f.append((u, y_front - 0.02 - scallop, PROJ + 0.018))
    val_top_b.append((u, y_front - 0.02, PROJ - 0.008))
    val_bot_b.append((u, y_front - 0.02 - scallop, PROJ - 0.008))
r_tf = k.row(val_top_f)
r_bf = k.row(val_bot_f)
r_tb = k.row(val_top_b)
r_bb = k.row(val_bot_b)
for i in range(NS):
    k.faces.append([r_tf[i], r_bf[i], r_bf[i + 1], r_tf[i + 1]])
    k.faces.append([r_tb[i], r_tb[i + 1], r_bb[i + 1], r_bb[i]])
    k.faces.append([r_bf[i], r_bb[i], r_bb[i + 1], r_bf[i + 1]])

# 4. Pair of articulated folding steel extension arms underneath
for side in (-1.0, 1.0):
    u0 = side * (HALF - 0.24)
    u_elbow = side * (HALF - 0.68)
    k.tube_path([
        (u0, -0.06, 0.06),
        (u_elbow, -0.26, PROJ * 0.54),
        (u0, y_front - 0.04, PROJ - 0.04),
    ], 0.022, segs=8)

k.export("LkfAwning", "lkfAwning", bevel=0.0, split_angle=0.62)
