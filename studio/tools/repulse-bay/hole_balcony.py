"""blender -b --factory-startup --python-exit-code 1 -P studio/tools/repulse-bay/hole_balcony.py -- src/landmarks/repulse-bay/close/hole-balcony.js
Sculpted curved semicircular butter-yellow balcony stacked 8 storeys high inside the
East (Nicholson) wall of The Repulse Bay Feng Shui Hole (and scaled as Juliet balconies
on the West Harston wall). Verified against 2016 Ank Kumar 05 & 2024 drone photos.
Origin: wall attachment center at floor slab level (0, 0, 0); projects toward -u (into the hole)
and slightly forward +d, with curved bullnose soffit, stepped drip edge, curved parapet wall,
and rounded coping rail.
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import MeshBuilder

b = MeshBuilder()

# Semicircular plan extending from u=0 outward to u=-3.10 m (depth into void), width along d=5.6 m
# Cross-section lofted around semicircular arc a in [-pi/2, +pi/2]
segs = 22
r_outer = 2.85   # outward projection along -u
r_half_d = 2.75  # half-width along d (total ~5.5 m)
wall_t = 0.26

# 1. Curved overhanging floor slab + moulded bullnose drip lip (y = -0.34..0.05)
outer_arc = []
inner_arc = []
for i in range(segs + 1):
    a = -pi / 2.0 + pi * i / segs
    # u goes from 0 at wall to -r_outer at apex; d goes from -r_half_d to +r_half_d
    ca, sa = cos(a), sin(a)
    outer_arc.append((-r_outer * ca, r_half_d * sa))
    inner_arc.append((-(r_outer - wall_t) * ca, (r_half_d - wall_t) * sa))

# Solid slab deck (y = -0.30..0.06)
slab_poly = [(0.15, -r_half_d)] + outer_arc + [(0.15, r_half_d)]
b.prism_ud(slab_poly, -0.30, 0.06)

# Tapered bullnose soffit trim underneath slab (y = -0.44..-0.30)
soffit_poly = [(0.10, -(r_half_d - 0.14))] + [(-(r_outer - 0.14) * cos(-pi / 2.0 + pi * i / segs), (r_half_d - 0.14) * sin(-pi / 2.0 + pi * i / segs)) for i in range(segs + 1)] + [(0.10, r_half_d - 0.14)]
b.prism_ud(soffit_poly, -0.44, -0.30)

# 2. Curved solid semicircular balustrade parapet wall (y = 0.06..1.16) with shadow groove & coping cap
rows_wall = []
for i in range(segs + 1):
    a = -pi / 2.0 + pi * i / segs
    ca, sa = cos(a), sin(a)
    uo, do = -r_outer * ca, r_half_d * sa
    ui, di = -(r_outer - wall_t) * ca, (r_half_d - wall_t) * sa
    uc, dc = -(r_outer + 0.07) * ca, (r_half_d + 0.07) * sa
    # 8-point closed section around the parapet ring
    rows_wall.append(b.row([
        (ui, 0.06, di),
        (uo, 0.06, do),
        (uo, 0.96, do),
        (uc, 1.00, dc),
        (uc, 1.15, dc),
        (uo, 1.17, do),
        (ui, 1.15, di),
        (ui, 0.98, di),
    ]))
b.loft(rows_wall, closed=False, cap_ends=True)

# 3. Tubular top metal safety rail perched above curved coping (y = 1.32)
rail_path = [(-(r_outer - 0.08) * cos(-pi / 2.0 + pi * i / segs), 1.32, (r_half_d - 0.08) * sin(-pi / 2.0 + pi * i / segs)) for i in range(segs + 1)]
b.tube_3d(rail_path, radius=0.035, segs=8, closed=False)

# Vertical rail stanchions every 5 segments
for idx in range(0, segs + 1, 5):
    a = -pi / 2.0 + pi * idx / segs
    su, sd = -(r_outer - 0.08) * cos(a), (r_half_d - 0.08) * sin(a)
    b.box(su, 1.24, sd, 0.045, 0.17, 0.045)

b.export("RepulseBayHoleBalcony", "rbHoleBalcony", bevel=0.015, split_angle=0.58)
