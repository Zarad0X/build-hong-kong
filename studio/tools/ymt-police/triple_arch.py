"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ymt-police/triple_arch.py -- src/landmarks/ymt-police/close/triple-arch.js
Corner pavilion triple narrow semi-circular arcade arches with stepped polygonal voussoir outlines.
Matches 14_facade_2018_02.jpg, crop_canton_bays.jpg, and 34_jan2026_44.jpg.
Local coords: origin at ground center of the 3-arch pavilion bay (width 5.04 m, u in [-2.52, 2.52], y in [0, 4.55]).
"""
from math import cos, sin, pi
from pathlib import Path
import sys
import bpy

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
from moulding import Builder

b = Builder()

CENTERS = (-1.62, 0.0, 1.62)
ARCH_R = 0.53
SPRING = 2.74
CROWN = SPRING + ARCH_R  # 3.27 m
N_SEG = 14
WALL_D = -0.72

# 1. Three smooth semicircular arch intrados & spandrel walls (solid masonry above y=SPRING)
for cx in CENTERS:
    # Build spandrel blocks from each arch segment up to y = 4.28
    for i in range(N_SEG):
        a0 = -pi / 2 + pi * i / N_SEG
        a1 = -pi / 2 + pi * (i + 1) / N_SEG
        u0, y0 = cx + ARCH_R * sin(a0), SPRING + ARCH_R * cos(a0)
        u1, y1 = cx + ARCH_R * sin(a1), SPRING + ARCH_R * cos(a1)
        # Spandrel top extends to y=4.28 within half-bay [cx-0.81, cx+0.81]
        b.prism([(u0, y0), (u1, y1), (u1, 4.28), (u0, 4.28)], WALL_D, 0.0)
    # Corner triangles from arch edge out to pier centerlines
    for s in (-1, 1):
        u_edge = cx + s * ARCH_R
        u_mid = cx + s * 0.81
        lo, hi = sorted([u_edge, u_mid])
        b.prism([(lo, SPRING), (hi, SPRING), (hi, 4.28), (lo, 4.28)], WALL_D, 0.0)

# 2. Stepped geometric voussoir hood moulding (signature faceted pentagon outline seen in 14_facade_2018_02.jpg)
for cx in CENTERS:
    # 7 crisp radial voussoir reliefs wrapping each semicircular arch
    N_V = 7
    gap = 0.02
    for k in range(N_V):
        a0 = -pi / 2 + pi * k / N_V + gap
        a1 = -pi / 2 + pi * (k + 1) / N_V - gap
        # Stepped outer crown height matching 14_facade_2018_02.jpg
        def ext_pt(ang):
            s, c = sin(ang), cos(ang)
            # Limit by top horizontal line y = 3.92 and side vertical joints at |u-cx| = 0.785
            t_y = (3.92 - SPRING) / max(c, 0.18)
            t_x = 0.785 / max(abs(s), 0.12)
            t = min(t_y, t_x, ARCH_R + 0.52)
            return (cx + t * s, SPRING + t * c)

        p_in0 = (cx + ARCH_R * sin(a0), SPRING + ARCH_R * cos(a0))
        p_inm = (cx + ARCH_R * sin(0.5 * (a0 + a1)), SPRING + ARCH_R * cos(0.5 * (a0 + a1)))
        p_in1 = (cx + ARCH_R * sin(a1), SPRING + ARCH_R * cos(a1))
        p_out1 = ext_pt(a1)
        p_out0 = ext_pt(a0)
        d_f = 0.095 if k == 3 else 0.072
        b.prism([p_in0, p_inm, p_in1, p_out1, p_out0], -0.01, d_f)

# 3. Two intermediate rusticated slender piers between the 3 arches (u = -0.81, +0.81)
for px in (-0.81, 0.81):
    # Main pier core
    b.box(px, SPRING / 2, WALL_D / 2, 0.56, SPRING, -WALL_D)
    # Ashlar banded rustication blocks on front face above dado (y = 1.32..2.74)
    for row_i in range(4):
        yb = 1.32 + row_i * 0.355
        yt = yb + 0.328
        b.box(px, 0.5 * (yb + yt), 0.035, 0.54, yt - yb, 0.07)
    # Moulded impost band at springing y = 2.70
    b.box(px, 2.71, 0.045, 0.60, 0.11, 0.12)

# 4. Continuous upper architrave & 1/F floor sill cornice band across the triple-arch pavilion
b.box(0.0, 4.18, 0.045, 5.04, 0.22, 0.11)
b.box(0.0, 4.38, 0.095, 5.14, 0.18, 0.22)
b.box(0.0, 4.49, 0.145, 5.20, 0.08, 0.32)

b.export("YmtTripleArch", "ymtTripleArch", bevel=0.005, split_angle=0.55)
