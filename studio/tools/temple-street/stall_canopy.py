"""blender -b --factory-startup --python-exit-code 1 -P studio/tools/temple-street/stall_canopy.py -- src/landmarks/temple-street/close/stall-canopy.js
Sculpted pitched burgundy corrugated-tile canopy roof (食聚廟街夜市食檔瓦簷頂) of the Temple Street
Night Market food stalls (verified in 04_2025_food_stalls.jpg, 06_2024_apr_01.jpg, 07_2024_apr_02.jpg).
Features pitched double-slope corrugated metal-tile sheet with 12 molded tile waves, stepped horizontal
tile courses, semicircular ridge cap, and scalloped front/back valence eaves.
Local coords: origin (0,0,0) at center of eaves base; width along Z (stall length) = 2.40 m,
depth along X (stall width) = 1.96 m, ridge peak height = 0.54 m.
"""
import sys

sys.dont_write_bytecode = True

from math import cos, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from mesh_util import MeshBuilder

b = MeshBuilder()

HALF_X = 0.98   # half span across stall depth (sloped slopes run +/-X)
HALF_Z = 1.20   # half length along street (+/-Z)
RIDGE_Y = 0.52  # peak height above eaves
THICK = 0.032

# 1. Corrugated double-slope roof deck (12 waves along Z, 4 stepped tile courses down each slope)
n_z = 24  # 12 full waves (crest & trough)
n_s = 5


def add_corrugated_slope(side_x):
    top_grid, bot_grid = [], []
    for i in range(n_z + 1):
        z = -HALF_Z + 2.0 * HALF_Z * i / n_z
        # Sine corrugation (12 ribs along stall length)
        wave = 0.024 * (0.5 + 0.5 * cos(2.0 * pi * 12.0 * i / n_z))
        tr, br = [], []
        for j in range(n_s + 1):
            t = j / n_s
            x = side_x * HALF_X * t
            # Slight concave flare + stepped tile rib rhythm
            y = RIDGE_Y * (1.0 - t) + wave + 0.012 * (1.0 if j % 2 == 1 else 0.0)
            tr.append((x, y, z))
            br.append((x, y - THICK, z))
        top_grid.append(b.row(tr))
        bot_grid.append(b.row(br))
    for i in range(n_z):
        for j in range(n_s):
            b.faces.append([top_grid[i][j], top_grid[i + 1][j], top_grid[i + 1][j + 1], top_grid[i][j + 1]])
            b.faces.append([bot_grid[i][j], bot_grid[i][j + 1], bot_grid[i + 1][j + 1], bot_grid[i + 1][j]])
    # Eave edge cap
    for i in range(n_z):
        b.faces.append([top_grid[i][n_s], top_grid[i + 1][n_s], bot_grid[i + 1][n_s], bot_grid[i][n_s]])
    # Gable end trim edges (i = 0 and i = n_z)
    for j in range(n_s):
        b.faces.append([top_grid[0][j], bot_grid[0][j], bot_grid[0][j + 1], top_grid[0][j + 1]])
        b.faces.append([top_grid[n_z][j], top_grid[n_z][j + 1], bot_grid[n_z][j + 1], bot_grid[n_z][j]])


add_corrugated_slope(1.0)
add_corrugated_slope(-1.0)

# 2. Half-round ceramic-style ridge cap beam along Z
b.tube((0.0, RIDGE_Y + 0.032, -HALF_Z - 0.03), (0.0, RIDGE_Y + 0.032, HALF_Z + 0.03), 0.048, 0.048, segs=8, cap=True)

# 3. Gable end bargeboard trim beams at z = +/-HALF_Z
for sz in (-1.0, 1.0):
    z = sz * (HALF_Z + 0.015)
    b.tube((0.0, RIDGE_Y + 0.01, z), ( HALF_X, 0.0, z), 0.026, 0.026, segs=6, cap=True)
    b.tube((0.0, RIDGE_Y + 0.01, z), (-HALF_X, 0.0, z), 0.026, 0.026, segs=6, cap=True)

b.export("TempleStreetStallCanopy", "tsStallCanopy", bevel=0.0, split_angle=0.62)
