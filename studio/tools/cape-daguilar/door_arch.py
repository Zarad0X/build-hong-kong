"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/cape-daguilar/door_arch.py -- src/landmarks/cape-daguilar/close/door-arch.js
1875 Cape D'Aguilar Lighthouse rough-hewn Hong Kong granite Gibbs arched doorway surround.
Bold wider surround proportion (01.jpg, 02.jpg, 03.jpg, 11.jpg), seven-course alternating
short-and-long chiseled rock-faced quoin jambs, nine tightly-fitted radiating stepped-extrados
voussoirs with ZERO wedge gaps (backed by continuous recessed mortar collar), deep carved inner
granite arch soffit, and triple-stepped central keystone conforming cleanly to the battered shaft.
Origin at tower center on terrace deck (y=0 -> Y0); faces +Z (East 97 deg).
"""
import sys

sys.dont_write_bytecode = True

from math import cos, pi, sin, sqrt
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from geo_util import MeshKit, shaft_radius

kit = MeshKit()

# Doorway geometry calibrated precisely to 01.jpg, 02.jpg, 03.jpg, 11.jpg:
# Clear jamb opening 1.28 m; inner arch springs at y=3.50 m with radius 0.60 m (crown y=4.10 m)
# so the white Victorian scrollwork fanlight sits snugly right under the arch soffit with ZERO void!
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


def add_jamb_quoin(side, y0, y1, width, proj, seed_id, chamfer=0.032):
    """Add one chiseled rock-faced granite quoin hugging the curved battered shaft."""
    c = min(chamfer, (y1 - y0) * 0.27, width * 0.20)
    u_in = side * U_OPEN
    u_out = side * (U_OPEN + width)
    u_lo, u_hi = (u_in, u_out) if side > 0 else (u_out, u_in)

    us = [
        u_lo,
        u_lo + c,
        u_lo + (u_hi - u_lo) * 0.34,
        u_lo + (u_hi - u_lo) * 0.66,
        u_hi - c,
        u_hi,
    ]
    y_mid = 0.5 * (y0 + y1)
    rows = []
    for idx, u in enumerate(us):
        is_end = idx == 0 or idx == len(us) - 1
        in_opening = abs(u) < U_OPEN + 0.18
        z_back = D_REVEAL if in_opening else outer_z(u, y_mid, -0.14)
        mid_frac = 0.0 if is_end else sin(pi * (idx / (len(us) - 1)))
        p_mid = proj - c * 0.88

        if is_end:
            z_bm = outer_z(u, y0, p_mid)
            z_mm = outer_z(u, y_mid, p_mid)
            z_tm = outer_z(u, y1, p_mid)
            pts = [
                (u, y0 + c * 0.16, z_back),
                (u, y0 + c * 0.16, z_bm),
                (u, y0 + c, z_bm),
                (u, y_mid, z_mm),
                (u, y1 - c, z_tm),
                (u, y1 - c * 0.16, z_tm),
                (u, y1 - c * 0.16, z_back),
            ]
        else:
            # Quarry-chiseled rocky surface displacement on outer boss face
            n0 = hash2(seed_id * 5.7 + idx * 2.3, 1.3)
            n1 = hash2(seed_id * 5.7 + idx * 2.3, 3.1)
            n2 = hash2(seed_id * 5.7 + idx * 2.3, 4.9)
            p0 = proj + 0.022 * mid_frac + 0.013 * n0
            p1 = proj + 0.032 * mid_frac + 0.018 * n1
            p2 = proj + 0.022 * mid_frac + 0.013 * n2
            pts = [
                (u, y0, z_back),
                (u, y0, outer_z(u, y0, p_mid)),
                (u, y0 + c + 0.004 * n0, outer_z(u, y0 + c, p0)),
                (u, y_mid + 0.005 * n1, outer_z(u, y_mid, p1)),
                (u, y1 - c + 0.004 * n2, outer_z(u, y1 - c, p2)),
                (u, y1, outer_z(u, y1, p_mid)),
                (u, y1, z_back),
            ]
        rows.append(kit.row(pts))
    kit.loft(rows, closed=False, cap_ends=True)


# 0. Continuous solid recessed granite-mortar backing arch collar behind the 9 voussoirs
#    Eliminates ANY wedge light-leak or corner slit between jambs & arch stones (02.jpg, 11.jpg)!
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

# Also add recessed mortar backing strips behind the jamb quoins so horizontal mortar joints are dark solid stone!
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


# 1. Bold seven-course alternating short-and-long rough-hewn Gibbs quoin jambs (left & right)
#    Wider monumental proportions calibrated directly against 02.jpg & 06.jpg!
jamb_courses = [
    # (width, proj_extra)
    (0.42, 0.165),  # 1 bottom short
    (0.62, 0.182),  # 2 LONG
    (0.42, 0.165),  # 3 short
    (0.62, 0.182),  # 4 LONG
    (0.42, 0.165),  # 5 short
    (0.60, 0.182),  # 6 LONG
    (0.44, 0.172),  # 7 top short (impost)
]
course_h = (Y_SPRING - Y_BOT) / len(jamb_courses)
joint_y = 0.012  # tight authentic mortar joint

for s_idx, side in enumerate((-1.0, 1.0)):
    for idx, (w_blk, proj) in enumerate(jamb_courses):
        y0 = Y_BOT + idx * course_h + (0.0 if idx == 0 else joint_y * 0.5)
        y1 = Y_BOT + (idx + 1) * course_h - joint_y * 0.5
        seed = (s_idx + 1) * 53 + idx * 13
        add_jamb_quoin(side, y0, y1, w_blk, proj, seed)


# 2. Nine tightly-interlocked radiating stepped-extrados arch voussoirs + proud central keystone
#    Zero wedge gap: tight 0.005 rad joint + minimal edge chamfer + deep inner granite soffit (11.jpg!)
voussoirs = [
    # (r_in, r_ext, proj, is_keystone)
    (R_INTRADOS, 1.20, 0.178, False),         # 0 right springer (broad shoulder)
    (R_INTRADOS, 1.08, 0.168, False),         # 1
    (R_INTRADOS, 1.18, 0.178, False),         # 2
    (R_INTRADOS, 1.10, 0.168, False),         # 3
    (R_INTRADOS - 0.032, 1.30, 0.215, True),  # 4 central proud triple-stepped keystone
    (R_INTRADOS, 1.10, 0.168, False),         # 5
    (R_INTRADOS, 1.18, 0.178, False),         # 6
    (R_INTRADOS, 1.08, 0.168, False),         # 7
    (R_INTRADOS, 1.20, 0.178, False),         # 8 left springer (broad shoulder)
]

n_v = len(voussoirs)
da_v = pi / n_v
gap_ang = 0.005  # razor-tight radiating mortar groove (no wedge voids!)


def add_voussoir(t0, t1, r_in, r_ext, proj, is_key, seed_id):
    c_r = 0.026
    c_a = 0.011
    angs = [t0, t0 + c_a, t0 + (t1 - t0) * 0.34, t0 + (t1 - t0) * 0.66, t1 - c_a, t1]
    r_mid = 0.5 * (r_in + r_ext)
    rows = []
    for idx, th in enumerate(angs):
        is_end = idx == 0 or idx == len(angs) - 1
        ct, st = cos(th), sin(th)
        ri = r_in + (c_r * 0.15 if is_end else 0.0)
        re = r_ext - (c_r * 0.15 if is_end else 0.0)
        ri_f = r_in + c_r
        re_f = r_ext - c_r

        p_mid = proj - c_r * 0.85
        mid_frac = 0.0 if is_end else sin(pi * (idx / (len(angs) - 1)))

        u_i, y_i = ri * ct, Y_SPRING + ri * st
        u_if, y_if = ri_f * ct, Y_SPRING + ri_f * st
        u_m, y_m = r_mid * ct, Y_SPRING + r_mid * st
        u_ef, y_ef = re_f * ct, Y_SPRING + re_f * st
        u_e, y_e = re * ct, Y_SPRING + re * st

        # Deep granite arch soffit extending 0.36 m back into the doorway reveal (11.jpg!)
        z_back_in = D_REVEAL + 0.16
        z_back_out = outer_z(u_e, y_e, -0.14)

        if is_end:
            pts = [
                (u_i, y_i, z_back_in),
                (u_i, y_i, outer_z(u_i, y_i, p_mid)),
                (u_if, y_if, outer_z(u_if, y_if, p_mid)),
                (u_m, y_m, outer_z(u_m, y_m, p_mid)),
                (u_ef, y_ef, outer_z(u_ef, y_ef, p_mid)),
                (u_e, y_e, outer_z(u_e, y_e, p_mid)),
                (u_e, y_e, z_back_out),
            ]
        else:
            n0 = hash2(seed_id * 6.1 + idx * 2.1, 1.7)
            n1 = hash2(seed_id * 6.1 + idx * 2.1, 3.5)
            n2 = hash2(seed_id * 6.1 + idx * 2.1, 5.3)
            boost = 0.026 if is_key else 0.020
            p0 = proj + boost * mid_frac + 0.012 * n0
            p1 = proj + (boost + 0.012) * mid_frac + 0.017 * n1
            p2 = proj + boost * mid_frac + 0.012 * n2
            pts = [
                (u_i, y_i, z_back_in),
                (u_i, y_i, outer_z(u_i, y_i, p_mid)),
                (u_if, y_if, outer_z(u_if, y_if, p0)),
                (u_m, y_m, outer_z(u_m, y_m, p1)),
                (u_ef, y_ef, outer_z(u_ef, y_ef, p2)),
                (u_e, y_e, outer_z(u_e, y_e, p_mid)),
                (u_e, y_e, z_back_out),
            ]
        rows.append(kit.row(pts))
    kit.loft(rows, closed=False, cap_ends=True)

    # Stepped inner soffit molding ribs on central keystone & flanking arch stones (11.jpg!)
    if is_key:
        for dz0, dz1, dr in [(0.02, 0.14, -0.024), (0.14, 0.28, -0.014)]:
            r_s = r_in + dr
            k_rows = []
            for th in (t0 + 0.02, (t0 + t1) * 0.5, t1 - 0.02):
                ct, st = cos(th), sin(th)
                u0, y0 = r_s * ct, Y_SPRING + r_s * st
                u1, y1 = (r_in + 0.06) * ct, Y_SPRING + (r_in + 0.06) * st
                zf = outer_z(u0, y0, proj - dz0)
                zb = outer_z(u0, y0, proj - dz1)
                k_rows.append(kit.row([(u0, y0, zb), (u0, y0, zf), (u1, y1, zf), (u1, y1, zb)]))
            kit.loft(k_rows, closed=False, cap_ends=True)


for idx, (r_in, r_ext, proj, is_key) in enumerate(voussoirs):
    t0 = idx * da_v + (0.0 if idx == 0 else gap_ang * 0.5)
    t1 = (idx + 1) * da_v - (0.0 if idx == n_v - 1 else gap_ang * 0.5)
    add_voussoir(t0, t1, r_in, r_ext, proj, is_key, 200 + idx * 19)

kit.export("CapeDaguilarDoorArch", "cdDoorArch", bevel=0.0, split_angle=0.58)
