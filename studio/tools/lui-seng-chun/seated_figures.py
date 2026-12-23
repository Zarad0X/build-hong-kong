"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/lui-seng-chun/seated_figures.py -- src/landmarks/lui-seng-chun/close/seated-figures.js
The two bronze figures in the yard: a physician takes the pulse of a seated man; both in long robes with top-knots and small
beards, knees almost touching. After December_2020_SS2_06.jpg and December_2022_Px3_21.jpg; folds and faces simplified.
Local metres: ground at y = 0, midway between the two, u towards the man with the raised hand, d towards the viewer.
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import Builder

b = Builder()

def figure(place, lean, raised, phase):
    """Built facing +z of its own frame (x to its left hand), then placed: place(x, y, z) -> (u, y, d)."""
    def bend(y):
        return lean * max(0.0, y - 0.50) ** 1.3

    # Robe and body: rings of (height, centre z, half width, half depth, depth of the folds).
    body = [(0.00, 0.20, 0.350, 0.400, 0.105), (0.03, 0.21, 0.350, 0.395, 0.105), (0.12, 0.22, 0.318, 0.365, 0.100), (0.24, 0.21, 0.288, 0.340, 0.085),
            (0.36, 0.19, 0.282, 0.335, 0.060), (0.44, 0.17, 0.286, 0.335, 0.026), (0.50, 0.12, 0.270, 0.285, 0.022), (0.55, 0.05, 0.236, 0.205, 0.018),
            (0.62, 0.00, 0.205, 0.160, 0.014), (0.72, -0.01, 0.206, 0.146, 0.012), (0.84, 0.00, 0.230, 0.150, 0.012), (0.94, 0.00, 0.232, 0.134, 0.010),
            (1.00, 0.00, 0.176, 0.104, 0.006), (1.04, 0.01, 0.092, 0.074, 0.0), (1.08, 0.015, 0.060, 0.060, 0.0), (1.14, 0.025, 0.054, 0.056, 0.0)]
    rows, n = [], 40
    for y, z, rx, rz, f in body:
        ring = []
        for i in range(n):
            a = 2 * pi * i / n
            k = 1 + f * (sin(a * 7 + phase + y * 5) + 0.5 * sin(a * 12 - y * 7 + phase * 2)) * (0.4 + 0.6 * max(0, sin(a)))
            # Knees: two rounded corners in front.
            knee = 1 + (0.10 * max(0, cos(2 * (a - pi / 2)) * -1) if 0.30 < y < 0.52 and sin(a) > 0 else 0)
            ring.append(place(rx * k * knee * cos(a), y, z + bend(y) + rz * k * knee * sin(a)))
        rows.append(b.row(ring))
    b.loft(rows)

    def ball(x, y, z, rx, ry, rz, segs=14, rings=8):
        part = []
        for i in range(rings + 1):
            t = pi * (0.03 + 0.94 * i / rings)
            part.append(b.row([place(x + rx * sin(t) * cos(2 * pi * k / segs), y - ry * cos(t), z + bend(y) + rz * sin(t) * sin(2 * pi * k / segs)) for k in range(segs)]))
        b.loft(part)

    def limb(points, radii, segs=10):
        # Rounded joints, so that sleeves have no flat ends.
        if isinstance(radii, list) and radii[0] > 0.05:
            for (x, y, z), r in zip(points[:-1], radii):
                p = [b.row([place(x + r * sin(t) * cos(k * pi / 6), y - r * cos(t), z + r * sin(t) * sin(k * pi / 6)) for k in range(12)]) for t in [pi * (0.04 + 0.92 * i / 6) for i in range(7)]]
                b.loft(p)
        b.tube_path([place(x, y, z) for x, y, z in points], radii, segs=segs)

    # Head: skull, jaw, nose, ears, hair with a top-knot, beard.
    ball(0, 1.222, 0.036, 0.086, 0.110, 0.100)
    ball(0, 1.165, 0.062, 0.052, 0.045, 0.055, 10, 5)
    ball(0, 1.212, 0.138, 0.016, 0.030, 0.022, 8, 5)
    ball(0, 1.176, 0.132, 0.024, 0.008, 0.012, 8, 4)
    for s in (-1, 1):
        ball(s * 0.034, 1.232, 0.124, 0.017, 0.008, 0.010, 8, 4)
    ball(0, 1.254, 0.114, 0.058, 0.011, 0.024, 10, 4)
    for s in (-1, 1):
        ball(s * 0.090, 1.215, 0.030, 0.014, 0.034, 0.022, 8, 4)
    ball(0, 1.268, 0.004, 0.090, 0.078, 0.092)
    ball(0, 1.355, -0.005, 0.030, 0.026, 0.030, 10, 5)
    ball(0, 1.385, -0.005, 0.040, 0.030, 0.038, 10, 5)
    z = bend(1.12)
    limb([(0, 1.150, z + 0.112), (0, 1.105, z + 0.122), (0, 1.045, z + 0.112)], [0.030, 0.022, 0.008], 8)
    # Collar.
    limb([(-0.085, 1.045, bend(1.04) + 0.055), (0, 0.990, bend(0.99) + 0.118), (0.085, 1.045, bend(1.04) + 0.055)], 0.013, 6)
    s0 = bend(0.93)
    if raised:
        # One hand lifted before the chest with a pointing finger, the other laid on the knee, palm up.
        limb([(-0.185, 0.930, s0), (-0.265, 0.790, s0 + 0.030), (-0.255, 0.690, s0 + 0.090), (-0.130, 0.760, s0 + 0.225), (-0.090, 0.800, s0 + 0.245)], [0.086, 0.092, 0.100, 0.092, 0.066])
        limb([(-0.090, 0.800, s0 + 0.245), (-0.070, 0.850, s0 + 0.258), (-0.055, 0.870, s0 + 0.262)], [0.028, 0.033, 0.026], 8)
        limb([(-0.058, 0.872, s0 + 0.262), (-0.020, 0.905, s0 + 0.280)], [0.011, 0.008], 6)
        limb([(0.185, 0.930, s0), (0.270, 0.760, s0 + 0.040), (0.260, 0.620, s0 + 0.130), (0.185, 0.560, 0.330), (0.120, 0.550, 0.420)], [0.086, 0.092, 0.096, 0.084, 0.060])
        limb([(0.120, 0.550, 0.420), (0.080, 0.548, 0.480), (0.040, 0.545, 0.525)], [0.027, 0.034, 0.014], 8)
    else:
        # The physician: two fingers on the other man's wrist, the left hand gathered at his chest.
        limb([(-0.185, 0.930, s0), (-0.265, 0.760, s0 + 0.060), (-0.230, 0.640, s0 + 0.170), (-0.150, 0.605, 0.390), (-0.090, 0.600, 0.455)], [0.086, 0.092, 0.092, 0.078, 0.056])
        limb([(-0.090, 0.600, 0.455), (-0.050, 0.590, 0.510), (-0.010, 0.575, 0.550)], [0.026, 0.031, 0.012], 8)
        limb([(0.185, 0.930, s0), (0.262, 0.780, s0 + 0.040), (0.235, 0.710, s0 + 0.130), (0.120, 0.800, s0 + 0.190)], [0.086, 0.092, 0.096, 0.064])
        limb([(0.120, 0.800, s0 + 0.190), (0.080, 0.850, s0 + 0.180), (0.060, 0.885, s0 + 0.165)], [0.027, 0.033, 0.014], 8)
    # Girdle and the toes of the shoes.
    limb([(0.214 * cos(t), 0.60, bend(0.60) + 0.02 + 0.178 * sin(t)) for t in [2 * pi * i / 20 for i in range(20)]] + [(0.214, 0.60, bend(0.60) + 0.02)], 0.014, 6)
    for s in (-1, 1):
        ball(s * 0.13, 0.030, 0.600, 0.052, 0.032, 0.085, 10, 5)


def stand(u, d, angle):
    c, s = cos(angle), sin(angle)
    return lambda x, y, z: (u + x * c + z * s, y, d - x * s + z * c)


# Left: the physician, turned to the right and leaning in. Right: the patient, half turned to the viewer.
figure(stand(-0.50, -0.03, 1.12), 0.30, False, 0.4)
figure(stand(0.47, -0.12, -0.92), 0.03, True, 2.1)
b.export("LuiSengChunSeatedFigures", "luiSengChunSeatedFigures", split_angle=1.4, sculpt=(0.0075, 2, 0.034))
