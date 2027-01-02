"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/old-wc-post/voussoir_arch.py -- src/landmarks/old-wc-post/close/voussoir-arch.js
Signature 7-stone elongated radiating segmental stucco voussoir arch (長形放射拱石) framing every
arched window and doorway of Old Wan Chai Post Office (explicitly cited on the AMO Declared Monument plaque).
Local coords: normalized for a 1.00 m clear opening width (u in [-0.50, +0.50]), y=0 at arch springing line,
arch crown at y=+0.135 m, voussoirs fanning up to y=+0.63 m, d=0 at wall face (+d outward).
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin, asin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import MeshBuilder

b = MeshBuilder()

# Segmental arch circle geometry: chord = 1.00 m (half-chord = 0.50 m), rise = 0.135 m
# R = (0.50^2 + 0.135^2) / (2 * 0.135) = 0.9934 m, center at (0, -0.8584)
R_IN = 0.994
Y_C = -0.859
HALF_ANG = asin(0.50 / R_IN)  # ~0.527 rad (~30.2 deg)
N_VOUSS = 7

# 1. Seven elongated radiating beveled wedge voussoirs fanning outward with crisp mortar reveals
# Outer arch flares slightly wider than pure radial to match the iconic fan-shaped stucco lintels in 2014/2025 photos!
FLARE = 1.12
R_OUT = 1.49

for k in range(N_VOUSS):
    is_key = (k == N_VOUSS // 2)
    f0 = -1.0 + 2.0 * k / N_VOUSS
    f1 = -1.0 + 2.0 * (k + 1) / N_VOUSS
    # Crisp 18 mm mortar reveal gap between adjacent voussoirs & bold sculptural relief (56.jpg, 12.jpg!)
    gap = 0.018
    a0_in = pi / 2.0 - (f1 - gap) * HALF_ANG
    a1_in = pi / 2.0 - (f0 + gap) * HALF_ANG
    a0_out = pi / 2.0 - (f1 - gap) * HALF_ANG * FLARE
    a1_out = pi / 2.0 - (f0 + gap) * HALF_ANG * FLARE

    r_ext = R_OUT + (0.032 if is_key else 0.0)
    d_proud = 0.090 if is_key else 0.072
    am_in = 0.5 * (a0_in + a1_in)
    am_out = 0.5 * (a0_out + a1_out)

    # Back face at d=-0.02 (embedded cleanly in wall), proud beveled face at d=d_proud
    p_in = [
        (R_IN * cos(a0_in), Y_C + R_IN * sin(a0_in)),
        (R_IN * cos(am_in), Y_C + R_IN * sin(am_in)),
        (R_IN * cos(a1_in), Y_C + R_IN * sin(a1_in)),
    ]
    p_out = [
        (r_ext * cos(a1_out), Y_C + r_ext * sin(a1_out)),
        (r_ext * cos(am_out), Y_C + r_ext * sin(am_out)),
        (r_ext * cos(a0_out), Y_C + r_ext * sin(a0_out)),
    ]
    poly = p_in + p_out
    # Compute centroid for subtle front chamfer inset (10 mm bevel per stone!)
    cu = sum(p[0] for p in poly) / len(poly)
    cy = sum(p[1] for p in poly) / len(poly)
    poly_cham = [(cu + (u - cu) * 0.94, cy + (y - cy) * 0.94) for (u, y) in poly]

    r_back = b.row([(u, y, -0.02) for (u, y) in poly])
    r_mid = b.row([(u, y, d_proud - 0.016) for (u, y) in poly])
    r_front = b.row([(u, y, d_proud) for (u, y) in poly_cham])
    b.loft([r_back, r_mid, r_front], closed=False, cap_ends=True)

# 2. Recessed curved segmental arch soffit / intrados liner bridging cleanly into wall depth
n_arc = 20
arc_pts = []
for i in range(n_arc + 1):
    a = pi / 2.0 + HALF_ANG - 2.0 * HALF_ANG * i / n_arc
    arc_pts.append((R_IN * cos(a), Y_C + R_IN * sin(a)))

soffit_sec = [
    (-0.005, -0.22),
    (0.055, -0.22),
    (0.055, 0.032),
    (0.015, 0.042),
    (-0.005, 0.025),
]
b.sweep_uy(arc_pts, soffit_sec, closed=False)

b.export("OWCPVoussoirArch", "owcpVoussoirArch", bevel=0.0, split_angle=0.52)
