"""blender -b --factory-startup --python-exit-code 1 -P studio/tools/temple-street/column_plinth.py -- src/landmarks/temple-street/close/column-plinth.js
Turned traditional Chinese cream-stone drum column plinth (石柱礎) supporting the two crimson cylindrical columns
of Temple Street Archway (verified in 01_2025_front_gate1.jpg, 08_2024_apr_03.jpg, 10_2018_south_ssg09.jpg).
Features stepped circular foot ring, tall cylindrical drum base, smooth ogee taper, and carved collar astragal.
Local coords: origin (0,0,0) at pavement contact; height 0.94 m; top receives crimson column radius 0.43 m.
"""
import sys

sys.dont_write_bytecode = True

from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from mesh_util import MeshBuilder

b = MeshBuilder()

# Lathe profile (radius, y) matched to 01_2025_front_gate1.jpg & 08_2024_apr_03.jpg
profile = [
    (0.555, 0.00),  # ground plinth foot
    (0.555, 0.10),  # vertical lower kick band
    (0.538, 0.14),  # lower chamfer
    (0.515, 0.16),  # recessed reveal
    (0.522, 0.20),  # rounded torus ring
    (0.516, 0.24),  # main drum lower edge
    (0.506, 0.72),  # gently tapered tall stone drum body
    (0.518, 0.76),  # upper shoulder ogee flare
    (0.505, 0.81),  # ogee convex curve
    (0.476, 0.85),  # scotia necking
    (0.484, 0.88),  # top astragal bead ring
    (0.464, 0.91),  # upper bevel collar
    (0.442, 0.94),  # top seat under crimson column shaft (r=0.43)
]
b.lathe(profile, segs=28, cap_bottom=True, cap_top=True)

b.export("TempleStreetColumnPlinth", "tsColumnPlinth", bevel=0.0, split_angle=0.72)
