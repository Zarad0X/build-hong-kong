"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/cape-daguilar/door_arch.py -- src/landmarks/cape-daguilar/close/door-arch.js
1875 Cape D'Aguilar Lighthouse rough-hewn Hong Kong granite Gibbs arched doorway surround.
Authentic Victorian rustication verified from 2021-11-06 close-up (03.jpg, 02.jpg, 01.jpg):
EVERY jamb quoin & EVERY radiating arch voussoir features a neatly chisel-tooled flat drafted
perimeter margin (~3.6 cm wide) framing a boldly bulging, craggy quarry-split rock-faced
central pillow boss (+4.2..5.5 cm proud) with organic hand-cut non-straight edges!
Zero wedge gaps (continuous recessed mortar backing collar), deep carved granite soffit,
and triple-stepped central keystone conforming cleanly to the battered tower shaft.
Origin at tower center on ground datum (y=0 -> Y0); faces +Z (East 97 deg).
"""
import sys

sys.dont_write_bytecode = True

from math import cos, pi, sin, sqrt
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from geo_util import MeshKit, shaft_radius

kit = MeshKit()

# Doorway geometry preserved verbatim (already approved by Zarad0X: 門拱和門楣花紋都對得上!)
U_OPEN = 0.64       # half clear doorway width (1.28 m)
Y_BOT = 1.46        # rests snugly atop sloped granite base plinth coping
Y_SPRING = 3.50     # arch springing line right at top of double iron doors
R_INTRADOS = 0.62   # inner granite soffit radius (crown y=4.12 m, snug with fanlight!)
D_REVEAL = 2.20     # recessed doorway reveal Z-plane


def hash2(a, b):
    v = sin(a * 127.1 + b * 311.7) * 43758.5453
    return (v - int(v)) * 2.0 - 1.0


def outer_z(u, y, proj):
    """Z coordinate on the curved battered cylinder plus outward stone relief proj."""
    r = shaft_radius(y) + proj
    rem = max(r * r - u * u, 0.25)
    return sqrt(rem)


def add_rusticated_quoin(side, y0, y1, width, p_margin, boss_h, seed_id):
    """Add one authentic drafted-margin + strictly-convex craggy rock-faced granite Gibbs jamb quoin."""
    h = y1 - y0
    u_in = side * U_OPEN
    u_out = side * (U_OPEN + width)
    u_lo, u_hi = (u_in, u_out) if side > 0 else (u_out, u_in)

    m_u = min(0.036, width * 0.15)
    m_y = min(0.035, h * 0.18)
    p_u = min(0.015, width * 0.06)
    p_y = min(0.014, h * 0.06)
    p_joint = p_margin - 0.024

    ub0, ub1 = u_lo + m_u + p_u, u_hi - m_u - p_u
    us_u = [
        (u_lo, 0, 0.0),
        (u_lo + 0.004, 1, 0.0),
        (u_lo + m_u, 2, 0.0),
        (ub0, 3, 0.0),
        (ub0 + (ub1 - ub0) * 0.25, 4, 0.25),
        (ub0 + (ub1 - ub0) * 0.50, 4, 0.50),
        (ub0 + (ub1 - ub0) * 0.75, 4, 0.75),
        (ub1, 3, 1.0),
        (u_hi - m_u, 2, 0.0),
        (u_hi - 0.004, 1, 0.0),
        (u_hi, 0, 0.0),
    ]

    yb0, yb1 = y0 + m_y + p_y, y1 - m_y - p_y
    y_mid = 0.5 * (y0 + y1)
    ys_v = [
        (y0, 0, 0.0),
        (y0 + 0.004, 1, 0.0),
        (y0 + m_y, 2, 0.0),
        (yb0, 3, 0.0),
        (yb0 + (yb1 - yb0) * 0.33, 4, 0.33),
        (yb0 + (yb1 - yb0) * 0.67, 4, 0.67),
        (yb1, 3, 1.0),
        (y1 - m_y, 2, 0.0),
        (y1 - 0.004, 1, 0.0),
        (y1, 0, 0.0),
    ]

    # Per-block organic asymmetry (hand-split rock ridge peak slightly off-center!)
    u_peak = 0.36 + 0.28 * (0.5 + 0.5 * hash2(seed_id, 1.7))
    v_peak = 0.36 + 0.28 * (0.5 + 0.5 * hash2(seed_id, 4.9))

    rows = []
    for iu, (u_base, u_zone, u_t) in enumerate(us_u):
        in_opening = abs(u_base) < U_OPEN + 0.18
        z_back = D_REVEAL if in_opening else outer_z(u_base, y_mid, -0.14)
        u_arch = sin(pi * u_t) if u_zone >= 3 else 0.0

        pts = [(u_base, y0 + (0.004 if u_zone == 0 else 0.0), z_back)]
        for iv, (y_base, v_zone, v_t) in enumerate(ys_v):
            min_z = min(u_zone, v_zone)
            n_p = hash2(seed_id * 9.7 + iu * 2.9, iv * 3.7 + 1.3)
            n_y = hash2(seed_id * 6.3 + iu * 2.1, iv * 4.3 + 5.1)
            n_u = hash2(seed_id * 4.9 + iu * 3.3, iv * 2.7 + 8.9)

            u = u_base
            y = y_base
            if min_z == 0:
                proj = p_joint
            elif min_z <= 2:
                # Crisp flat chisel-tooled perimeter drafted margin (~3.6 cm border all around!)
                proj = p_margin + 0.0018 * n_p
                # Subtle hand-dressed outer block contour irregularity (breaks ruler-straight silhouette!)
                if u_zone == 1 and abs(u_base) > U_OPEN + 0.12:
                    u += 0.004 * n_u
                if v_zone == 1:
                    y += 0.0022 * n_y
                if min_z == 2:
                    # Slight hand-pitched waviness right along inner margin border
                    u += 0.004 * n_u if u_zone == 2 else 0.0
                    y += 0.0035 * n_y if v_zone == 2 else 0.0
            else:
                # Strictly-convex, boldly bulging, craggy quarry-split rock-faced central pillow boss!
                v_arch = sin(pi * v_t)
                du = (u_t - u_peak)
                dv = (v_t - v_peak)
                crown = max(0.0, 1.0 - 1.35 * (du * du + dv * dv))
                pillow = (0.48 + 0.34 * u_arch) * (0.50 + 0.34 * v_arch) + 0.34 * crown
                # Gentle craggy rock-cleavage relief (+-6.5 mm max -> NEVER concave origami dents!)
                ridge = 0.0055 * sin(u_t * 7.5 + v_t * 4.2 + seed_id) + 0.0045 * n_p
                proj = p_margin + max(0.016, boss_h * pillow + ridge)
                u += 0.0065 * n_u
                y += 0.0055 * n_y
            pts.append((u, y, outer_z(u, y, proj)))
        pts.append((u_base, y1 - (0.004 if u_zone == 0 else 0.0), z_back))
        rows.append(kit.row(pts))
    kit.loft(rows, closed=False, cap_ends=True)


# 0. Continuous solid recessed granite-mortar backing arch collar behind the 9 voussoirs
#    Eliminates ANY wedge light-leak or corner slit between jambs & arch stones!
collar_segs = 32
collar_rows = []
for k in range(collar_segs + 1):
    th = -0.10 + (pi + 0.20) * k / collar_segs
    ct, st = cos(th), sin(th)
    ri = R_INTRADOS + 0.004
    re = 1.02
    ui, yi = ri * ct, Y_SPRING + ri * st
    ue, ye = re * ct, Y_SPRING + re * st
    zf_i = outer_z(ui, yi, 0.105)
    zf_e = outer_z(ue, ye, 0.095)
    zb_i = D_REVEAL + 0.01
    zb_e = outer_z(ue, ye, -0.14)
    collar_rows.append(kit.row([(ui, yi, zb_i), (ui, yi, zf_i), (ue, ye, zf_e), (ue, ye, zb_e)]))
kit.loft(collar_rows, closed=False, cap_ends=True)

# Recessed mortar backing strips behind the jamb quoins so horizontal mortar joints are dark solid stone
for side in (-1.0, 1.0):
    u_i = side * (U_OPEN + 0.004)
    u_e = side * (U_OPEN + 0.37)
    u_lo, u_hi = (u_i, u_e) if side > 0 else (u_e, u_i)
    j_rows = []
    for u in (u_lo, u_hi):
        zb = D_REVEAL + 0.02 if abs(u) < U_OPEN + 0.14 else outer_z(u, 2.5, -0.14)
        j_rows.append(
            kit.row(
                [
                    (u, Y_BOT, zb),
                    (u, Y_BOT, outer_z(u, Y_BOT, 0.095)),
                    (u, Y_SPRING + 0.02, outer_z(u, Y_SPRING + 0.02, 0.095)),
                    (u, Y_SPRING + 0.02, zb),
                ]
            )
        )
    kit.loft(j_rows, closed=False, cap_ends=True)


# 1. Seven-course alternating short-and-long drafted-margin rock-faced Gibbs quoin jambs (left & right)
jamb_courses = [
    # (width, p_margin, boss_h)
    (0.42, 0.135, 0.052),  # 1 bottom short
    (0.62, 0.148, 0.058),  # 2 LONG
    (0.42, 0.135, 0.052),  # 3 short
    (0.62, 0.148, 0.058),  # 4 LONG
    (0.42, 0.135, 0.052),  # 5 short
    (0.60, 0.148, 0.058),  # 6 LONG
    (0.44, 0.140, 0.054),  # 7 top short (impost)
]
course_h = (Y_SPRING - Y_BOT) / len(jamb_courses)
joint_y = 0.011

for s_idx, side in enumerate((-1.0, 1.0)):
    for idx, (w_blk, pm, bh) in enumerate(jamb_courses):
        y0 = Y_BOT + idx * course_h + (0.0 if idx == 0 else joint_y * 0.5)
        y1 = Y_BOT + (idx + 1) * course_h - joint_y * 0.5
        seed = (s_idx + 1) * 53 + idx * 13
        add_rusticated_quoin(side, y0, y1, w_blk, pm, bh, seed)


# 2. Nine tightly-interlocked radiating stepped-extrados drafted-margin rock-faced arch voussoirs
voussoirs = [
    # (r_in, r_ext, p_margin, boss_h, is_keystone)
    (R_INTRADOS, 1.20, 0.145, 0.054, False),         # 0 right springer
    (R_INTRADOS, 1.08, 0.138, 0.050, False),         # 1
    (R_INTRADOS, 1.18, 0.145, 0.054, False),         # 2
    (R_INTRADOS, 1.10, 0.138, 0.050, False),         # 3
    (R_INTRADOS - 0.032, 1.30, 0.178, 0.064, True),  # 4 central proud triple-stepped keystone
    (R_INTRADOS, 1.10, 0.138, 0.050, False),         # 5
    (R_INTRADOS, 1.18, 0.145, 0.054, False),         # 6
    (R_INTRADOS, 1.08, 0.138, 0.050, False),         # 7
    (R_INTRADOS, 1.20, 0.145, 0.054, False),         # 8 left springer
]

n_v = len(voussoirs)
da_v = pi / n_v
gap_ang = 0.0045  # razor-tight radiating mortar groove


def add_rusticated_voussoir(t0, t1, r_in, r_ext, p_margin, boss_h, is_key, seed_id):
    """Radiating granite arch voussoir with crisp flat chisel-tooled perimeter drafted margin
    framing a strictly-convex, boldly bulging craggy rock-faced pillow boss + deep granite soffit!
    """
    r_mid = 0.5 * (r_in + r_ext)
    m_a = min(0.035 / r_mid, (t1 - t0) * 0.21)
    p_a = min(0.014 / r_mid, (t1 - t0) * 0.08)
    m_r = min(0.036, (r_ext - r_in) * 0.16)
    p_r = min(0.015, (r_ext - r_in) * 0.06)
    p_joint = p_margin - 0.024

    tb0, tb1 = t0 + m_a + p_a, t1 - m_a - p_a
    angs_u = [
        (t0, 0, 0.0),
        (t0 + 0.002, 1, 0.0),
        (t0 + m_a, 2, 0.0),
        (tb0, 3, 0.0),
        (tb0 + (tb1 - tb0) * 0.33, 4, 0.33),
        (tb0 + (tb1 - tb0) * 0.67, 4, 0.67),
        (tb1, 3, 1.0),
        (t1 - m_a, 2, 0.0),
        (t1 - 0.002, 1, 0.0),
        (t1, 0, 0.0),
    ]

    rb0, rb1 = r_in + m_r + p_r, r_ext - m_r - p_r
    rs_v = [
        (r_in, 0, 0.0),
        (r_in + 0.004, 1, 0.0),
        (r_in + m_r, 2, 0.0),
        (rb0, 3, 0.0),
        (rb0 + (rb1 - rb0) * 0.25, 4, 0.25),
        (rb0 + (rb1 - rb0) * 0.50, 4, 0.50),
        (rb0 + (rb1 - rb0) * 0.75, 4, 0.75),
        (rb1, 3, 1.0),
        (r_ext - m_r, 2, 0.0),
        (r_ext - 0.004, 1, 0.0),
        (r_ext, 0, 0.0),
    ]

    u_peak = 0.36 + 0.28 * (0.5 + 0.5 * hash2(seed_id, 3.1))
    v_peak = 0.36 + 0.28 * (0.5 + 0.5 * hash2(seed_id, 7.3))

    rows = []
    for iu, (th_base, u_zone, u_t) in enumerate(angs_u):
        ct0, st0 = cos(th_base), sin(th_base)
        u_arch = sin(pi * u_t) if u_zone >= 3 else 0.0

        z_back_in = D_REVEAL + 0.16
        ui0, yi0 = (r_in + (0.004 if u_zone == 0 else 0.0)) * ct0, Y_SPRING + (r_in + (0.004 if u_zone == 0 else 0.0)) * st0
        ue0, ye0 = (r_ext - (0.004 if u_zone == 0 else 0.0)) * ct0, Y_SPRING + (r_ext - (0.004 if u_zone == 0 else 0.0)) * st0
        z_back_out = outer_z(ue0, ye0, -0.14)

        pts = [(ui0, yi0, z_back_in)]
        for iv, (r_base, v_zone, v_t) in enumerate(rs_v):
            min_z = min(u_zone, v_zone)
            n_p = hash2(seed_id * 8.3 + iu * 3.1, iv * 2.9 + 1.7)
            n_r = hash2(seed_id * 5.1 + iu * 2.3, iv * 4.7 + 6.1)
            n_a = hash2(seed_id * 6.7 + iu * 1.7, iv * 3.3 + 9.3)

            th = th_base
            rr = r_base
            if min_z == 0:
                proj = p_joint
            elif min_z <= 2:
                # Crisp flat chisel-tooled drafted margin all around each voussoir!
                proj = p_margin + 0.0018 * n_p
                if v_zone == 1 and iv > 6:
                    rr += 0.0045 * n_r
                if min_z == 2:
                    rr += 0.004 * n_r if v_zone == 2 else 0.0
                    th += (0.0035 * n_a) / max(r_mid, 0.5) if u_zone == 2 else 0.0
            else:
                # Strictly-convex, boldly bulging craggy rock-faced pillow boss!
                v_arch = sin(pi * v_t)
                du = u_t - u_peak
                dv = v_t - v_peak
                crown = max(0.0, 1.0 - 1.35 * (du * du + dv * dv))
                pillow = (0.48 + 0.34 * u_arch) * (0.50 + 0.34 * v_arch) + 0.34 * crown
                ridge = 0.0055 * sin(u_t * 6.5 + v_t * 5.0 + seed_id) + 0.0045 * n_p
                proj = p_margin + max(0.016, boss_h * pillow + ridge)
                rr += 0.0065 * n_r
                th += (0.0055 * n_a) / max(r_mid, 0.5)
            u_pt, y_pt = rr * cos(th), Y_SPRING + rr * sin(th)
            pts.append((u_pt, y_pt, outer_z(u_pt, y_pt, proj)))
        pts.append((ue0, ye0, z_back_out))
        rows.append(kit.row(pts))
    kit.loft(rows, closed=False, cap_ends=True)

    # Stepped inner soffit molding ribs on central keystone (11.jpg!)
    if is_key:
        for dz0, dz1, dr in [(0.02, 0.14, -0.024), (0.14, 0.28, -0.014)]:
            r_s = r_in + dr
            k_rows = []
            for th in (t0 + 0.02, (t0 + t1) * 0.5, t1 - 0.02):
                ct, st = cos(th), sin(th)
                u0, y0 = r_s * ct, Y_SPRING + r_s * st
                u1, y1 = (r_in + 0.06) * ct, Y_SPRING + (r_in + 0.06) * st
                zf = outer_z(u0, y0, p_margin + boss_h * 0.5 - dz0)
                zb = outer_z(u0, y0, p_margin + boss_h * 0.5 - dz1)
                k_rows.append(kit.row([(u0, y0, zb), (u0, y0, zf), (u1, y1, zf), (u1, y1, zb)]))
            kit.loft(k_rows, closed=False, cap_ends=True)


for idx, (r_in, r_ext, pm, bh, is_key) in enumerate(voussoirs):
    t0 = idx * da_v + (0.0 if idx == 0 else gap_ang * 0.5)
    t1 = (idx + 1) * da_v - (0.0 if idx == n_v - 1 else gap_ang * 0.5)
    add_rusticated_voussoir(t0, t1, r_in, r_ext, pm, bh, is_key, 200 + idx * 19)

kit.export("CapeDaguilarDoorArch", "cdDoorArch", bevel=0.0, split_angle=0.82)
