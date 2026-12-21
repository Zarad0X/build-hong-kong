"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/lee-tung-ave/bench.py -- src/landmarks/lee-tung-ave/close/bench.js
Lee Tung Avenue European wrought-iron curved slatted boulevard bench with scrolled side frames.
Evidenced by 02_avenue_201701.jpg, 06_2023_01.jpg, 24_qre_2021.jpg, 37_HK_WC_Wan_Chai_Lee_Tung_Avenue_July_.jpg.
Local coords: origin at ground center (0, 0, 0), width 1.84 m along X, depth 0.68 m along Z, height 0.86 m.
"""
import sys
sys.dont_write_bytecode = True

from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from meshkit import MeshKit

k = MeshKit()

# Ergonomic S-curved bench profile in (y, d) facing +Z
curve_yd = [
    (0.38,  0.30),   # rolled front knee lip
    (0.43,  0.22),   # front seat
    (0.42,  0.06),   # mid seat hollow
    (0.44, -0.09),   # seat back crease
    (0.56, -0.17),   # lower lumbar
    (0.72, -0.24),   # mid backrest
    (0.84, -0.29),   # top backrest crest
    (0.86, -0.32),   # rolled top edge
]

# 1. Horizontal steel front/seat/back rails spanning full width (-0.90 .. +0.90 m)
for (y, d), r in [
    ((0.39, 0.29), 0.018),
    ((0.43, 0.10), 0.016),
    ((0.45, -0.09), 0.016),
    ((0.68, -0.22), 0.015),
    ((0.85, -0.30), 0.020),
]:
    k.tube_path([(-0.90, y, d), (0.90, y, d)], r, segs=6)

# 2. Curved vertical wrought-iron slats across the 1.80 m span (19 slats — signature dense European park bench!)
for i in range(19):
    u = -0.84 + i * (1.68 / 18)
    pts = [(u, y, d) for y, d in curve_yd]
    k.tube_path(pts, 0.011, segs=5)

# 3. Three cast-iron scrolled support legs & looped armrests (left, center brace, right)
for sx in (-0.86, 0.86):
    # Front cabriole leg curving from ground to front seat & curling into looped armrest
    front_leg = [
        (sx, 0.00,  0.29),
        (sx, 0.14,  0.25),
        (sx, 0.30,  0.23),
        (sx, 0.43,  0.21),
        (sx, 0.56,  0.20),
        (sx, 0.62,  0.12),
        (sx, 0.61, -0.04),
        (sx, 0.60, -0.18),
    ]
    k.tube_path(front_leg, 0.022, segs=6)
    # Rear sweeping leg from ground up backrest frame
    rear_leg = [
        (sx, 0.00, -0.31),
        (sx, 0.16, -0.25),
        (sx, 0.34, -0.18),
        (sx, 0.46, -0.11),
        (sx, 0.66, -0.21),
        (sx, 0.85, -0.30),
    ]
    k.tube_path(rear_leg, 0.022, segs=6)
    # Cross stretcher strut
    k.tube_path([(sx, 0.22, 0.23), (sx, 0.24, -0.22)], 0.016, segs=6)

# Center under-seat support rib
k.tube_path([(0.0, 0.38, 0.28), (0.0, 0.41, 0.06), (0.0, 0.43, -0.10), (0.0, 0.84, -0.29)], 0.015, segs=6)

k.export("LtaBench", "ltaBench", bevel=0.0, split_angle=0.65)
