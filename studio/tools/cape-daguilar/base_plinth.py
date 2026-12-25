"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/cape-daguilar/base_plinth.py -- src/landmarks/cape-daguilar/close/base-plinth.js
1875 Cape D'Aguilar Lighthouse three-course rough-hewn Hong Kong granite circular base plinth.
Rock-faced chiseled outer surfaces, accentuated 3-tier stepped courses (bold projecting middle
course + thick sloped top coping bevel), tight dark mortar joints over a solid recessed core.
Origin at tower center on ground datum (y=0 -> Y0); rises y = -0.14..1.52 m, cleanly cut open
at the +Z (East) entrance doorway steps (width 1.36 m, +-0.228 rad).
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
OPEN_HALF = 0.226  # +-12.95 deg -> clear opening ~1.36 m between granite cheek piers
ARC_START = OPEN_HALF
ARC_END = 2.0 * pi - OPEN_HALF
ARC_SPAN = ARC_END - ARC_START


def hash2(a, b):
    """Deterministic pseudo-random in [-1, 1] for quarry-chiseled rock-faced granite relief."""
    v = sin(a * 127.1 + b * 311.7) * 43758.5453
    return (v - int(v)) * 2.0 - 1.0


def add_curved_ring(a0, a1, profile_yr, segs=48):
    """Extrude a curved open ring (C-shaped around the doorway gap) with closed end faces."""
    rows = []
    for k in range(segs + 1):
        a = a0 + (a1 - a0) * k / segs
        sa, ca = sin(a), cos(a)
        rows.append(kit.row([(r * sa, y, r * ca) for y, r in profile_yr]))
    kit.loft(rows, closed=False, cap_ends=True)


def add_rock_cyl_block(a0, a1, y0, y1, r_in, r_out, chamfer, seed_id, bulge=0.022):
    """Curved rock-faced chiseled Hong Kong granite plinth block with subdivided outer boss face."""
    c = min(chamfer, (y1 - y0) * 0.28, abs(a1 - a0) * r_out * 0.22)
    da = c / max(r_out, 0.5)
    r_mid = r_out - c * 0.90
    segs_a = 3
    angs = [a0]
    for k in range(segs_a + 1):
        t = k / segs_a
        angs.append(a0 + da + (a1 - a0 - 2.0 * da) * t)
    angs.append(a1)

    y_mid = 0.5 * (y0 + y1)
    rows = []
    for idx, a in enumerate(angs):
        is_end = idx == 0 or idx == len(angs) - 1
        u_frac = 0.0 if is_end else sin(pi * (idx - 1) / segs_a)
        sa, ca = sin(a), cos(a)
        if is_end:
            pts = [
                (r_in * sa, y0 + c * 0.22, r_in * ca),
                (r_mid * sa, y0 + c * 0.22, r_mid * ca),
                (r_mid * sa, y0 + c, r_mid * ca),
                (r_mid * sa, y_mid, r_mid * ca),
                (r_mid * sa, y1 - c, r_mid * ca),
                (r_mid * sa, y1 - c * 0.22, r_mid * ca),
                (r_in * sa, y1 - c * 0.22, r_in * ca),
            ]
        else:
            # Deterministic quarry-chisel boss relief on the 3 vertical face stations
            n0 = hash2(seed_id * 7.3 + idx * 1.9, 1.1)
            n1 = hash2(seed_id * 7.3 + idx * 1.9, 2.7)
            n2 = hash2(seed_id * 7.3 + idx * 1.9, 4.3)
            r_lo = r_out + bulge * (0.45 + 0.55 * u_frac) + 0.011 * n0
            r_ce = r_out + bulge * (0.85 + 0.65 * u_frac) + 0.015 * n1
            r_hi = r_out + bulge * (0.45 + 0.55 * u_frac) + 0.011 * n2
            dy_lo = 0.005 * hash2(seed_id + idx, 5.1)
            dy_hi = 0.005 * hash2(seed_id + idx, 6.7)
            pts = [
                (r_in * sa, y0, r_in * ca),
                (r_mid * sa, y0, r_mid * ca),
                (r_lo * sa, y0 + c + dy_lo, r_lo * ca),
                (r_ce * sa, y_mid + 0.006 * n1, r_ce * ca),
                (r_hi * sa, y1 - c + dy_hi, r_hi * ca),
                (r_mid * sa, y1, r_mid * ca),
                (r_in * sa, y1, r_in * ca),
            ]
        rows.append(kit.row(pts))
    kit.loft(rows, closed=False, cap_ends=True)


# 1. Recessed granite mortar-joint core drum + battered footing + BOLD thick sloped top coping bevel
#    Verified from 01.jpg, 02.jpg, 06.jpg: prominent sloped beveled granite water-table crowning Course 3!
add_curved_ring(
    ARC_START,
    ARC_END,
    [
        (-0.14, 2.70),
        (-0.14, 3.24),
        (0.10, 3.21),   # sturdy projecting ground footing ledge
        (0.15, 3.04),
        (1.32, 2.97),
        (1.34, 3.12),   # crisp underside drip of thick top coping bevel
        (1.40, 3.11),   # thick vertical edge of coping band
        (1.51, 2.86),   # bold sloped chamfered granite water-table bevel
        (1.53, 2.70),
    ],
    segs=48,
)

# 2. Three distinct stepped courses of rough-hewn rock-faced Hong Kong granite blocks (01.jpg, 02.jpg, 06.jpg)
#    - Course 1 (y=0.11..0.52): sturdy lower ashlar course
#    - Course 2 (y=0.54..0.93): BOLD proud projecting beveled middle torus band (r = 3.20 m!)
#    - Course 3 (y=0.95..1.33): stepped-back upper ashlar course beneath the thick sloped coping bevel
courses = [
    # (y0, y1, r_out, n_blocks, stagger_half, chamfer, base_bulge)
    (0.11, 0.52, 3.14, 20, False, 0.036, 0.022),
    (0.54, 0.93, 3.20, 20, True, 0.044, 0.024),
    (0.95, 1.33, 3.10, 20, False, 0.036, 0.022),
]

gap_rad = 0.005  # tight ~15 mm recessed vertical mortar joint over dark core
for c_idx, (y0, y1, r_out, n_blocks, stagger, ch, bulge) in enumerate(courses):
    step = ARC_SPAN / n_blocks
    if stagger:
        edges = [ARC_START, ARC_START + step * 0.5]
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
        seed = c_idx * 43 + j * 17 + 5
        h_seed = 0.5 + 0.5 * hash2(seed, 0.3)
        b = bulge * (0.72 + 0.58 * h_seed)
        r_var = r_out + (h_seed - 0.5) * 0.016
        add_rock_cyl_block(a0, a1, y0, y1, 2.74, r_var, ch, seed, bulge=b)

# 3. Solid granite return cheek piers flanking the 3 upper entrance steps inside the plinth opening
for side in (-1.0, 1.0):
    u_face = side * 0.68
    u_out = side * 0.96
    kit.box((u_face + u_out) * 0.5, 0.72, 2.66, abs(u_out - u_face), 1.56, 0.72)

kit.export("CapeDaguilarBasePlinth", "cdBasePlinth", bevel=0.0, split_angle=0.58)
