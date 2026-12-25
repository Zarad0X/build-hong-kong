"""blender -b --factory-startup --python-exit-code 1 -P studio/tools/repulse-bay/oval_sign_plaque.py -- src/landmarks/repulse-bay/close/oval-sign-plaque.js
Sculpted double-moulded oval entrance medallion plaque for The Repulse Bay (淺水灣影灣園)
mounted along Repulse Bay Road above the car park & terrace wall (verified against 2012 &
2016 Ank Kumar 05 close-up photos).
Origin: rear center mount (0, 0, 0), facing outward +d; width 4.60 m (u), height 2.25 m (y),
total relief depth 0.34 m (+d). Vector script lettering sits cleanly in the recessed oval field.
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import MeshBuilder

b = MeshBuilder()

# Build elliptical moulded plaque as concentric oval rings from back mount to front recessed face
rx = 2.30
ry = 1.12
segs = 44

# Profile: (scale_r, d_out) creating a solid backplate, outer curved ovolo rim, groove, inner bead,
# and flat recessed central medallion face at d = 0.22 m
profile = [
    (0.02, 0.00),
    (1.00, 0.00),
    (1.02, 0.08),
    (1.00, 0.22),
    (0.96, 0.32),  # outer moulded torus peak
    (0.91, 0.34),
    (0.87, 0.28),  # inner stepped reveal
    (0.84, 0.29),  # inner accent fillet
    (0.81, 0.22),  # recessed flat medallion face
    (0.02, 0.22),
]

rows = []
for sc, d_val in profile:
    pts = [
        (rx * sc * cos(2.0 * pi * i / segs), ry * sc * sin(2.0 * pi * i / segs), d_val)
        for i in range(segs)
    ]
    rows.append(b.row(pts))
b.loft(rows, closed=False, cap_ends=True)

b.export("RepulseBayOvalSignPlaque", "rbOvalSignPlaque", bevel=0.0, split_angle=0.58)
