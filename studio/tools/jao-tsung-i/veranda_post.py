"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/jao-tsung-i/veranda_post.py -- src/landmarks/jao-tsung-i/close/veranda-post.js
Slender turned colonial cast-iron verandah column with restrained low chamfered plinth pad,
refined base collar, tapered shaft, bell capital, and paired S-curve scrollwork eaves brackets
for Jao Tsung-I Academy Lower Zone Heritage Hall (保育館, verified on 03.jpg & 14.jpg).
Origin at verandah paving level (0, 0, 0), total height 2.86 m (+Y).
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import MeshBuilder

b = MeshBuilder()

# 1. Restrained low chamfered pad plinth (0.00..0.075 m, sleek proportions matching 03.jpg & 14.jpg!)
b.tapered_box(0.0, 0.00, 0.0, 0.175, 0.175, 0.055, 0.168, 0.168)
b.tapered_box(0.0, 0.055, 0.0, 0.168, 0.168, 0.078, 0.140, 0.140)

# 2. Slender turned cast-iron column profile (0.078..2.79 m)
profile = [
    (0.078, 0.070),
    (0.115, 0.070),
    (0.140, 0.074),  # restrained base collar torus
    (0.165, 0.062),
    (0.195, 0.056),  # slender neck transition
    (0.220, 0.060),  # crisp upper collar ring
    (0.248, 0.052),  # slender shaft foot
    (1.100, 0.050),
    (1.900, 0.047),
    (2.510, 0.044),  # shaft top
    (2.535, 0.055),  # astragal ring
    (2.560, 0.046),
    (2.620, 0.052),  # necking
    (2.675, 0.068),  # bell capital swell
    (2.735, 0.086),
    (2.775, 0.092),  # abacus neck
    (2.790, 0.092),
]
b.lathe_y(profile, 0.0, 0.0, segs=16)

# Compact square cast-iron capital abacus plate (2.79..2.86 m)
b.box(0.0, 2.825, 0.0, 0.21, 0.07, 0.21)

# 3. Paired delicate curved iron eaves knee-brackets along +/-u (facade beam direction)
for s in (-1.0, 1.0):
    pts = []
    rads = []
    steps = 10
    for i in range(steps + 1):
        t = i / steps
        u = s * (0.045 + 0.34 * (t ** 0.85))
        y = 2.38 + 0.40 * (1.0 - (1.0 - t) ** 1.75)
        pts.append((u, y, 0.0))
        rads.append(0.018 - 0.003 * abs(t - 0.5))
    b.tube_path(pts, rads, segs=8)
    ring_u, ring_y, rr = s * 0.150, 2.665, 0.052
    ring_pts = [(ring_u + rr * cos(2 * pi * k / 12), ring_y + rr * sin(2 * pi * k / 12), 0.0) for k in range(13)]
    b.tube_path(ring_pts, [0.011] * 13, segs=6, cap_ends=False)

b.export("JtiaVerandaPost", "jtiaVerandaPost", bevel=0.002, split_angle=0.58)
