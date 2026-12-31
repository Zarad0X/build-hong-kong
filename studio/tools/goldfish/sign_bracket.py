"""blender -b --factory-startup --python-exit-code 1 -P studio/tools/goldfish/sign_bracket.py -- src/landmarks/goldfish/close/sign-bracket.js
Sculpted Hong Kong projecting signboard welded steel angle-iron cantilever truss & twin diagonal tension rods.
Authentic industrial Mong Kok steelwork (rectilinear angle-iron gussets & cross-braces, zero European scroll curls).
Local coords: origin (0,0,0) at wall mounting center (d=0), truss projects along +Z (d = 0..1.38 m).
"""
from pathlib import Path
import sys
import bpy

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
from mesh_util import MeshBuilder

b = MeshBuilder()

L = 1.36
H = 0.36

# 1. Bolted steel wall anchor baseplates & vertical channel post
for y_anc in (-H, H, H + 0.52):
    b.box(0.0, y_anc, 0.02, 0.14, 0.16, 0.036)
b.box(0.0, 0.24, 0.036, 0.055, 2 * H + 0.62, 0.044)

# 2. Twin upper & lower horizontal angle-iron cantilever beams (d = 0.04 .. L)
for sy in (-H, H):
    for sx in (-0.045, 0.045):
        b.tube((sx, sy, 0.04), (sx, sy, L), 0.017, 0.016, segs=6)
    # Cross-ties welding left & right beams into a rigid HK box truss
    for dd in (0.34, 0.84, L - 0.04):
        b.box(0.0, sy, dd, 0.11, 0.026, 0.026)

# 3. Twin upper steel tension stay rods + diagonal truss web struts
for sx in (-0.05, 0.05):
    b.tube((sx, H + 0.52, 0.04), (sx * 0.8, H, L - 0.12), 0.012, 0.011, segs=6)
    b.tube((sx, H + 0.52, 0.04), (sx * 0.8, H, 0.68), 0.010, 0.010, segs=6)
    # Lower diagonal compression knee brace (authentic HK straight angle-iron strut!)
    b.tube((sx * 0.8, -H - 0.34, 0.04), (sx * 0.8, -H, 0.54), 0.014, 0.014, segs=6)

# 4. Vertical perimeter sign-box clamping posts & diagonal shear brace
for dd in (0.26, 0.80, L - 0.04):
    b.tube((0.0, -H, dd), (0.0, H, dd), 0.015, 0.015, segs=6)
b.tube((0.0, -H, 0.05), (0.0, H, 0.32), 0.012, 0.012, segs=6)
b.box(0.0, -H - 0.34, 0.02, 0.14, 0.12, 0.036)

b.export("GoldfishSignBracket", "gfSignBracket", bevel=0.0, split_angle=0.58)
