"""blender -b --factory-startup --python-exit-code 1 -P studio/tools/temple-street/dougong_bracket.py -- src/landmarks/temple-street/close/dougong-bracket.js
Sculpted bold solid brick-vermilion stepped bracket corbel (斗栱 / 駝峰座斗) supporting the central roof soffit
above the upper main crossbeam of Temple Street Archway (matched closely to 01.jpg & 46.jpg!).
Features a clean solid stepped bearing block (大斗) with smooth sweeping concave curved lateral arms (栱) and
transverse projecting cantilever shoulder supporting the white plaster eaves soffit without thin prong gaps.
Local coords: origin (0,0,0) seated on top of upper red crossbeam (world y = 8.24 m), total height 0.66 m.
"""
import sys

sys.dont_write_bytecode = True

from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from mesh_util import MeshBuilder

b = MeshBuilder()

# 1. Main sculpted solid stepped lateral bracket profile along X (swept cleanly across Z = 0.42 m)
#    Matches the bold, solid curved-shoulder silhouette of all 4 red brackets in 01.jpg & 46.jpg!
prof_x = [
    (-0.19, 0.00),
    ( 0.19, 0.00),
    ( 0.24, 0.05),
    ( 0.30, 0.14),
    ( 0.33, 0.26),
    ( 0.34, 0.42),
    ( 0.38, 0.52),
    ( 0.39, 0.66),
    (-0.39, 0.66),
    (-0.38, 0.52),
    (-0.34, 0.42),
    (-0.33, 0.26),
    (-0.30, 0.14),
    (-0.24, 0.05),
]
r0 = b.row([(u, y, -0.21) for u, y in prof_x])
r1 = b.row([(u, y,  0.21) for u, y in prof_x])
b.loft([r0, r1], closed=False, cap_ends=True)

# 2. Central vertical bearing core & stepped cap molding (升斗)
b.box(0.0, 0.34, 0.0, 0.24, 0.64, 0.48)
b.box(0.0, 0.60, 0.0, 0.42, 0.12, 0.56)

# 3. Transverse front-to-back curved cantilever corbel (華栱) projecting along ±Z under the white eaves
prof_z = [
    (-0.22, 0.08),
    ( 0.22, 0.08),
    ( 0.30, 0.15),
    ( 0.38, 0.28),
    ( 0.43, 0.44),
    ( 0.44, 0.62),
    (-0.44, 0.62),
    (-0.43, 0.44),
    (-0.38, 0.28),
    (-0.30, 0.15),
]
rz0 = b.row([(-0.13, y, d) for d, y in prof_z])
rz1 = b.row([( 0.13, y, d) for d, y in prof_z])
b.loft([rz0, rz1], closed=False, cap_ends=True)

b.export("TempleStreetDougongBracket", "tsDougongBracket", bevel=0.008, split_angle=0.58)
