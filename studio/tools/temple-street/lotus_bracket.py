"""blender -b --factory-startup --python-exit-code 1 -P studio/tools/temple-street/lotus_bracket.py -- src/landmarks/temple-street/close/lotus-bracket.js
Carved bronze-wood traditional Chinese scrolling lotus-cloud spandrel bracket (雀替) mounted underneath the
side ceramic frieze beams against the inner faces of the two crimson columns of Temple Street Archway
(verified in 03_2025_gate3.jpg & crop_arch_top.jpg).
Canonical orientation: u = 0 abuts the main column shaft; sweeps inward along +u to u = 0.62 m under the side bay.
Top y = 0.00 meets underside of lower main beam; drops gracefully to y = -0.40 m near the column.
"""
import sys

sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from mesh_util import MeshBuilder

b = MeshBuilder()

# 1. Main carved tapered spandrel web (curved cloud-scroll lower contour, thickness 0.14 m)
outline = [
    (0.00,  0.00),
    (0.62,  0.00),
    (0.62, -0.09),
    (0.54, -0.14),
    (0.46, -0.13),
    (0.38, -0.22),
    (0.28, -0.21),
    (0.18, -0.32),
    (0.09, -0.38),
    (0.00, -0.40),
]
r0 = b.row([(u, y, -0.07) for u, y in outline])
r1 = b.row([(u, y,  0.07) for u, y in outline])
b.loft([r0, r1], closed=False, cap_ends=True)

# 2. Raised relief scrolling cloud vines & lotus petals sculpted on BOTH front (+z) and back (-z) faces
for sz in (-1.0, 1.0):
    z0 = sz * 0.075
    # Primary sweeping S-scroll vine
    scroll1 = [
        (0.04, -0.34, z0),
        (0.10, -0.26, z0),
        (0.18, -0.19, z0),
        (0.28, -0.15, z0),
        (0.38, -0.12, z0),
        (0.49, -0.09, z0),
        (0.56, -0.05, z0),
    ]
    b.poly_tube(scroll1, [0.028, 0.026, 0.024, 0.022, 0.020, 0.017, 0.014], segs=6, cap=True)

    # Secondary upper volute curl near column
    scroll2 = [
        (0.06, -0.12, z0),
        (0.14, -0.07, z0),
        (0.22, -0.10, z0),
        (0.20, -0.17, z0),
        (0.13, -0.16, z0),
    ]
    b.poly_tube(scroll2, [0.022, 0.020, 0.018, 0.016, 0.014], segs=6, cap=True)

    # Lower petal scroll curl
    scroll3 = [
        (0.26, -0.16, z0),
        (0.34, -0.18, z0),
        (0.41, -0.14, z0),
        (0.38, -0.07, z0),
    ]
    b.poly_tube(scroll3, [0.018, 0.017, 0.015, 0.013], segs=6, cap=True)

# 3. Top decorative collar molding beneath the beam
b.box(0.31, -0.025, 0.0, 0.64, 0.05, 0.19)

b.export("TempleStreetLotusBracket", "tsLotusBracket", bevel=0.004, split_angle=0.60)
