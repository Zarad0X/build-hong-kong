"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/jao-tsung-i/arch_window.py -- src/landmarks/jao-tsung-i/close/arch-window.js
Segmental-arched colonial red-brick window surround (radiating brick voussoir header arch)
and chamfered dressed-granite projecting sill for Jao Tsung-I Academy Lower Zone
(Art Gallery & Heritage Hall, 1910s brick pavilions).
Origin at sill centerline base (0, 0, 0), window clear opening w=1.24 m, h=2.14 m, facing +Z.
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import MeshBuilder

b = MeshBuilder()

W = 1.24
H = 2.14
hw = W / 2.0

# 1. Projecting chamfered dressed-granite window sill (y = -0.11..0.02 m)
sill_poly = [
    (-hw - 0.14, -0.11),
    ( hw + 0.14, -0.11),
    ( hw + 0.14, -0.01),
    ( hw + 0.10,  0.02),
    (-hw - 0.10,  0.02),
    (-hw - 0.14, -0.01),
]
b.prism_uy(sill_poly, -0.04, 0.16)
# Underside weathered granite apron block
b.box(0.0, -0.125, 0.075, W + 0.18, 0.035, 0.11)

# 2. Segmental brick voussoir arch crowning the opening (radius R = 1.65 m, subtending ~45°)
R = 1.65
cy = H - (R * R - hw * hw) ** 0.5
a_span = pi * 0.5 - __import__("math").acos(hw / R)  # half-angle from top vertical
n_vous = 11
ring_thick = 0.23
for k in range(n_vous):
    a0 = pi * 0.5 + a_span - (2.0 * a_span) * (k + 0.07) / n_vous
    a1 = pi * 0.5 + a_span - (2.0 * a_span) * (k + 0.93) / n_vous
    r_in = R
    # Slight keystone emphasis at center voussoir
    r_out = R + ring_thick + (0.022 if k == n_vous // 2 else 0.0)
    proj = 0.068 + (0.016 if k == n_vous // 2 else 0.0)
    poly = [
        (r_in * cos(a0),  cy + r_in * sin(a0)),
        (r_out * cos(a0), cy + r_out * sin(a0)),
        (r_out * cos(a1), cy + r_out * sin(a1)),
        (r_in * cos(a1),  cy + r_in * sin(a1)),
    ]
    b.prism_uy(poly, -0.04, proj)

# 3. Subtle recessed brick reveal jamb stops left & right
for s in (-1.0, 1.0):
    b.box(s * (hw + 0.055), H * 0.5, 0.02, 0.11, H, 0.08)

b.export("JtiaArchWindow", "jtiaArchWindow", bevel=0.004, split_angle=0.58)
