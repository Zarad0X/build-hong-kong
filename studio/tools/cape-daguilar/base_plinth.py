"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/cape-daguilar/base_plinth.py -- src/landmarks/cape-daguilar/close/base-plinth.js
1875 Cape D'Aguilar Lighthouse three-course rusticated Hong Kong granite circular base plinth.
Origin at tower center on terrace deck (y=0); rises y = -0.08..1.50 m, cleanly cut open
at the +Z (East) entrance doorway steps (width 1.38 m, ±0.235 rad).
"""
import sys

sys.dont_write_bytecode = True

from math import cos, pi, sin
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from geo_util import MeshKit

kit = MeshKit()

# Doorway opening cut on +Z face (angle = 0 is +Z, positive toward +X)
OPEN_HALF = 0.232  # ±13.3 deg -> clear opening ~1.40 m between jamb faces
ARC_START = OPEN_HALF
ARC_END = 2.0 * pi - OPEN_HALF
ARC_SPAN = ARC_END - ARC_START


def add_curved_ring(a0, a1, profile_yr, segs=44):
    """Extrude a curved open ring (C-shaped around the doorway gap) with closed end faces."""
    rows = []
    for k in range(segs + 1):
        a = a0 + (a1 - a0) * k / segs
        sa, ca = sin(a), cos(a)
        rows.append(kit.row([(r * sa, y, r * ca) for y, r in profile_yr]))
    kit.loft(rows, closed=False, cap_ends=True)


# 1. Recessed granite mortar-joint core drum + battered footing collar + sloped top coping
#    (keeps deep dark mortar joints solid with zero light leaks between individual granite blocks)
add_curved_ring(
    ARC_START,
    ARC_END,
    [
        (-0.08, 2.70),
        (-0.08, 3.16),
        (0.14, 3.12),
        (0.18, 3.00),
        (1.36, 2.95),
        (1.38, 3.03),
        (1.48, 2.84),
        (1.52, 2.70),
    ],
    segs=42,
)

# 2. Three courses of individual rock-faced chamfered Hong Kong granite blocks
#    Verified from Commons 03.jpg & 14.jpg:
#    - Course 1 (y=0.14..0.54): tall rusticated lower ashlar course
#    - Course 2 (y=0.56..0.92): proud projecting beveled middle torus/band course
#    - Course 3 (y=0.94..1.35): tall rusticated upper ashlar course beneath sloped coping
courses = [
    # (y0, y1, r_out, n_blocks, stagger_half, chamfer, base_bulge)
    (0.15, 0.54, 3.11, 20, False, 0.032, 0.018),
    (0.56, 0.92, 3.14, 20, True, 0.036, 0.016),
    (0.94, 1.35, 3.06, 20, False, 0.032, 0.018),
]

gap_rad = 0.008  # ~25 mm crisp recessed vertical mortar joint between granite blocks
for c_idx, (y0, y1, r_out, n_blocks, stagger, ch, bulge) in enumerate(courses):
    step = ARC_SPAN / n_blocks
    if stagger:
        # Staggered running bond: half-length end quoins flanking doorway, full blocks between
        edges = [ARC_START]
        edges.append(ARC_START + step * 0.5)
        for i in range(1, n_blocks):
            edges.append(ARC_START + (i + 0.5) * step)
        edges.append(ARC_END)
    else:
        edges = [ARC_START + i * step for i in range(n_blocks + 1)]

    for j in range(len(edges) - 1):
        a0 = edges[j] + (0.0 if j == 0 else gap_rad * 0.5)
        a1 = edges[j + 1] - (0.0 if j == len(edges) - 2 else gap_rad * 0.5)
        if a1 - a0 < 0.04:
            continue
        # Deterministic micro-variation in block projection to catch natural coastal raking light
        h_seed = ((c_idx * 37 + j * 19 + 7) % 11) / 10.0
        b = bulge * (0.75 + 0.5 * h_seed)
        r_var = r_out + (h_seed - 0.5) * 0.012
        kit.cyl_block(a0, a1, y0, y1, 2.74, r_var, chamfer=ch, segs=2, bulge=b)

# 3. Crisp granite return piers inside the doorway reveal flanking the 3 upper steps
for side in (-1.0, 1.0):
    u_face = side * 0.695
    u_out = side * 0.96
    # Stepped granite sill/plinth return cheeks inside opening
    kit.box((u_face + u_out) * 0.5, 0.72, 2.66, abs(u_out - u_face), 1.48, 0.68)

kit.export("CapeDaguilarBasePlinth", "cdBasePlinth", bevel=0.0, split_angle=0.52)
