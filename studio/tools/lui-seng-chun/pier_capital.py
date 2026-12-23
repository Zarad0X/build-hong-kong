"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/lui-seng-chun/pier_capital.py -- src/landmarks/lui-seng-chun/close/pier-capital.js
Head of the granite arcade pier: a raised disc on each face, a band of upright reeds with rounded feet and a
plain slab. After ..._December_2020_SS2_05.jpg and Lui_Seng_Chun_part_2_in_April_2022.jpg (pier 0.68 m square).
Local coords: centred on the pier, y = 0 at the top of the shaft, 0.58 m high.
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin, pi, asin, hypot
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import Builder

b = Builder()

W = 0.68
H = W / 2


def square(y, h):
    return b.row([(-h, y, -h), (h, y, -h), (h, y, h), (-h, y, h)])


b.loft([square(y, h) for y, h in [(0, H), (0.27, H), (0.275, H + 0.010), (0.300, H + 0.012), (0.430, H + 0.020), (0.434, H + 0.044),
                                  (0.452, H + 0.052), (0.456, H + 0.062), (0.572, H + 0.066), (0.580, H + 0.058)]])
for side in range(4):
    c, s = [(1, 0), (0, 1), (-1, 0), (0, -1)][side]
    turn = lambda u, y, d: (u * c + d * s, y, -u * s + d * c)
    # Disc, slightly domed at its rim.
    rows = []
    for r, d in ((0.112, -0.004), (0.110, 0.022), (0.098, 0.032)):
        rows.append(b.row([turn(r * cos(2 * pi * i / 28), 0.10 + r * sin(2 * pi * i / 28), H + d) for i in range(28)]))
    b.loft(rows)
    # Reeds: half-round bars that end in a round foot.
    n = 11
    for i in range(n):
        u = -H + 0.032 + (W - 0.064) * i / (n - 1)
        prof = [(0.278, 0.35), (0.284, 0.75), (0.300, 1.0), (0.432, 1.0)]
        rows = []
        for y, k in prof:
            rows.append(b.row([turn(u + 0.026 * k * cos(pi - pi * j / 6), y, H + 0.010 + 0.026 * k * sin(pi * j / 6)) for j in range(7)]))
        b.loft(rows)
b.export("LuiSengChunPierCapital", "luiSengChunPierCapital", split_angle=0.62)
