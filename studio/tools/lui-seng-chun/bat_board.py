"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/lui-seng-chun/bat_board.py -- src/landmarks/lui-seng-chun/close/bat-board.js
Carved timber board over the white door behind the counter: cloth swags along the top, a winged motif in the middle and a
cusped foot with leaf ends. After December_2020_SS2_35.jpg. Local metres: 1.0 wide, y = 0 at the top, sides 1.18 long.
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import Builder

b = Builder()

def foot(u):
    k = abs(u) / 0.5
    return -0.80 - 0.03 * abs(sin(u * 12)) - (0.36 * ((k - 0.35) / 0.65) ** 1.5 if k > 0.35 else 0)


N = 48
line = [(-0.5 + i / N, foot(-0.5 + i / N)) for i in range(N + 1)]
for (u0, y0), (u1, y1) in zip(line, line[1:]):
    b.prism_d([(u0, y0), (u1, y1), (u1, 0.0), (u0, 0.0)], -0.016, 0.016)
b.tube_path([(u, y, 0.016) for u, y in line], 0.012, segs=8)
b.box(0, -0.012, 0.012, 1.04, 0.024, 0.060)
for s in (-1, 1):
    b.box(s * 0.488, -0.56, 0.012, 0.024, 1.10, 0.040)
    # Swag with a hanging tassel at the corner.
    for q in (0.0, 0.022, 0.044):
        b.tube_path([(s * (0.02 + 0.40 * t), -0.055 - q - (0.115 - q) * sin(pi * t), 0.020) for t in [i / 12 for i in range(13)]], 0.0095, segs=6)
    for y in (-0.10, -0.14, -0.19, -0.24):
        b.blob(s * 0.43, y, 0.022, 0.017, 0.024, 0.012, 8, 4)
    # Wings of the central motif: three feathers and a curl each.
    for k in range(4):
        b.tube_path([(s * 0.02, -0.50 + 0.01 * k, 0.022), (s * (0.09 + 0.012 * k), -0.44 - 0.035 * k, 0.034), (s * (0.17 - 0.012 * k), -0.45 - 0.045 * k, 0.026), (s * (0.19 - 0.022 * k), -0.49 - 0.050 * k, 0.020)],
                    [0.010, 0.019, 0.014, 0.004], segs=7)
    b.tube_path([(s * (0.055 + 0.035 * (1 - i / 16) * cos(1.2 + i * 0.5)), -0.64 + 0.035 * (1 - i / 16) * sin(1.2 + i * 0.5), 0.024) for i in range(15)], 0.0065, segs=6)
    # Leaf ends at the foot.
    for k in range(4):
        b.tube_path([(s * 0.47, -1.12 + 0.075 * k, 0.018), (s * (0.44 - 0.012 * k), -1.09 + 0.08 * k, 0.034), (s * (0.40 - 0.01 * k), -1.04 + 0.085 * k, 0.020)], [0.012, 0.017, 0.003], segs=6)
b.blob(0, -0.50, 0.022, 0.030, 0.045, 0.026)
b.blob(0, -0.43, 0.024, 0.022, 0.024, 0.022)
b.blob(0, -0.58, 0.022, 0.018, 0.034, 0.018)
b.export("LuiSengChunBatBoard", "luiSengChunBatBoard", split_angle=0.7)
