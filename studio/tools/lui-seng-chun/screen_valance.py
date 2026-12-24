"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/lui-seng-chun/screen_valance.py -- src/landmarks/lui-seng-chun/close/screen-valance.js
One panel of the carved timber screen that carries the two gilt boards inside the corner door: a boarded frieze with a
cusped lower edge, a raised bead that follows it and ends in volutes, foliage in the two lower corners, thin battens.
After December_2020_SS2_35.jpg. Local metres: 1.0 wide (scaled to each side of the screen), y = 0 at the top, hangs down to -0.50.
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import Builder

b = Builder()

def edge(u):
    """Lower edge: deep at both ends, a flat arch with three cusps between."""
    k = abs(u) / 0.5
    y = -0.175 - 0.040 * k ** 2
    y -= 0.016 * abs(sin(u * pi * 3.0)) ** 0.7 * (k < 0.70)
    if k > 0.62:
        t = (k - 0.62) / 0.38
        y -= 0.255 * t * t * (3 - 2 * t)
    return y


N = 72
line = [(-0.5 + i / N, edge(-0.5 + i / N)) for i in range(N + 1)]
for (u0, y0), (u1, y1) in zip(line, line[1:]):
    b.prism_d([(u0, y0), (u1, y1), (u1, 0.0), (u0, 0.0)], -0.020, 0.020)
b.tube_path([(u, y + 0.004, 0.020) for u, y in line], 0.0105, segs=8)
b.box(0, -0.018, 0.022, 1.0, 0.036, 0.040)
b.box(0, -0.052, 0.022, 1.0, 0.012, 0.022)
for u in (-0.32, -0.17, 0.17, 0.32):
    b.box(u, (edge(u) - 0.06) / 2, 0.021, 0.012, abs(edge(u)) - 0.06, 0.014)


def volute(u, y, r, turn, s, w=0.007):
    pts = [(u + s * r * (1 - i / 26) * cos(turn + i * 0.42), y + r * (1 - i / 26) * sin(turn + i * 0.42), 0.026) for i in range(24)]
    b.tube_path(pts, [w * (1 - 0.6 * i / 23) for i in range(24)], segs=6)


for s in (-1, 1):
    volute(s * 0.385, -0.262, 0.026, 0.3, s)
    volute(s * 0.165, edge(0.165) + 0.016, 0.017, 0.0, s, 0.005)
    # A spray of leaves and berries that rises from the corner.
    stem = [(s * (0.47 - 0.10 * t - 0.03 * sin(t * 5)), -0.40 + 0.31 * t, 0.026) for t in (0, 0.2, 0.4, 0.6, 0.8, 1.0)]
    b.tube_path(stem, [0.007, 0.0065, 0.006, 0.005, 0.004, 0.003], segs=6)
    for i, (u, y, d) in enumerate(stem[1:]):
        for k in (-1, 1):
            b.tube_path([(u, y, d), (u + k * 0.024, y + 0.018, d + 0.006), (u + k * 0.044, y + 0.012 + 0.018 * (i % 2), d)], [0.003, 0.0095, 0.002], segs=6)
        b.blob(u, y + 0.012, d + 0.004, 0.008, 0.008, 0.007, 7, 4)
b.export("LuiSengChunScreenValance", "luiSengChunScreenValance", split_angle=0.7)
