"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/blue-house/ridge_ornaments.py -- src/landmarks/blue-house/close/ridge-ornaments.js
Sculpted Shiwan stoneware ceramic ridge ornaments (石灣陶塑脊飾):
  1. Central ornate dark-indigo & celadon lotus-scroll flaming-pearl medallion (火焰寶珠)
  2. Twin compact upright polychrome Shiwan carp/auspicious beast finials (雙鰲魚／瑞獸)
crowning the Wah To Hospital green barrel-tile canopy on No. 72 Stone Nullah Lane.
Evidence: HK WC 灣仔 Wan Chai 石水渠街 Stone Nullah Street 華陀醫院 blue house clinic January 2021 SS2 18.jpg,
          A clinic run by a kung fu master 林鎮顯 - Blue House in February 2025 (cropped).jpg
Local coords match huatuo_canopy.py: origin at canopy soffit center, ridge sits at y=0.56, d=0.10.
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
Y_BASE = 0.56

# ==============================================================================
# 1. CENTRAL SHIWAN CERAMIC LOTUS-SCROLL PEARL MEDALLION (寶珠脊飾) AT u = 0
#    Compact 0.29 m tall × 0.25 m wide matching exact proportions in 01.jpg & 52.jpg!
# ==============================================================================
# Moulded double-stepped stoneware saddle base straddling the main green ridge
b.box(0.0, Y_BASE + 0.028, D_RIDGE, 0.28, 0.056, 0.13)
b.box(0.0, Y_BASE + 0.072, D_RIDGE, 0.21, 0.042, 0.11)

# Glossy deep-indigo central spherical ceramic pearl boss (14-sided smooth sphere)
pearl_prof = []
for i in range(11):
    a = -pi / 2 + pi * i / 10
    pearl_prof.append((Y_BASE + 0.185 + 0.078 * sin(a), max(0.010, 0.078 * cos(a))))
b.lathe(pearl_prof, u0=0.0, d0=D_RIDGE + 0.018, segs=14)

# Sculpted beaded lotus-petal halo wreath + crowning flame crest encircling the pearl
halo_pts = []
halo_r = []
for i in range(23):
    a = -0.32 * pi + 1.64 * pi * i / 22
    wave = 0.022 * sin(7 * a)
    crest = 0.042 * (max(0.0, sin(a)) ** 4)
    rad = 0.108 + wave + crest
    halo_pts.append((rad * cos(a), Y_BASE + 0.188 + rad * sin(a), D_RIDGE + 0.004))
    halo_r.append(0.022 + 0.006 * sin(7 * a))
b.tube_path(halo_pts, halo_r, segs=8, closed=False)

# Sculpted lower curling cloud-scroll petals flanking both sides of the central pearl
for side in (-1.0, 1.0):
    curl = []
    for k in range(9):
        t = k / 8.0
        a = pi * 0.05 + t * pi * 1.35
        r = 0.068 * (1.0 - 0.45 * t)
        curl.append((side * (0.128 + r * cos(a)), Y_BASE + 0.108 + r * sin(a), D_RIDGE + 0.014))
    b.tube_path(curl, 0.020, segs=7, closed=False)
    # Upper lotus ear volute
    b.lathe([
        (Y_BASE + 0.215, 0.010),
        (Y_BASE + 0.240, 0.028),
        (Y_BASE + 0.265, 0.010),
    ], u0=side * 0.102, d0=D_RIDGE + 0.012, segs=8)

# ==============================================================================
# 2. TWIN COMPACT UPRIGHT SHIWAN CERAMIC BEAST / CARP FINIALS (鰲魚) AT u = ±1.40 m
#    Stocky, richly sculpted 0.24 m tall × 0.17 m wide stoneware figures (NOT thin hooks!)
# ==============================================================================
for side in (-1.0, 1.0):
    u_c = side * 1.76
    # Stepped rectangular ceramic plinth base hugging the ridge
    b.box(u_c, Y_BASE + 0.025, D_RIDGE, 0.20, 0.050, 0.12)
    b.box(u_c - side * 0.01, Y_BASE + 0.060, D_RIDGE, 0.16, 0.028, 0.105)

    # Stocky bulbous sculpted stoneware torso & arched upright neck
    torso_pts = [
        (u_c - side * 0.035, Y_BASE + 0.068, D_RIDGE),
        (u_c - side * 0.048, Y_BASE + 0.120, D_RIDGE + 0.012),
        (u_c - side * 0.012, Y_BASE + 0.175, D_RIDGE + 0.014),
        (u_c + side * 0.025, Y_BASE + 0.222, D_RIDGE + 0.008),
    ]
    torso_r = [0.062, 0.058, 0.048, 0.034]
    b.tube_path(torso_pts, torso_r, segs=10, closed=False)

    # Sculpted auspicious beast head & bold rounded brow facing inward toward central pearl
    head_prof = [
        (Y_BASE + 0.062, 0.026),
        (Y_BASE + 0.095, 0.052),
        (Y_BASE + 0.132, 0.046),
        (Y_BASE + 0.158, 0.024),
    ]
    b.lathe(head_prof, u0=u_c - side * 0.062, d0=D_RIDGE + 0.014, segs=10)
    # Open lower jaw / beard scroll resting on plinth
    jaw_poly = [
        (u_c - side * 0.03, Y_BASE + 0.052),
        (u_c - side * 0.115, Y_BASE + 0.060),
        (u_c - side * 0.120, Y_BASE + 0.105),
        (u_c - side * 0.065, Y_BASE + 0.122),
    ]
    b.prism_d(jaw_poly, D_RIDGE - 0.032, D_RIDGE + 0.042)

    # Compact curled fluted stoneware fishtail crest (scalloped multi-lobe silhouette, 01.jpg!)
    tail_poly = [
        (u_c - side * 0.010, Y_BASE + 0.185),
        (u_c + side * 0.068, Y_BASE + 0.205),
        (u_c + side * 0.096, Y_BASE + 0.268),
        (u_c + side * 0.048, Y_BASE + 0.282),
        (u_c + side * 0.015, Y_BASE + 0.258),
        (u_c - side * 0.022, Y_BASE + 0.270),
        (u_c - side * 0.034, Y_BASE + 0.222),
    ]
    b.prism_d(tail_poly, D_RIDGE - 0.024, D_RIDGE + 0.028)

    # Sculpted curled dorsal fin & side ceramic mane scrolls adding rich stoneware relief
    fin_pts = [
        (u_c + side * 0.025, Y_BASE + 0.095, D_RIDGE + 0.008),
        (u_c + side * 0.072, Y_BASE + 0.135, D_RIDGE + 0.012),
        (u_c + side * 0.082, Y_BASE + 0.182, D_RIDGE + 0.008),
        (u_c + side * 0.045, Y_BASE + 0.210, D_RIDGE + 0.006),
    ]
    b.tube_path(fin_pts, [0.024, 0.028, 0.022, 0.016], segs=8, closed=False)

    # Ceramic pectoral wave-scroll bosses on front & back of stoneware figure
    for ds in (-0.034, 0.042):
        b.lathe([
            (Y_BASE + 0.100, 0.012),
            (Y_BASE + 0.130, 0.030),
            (Y_BASE + 0.158, 0.012),
        ], u0=u_c - side * 0.012, d0=D_RIDGE + ds, segs=8)

b.export("BlueHouseRidgeOrnaments", "blueHouseRidgeOrnaments", bevel=0.0, split_angle=0.58)
