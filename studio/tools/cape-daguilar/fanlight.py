"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/cape-daguilar/fanlight.py -- src/landmarks/cape-daguilar/close/fanlight.js
1875 Cape D'Aguilar Lighthouse Victorian wrought-iron geometric scrollwork fanlight grille
above the arched entrance iron double door (AMO monument citation centerpiece).
Local coords: origin at bottom center of semicircular lunette (u=0, y=0, d=0);
radius 0.61 m, bar thickness 15 mm x 26 mm deep.
"""
import sys

sys.dont_write_bytecode = True

from math import cos, pi, sin
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from geo_util import MeshKit

kit = MeshKit()

R = 0.605       # lunette outer radius (matches 1.24 m clear doorway frame)
HW = 0.0085     # half-width of wrought-iron scroll strap (17 mm bar)
D0, D1 = -0.014, 0.014  # 28 mm deep iron bar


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


# 1. Outer semicircular arch frame bar & bottom transom rail (slightly heavier 22 mm strap)
arc_pts = [(R * cos(pi * i / 36), R * sin(pi * i / 36)) for i in range(37)]
kit.sweep_2d_strap(arc_pts, 0.011, D0 - 0.003, D1 + 0.003, closed=False)
kit.sweep_2d_strap([(-R, 0.008), (R, 0.008)], 0.012, D0 - 0.003, D1 + 0.003, closed=False)

# 2. Central pointed inverted-heart / ogee lyre arch meeting at crown fleur-de-lis finial
#    Verified directly from crop_fanlight_08.jpg & crop_door_03.jpg
lyre = bezier((0.125, 0.025), (0.215, 0.140), (0.140, 0.340), (0.000, 0.565), n=18)
mirror_strap(lyre, HW * 1.05)

# Crown fleur-de-lis side curls flanking top apex (0, 0.565)
crown_curl = bezier((0.000, 0.555), (0.060, 0.505), (0.135, 0.485), (0.110, 0.420), n=12)
mirror_strap(crown_curl, HW * 0.90)

# Bottom inward curl of the central heart-lyre feet
lyre_foot = spiral_arc(0.115, 0.068, 0.055, 0.028, -0.75 * pi, 0.85 * pi, n=12)
mirror_strap(lyre_foot, HW * 0.90)

# 3. Central trefoil / triple-scroll clover cluster nested inside the lower heart arch
#    Top central heart-loop + two lower symmetric volute curls
trefoil_top = spiral_arc(0.0, 0.215, 0.058, 0.058, -0.35 * pi, 1.35 * pi, n=14)
kit.sweep_2d_strap(trefoil_top, HW * 0.88, D0, D1, closed=False)
trefoil_side = spiral_arc(0.055, 0.125, 0.056, 0.030, -0.85 * pi, 1.15 * pi, n=12)
mirror_strap(trefoil_side, HW * 0.88)

# 4. Left & right mirrored primary sweeping S-scrolls filling the lunette wings
#    Sweeping from the upper lyre flank out to the outer arch & down toward transom
wing_s = bezier((0.135, 0.335), (0.295, 0.445), (0.435, 0.350), (0.375, 0.205), n=16)
mirror_strap(wing_s, HW)

# Inner spiral termination of primary wing C-scroll
wing_spiral = spiral_arc(0.320, 0.245, 0.072, 0.032, -0.25 * pi, 1.45 * pi, n=12)
mirror_strap(wing_spiral, HW * 0.90)

# Upper secondary arch-hugging volute between crown and wing scroll
upper_vol = bezier((0.105, 0.470), (0.240, 0.525), (0.355, 0.460), (0.310, 0.370), n=12)
mirror_strap(upper_vol, HW * 0.85)

# 5. Lower interlocking double S-volute & outer corner scroll filling the spandrel corners
lower_s = bezier((0.185, 0.040), (0.255, 0.175), (0.390, 0.220), (0.475, 0.115), n=14)
mirror_strap(lower_s, HW * 0.95)

corner_curl_a = spiral_arc(0.450, 0.075, 0.055, 0.025, 0.15 * pi, -1.35 * pi, n=12)
mirror_strap(corner_curl_a, HW * 0.88)

corner_curl_b = spiral_arc(0.515, 0.165, 0.058, 0.026, -0.40 * pi, 1.35 * pi, n=12)
mirror_strap(corner_curl_b, HW * 0.85)

# Tiny lower transom anchor curl near the outer tip (u = ±0.54)
tip_curl = spiral_arc(0.545, 0.048, 0.036, 0.018, -0.7 * pi, 1.1 * pi, n=10)
mirror_strap(tip_curl, HW * 0.80)

kit.export("CapeDaguilarFanlight", "cdFanlight", bevel=0.0, split_angle=0.70)
