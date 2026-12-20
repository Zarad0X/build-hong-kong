"""blender -b --factory-startup --python-exit-code 1 -P studio/tools/goldfish/shop_awning.py -- src/landmarks/goldfish/close/shop-awning.js
Sculpted Hong Kong retractable corrugated/ribbed shopfront awning with organic catenary drape,
wavy scalloped valance fringe along the front hem, roller bar and folding support arms.
Local coords: origin (0,0,0) at wall header center; u in [-2.05, +2.05], y in [-0.74, +0.06], d in [0, +1.48] outward (+Z).
"""
from math import cos, sin, pi
from pathlib import Path
import sys
import bpy

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
from mesh_util import MeshBuilder

b = MeshBuilder()

W = 4.10
PROJ = 1.46
DROP = 0.50
nu = 36
nd = 8
thick = 0.024

# 1. Sculpted corrugated / ribbed catenary canvas roof sheet (closed solid shell with thickness)
# Build longitudinal strips along u as closed top+bottom profiles!
rows = []
for iu in range(nu + 1):
    fu = iu / nu
    u = -W / 2.0 + W * fu
    # Subtle ribbed fabric scallops / structural corrugations across width (18 ridges)
    rib = 0.015 * abs(sin(fu * 18.0 * pi))
    # Gentle cloth sag between end rafters
    span_sag = 0.024 * sin(fu * pi)
    top_pts = []
    bot_pts = []
    for idp in range(nd + 1):
        fd = idp / nd
        d = PROJ * fd
        # Natural catenary drape along projection
        y_slope = -DROP * fd - 0.055 * sin(fd * pi) - span_sag * sin(fd * pi)
        y_top = y_slope + rib * (0.35 + 0.65 * fd)
        top_pts.append((u, y_top, d))
        bot_pts.append((u, y_top - thick, d))
    # Combine into closed cross-section loop for this u station
    section = top_pts + bot_pts[::-1]
    rows.append(b.row(section))
b.loft(rows, closed=False, cap_ends=True)

# 2. Wavy scalloped front valance skirt hanging cleanly along d = PROJ (14 scallops!)
val_rows = []
nv = 42
for iv in range(nv + 1):
    fv = iv / nv
    u = -W / 2.0 + W * fv
    # 14 smooth rounded scallops along front hem
    scallop = 0.068 * abs(sin(fv * 14.0 * pi))
    y_top = -DROP - 0.01
    y_bot = y_top - 0.14 - scallop
    d_fr = PROJ + 0.015
    d_bk = PROJ - 0.010
    val_rows.append(b.row([
        (u, y_top, d_bk),
        (u, y_top, d_fr),
        (u, y_bot, d_fr + 0.008),
        (u, y_bot, d_bk + 0.008),
    ]))
b.loft(val_rows, closed=False, cap_ends=True)

# 3. Wall-mounted steel roller bar + front tension pipe + articulated folding steel support arms
b.tube((-W / 2.0 - 0.04, 0.01, 0.04), (W / 2.0 + 0.04, 0.01, 0.04), 0.036, 0.036, segs=8)
b.tube((-W / 2.0 - 0.02, -DROP - 0.02, PROJ - 0.02), (W / 2.0 + 0.02, -DROP - 0.02, PROJ - 0.02), 0.022, 0.022, segs=8)
for s in (-1.0, 1.0):
    ux = s * (W / 2.0 - 0.14)
    elbow_u = ux - s * 0.22
    b.tube((ux, -0.36, 0.02), (elbow_u, -0.52, 0.72), 0.018, 0.016, segs=6)
    b.tube((elbow_u, -0.52, 0.72), (ux, -DROP - 0.03, PROJ - 0.06), 0.016, 0.015, segs=6)
    b.box(ux, -0.34, 0.02, 0.08, 0.18, 0.04)

b.export("GoldfishShopAwning", "gfShopAwning", bevel=0.0, split_angle=0.72)
