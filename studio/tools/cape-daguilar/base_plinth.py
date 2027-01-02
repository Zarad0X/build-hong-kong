"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/cape-daguilar/base_plinth.py -- src/landmarks/cape-daguilar/close/base-plinth.js
1875 Cape D'Aguilar Lighthouse three-course rough-hewn Hong Kong granite circular base plinth.
Authentic Victorian rusticated ashlar: EVERY granite block features a neatly chisel-tooled
perimeter drafted margin framing a boldly bulging, craggy quarry-split rock-faced central
pillow boss with irregular hand-cut edges (01.jpg, 02.jpg, 03.jpg).
Origin at tower center on ground datum (y=0 -> Y0); rises y = -0.14..1.52 m, cleanly cut open
at the +Z (East) entrance doorway steps (width 1.36 m, +-0.226 rad).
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


def add_rusticated_cyl_block(a0, a1, y0, y1, r_in, r_margin, boss_h, seed_id):
    """Curved Victorian rusticated Hong Kong granite plinth block:
    1. Recessed tight mortar edge -> crisp flat chisel-tooled perimeter drafted margin (~3.6 cm wide)
    2. Hand-pitched quarry shoulder stepping proudly outward (+boss_h) onto a strictly-convex,
       boldly bulging, craggy rock-faced central pillow boss with organic hand-cut edge jitter!
    """
    h = y1 - y0
    span_a = a1 - a0
    arc_len = span_a * r_margin
    m_y = min(0.036, h * 0.20)
    m_a = min(0.036, arc_len * 0.16) / max(r_margin, 0.5)
    p_y = min(0.014, h * 0.06)   # pitched quarry transition shoulder
    p_a = min(0.016, arc_len * 0.06) / max(r_margin, 0.5)
    r_joint = r_margin - 0.024   # recessed dark mortar edge behind drafted margin

    a_boss0 = a0 + m_a + p_a
    a_boss1 = a1 - m_a - p_a
    angs_u = [
        (a0, 0, 0.0),
        (a0 + m_a, 2, 0.0),
        (a_boss0, 3, 0.0),
        (a_boss0 + (a_boss1 - a_boss0) * 0.33, 4, 0.33),
        (a_boss0 + (a_boss1 - a_boss0) * 0.67, 4, 0.67),
        (a_boss1, 3, 1.0),
        (a1 - m_a, 2, 0.0),
        (a1, 0, 0.0),
    ]

    y_boss0 = y0 + m_y + p_y
    y_boss1 = y1 - m_y - p_y
    ys_v = [
        (y0, 0, 0.0),
        (y0 + m_y, 2, 0.0),
        (y_boss0, 3, 0.0),
        (y_boss0 + (y_boss1 - y_boss0) * 0.50, 4, 0.50),
        (y_boss1, 3, 1.0),
        (y1 - m_y, 2, 0.0),
        (y1, 0, 0.0),
    ]

    u_peak = 0.35 + 0.30 * (0.5 + 0.5 * hash2(seed_id, 2.3))
    v_peak = 0.35 + 0.30 * (0.5 + 0.5 * hash2(seed_id, 6.1))

    rows = []
    for iu, (a_base, u_zone, u_t) in enumerate(angs_u):
        u_arch = sin(pi * u_t) if u_zone >= 3 else 0.0
        pts = []
        sa0, ca0 = sin(a_base), cos(a_base)
        pts.append((r_in * sa0, y0, r_in * ca0))
        for iv, (y_base, v_zone, v_t) in enumerate(ys_v):
            min_z = min(u_zone, v_zone)
            n_r = hash2(seed_id * 11.3 + iu * 2.7, iv * 3.9 + 1.1)
            n_y = hash2(seed_id * 7.1 + iu * 3.1, iv * 2.3 + 5.7)
            n_a = hash2(seed_id * 5.3 + iu * 1.9, iv * 4.1 + 8.3)

            a = a_base
            y = y_base
            if min_z == 0:
                r = r_joint
            elif min_z <= 2:
                # Crisp flat chisel-tooled drafted perimeter margin (~3.6 cm border all around!)
                r = r_margin + 0.0018 * n_r
                if min_z == 2:
                    y += 0.003 * n_y if v_zone == 2 else 0.0
                    a += (0.0035 * n_a) / max(r_margin, 0.5) if u_zone == 2 else 0.0
            else:
                # Strictly-convex, boldly bulging, craggy quarry-split central pillow boss!
                v_arch = sin(pi * v_t)
                du = u_t - u_peak
                dv = v_t - v_peak
                crown = max(0.0, 1.0 - 1.35 * (du * du + dv * dv))
                pillow = (0.48 + 0.34 * u_arch) * (0.50 + 0.34 * v_arch) + 0.32 * crown
                ridge = 0.0055 * sin(u_t * 6.8 + v_t * 4.5 + seed_id) + 0.0045 * n_r
                r = r_margin + max(0.018, boss_h * pillow + ridge)
                y += 0.006 * n_y
                a += (0.006 * n_a) / max(r_margin, 0.5)
            sa, ca = sin(a), cos(a)
            pts.append((r * sa, y, r * ca))
        pts.append((r_in * sa0, y1, r_in * ca0))
        rows.append(kit.row(pts))
    kit.loft(rows, closed=False, cap_ends=True)


# 1. Recessed granite mortar-joint core drum + battered footing + BOLD thick sloped top coping bevel
add_curved_ring(
    ARC_START,
    ARC_END,
    [
        (-0.14, 2.70),
        (-0.14, 3.22),
        (0.10, 3.19),   # sturdy projecting ground footing ledge
        (0.15, 3.04),
        (1.32, 2.97),
        (1.34, 3.12),   # crisp underside drip of thick top coping bevel
        (1.40, 3.11),   # thick vertical edge of coping band
        (1.51, 2.86),   # bold sloped chamfered granite water-table bevel
        (1.53, 2.70),
    ],
    segs=48,
)

# 2. Three distinct stepped courses of drafted-margin, rock-faced Hong Kong granite blocks (01.jpg, 02.jpg, 03.jpg)
#    Max outer boss radius stays <= 3.22 m (keeping Round 3 right-PVC pipe clearance 100% intact!)
courses = [
    # (y0, y1, r_margin, boss_h, n_blocks, stagger_half)
    (0.11, 0.52, 3.08, 0.056, 20, False),  # Course 1: sturdy lower ashlar
    (0.54, 0.93, 3.13, 0.062, 20, True),   # Course 2: BOLD projecting middle rusticated band!
    (0.95, 1.33, 3.05, 0.054, 20, False),  # Course 3: upper ashlar beneath sloped coping bevel
]

gap_rad = 0.0045
for c_idx, (y0, y1, r_margin, boss_h, n_blocks, stagger) in enumerate(courses):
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
        bh = boss_h * (0.82 + 0.36 * h_seed)
        rm = r_margin + (h_seed - 0.5) * 0.010
        add_rusticated_cyl_block(a0, a1, y0, y1, 2.74, rm, bh, seed)

# 3. Solid granite return cheek piers flanking the 3 upper entrance steps inside the plinth opening
for side in (-1.0, 1.0):
    u_face = side * 0.68
    u_out = side * 0.95
    kit.box((u_face + u_out) * 0.5, 0.72, 2.66, abs(u_out - u_face), 1.56, 0.68)

kit.export("CapeDaguilarBasePlinth", "cdBasePlinth", bevel=0.0, split_angle=0.82)
