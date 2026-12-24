"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ymt-police/crest.py -- src/landmarks/ymt-police/close/crest.js
Sculpted 3D relief emblem of the Hong Kong Police Force mounted inside the portico above the 627 Canton Road plaque.
Matches 18_sign_2018_01.jpg.
Local coords: origin at medallion center (0,0,0), total size ~0.58 m wide x 0.66 m tall, projection +d (0..0.055 m).
"""
from math import cos, sin, pi
from pathlib import Path
import sys
import bpy

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
from moulding import Builder

b = Builder()

# 1. Central circular shield medallion (Victoria Harbour disc + raised rim ring)
N_DISC = 24
R_IN, R_OUT = 0.135, 0.162
disc_poly = [(R_IN * cos(2 * pi * i / N_DISC), R_IN * sin(2 * pi * i / N_DISC)) for i in range(N_DISC)]
b.prism(disc_poly, 0.0, 0.022)

# Raised ring border around central medallion
ring_path = [(0.148 * cos(2 * pi * i / N_DISC), 0.148 * sin(2 * pi * i / N_DISC)) for i in range(N_DISC)]
b.sweep_elevation(ring_path, [(-0.014, 0.012), (0.014, 0.012), (0.012, 0.042), (-0.012, 0.042)], closed=True)

# Relief harbour skyline bars & water ridges inside medallion
for u_b, h_b, w_b in [(-0.08, 0.075, 0.024), (-0.045, 0.105, 0.026), (0.005, 0.088, 0.032), (0.055, 0.095, 0.030), (0.09, 0.068, 0.022)]:
    b.box(u_b, 0.015 + h_b / 2 - 0.02, 0.027, w_b, h_b, 0.012)
for y_w, w_w in [(-0.045, 0.21), (-0.072, 0.17), (-0.098, 0.12)]:
    b.box(0.0, y_w, 0.026, w_w, 0.010, 0.010)

# 2. Five-petal sculpted Bauhinia flower crest crowning the medallion (y = +0.245)
CY_B = 0.238
for p in range(5):
    ang = pi / 2 + 2 * pi * p / 5
    # Elongated teardrop petal tilted slightly clockwise like the Hong Kong Bauhinia
    ca, sa = cos(ang), sin(ang)
    local_petal = [
        (0.0, 0.012),
        (0.024, 0.036),
        (0.030, 0.068),
        (0.014, 0.094),
        (-0.010, 0.092),
        (-0.022, 0.064),
        (-0.016, 0.032),
    ]
    poly = [(u * ca - v * sa, CY_B + u * sa + v * ca) for u, v in local_petal]
    b.prism(poly, 0.008, 0.044)
b.prism([(0.018 * cos(2 * pi * i / 8), CY_B + 0.018 * sin(2 * pi * i / 8)) for i in range(8)], 0.02, 0.050)

# 3. Twin layered laurel leaf wreaths sweeping around left and right sides
for side in (-1, 1):
    # Inner curved wreath stem
    stem_pts = []
    for i in range(13):
        t = i / 12
        ang = -0.35 * pi + t * 0.78 * pi  # from bottom bow up toward bauhinia
        r_s = 0.198 + 0.015 * sin(t * pi)
        stem_pts.append((side * r_s * cos(ang), r_s * sin(ang) - 0.01))
    # Sculpted leaf clusters along each wreath arm
    for i in range(1, 12):
        u0, y0 = stem_pts[i]
        u1, y1 = stem_pts[min(i + 1, 12)]
        tang = (u1 - u0, y1 - y0)
        ln = (tang[0] ** 2 + tang[1] ** 2) ** 0.5 or 1.0
        tx, ty = tang[0] / ln, tang[1] / ln
        nx, ny = -ty * side, tx * side
        for leaf_side in (-1, 1):
            # Pair of angled almond leaves flanking the stem
            lu = u0 + nx * (0.014 * leaf_side)
            ly = y0 + ny * (0.014 * leaf_side)
            dx = tx * 0.85 + nx * (0.52 * leaf_side)
            dy = ty * 0.85 + ny * (0.52 * leaf_side)
            px, py = -dy, dx
            leaf_poly = [
                (lu - dx * 0.008, ly - dy * 0.008),
                (lu + dx * 0.022 + px * 0.015, ly + dy * 0.022 + py * 0.015),
                (lu + dx * 0.056, ly + dy * 0.056),
                (lu + dx * 0.022 - px * 0.015, ly + dy * 0.022 - py * 0.015),
            ]
            b.prism(leaf_poly, 0.010, 0.044 if leaf_side > 0 else 0.036)

# Bottom ribbon bow tying the two laurel stems
b.box(0.0, -0.195, 0.028, 0.055, 0.042, 0.038)

# 4. Sculpted curved bottom motto scroll ("香港 HONG KONG POLICE 警察")
scroll_pts = []
for i in range(15):
    t = -1.0 + 2.0 * i / 14
    u = t * 0.275
    y = -0.245 + 0.085 * (t * t)
    scroll_pts.append((u, y))
b.sweep_elevation(scroll_pts, [(-0.032, 0.006), (0.032, 0.006), (0.030, 0.046), (-0.030, 0.046)], closed=False)
# Central proud tablet on scroll
b.prism([(-0.105, -0.278), (0.105, -0.278), (0.102, -0.208), (-0.102, -0.208)], 0.018, 0.054)

b.export("YmtCrest", "ymtCrest", bevel=0.002, split_angle=0.62)
