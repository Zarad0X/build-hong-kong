"""blender -b --factory-startup --python-exit-code 1 -P studio/tools/repulse-bay/verandah_canopy.py -- src/landmarks/repulse-bay/close/verandah-canopy.js
Sculpted Art Nouveau / colonial fan-shaped wrought-iron & curved glass canopy with ornate
S-scroll wall brackets flanking the twin grand entrance staircases of The Verandah at
The Repulse Bay (verified against 2015 Shopping Arcade View photo).
Origin: wall-mount center at underside of canopy springline (u=0, y=0, d=0).
Width: 4.50 m along u, outward projection: 2.25 m along +d, arch rise: 0.72 m along +y.
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import MeshBuilder

b = MeshBuilder()

# 1. Outer semicircular iron fascia ring arching upward in elevation & forward in plan
r_u = 2.25
r_d = 2.15
arch_h = 0.58
segs = 20

outer_pts = []
inner_pts = []
for i in range(segs + 1):
    a = -pi / 2.0 + pi * i / segs  # -pi/2 (left wall) -> 0 (front apex) -> +pi/2 (right wall)
    u = r_u * sin(a)
    d = r_d * cos(a)
    # Gently arched fan crest peaking at front center, sloping up toward wall hub
    y = 0.22 + arch_h * (cos(a) ** 0.7)
    outer_pts.append((u, y, d))
    inner_pts.append((u * 0.28, 0.92, d * 0.22))

# Outer moulded arched iron fascia rim tube + scalloped lower edge bar
b.tube_3d(outer_pts, radius=0.068, segs=10, closed=False)
lower_rim = [(u, y - 0.14, d) for (u, y, d) in outer_pts]
b.tube_3d(lower_rim, radius=0.036, segs=8, closed=False)

# Wall-mounted semicircular header arch bar
wall_bar = [(r_u * sin(-pi / 2.0 + pi * i / 14), 0.24 + 0.72 * cos(-pi / 2.0 + pi * i / 14), 0.04) for i in range(15)]
b.tube_3d(wall_bar, radius=0.055, segs=8, closed=False)

# Inner hub semicircular collar
b.tube_3d(inner_pts, radius=0.048, segs=8, closed=False)

# 2. Eleven radiating fan ribs sweeping smoothly from wall hub out to the semicircular rim
n_ribs = 11
for k in range(n_ribs):
    a = -pi / 2.0 + pi * k / (n_ribs - 1)
    rib_path = []
    for s_idx in range(7):
        t = s_idx / 6.0
        u = (0.24 + 0.76 * t) * r_u * sin(a)
        d = (0.12 + 0.88 * t) * r_d * cos(a)
        # Graceful convex shell droop from hub down to outer rim
        y_hub = 0.92
        y_rim = 0.22 + arch_h * (cos(a) ** 0.7)
        y = y_hub + (y_rim - y_hub) * (t ** 1.25) + 0.14 * sin(pi * t)
        rib_path.append((u, y, d))
    b.tube_3d(rib_path, radius=0.042, segs=8, closed=False)

# 3. Thin curved fan shell glazing ribs / intermediate purlin arc
mid_arc = [
    (0.62 * r_u * sin(-pi / 2.0 + pi * i / segs),
     0.64 + 0.34 * cos(-pi / 2.0 + pi * i / segs),
     0.58 * r_d * cos(-pi / 2.0 + pi * i / segs))
    for i in range(segs + 1)
]
b.tube_3d(mid_arc, radius=0.032, segs=8, closed=False)

# 4. Pair of ornate wrought-iron S-scroll wall brackets supporting left & right flanks (u = ±2.18)
for side in (-1.0, 1.0):
    u_br = side * 2.18
    # Vertical wall mounting strap
    b.box(u_br, -0.52, 0.05, 0.09, 1.56, 0.10)
    # Main curved diagonal cantilever bracket strut
    strut = [
        (u_br, -1.25, 0.08),
        (u_br, -0.82, 0.32),
        (u_br, -0.35, 0.64),
        (u_br, 0.06, 0.94),
        (u_br, 0.22, 1.12),
    ]
    b.tube_3d(strut, radius=0.045, segs=8, closed=False)
    # Upper C-scroll curl inside bracket spandrel
    scroll1 = []
    for j in range(13):
        ang = 0.2 + 1.85 * pi * j / 12.0
        rr = 0.24 * (1.0 - 0.55 * j / 12.0)
        scroll1.append((u_br, -0.22 + rr * sin(ang), 0.38 + rr * cos(ang)))
    b.tube_3d(scroll1, radius=0.028, segs=6, closed=False)
    # Lower S-scroll flourish inside bracket spandrel
    scroll2 = []
    for j in range(11):
        ang = pi + 1.6 * pi * j / 10.0
        rr = 0.17 * (1.0 - 0.5 * j / 10.0)
        scroll2.append((u_br, -0.78 + rr * sin(ang), 0.22 + rr * cos(ang)))
    b.tube_3d(scroll2, radius=0.025, segs=6, closed=False)

b.export("RepulseBayVerandahCanopy", "rbVerandahCanopy", bevel=0.0, split_angle=0.62)
