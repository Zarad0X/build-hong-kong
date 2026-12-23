"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/lui-seng-chun/name_relief.py -- src/landmarks/lui-seng-chun/close/name-relief.js
The three raised characters of the shop name on the roof pediments (right to left 雷 生 春), brush strokes
traced from the fronts seen in Lui_Seng_Chun_part_2_in_April_2022.jpg. Every stroke is a low, rounded bar whose
width follows the brush. Local metres: u across (0 = middle of the name), y up (0 = foot), d out of the wall.
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin, pi, asin, hypot
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import Builder

b = Builder()

# x, y, half-width in picture units; 1 unit = 1.62 mm on the building.
STROKES = [
    # 春
    [(95, 175, 30), (150, 165, 30), (230, 150, 24), (345, 115, 21)],
    [(130, 255, 25), (200, 240, 24), (300, 210, 19)],
    [(85, 345, 24), (180, 320, 21), (260, 300, 21), (360, 300, 28)],
    [(230, 62, 16), (232, 95, 34), (225, 170, 21), (205, 260, 19), (180, 330, 19), (112, 402, 13)],
    [(215, 310, 13), (260, 360, 25), (320, 400, 20)],
    [(160, 396, 11), (230, 382, 13), (300, 396, 16)],
    # 生
    [(640, 185, 22), (655, 215, 34), (610, 270, 23), (530, 335, 15)],
    [(650, 255, 19), (700, 275, 25), (780, 250, 25), (825, 215, 18)],
    [(745, 78, 20), (740, 122, 38), (728, 220, 21), (725, 300, 21), (730, 362, 19)],
    [(645, 375, 15), (720, 367, 21), (790, 350, 27), (792, 332, 14)],
    # 雷
    [(1100, 110, 21), (1140, 115, 29), (1200, 95, 23), (1255, 80, 21)],
    [(1035, 185, 9), (1002, 255, 22), (995, 305, 23)],
    [(1020, 245, 13), (1100, 205, 19), (1180, 165, 17), (1290, 155, 12), (1368, 176, 25), (1312, 195, 11)],
    [(1180, 110, 17), (1180, 200, 21), (1180, 300, 23), (1195, 402, 19)],
    [(1110, 260, 15), (1095, 308, 19), (1120, 330, 11)],
    [(1235, 170, 13), (1250, 240, 15), (1262, 276, 19), (1205, 262, 11)],
    [(1065, 385, 15), (1120, 355, 19), (1200, 330, 17), (1280, 330, 19), (1300, 362, 21), (1270, 404, 17)],
    [(1105, 360, 11), (1100, 404, 11)],
]
S = 0.00162


def catmull(p, n=4):
    q = [p[0]] + p + [p[-1]]
    out = []
    for i in range(1, len(q) - 2):
        for k in range(n):
            t = k / n
            out.append(tuple(0.5 * (2 * q[i][c] + (q[i + 1][c] - q[i - 1][c]) * t
                       + (2 * q[i - 1][c] - 5 * q[i][c] + 4 * q[i + 1][c] - q[i + 2][c]) * t * t
                       + (3 * q[i][c] - q[i - 1][c] - 3 * q[i + 1][c] + q[i + 2][c]) * t ** 3) for c in range(3)))
    return out + [p[-1]]


for stroke in STROKES:
    line = catmull(stroke)
    a, z = line[0], line[-1]
    # Rounded ends: one narrower ring before the first and after the last point.
    def beyond(p, q, k, f):
        l = hypot(p[0] - q[0], p[1] - q[1]) or 1
        return (p[0] + (p[0] - q[0]) / l * p[2] * k, p[1] + (p[1] - q[1]) / l * p[2] * k, p[2] * f)
    line = [beyond(a, line[1], 0.85, 0.35)] + line + [beyond(z, line[-2], 0.85, 0.35)]
    rows = []
    for i, (x, y, r) in enumerate(line):
        p, q = line[max(0, i - 1)], line[min(len(line) - 1, i + 1)]
        l = hypot(q[0] - p[0], q[1] - p[1]) or 1
        nx, ny = -(q[1] - p[1]) / l, (q[0] - p[0]) / l
        h = min(0.055, 0.016 + r * 0.0013)
        rows.append(b.row([((x + nx * r * c - 730) * S, (405 - y - ny * r * c) * S, d * h - 0.004)
                           for c, d in [(-1, 0), (-0.94, 0.55), (-0.55, 0.95), (0, 1.05), (0.55, 0.95), (0.94, 0.55), (1, 0)]]))
    b.loft(rows)

b.export("LuiSengChunName", "luiSengChunName", split_angle=0.9)
