"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/cape-daguilar/door_arch.py -- src/landmarks/cape-daguilar/close/door-arch.js
1875 Cape D'Aguilar Lighthouse rusticated Hong Kong granite Gibbs arched doorway surround.
Seven-course alternating short-and-long chamfered quoin jambs + nine radiating stepped-extrados
voussoirs with projecting triple-stepped central keystone conforming to the battered tower shaft.
Origin at tower center on terrace deck (y=0); faces +Z (East 97°).
"""
import sys

sys.dont_write_bytecode = True

from math import cos, pi, sin, sqrt
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from geo_util import MeshKit, shaft_radius

kit = MeshKit()

# Doorway geometry verified from Commons 03.jpg, 08.jpg, 14.jpg & AMO DM080_2.jpg
U_OPEN = 0.64       # half clear doorway width (1.28 m total)
Y_BOT = 1.46        # sits cleanly atop rusticated granite base plinth coping (y=1.48)
Y_SPRING = 3.58     # arch springing line
R_INTRADOS = 0.64   # semicircular arch intrados radius (crown y=4.22 m)
D_REVEAL = 2.18     # recessed doorway plaster wall Z-plane


def outer_z(u, y, proj):
    """Z coordinate on the curved battered cylinder plus outward stone relief proj."""
    r = shaft_radius(y) + proj
    rem = max(r * r - u * u, 0.25)
    return sqrt(rem)


def add_jamb_quoin(side, y0, y1, width, proj, chamfer=0.026):
    """Add one chamfered rock-faced granite quoin hugging the curved battered shaft."""
    c = min(chamfer, (y1 - y0) * 0.26, width * 0.22)
    u_in = side * U_OPEN
    u_out = side * (U_OPEN + width)
    u_lo, u_hi = (u_in, u_out) if side > 0 else (u_out, u_in)

    # Slices across u: inner reveal edge -> chamfer -> face middle -> chamfer -> outer edge
    us = [
        u_lo,
        u_lo + c,
        u_lo + (u_hi - u_lo) * 0.35,
        u_lo + (u_hi - u_lo) * 0.65,
        u_hi - c,
        u_hi,
    ]
    rows = []
    for idx, u in enumerate(us):
        is_end = idx == 0 or idx == len(us) - 1
        # Inner doorway reveal extends deeply back to D_REVEAL; outer wing embeds cleanly into shaft
        in_opening = abs(u) < U_OPEN + 0.16
        z_back = D_REVEAL if in_opening else outer_z(u, (y0 + y1) * 0.5, -0.14)
        mid_frac = 0.0 if is_end else sin(pi * (idx / (len(us) - 1)))
        p_outer = (proj - c * 0.85) if is_end else (proj + 0.016 * mid_frac)
        p_mid = proj - c * 0.85

        z_bot_m = outer_z(u, y0, p_mid)
        z_top_m = outer_z(u, y1, p_mid)
        z_bot_o = outer_z(u, y0 + c, p_outer)
        z_top_o = outer_z(u, y1 - c, p_outer)

        if is_end:
            pts = [
                (u, y0 + c * 0.2, z_back),
                (u, y0 + c * 0.2, z_bot_m),
                (u, y0 + c, z_bot_m),
                (u, y1 - c, z_top_m),
                (u, y1 - c * 0.2, z_top_m),
                (u, y1 - c * 0.2, z_back),
            ]
        else:
            pts = [
                (u, y0, z_back),
                (u, y0, z_bot_m),
                (u, y0 + c, z_bot_o),
                (u, y1 - c, z_top_o),
                (u, y1, z_top_m),
                (u, y1, z_back),
            ]
        rows.append(kit.row(pts))
    kit.loft(rows, closed=False, cap_ends=True)


# 1. Seven-course alternating short-and-long Gibbs quoin jambs (left & right)
#    Verified from crop_door_03.jpg: short, LONG, short, LONG, short, LONG, short (impost)
jamb_courses = [
    # (width, proj_extra)
    (0.36, 0.145),  # 1 bottom short
    (0.54, 0.160),  # 2 LONG
    (0.36, 0.145),  # 3 short
    (0.54, 0.160),  # 4 LONG
    (0.36, 0.145),  # 5 short
    (0.52, 0.160),  # 6 LONG
    (0.38, 0.150),  # 7 top short (impost)
]
course_h = (Y_SPRING - Y_BOT) / len(jamb_courses)
joint_y = 0.018

for side in (-1.0, 1.0):
    for idx, (w_blk, proj) in enumerate(jamb_courses):
        y0 = Y_BOT + idx * course_h + (0.0 if idx == 0 else joint_y * 0.5)
        y1 = Y_BOT + (idx + 1) * course_h - joint_y * 0.5
        add_jamb_quoin(side, y0, y1, w_blk, proj)


# 2. Nine radiating stepped-extrados arch voussoirs + projecting triple-stepped central keystone
#    Angle theta: 0 rad = right (+X), pi/2 = crown (+Y), pi = left (-X)
voussoirs = [
    # (r_in, r_ext, proj, is_keystone)
    (R_INTRADOS, 1.15, 0.155, False),         # 0 right springer (wide shoulder)
    (R_INTRADOS, 1.04, 0.148, False),         # 1
    (R_INTRADOS, 1.12, 0.156, False),         # 2
    (R_INTRADOS, 1.05, 0.148, False),         # 3
    (R_INTRADOS - 0.035, 1.24, 0.195, True),  # 4 central proud keystone!
    (R_INTRADOS, 1.05, 0.148, False),         # 5
    (R_INTRADOS, 1.12, 0.156, False),         # 6
    (R_INTRADOS, 1.04, 0.148, False),         # 7
    (R_INTRADOS, 1.15, 0.155, False),         # 8 left springer (wide shoulder)
]

n_v = len(voussoirs)
da_v = pi / n_v
gap_ang = 0.016  # crisp radiating mortar joint between voussoirs


def add_voussoir(t0, t1, r_in, r_ext, proj, is_key):
    c_r = 0.026
    c_a = 0.022
    angs = [t0, t0 + c_a, (t0 + t1) * 0.5, t1 - c_a, t1]
    rows = []
    for idx, th in enumerate(angs):
        is_end = idx == 0 or idx == len(angs) - 1
        ct, st = cos(th), sin(th)
        ri = r_in + (c_r * 0.25 if is_end else 0.0)
        re = r_ext - (c_r * 0.25 if is_end else 0.0)
        ri_f = r_in + c_r
        re_f = r_ext - c_r

        p_mid = proj - c_r * 0.85
        p_out = p_mid if is_end else (proj + (0.018 if is_key else 0.012))

        u_i, y_i = ri * ct, Y_SPRING + ri * st
        u_if, y_if = ri_f * ct, Y_SPRING + ri_f * st
        u_ef, y_ef = re_f * ct, Y_SPRING + re_f * st
        u_e, y_e = re * ct, Y_SPRING + re * st

        # Intrados edge reaches all the way back to the arched doorway reveal; extrados embeds into shaft
        z_back_in = D_REVEAL
        z_back_out = outer_z(u_e, y_e, -0.14)

        pts = [
            (u_i, y_i, z_back_in),
            (u_i, y_i, outer_z(u_i, y_i, p_mid)),
            (u_if, y_if, outer_z(u_if, y_if, p_out)),
            (u_ef, y_ef, outer_z(u_ef, y_ef, p_out)),
            (u_e, y_e, outer_z(u_e, y_e, p_mid)),
            (u_e, y_e, z_back_out),
        ]
        rows.append(kit.row(pts))
    kit.loft(rows, closed=False, cap_ends=True)

    # Extra stepped inner soffit molding rib on the proud keystone & flanking arch stones
    # (visible in crop_door_03.jpg & crop_fanlight_08.jpg)
    if is_key:
        for step_k, (dz0, dz1, dr) in enumerate([(0.02, 0.14, -0.022), (0.14, 0.26, -0.012)]):
            r_s = r_in + dr
            k_rows = []
            for th in (t0 + 0.025, (t0 + t1) * 0.5, t1 - 0.025):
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
    add_voussoir(t0, t1, r_in, r_ext, proj, is_key)

kit.export("CapeDaguilarDoorArch", "cdDoorArch", bevel=0.0, split_angle=0.55)
