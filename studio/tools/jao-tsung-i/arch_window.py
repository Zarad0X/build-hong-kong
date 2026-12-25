"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/jao-tsung-i/arch_window.py -- src/landmarks/jao-tsung-i/close/arch-window.js
Segmental-arched colonial red-brick window surround (11 radiating brick voussoir header arch stones
with deep curved arch soffit reveal & brick reveal jamb stops) for Jao Tsung-I Academy Lower Zone
(Art Gallery & Heritage Hall, 1910s brick pavilions). Dressed pale-grey granite sills are placed
separately in jao-tsung-i.js so granite & aged brickwork carry distinct authentic materials.
Origin at sill centerline base (0, 0, 0), window clear opening w=1.24 m, h=2.14 m, facing +Z.
"""
import sys
sys.dont_write_bytecode = True

from math import acos, cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import MeshBuilder

b = MeshBuilder()

W = 1.24
H = 2.14
hw = W / 2.0

# 1. Segmental brick voussoir arch crowning the opening (radius R = 1.55 m, subtle authentic arch crown)
R = 1.55
cy = H - (R * R - hw * hw) ** 0.5
a_span = pi * 0.5 - acos(hw / R)
n_vous = 11
ring_thick = 0.24
for k in range(n_vous):
    a0 = pi * 0.5 + a_span - (2.0 * a_span) * (k + 0.05) / n_vous
    a1 = pi * 0.5 + a_span - (2.0 * a_span) * (k + 0.95) / n_vous
    r_in = R - 0.02
    r_out = R + ring_thick + (0.018 if k == n_vous // 2 else 0.0)
    proj = 0.055 + (0.014 if k == n_vous // 2 else 0.0)
    poly = [
        (r_in * cos(a0),  cy + r_in * sin(a0)),
        (r_out * cos(a0), cy + r_out * sin(a0)),
        (r_out * cos(a1), cy + r_out * sin(a1)),
        (r_in * cos(a1),  cy + r_in * sin(a1)),
    ]
    b.prism_uy(poly, -0.09, proj)

# 2. Recessed brick spandrel corners below the segmental curve so opening head curves cleanly into the arch
for s in (-1.0, 1.0):
    a_edge = pi * 0.5 - s * a_span
    a_mid = pi * 0.5 - s * (a_span * 0.55)
    sp = [
        (s * hw, H),
        (s * (hw + 0.04), H),
        (s * (hw + 0.04), H + 0.13),
        (R * cos(a_mid), cy + R * sin(a_mid)),
        (R * cos(a_edge), cy + R * sin(a_edge)),
    ]
    if s < 0:
        sp = sp[::-1]
    b.prism_uy(sp, -0.07, 0.032)

# 3. Recessed deep brick reveal jamb stops left & right (giving realistic masonry thickness around timber frame)
for s in (-1.0, 1.0):
    b.box(s * (hw + 0.055), H * 0.5, -0.015, 0.11, H, 0.13)

b.export("JtiaArchWindow", "jtiaArchWindow", bevel=0.003, split_angle=0.58)
