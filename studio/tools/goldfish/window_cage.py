"""blender -b --factory-startup --python-exit-code 1 -P studio/tools/goldfish/window_cage.py -- src/landmarks/goldfish/close/window-cage.js
Sculpted Mong Kok projecting iron security window cage ('花籠') with ribbed rain hood,
welded vertical grille bars, bottom tray shelf and cantilevered steel clothes-drying rack arms.
Local coords: origin (0,0,0) at window sill bottom center (d=0), cage spans u in [-0.82,+0.82],
y in [-0.06,+1.50], projecting outward along +Z (d = 0..0.74 m).
"""
from math import sin, pi
from pathlib import Path
import sys
import bpy

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
from mesh_util import MeshBuilder

b = MeshBuilder()

W = 1.62
H = 1.38
DEP = 0.42

# 1. Sloped corrugated polycarbonate/aluminium top rain-hood canopy (y = 1.50 down to 1.36, d = 0..0.52)
nu = 14
hood_rows = []
for i in range(nu + 1):
    f = i / nu
    u = -(W * 0.53) + (W * 1.06) * f
    rib = 0.012 * abs(sin(f * 7.0 * pi))
    hood_rows.append(b.row([
        (u, H + 0.14 + rib, 0.00),
        (u, H - 0.01 + rib, DEP + 0.10),
        (u, H - 0.03 + rib, DEP + 0.10),
        (u, H + 0.12 + rib, 0.00),
    ]))
b.loft(hood_rows, closed=False, cap_ends=True)

# 2. Outer welded tubular steel perimeter frame (front face at d = DEP, side returns d = 0..DEP)
r_main = 0.018
r_bar = 0.011
hw = W * 0.5
# Front horizontal rails (bottom, lower shelf, mid, top)
for yy in (0.0, 0.34, H * 0.58, H):
    b.tube((-hw, yy, DEP), (hw, yy, DEP), r_main if yy in (0.0, H) else r_bar, segs=6)
# Side return horizontal rails anchored to wall (d = 0..DEP)
for su in (-hw, hw):
    for yy in (0.0, 0.34, H * 0.58, H):
        b.tube((su, yy, 0.0), (su, yy, DEP), r_main if yy in (0.0, H) else r_bar, segs=6)
    # Front and wall-side vertical corner posts
    b.tube((su, -0.04, DEP), (su, H + 0.02, DEP), r_main, segs=6)
    b.tube((su, -0.06, 0.01), (su, H + 0.13, 0.01), r_main, segs=6)
    # Diagonal under-sill support brackets
    b.tube((su, -0.22, 0.01), (su, 0.0, DEP - 0.04), 0.015, segs=6)

# 3. Vertical iron security grille bars across front & sides
for k in range(1, 8):
    u = -hw + W * k / 8.0
    b.tube((u, 0.0, DEP), (u, H, DEP), r_bar, segs=6)
for su in (-hw, hw):
    b.tube((su, 0.0, DEP * 0.5), (su, H, DEP * 0.5), r_bar, segs=6)

# Bottom slotted shelf tray bars inside cage (for flower pots / household items)
for sd in (0.12, 0.27):
    b.tube((-hw, 0.0, sd), (hw, 0.0, sd), r_bar, segs=6)

# 4. Cantilevered stainless-steel clothes-drying rack arms + twin laundry poles projecting out to d = 0.74 m!
y_rack = 0.22
for su in (-hw + 0.06, hw - 0.06):
    b.tube((su, y_rack, DEP), (su, y_rack + 0.07, DEP + 0.32), 0.014, segs=6)
    b.tube((su, y_rack - 0.16, DEP), (su, y_rack + 0.05, DEP + 0.24), 0.011, segs=6)
# Two parallel drying rods for hanging shirts & towels
b.tube((-hw - 0.08, y_rack + 0.04, DEP + 0.18), (hw + 0.08, y_rack + 0.04, DEP + 0.18), 0.013, segs=6)
b.tube((-hw - 0.08, y_rack + 0.07, DEP + 0.31), (hw + 0.08, y_rack + 0.07, DEP + 0.31), 0.013, segs=6)

b.export("GoldfishWindowCage", "gfWindowCage", bevel=0.0, split_angle=0.65)
