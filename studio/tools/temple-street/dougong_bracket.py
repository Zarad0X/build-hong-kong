"""blender -b --factory-startup --python-exit-code 1 -P studio/tools/temple-street/dougong_bracket.py -- src/landmarks/temple-street/close/dougong-bracket.js
Sculpted slim wine-red Chinese 一斗三升 dougong bracket set (斗栱) supporting the central roof soffit
above the upper main crossbeam of Temple Street Archway (matched closely to 01.jpg & 04.jpg!).
Only 2 freestanding brackets sit in the central bay (x = ±0.58 m) between the two rising inner posts
(x = ±1.79 m), leaving three wide open sky windows under the sleek white eaves soffit!
Local coords: origin (0,0,0) seated on top of upper red crossbeam (world y = 8.18 m), total height 0.76 m.
"""
import sys

sys.dont_write_bytecode = True

from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from mesh_util import MeshBuilder

b = MeshBuilder()

# 1. Slim flared base bearing block (大斗) + curved lateral bracket arms (泥道栱) spanning x = -0.21..+0.21 m
prof_arm = [
    (-0.105, 0.00),
    ( 0.105, 0.00),
    ( 0.135, 0.08),
    ( 0.205, 0.19),
    ( 0.215, 0.40),
    ( 0.135, 0.40),
    ( 0.135, 0.26),
    (-0.135, 0.26),
    (-0.135, 0.40),
    (-0.215, 0.40),
    (-0.205, 0.19),
    (-0.135, 0.08),
]
r0 = b.row([(u, y, -0.15) for u, y in prof_arm])
r1 = b.row([(u, y,  0.15) for u, y in prof_arm])
b.loft([r0, r1], closed=False, cap_ends=True)

# 2. Compact stepped lateral cap blocks (散斗) at arm tips (y = 0.40 .. 0.52 m, leaving generous air to soffit!)
for sx in (-0.175, 0.175):
    b.box(sx, 0.46, 0.0, 0.105, 0.12, 0.34)

# 3. Slim central vertical bearing stem (心柱 / 交互斗) rising cleanly to meet soffit at y = 0.76 m
b.box(0.0, 0.38, 0.0, 0.17, 0.76, 0.34)
b.box(0.0, 0.71, 0.0, 0.23, 0.10, 0.42)

# 4. Sleek transverse front-to-back curved cantilever corbel (華栱) along ±Z under the white eaves
prof_z = [
    (-0.16, 0.10),
    ( 0.16, 0.10),
    ( 0.22, 0.20),
    ( 0.28, 0.34),
    ( 0.33, 0.52),
    ( 0.34, 0.72),
    (-0.34, 0.72),
    (-0.33, 0.52),
    (-0.28, 0.34),
    (-0.22, 0.20),
]
rz0 = b.row([(-0.08, y, d) for d, y in prof_z])
rz1 = b.row([( 0.08, y, d) for d, y in prof_z])
b.loft([rz0, rz1], closed=False, cap_ends=True)

b.export("TempleStreetDougongBracket", "tsDougongBracket", bevel=0.006, split_angle=0.58)
