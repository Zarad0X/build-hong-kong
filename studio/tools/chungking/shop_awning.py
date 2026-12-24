"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/chungking/shop_awning.py -- src/landmarks/chungking/close/shop-awning.js
Sculpted retractable curved-profile Hong Kong street shopfront awning with draped fabric bays,
scalloped wavy front valance, cylindrical roller hood, and articulated folding steel support arms
(verified in 02_oct2024_front.jpg & 03_sep2024_street.jpg across Nathan Road Bays 3, 6 & 7).
Local coords: u width along facade (+X, -2.25..+2.25 m), y vertical from front lip (+Y, -0.22..+0.88 m),
d outward projection from wall (+Z, 0..+1.70 m).
"""
from math import cos, sin, pi
from pathlib import Path
import sys
import bpy

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
from geom import Builder

b = Builder()

W = 4.50
D_PROJ = 1.65
Y_WALL = 0.78
Y_LIP = 0.06
THICK = 0.025

# 1. Smoothly draped/ribbed curved awning canopy sheet (u subdivided into 24 cols for subtle bay sag, d into 8 steps)
NU = 24
ND = 8
N_BAYS = 4
top_grid = []
bot_grid = []
for j in range(ND + 1):
    td = j / ND
    d = td * D_PROJ
    # Gentle convex-to-straight architectural awning slope
    y_slope = Y_WALL * (1.0 - td) + Y_LIP * td + 0.08 * sin(pi * td)
    row_t, row_b = [], []
    for i in range(NU + 1):
        tu = i / NU
        u = -W / 2.0 + tu * W
        # Subtle fabric sag between structural ribs (4 bays across width)
        bay_phase = (tu * N_BAYS) % 1.0
        sag = -0.028 * sin(pi * bay_phase) * sin(pi * td)
        row_t.append((u, y_slope + sag, d))
        row_b.append((u, y_slope + sag - THICK, d))
    top_grid.append(b.row(row_t))
    bot_grid.append(b.row(row_b))

for j in range(ND):
    for i in range(NU):
        # Top surface
        b.faces.append([top_grid[j][i], top_grid[j + 1][i], top_grid[j + 1][i + 1], top_grid[j][i + 1]])
        # Bottom surface (reversed winding)
        b.faces.append([bot_grid[j][i], bot_grid[j][i + 1], bot_grid[j + 1][i + 1], bot_grid[j + 1][i]])
# Close edges
for i in range(NU):
    b.faces.append([top_grid[0][i], top_grid[0][i + 1], bot_grid[0][i + 1], bot_grid[0][i]])
    b.faces.append([top_grid[ND][i], bot_grid[ND][i], bot_grid[ND][i + 1], top_grid[ND][i + 1]])
for j in range(ND):
    b.faces.append([top_grid[j][0], bot_grid[j][0], bot_grid[j + 1][0], top_grid[j + 1][0]])
    b.faces.append([top_grid[j][NU], top_grid[j + 1][NU], bot_grid[j + 1][NU], bot_grid[j][NU]])

# 2. Scalloped wavy front hanging valance skirt (y = Y_LIP..-0.18 at d = D_PROJ)
N_SCALLOPS = 12
NS_PTS = N_SCALLOPS * 4
v_top_f, v_bot_f, v_top_b, v_bot_b = [], [], [], []
for i in range(NS_PTS + 1):
    tu = i / NS_PTS
    u = -W / 2.0 + tu * W
    wave = abs(sin(pi * N_SCALLOPS * tu))
    yb = Y_LIP - 0.16 - 0.06 * wave
    v_top_f.append((u, Y_LIP, D_PROJ + 0.008))
    v_bot_f.append((u, yb, D_PROJ + 0.008))
    v_top_b.append((u, Y_LIP, D_PROJ - 0.012))
    v_bot_b.append((u, yb, D_PROJ - 0.012))

rt_f, rb_f = b.row(v_top_f), b.row(v_bot_f)
rt_b, rb_b = b.row(v_top_b), b.row(v_bot_b)
for i in range(NS_PTS):
    b.faces.append([rt_f[i], rb_f[i], rb_f[i + 1], rt_f[i + 1]])
    b.faces.append([rt_b[i], rt_b[i + 1], rb_b[i + 1], rb_b[i]])
    b.faces.append([rb_f[i], rb_b[i], rb_b[i + 1], rb_f[i + 1]])

# 3. Wall-mounted cylindrical roller casing & front bar tube
b.strut((-W / 2.0 - 0.06, Y_WALL + 0.04, 0.08), (W / 2.0 + 0.06, Y_WALL + 0.04, 0.08), 0.075, segs=10)
b.strut((-W / 2.0 - 0.02, Y_LIP - 0.02, D_PROJ - 0.02), (W / 2.0 + 0.02, Y_LIP - 0.02, D_PROJ - 0.02), 0.032, segs=8)

# 4. Pair of articulated folding retractable aluminum awning arms underneath
for s in (-1.0, 1.0):
    u_arm = s * (W * 0.42)
    p_wall = (u_arm, Y_WALL - 0.18, 0.04)
    p_elbow = (u_arm - s * 0.28, (Y_WALL + Y_LIP) * 0.44, D_PROJ * 0.52)
    p_front = (u_arm, Y_LIP - 0.02, D_PROJ - 0.04)
    b.strut(p_wall, p_elbow, 0.026, segs=8)
    b.strut(p_elbow, p_front, 0.024, segs=8)
    b.box(u_arm, Y_WALL - 0.18, 0.03, 0.12, 0.22, 0.06)

b.export("ChungkingShopAwning", "ckShopAwning", bevel=0.0, split_angle=0.58)
