"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/cape-daguilar/fanlight.py -- src/landmarks/cape-daguilar/close/fanlight.js
1875 Cape D'Aguilar Lighthouse Victorian wrought-iron symmetrical scrollwork fanlight grille
directly above the double iron entrance doors (01.jpg, 02.jpg, 11.jpg, 14.jpg).
Authentic dense symmetrical Victorian heart-and-C-scroll filigree (NOT a lotus petal motif!),
shaped as a snug arch lunette (half-width 0.615 m, crown rise 0.56 m) that hugs the doorway
inner arch soffit flush with ZERO dark void above, painted warm off-white matching the door.
Origin at bottom center of lunette transom (u=0, y=0, d=0).
"""
import sys

sys.dont_write_bytecode = True

from math import cos, pi, sin
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from geo_util import MeshKit

kit = MeshKit()

# Snug arch profile matching doorway barrel-vault soffit flush (ZERO dark crescent gap above!)
RX = 0.620      # half clear doorway width (1.24 m)
RY = 0.608      # full semicircular rise hugging R_INTRADOS=0.62 soffit cleanly with zero void!
HW = 0.0072     # delicate 14.4 mm wrought-iron scroll bar width (matches fine ironwork in 11.jpg)
D0, D1 = -0.012, 0.012  # 24 mm deep forged bar


def bezier(p0, p1, p2, p3, n=14):
    pts = []
    for i in range(n + 1):
        t = i / n
        mt = 1.0 - t
        u = mt**3 * p0[0] + 3 * mt**2 * t * p1[0] + 3 * mt * t**2 * p2[0] + t**3 * p3[0]
        y = mt**3 * p0[1] + 3 * mt**2 * t * p1[1] + 3 * mt * t**2 * p2[1] + t**3 * p3[1]
        pts.append((u, y))
    return pts


def spiral_arc(cx, cy, r0, r1, a0, a1, n=14):
    pts = []
    for i in range(n + 1):
        t = i / n
        r = r0 + (r1 - r0) * t
        a = a0 + (a1 - a0) * t
        pts.append((cx + r * cos(a), cy + r * sin(a)))
    return pts


def mirror_strap(pts, hw=HW):
    kit.sweep_2d_strap(pts, hw, D0, D1, closed=False)
    mir = [(-u, y) for u, y in pts]
    kit.sweep_2d_strap(mir, hw, D0, D1, closed=False)


# 1. Outer snug arch frame rail & bottom transom bar
arc_pts = [(RX * cos(pi * i / 40), RY * sin(pi * i / 40)) for i in range(41)]
kit.sweep_2d_strap(arc_pts, 0.0095, D0 - 0.003, D1 + 0.003, closed=False)
kit.sweep_2d_strap([(-RX, 0.007), (RX, 0.007)], 0.010, D0 - 0.003, D1 + 0.003, closed=False)

# 2. Central Victorian symmetrical open double-scroll heart motif (verified directly from 11.jpg & 02.jpg!)
#    Two mirroring graceful S-scrolls meeting at bottom center, flaring out into a broad heart,
#    then curling cleanly INWARD at the crown into opposing volutes (NOT a pointed lotus apex!)
heart_main = bezier((0.008, 0.022), (0.148, 0.115), (0.192, 0.375), (0.050, 0.495), n=18)
mirror_strap(heart_main, HW * 1.05)

# Opposing inward-curled crown volutes at top of central heart (just kissing the arch crown!)
crown_vol = spiral_arc(0.058, 0.506, 0.055, 0.023, 0.72 * pi, -1.05 * pi, n=12)
mirror_strap(crown_vol, HW * 0.92)

# Small crown centerpiece loop tucked directly between the twin crown volutes & arch apex
apex_curl = bezier((0.000, 0.588), (0.044, 0.572), (0.092, 0.554), (0.122, 0.504), n=10)
mirror_strap(apex_curl, HW * 0.85)

# 3. Tight inner double-heart / trefoil volute pair nested inside the lower central heart (11.jpg!)
inner_heart_a = spiral_arc(0.058, 0.122, 0.056, 0.023, -0.65 * pi, 1.30 * pi, n=14)
mirror_strap(inner_heart_a, HW * 0.92)

inner_heart_b = bezier((0.000, 0.275), (0.070, 0.315), (0.112, 0.242), (0.074, 0.165), n=12)
mirror_strap(inner_heart_b, HW * 0.88)

# 4. Primary flanking S-scroll pair sweeping continuously from central heart outward across mid-wings (11.jpg)
wing_s_upper = bezier((0.128, 0.405), (0.220, 0.522), (0.342, 0.468), (0.290, 0.325), n=16)
mirror_strap(wing_s_upper, HW)

wing_s_upper_curl = spiral_arc(0.248, 0.352, 0.050, 0.021, -0.25 * pi, 1.35 * pi, n=11)
mirror_strap(wing_s_upper_curl, HW * 0.88)

# Counter-curving inner wing C-scroll linking heart flank to transom rail
wing_c_mid = bezier((0.158, 0.245), (0.258, 0.305), (0.358, 0.218), (0.298, 0.078), n=15)
mirror_strap(wing_c_mid, HW)

wing_c_mid_curl = spiral_arc(0.245, 0.112, 0.058, 0.024, -0.30 * pi, 1.30 * pi, n=12)
mirror_strap(wing_c_mid_curl, HW * 0.88)

# Bottom transom bridge C-scroll between central heart and mid-wing (continuous dense filigree!)
transom_c1 = spiral_arc(0.165, 0.072, 0.050, 0.021, -0.80 * pi, 1.05 * pi, n=11)
mirror_strap(transom_c1, HW * 0.88)

# 5. Outer wing continuous C-scroll cascade filling the lateral spandrel right to the arch curve (11.jpg)
outer_upper_c = bezier((0.300, 0.465), (0.412, 0.442), (0.482, 0.335), (0.415, 0.232), n=14)
mirror_strap(outer_upper_c, HW * 0.94)

outer_upper_vol = spiral_arc(0.386, 0.278, 0.050, 0.021, -0.35 * pi, 1.30 * pi, n=11)
mirror_strap(outer_upper_vol, HW * 0.86)

outer_lower_s = bezier((0.305, 0.032), (0.375, 0.155), (0.475, 0.195), (0.525, 0.105), n=14)
mirror_strap(outer_lower_s, HW * 0.92)

outer_lower_vol = spiral_arc(0.475, 0.088, 0.048, 0.020, 0.15 * pi, -1.40 * pi, n=11)
mirror_strap(outer_lower_vol, HW * 0.86)

# Outer corner arch-hugging C-scroll & tip curl (u = 0.48..0.585)
corner_vol = spiral_arc(0.515, 0.195, 0.046, 0.020, -0.40 * pi, 1.25 * pi, n=11)
mirror_strap(corner_vol, HW * 0.84)

tip_curl = spiral_arc(0.558, 0.056, 0.036, 0.016, -0.75 * pi, 1.10 * pi, n=10)
mirror_strap(tip_curl, HW * 0.80)

kit.export("CapeDaguilarFanlight", "cdFanlight", bevel=0.0, split_angle=0.72)
