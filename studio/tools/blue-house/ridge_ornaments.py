"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/blue-house/ridge_ornaments.py -- src/landmarks/blue-house/close/ridge-ornaments.js
Sculpted Shiwan ceramic ridge ornaments (central flaming pearl medallion & twin leaping carp/chiwen finials)
crowning the Wah To Hospital green barrel-tile canopy on No. 72 Stone Nullah Lane.
Evidence: HK WC 灣仔 Wan Chai 石水渠街 Stone Nullah Street 華陀醫院 blue house clinic January 2021 SS2 18.jpg
Local coords match huatuo_canopy.py: origin at canopy soffit center, ridge sits at y=0.60, d=0.10.
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import Builder

b = Builder()

D_RIDGE = 0.10
Y_BASE = 0.59

# 1. Central Shiwan ceramic flaming-pearl / lotus-scroll medallion (寶珠脊飾) at u = 0
# Stepped ceramic saddle base
b.box(0.0, Y_BASE + 0.03, D_RIDGE, 0.24, 0.06, 0.11)
b.box(0.0, Y_BASE + 0.075, D_RIDGE, 0.17, 0.04, 0.095)

# Sculpted central spherical glazed pearl boss
pearl_prof = []
for i in range(9):
    a = -pi / 2 + pi * i / 8
    pearl_prof.append((Y_BASE + 0.19 + 0.078 * sin(a), max(0.008, 0.078 * cos(a))))
b.lathe(pearl_prof, u0=0.0, d0=D_RIDGE + 0.015, segs=12)

# Ornate radiating flame/cloud scroll halo surrounding the central pearl
halo_pts = []
for i in range(17):
    a = -0.35 * pi + 1.70 * pi * i / 16
    r = 0.108 + 0.022 * sin(5 * a) + (0.042 if abs(a - pi / 2) < 0.35 else 0.0)
    halo_pts.append((r * cos(a), Y_BASE + 0.195 + r * sin(a), D_RIDGE))
b.tube_path(halo_pts, 0.024, segs=7, closed=False)

# Flame crest tip & side lotus curls
for side in (-1.0, 1.0):
    curl = []
    for k in range(7):
        t = k / 6.0
        a = pi * 0.15 + t * pi * 1.15
        r = 0.065 * (1.0 - 0.55 * t)
        curl.append((side * (0.115 + r * cos(a)), Y_BASE + 0.105 + r * sin(a), D_RIDGE + 0.01))
    b.tube_path(curl, 0.018, segs=6, closed=False)

# 2. Twin upturned Shiwan ceramic carp/dragon finials (鰲魚) at u = ±1.42 m
for side in (-1.0, 1.0):
    u_c = side * 1.42
    # Ceramic pedestal
    b.box(u_c, Y_BASE + 0.025, D_RIDGE, 0.19, 0.05, 0.10)
    # Arched S-curved fish/dragon torso sweeping inward and upward
    body_pts = [
        (u_c - side * 0.05, Y_BASE + 0.055, D_RIDGE),
        (u_c - side * 0.08, Y_BASE + 0.125, D_RIDGE + 0.012),
        (u_c - side * 0.03, Y_BASE + 0.215, D_RIDGE + 0.018),
        (u_c + side * 0.04, Y_BASE + 0.285, D_RIDGE + 0.010),
        (u_c + side * 0.09, Y_BASE + 0.335, D_RIDGE),
    ]
    body_r = [0.056, 0.048, 0.038, 0.026, 0.016]
    b.tube_path(body_pts, body_r, segs=8, closed=False)

    # Flared upturned ceramic tail fin & dorsal crest
    tail_poly = [
        (u_c + side * 0.02, Y_BASE + 0.26),
        (u_c + side * 0.13, Y_BASE + 0.31),
        (u_c + side * 0.15, Y_BASE + 0.39),
        (u_c + side * 0.07, Y_BASE + 0.37),
        (u_c + side * 0.01, Y_BASE + 0.31),
    ]
    b.prism_d(tail_poly, D_RIDGE - 0.018, D_RIDGE + 0.022)

    # Sculpted mouth/head crest facing inward toward central pearl
    head_poly = [
        (u_c - side * 0.02, Y_BASE + 0.04),
        (u_c - side * 0.13, Y_BASE + 0.06),
        (u_c - side * 0.14, Y_BASE + 0.13),
        (u_c - side * 0.06, Y_BASE + 0.16),
    ]
    b.prism_d(head_poly, D_RIDGE - 0.035, D_RIDGE + 0.045)

b.export("BlueHouseRidgeOrnaments", "blueHouseRidgeOrnaments", bevel=0.0, split_angle=0.65)
