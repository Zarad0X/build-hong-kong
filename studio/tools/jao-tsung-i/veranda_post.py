"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/jao-tsung-i/veranda_post.py -- src/landmarks/jao-tsung-i/close/veranda-post.js
Turned colonial cast-iron verandah column with chamfered granite plinth, moulded base collar,
slender tapered shaft, bell capital, and paired S-curve scrollwork eaves brackets for
Jao Tsung-I Academy Lower Zone Heritage Hall (保育館).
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

# 1. Chamfered square stone plinth block (0.00..0.18 m)
b.tapered_box(0.0, 0.00, 0.0, 0.24, 0.24, 0.14, 0.23, 0.23)
b.tapered_box(0.0, 0.14, 0.0, 0.23, 0.23, 0.18, 0.19, 0.19)

# 2. Turned cast-iron column profile (0.18..2.78 m)
profile = [
    (0.180, 0.095),
    (0.210, 0.095),
    (0.235, 0.104),  # base torus bulge
    (0.265, 0.088),
    (0.295, 0.074),  # scotia neck
    (0.320, 0.080),  # upper collar ring
    (0.350, 0.068),  # shaft foot
    (1.100, 0.065),
    (1.900, 0.060),
    (2.500, 0.056),  # shaft top
    (2.525, 0.068),  # astragal ring
    (2.550, 0.057),
    (2.610, 0.062),  # necking
    (2.660, 0.078),  # bell capital swell
    (2.720, 0.098),
    (2.765, 0.106),  # abacus neck
    (2.780, 0.106),
]
b.lathe_y(profile, 0.0, 0.0, segs=18)

# Square cast-iron capital abacus plate (2.78..2.86 m)
b.box(0.0, 2.82, 0.0, 0.24, 0.08, 0.24)

# 3. Paired decorative curved iron eaves knee-brackets along +/-u (facade beam direction)
for s in (-1.0, 1.0):
    pts = []
    rads = []
    steps = 10
    for i in range(steps + 1):
        t = i / steps
        # Graceful concave quarter-arc brace from shaft (y=2.34) out to eaves beam (u=0.42, y=2.76)
        u = s * (0.055 + 0.38 * (t ** 0.85))
        y = 2.34 + 0.43 * (1.0 - (1.0 - t) ** 1.75)
        pts.append((u, y, 0.0))
        rads.append(0.022 - 0.004 * abs(t - 0.5))
    b.tube_path(pts, rads, segs=8)
    # Small decorative circular ring tucked into the spandrel corner
    ring_u, ring_y, rr = s * 0.165, 2.645, 0.058
    ring_pts = [(ring_u + rr * cos(2 * pi * k / 12), ring_y + rr * sin(2 * pi * k / 12), 0.0) for k in range(13)]
    b.tube_path(ring_pts, [0.013] * 13, segs=6, cap_ends=False)

b.export("JtiaVerandaPost", "jtiaVerandaPost", bevel=0.002, split_angle=0.58)
