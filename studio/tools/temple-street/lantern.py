"""blender -b --factory-startup --python-exit-code 1 -P studio/tools/temple-street/lantern.py -- src/landmarks/temple-street/close/lantern.js
Sculpted 16-rib pleated oblate traditional Chinese street lantern (廟街夜市花燈籠) strung in overhead rows
along Temple Street (verified in 04_2025_food_stalls.jpg, 05_2025_looking_from_jordan.jpg, 07_2024_apr_02.jpg).
Features fluted pumpkin-like pleated silk body, upper & lower flared collars, suspension bail, and hanging tassel.
Local coords: origin (0,0,0) at top suspension hook (cable attachment point); hangs down to y = -0.62 m.
Body radius = 0.24 m (diameter 0.48 m), oblate height = 0.34 m.
"""
import sys

sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from mesh_util import MeshBuilder

b = MeshBuilder()

# 1. Top suspension rod & bail ring (y = 0.00 down to -0.08 m)
b.tube((0.0, 0.00, 0.0), (0.0, -0.08, 0.0), 0.012, 0.012, segs=6, cap=True)

# 2. Upper flared decorative cap collar (y = -0.07 .. -0.12 m)
b.lathe([
    (0.085, -0.070),
    (0.105, -0.085),
    (0.115, -0.105),
    (0.102, -0.120),
], segs=16, cap_bottom=False, cap_top=True)

# 3. Sculpted 16-rib pleated oblate silk lantern body (y = -0.115 .. -0.455 m, equator at y = -0.285 m)
n_lat = 9
n_lon = 32  # 16 ribs x 2 (crest + valley per rib!)
rows = []
for j in range(n_lat + 1):
    # Angle from top pole (+pi/2) to bottom pole (-pi/2), truncated at collar radii
    theta = (0.42 * pi) * (1.0 - 2.0 * j / n_lat)
    y = -0.285 + 0.175 * sin(theta)
    r_base = 0.238 * cos(theta)
    # Rib pleating strongest at equator, fading smoothly at collars
    pleat_amp = 0.018 * (cos(theta) ** 1.3)
    ring = []
    for i in range(n_lon):
        a = 2.0 * pi * i / n_lon
        r = r_base + pleat_amp * (1.0 if i % 2 == 0 else -0.65)
        ring.append((r * cos(a), y, r * sin(a)))
    rows.append(b.row(ring))
b.loft(rows, closed=False, cap_ends=False)

# 4. Lower decorative cap collar (y = -0.450 .. -0.495 m)
b.lathe([
    (0.102, -0.450),
    (0.114, -0.468),
    (0.100, -0.486),
    (0.075, -0.495),
], segs=16, cap_bottom=True, cap_top=False)

# 5. Hanging silk knot bead & flared tassel (y = -0.495 .. -0.65 m)
b.lathe([
    (0.016, -0.495),
    (0.028, -0.515),
    (0.015, -0.535),
    (0.030, -0.560),
    (0.044, -0.645),
    (0.026, -0.652),
], segs=10, cap_bottom=True, cap_top=False)

b.export("TempleStreetLantern", "tsLantern", bevel=0.0, split_angle=0.88)
