"""blender -b --factory-startup --python-exit-code 1 -P studio/tools/temple-street/lantern.py -- src/landmarks/temple-street/close/lantern.js
Sculpted oblate finely-ribbed silk street lantern (廟街夜市扁圓細骨絲綢花燈籠) strung densely across
Temple Street (verified in 01.jpg, 47.jpg, 51.jpg, 62.jpg, 63.jpg).
Wider-than-tall oblate silhouette (diameter 0.52 m, body height 0.30 m, aspect ~1.73:1) with 20 fine ribs,
compact flat top & bottom gold collar rings, short suspension wire, and NO long hanging cone tassel.
Local coords: origin (0,0,0) at cable hook; lantern equator at y = -0.21 m, bottom cap at y = -0.38 m.
"""
import sys

sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from mesh_util import MeshBuilder

b = MeshBuilder()

# 1. Short top suspension wire stub (y = 0.00 .. -0.055 m)
b.tube((0.0, 0.00, 0.0), (0.0, -0.055, 0.0), 0.008, 0.008, segs=5, cap=True)

# 2. Compact flat top gold cap collar (y = -0.050 .. -0.072 m)
b.lathe([
    (0.088, -0.050),
    (0.104, -0.058),
    (0.100, -0.072),
], segs=16, cap_bottom=False, cap_top=True)

# 3. Sculpted 20-rib oblate silk lantern body (diameter 0.52 m x height 0.296 m, equator y = -0.215 m)
n_lat = 8
n_lon = 40  # 20 fine bamboo silk ribs x 2 (crest + slight valley)
rows = []
for j in range(n_lat + 1):
    theta = (0.43 * pi) * (1.0 - 2.0 * j / n_lat)
    y = -0.215 + 0.148 * sin(theta)
    r_base = 0.258 * (cos(theta) ** 0.90)
    pleat_amp = 0.0095 * (cos(theta) ** 1.2)
    ring = []
    for i in range(n_lon):
        a = 2.0 * pi * i / n_lon
        r = r_base + pleat_amp * (1.0 if i % 2 == 0 else -0.55)
        ring.append((r * cos(a), y, r * sin(a)))
    rows.append(b.row(ring))
b.loft(rows, closed=False, cap_ends=False)

# 4. Compact flat bottom gold cap collar (y = -0.358 .. -0.382 m, NO dangling cone tassel!)
b.lathe([
    (0.100, -0.358),
    (0.104, -0.370),
    (0.084, -0.380),
    (0.036, -0.384),
], segs=16, cap_bottom=True, cap_top=False)

b.export("TempleStreetLantern", "tsLantern", bevel=0.0, split_angle=0.92)
