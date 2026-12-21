"""blender -b --factory-startup --python-exit-code 1 -P studio/tools/chun-yeung-st/produce_basket.py -- src/landmarks/chun-yeung-st/close/produce-basket.js
Sculpted Hong Kong wet-market flared ribbed produce/fruit/seafood display basket overflowing
with an organic mounded cluster of market produce (oranges, pomelos, apples, vegetables & fish trays
verified in 19_wet_2026_08.jpg & 28_wet_2026_36.jpg).
Local coords: origin (0,0,0) at base center; radius ~0.24 m, height ~0.25 m.
"""
import sys

sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from mesh_util import MeshBuilder

b = MeshBuilder()

# 1. Sculpted flared ribbed wet-market plastic/woven basket tray (y = 0.0 .. 0.145 m)
n_seg = 24
stations = [
    (0.000, 0.155, 0.002),
    (0.042, 0.182, 0.005),
    (0.095, 0.212, 0.006),
    (0.135, 0.232, 0.004),
    (0.148, 0.242, 0.000),  # rolled top lip
]
outer_rows = []
inner_rows = []
for yy, r_base, rib_amp in stations:
    o_pts = []
    i_pts = []
    for i in range(n_seg):
        a = 2.0 * pi * i / n_seg
        rib = rib_amp * (1.0 if i % 2 == 0 else -1.0)
        ro = r_base + rib
        ri = max(0.05, ro - 0.015)
        o_pts.append((ro * cos(a), yy, ro * sin(a)))
        i_pts.append((ri * cos(a), max(0.018, yy), ri * sin(a)))
    outer_rows.append(b.row(o_pts))
    inner_rows.append(b.row(i_pts))

# Closed hollow basket wall + solid inner bottom disc
b.loft(outer_rows + inner_rows[::-1], closed=True, cap_ends=False)
b.faces.append(outer_rows[0][::-1])
b.faces.append(inner_rows[0])

# Twin arched rim handles on opposite sides (+u, -u)
for su in (-1.0, 1.0):
    h_pts = []
    for k in range(7):
        t = -0.32 + 0.64 * k / 6.0
        u = su * (0.238 + 0.022 * cos(t * pi / 0.64))
        y = 0.142 + 0.036 * cos(t * pi / 0.64)
        d = 0.16 * sin(t)
        h_pts.append((u, y, d))
    b.poly_tube(h_pts, 0.010, segs=5, cap=True)

# 2. Organic overflowing pyramid mound of 13 sculpted produce / fruit ovoids nestled inside basket!
# Outer ring (8 items at y = 0.142 m)
for i in range(8):
    a = 2.0 * pi * i / 8.0 + 0.18
    rr = 0.132 + 0.014 * sin(i * 2.3)
    ru = 0.054 + 0.008 * cos(i * 1.7)
    ry = 0.048 + 0.007 * sin(i * 1.9)
    b.ellipsoid(rr * cos(a), 0.138 + 0.008 * cos(i * 2.1), rr * sin(a), ru, ry, ru * 0.94, nu=8, nv=5)

# Middle ring (4 items at y = 0.194 m)
for i in range(4):
    a = 2.0 * pi * i / 4.0 + 0.55
    rr = 0.068
    b.ellipsoid(rr * cos(a), 0.192 + 0.006 * sin(i * 2.5), rr * sin(a), 0.056, 0.050, 0.052, nu=8, nv=5)

# Crown item at apex (y = 0.232 m)
b.ellipsoid(0.005, 0.232, -0.004, 0.058, 0.050, 0.055, nu=8, nv=5)

b.export("ChunYeungProduceBasket", "cyProduceBasket", bevel=0.0, split_angle=0.75)
