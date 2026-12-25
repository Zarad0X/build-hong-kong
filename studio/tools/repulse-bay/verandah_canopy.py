"""blender -b --factory-startup --python-exit-code 1 -P studio/tools/repulse-bay/verandah_canopy.py -- src/landmarks/repulse-bay/close/verandah-canopy.js
Sculpted Art Nouveau / colonial fan-shaped wrought-iron canopy with rich ornate double S-scroll &
volute wall brackets flanking the twin grand entrance staircases of The Verandah at
The Repulse Bay (verified against 07.jpg — 2015 Shopping Arcade View photo).
Origin: wall-mount center at underside of canopy springline (u=0, y=0, d=0).
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import MeshBuilder

b = MeshBuilder()

# 1. Outer semicircular wrought-iron fascia ring arching gracefully forward & upward
r_u = 2.28
r_d = 2.18
arch_h = 0.60
segs = 22

outer_pts = []
inner_pts = []
for i in range(segs + 1):
    a = -pi / 2.0 + pi * i / segs
    u = r_u * sin(a)
    d = r_d * cos(a)
    y = 0.22 + arch_h * (cos(a) ** 0.72)
    outer_pts.append((u, y, d))
    inner_pts.append((u * 0.26, 0.94, d * 0.20))

# Outer moulded arched iron fascia rim + scalloped lower valance bar + decorative valance curls
b.tube_3d(outer_pts, radius=0.072, segs=10, closed=False)
lower_rim = [(u, y - 0.16, d) for (u, y, d) in outer_pts]
b.tube_3d(lower_rim, radius=0.038, segs=8, closed=False)
wall_bar = [(r_u * sin(-pi / 2.0 + pi * i / 16), 0.24 + 0.74 * cos(-pi / 2.0 + pi * i / 16), 0.04) for i in range(17)]
b.tube_3d(wall_bar, radius=0.058, segs=8, closed=False)
b.tube_3d(inner_pts, radius=0.050, segs=8, closed=False)

# 2. Eleven radiating fan ribs sweeping smoothly from wall hub out to the semicircular rim
n_ribs = 11
for k in range(n_ribs):
    a = -pi / 2.0 + pi * k / (n_ribs - 1)
    rib_path = []
    for s_idx in range(7):
        t = s_idx / 6.0
        u = (0.22 + 0.78 * t) * r_u * sin(a)
        d = (0.10 + 0.90 * t) * r_d * cos(a)
        y_hub = 0.94
        y_rim = 0.22 + arch_h * (cos(a) ** 0.72)
        y = y_hub + (y_rim - y_hub) * (t ** 1.25) + 0.14 * sin(pi * t)
        rib_path.append((u, y, d))
    b.tube_3d(rib_path, radius=0.046, segs=8, closed=False)

# Intermediate purlin arc
mid_arc = [
    (0.62 * r_u * sin(-pi / 2.0 + pi * i / segs),
     0.66 + 0.34 * cos(-pi / 2.0 + pi * i / segs),
     0.58 * r_d * cos(-pi / 2.0 + pi * i / segs))
    for i in range(segs + 1)
]
b.tube_3d(mid_arc, radius=0.032, segs=8, closed=False)

# 3. Pair of ornate Art Nouveau openwork wrought-iron S-scroll & volute corbel brackets (07.jpg!)
for side in (-1.0, 1.0):
    u_br = side * 2.20
    # Heavy vertical wall mounting backstrap + top horizontal return bar
    b.box(u_br, -0.58, 0.05, 0.10, 1.68, 0.11)
    b.box(u_br, 0.22, 0.62, 0.09, 0.09, 1.18)
    # Main sweeping concave cantilever bracket arch
    strut = [
        (u_br, -1.36, 0.08),
        (u_br, -0.92, 0.26),
        (u_br, -0.44, 0.56),
        (u_br, -0.04, 0.88),
        (u_br, 0.20, 1.18),
    ]
    b.tube_3d(strut, radius=0.052, segs=8, closed=False)
    # Large upper Art Nouveau C-scroll volute filling upper spandrel
    scroll1 = []
    for j in range(15):
        ang = 0.1 + 2.0 * pi * j / 14.0
        rr = 0.29 * (1.0 - 0.58 * j / 14.0)
        scroll1.append((u_br, -0.14 + rr * sin(ang), 0.42 + rr * cos(ang)))
    b.tube_3d(scroll1, radius=0.032, segs=6, closed=False)
    # Forward outer spiral scroll near canopy lip
    scroll_f = []
    for j in range(13):
        ang = -0.3 + 1.85 * pi * j / 12.0
        rr = 0.18 * (1.0 - 0.55 * j / 12.0)
        scroll_f.append((u_br, 0.04 + rr * sin(ang), 0.86 + rr * cos(ang)))
    b.tube_3d(scroll_f, radius=0.026, segs=6, closed=False)
    # Middle reverse S-scroll linking upper and lower volutes
    scroll2 = []
    for j in range(13):
        ang = pi + 1.75 * pi * j / 12.0
        rr = 0.21 * (1.0 - 0.52 * j / 12.0)
        scroll2.append((u_br, -0.62 + rr * sin(ang), 0.26 + rr * cos(ang)))
    b.tube_3d(scroll2, radius=0.028, segs=6, closed=False)
    # Lower bottom teardrop scroll near bracket base
    scroll3 = []
    for j in range(11):
        ang = 0.4 + 1.65 * pi * j / 10.0
        rr = 0.13 * (1.0 - 0.50 * j / 10.0)
        scroll3.append((u_br, -1.04 + rr * sin(ang), 0.16 + rr * cos(ang)))
    b.tube_3d(scroll3, radius=0.024, segs=6, closed=False)

b.export("RepulseBayVerandahCanopy", "rbVerandahCanopy", bevel=0.0, split_angle=0.62)
