"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/lui-seng-chun/corner_carving.py -- src/landmarks/lui-seng-chun/close/corner-carving.js
Carved block over each mirror panel of the timber shopfront: a round vase with a spray of flowers between two strings of
beads. After December_2020_SS2_34.jpg and SS2_16.jpg. Local metres: centred, 0.31 wide, 0.29 high, d = 0 on the board.
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import Builder

b = Builder()

b.box(0, -0.137, 0.008, 0.31, 0.014, 0.022)
b.box(0, 0.137, 0.008, 0.31, 0.014, 0.022)
for s in (-1, 1):
    b.box(s * 0.148, 0, 0.008, 0.014, 0.29, 0.022)
    for i in range(12):
        b.blob(s * 0.122, -0.115 + i * 0.021, 0.006, 0.0085, 0.0095, 0.009, 7, 4)
b.lathe([(-0.126, 0.026), (-0.118, 0.030), (-0.108, 0.018), (-0.090, 0.034), (-0.064, 0.046), (-0.040, 0.040), (-0.022, 0.020), (-0.008, 0.017), (0.004, 0.026)], segs=16)
for a, l, r in ((-1.05, 0.090, 0.022), (-0.55, 0.115, 0.024), (0.0, 0.112, 0.027), (0.55, 0.118, 0.023), (1.05, 0.088, 0.022), (-0.28, 0.066, 0.016), (0.30, 0.066, 0.016)):
    u, y = l * sin(a), 0.004 + l * cos(a)
    b.tube_path([(0, 0.0, 0.006), (u * 0.45, y * 0.62, 0.012), (u, y, 0.010)], 0.0032, segs=5)
    for k in range(5):
        c = 2 * pi * k / 5 + a
        b.blob(u + r * 0.55 * cos(c), y + r * 0.55 * sin(c), 0.012, r * 0.46, r * 0.46, 0.008, 7, 4)
    b.blob(u, y, 0.018, r * 0.28, r * 0.28, 0.006, 6, 4)
for s in (-1, 1):
    for y, l in ((0.018, 0.075), (0.048, 0.060), (-0.030, 0.050)):
        b.tube_path([(s * 0.018, y, 0.006), (s * (0.018 + l * 0.55), y + 0.010, 0.014), (s * (0.018 + l), y - 0.006, 0.006)], [0.003, 0.010, 0.002], segs=6)
b.export("LuiSengChunCornerCarving", "luiSengChunCornerCarving", split_angle=0.8)
