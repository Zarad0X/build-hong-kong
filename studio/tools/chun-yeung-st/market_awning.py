"""blender -b --factory-startup --python-exit-code 1 -P studio/tools/chun-yeung-st/market_awning.py -- src/landmarks/chun-yeung-st/close/market-awning.js
Sculpted Hong Kong wet-market retractable awning with natural catenary canvas sag,
ribbed canvas corrugations, 14-scallop wavy hanging front valance skirt, wall roller bar,
front tension rail, and iconic Hong Kong zig-zag scissor pantograph folding arms
(verified in 16_terminus_2023_1.jpg, 17_terminus_2023_2.jpg & 20_wet_2026_15.jpg).
Local coords: origin (0,0,0) at wall header center; u in [-2.10, +2.10], y in [-0.82, +0.06], d in [0, +1.68] outward (+Z).
"""
import sys

sys.dont_write_bytecode = True

from math import sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from mesh_util import MeshBuilder

b = MeshBuilder()

W = 4.20
PROJ = 1.65
DROP = 0.56
nu = 36
nd = 8
thick = 0.024

# 1. Sculpted ribbed catenary market canvas sheet (closed solid shell)
rows = []
for iu in range(nu + 1):
    fu = iu / nu
    u = -W / 2.0 + W * fu
    rib = 0.016 * abs(sin(fu * 16.0 * pi))
    span_sag = 0.032 * sin(fu * pi)
    top_pts = []
    bot_pts = []
    for idp in range(nd + 1):
        fd = idp / nd
        d = PROJ * fd
        y_slope = -DROP * fd - 0.068 * sin(fd * pi) - span_sag * sin(fd * pi)
        y_top = y_slope + rib * (0.35 + 0.65 * fd)
        top_pts.append((u, y_top, d))
        bot_pts.append((u, y_top - thick, d))
    rows.append(b.row(top_pts + bot_pts[::-1]))
b.loft(rows, closed=False, cap_ends=True)

# 2. Wavy scalloped front valance skirt hanging cleanly along d = PROJ (14 scallops!)
val_rows = []
nv = 42
for iv in range(nv + 1):
    fv = iv / nv
    u = -W / 2.0 + W * fv
    scallop = 0.072 * abs(sin(fv * 14.0 * pi))
    y_top = -DROP - 0.015
    y_bot = y_top - 0.16 - scallop
    d_fr = PROJ + 0.016
    d_bk = PROJ - 0.010
    val_rows.append(b.row([
        (u, y_top, d_bk),
        (u, y_top, d_fr),
        (u, y_bot, d_fr + 0.010),
        (u, y_bot, d_bk + 0.010),
    ]))
b.loft(val_rows, closed=False, cap_ends=True)

# 3. Wall steel roller tube + front tension pipe + Hong Kong zig-zag scissor pantograph arms!
b.tube((-W / 2.0 - 0.04, 0.01, 0.04), (W / 2.0 + 0.04, 0.01, 0.04), 0.036, 0.036, segs=8)
b.tube((-W / 2.0 - 0.02, -DROP - 0.02, PROJ - 0.02), (W / 2.0 + 0.02, -DROP - 0.02, PROJ - 0.02), 0.024, 0.024, segs=8)
for s in (-1.0, 1.0):
    ux = s * (W / 2.0 - 0.18)
    b.box(ux, -0.34, 0.025, 0.07, 0.34, 0.04)  # Wall bracket
    # 4-bay zig-zag pantograph scissor lattice (classic HK market awning mechanism!)
    n_sc = 4
    for k in range(n_sc):
        f0, f1 = k / n_sc, (k + 1) / n_sc
        d0, d1 = 0.05 + (PROJ - 0.12) * f0, 0.05 + (PROJ - 0.12) * f1
        y_hi0 = -0.20 - (DROP - 0.16) * f0
        y_hi1 = -0.20 - (DROP - 0.16) * f1
        y_lo0 = y_hi0 - 0.24
        y_lo1 = y_hi1 - 0.24
        b.tube((ux - 0.012, y_hi0, d0), (ux - 0.012, y_lo1, d1), 0.011, 0.011, segs=5)
        b.tube((ux + 0.012, y_lo0, d0), (ux + 0.012, y_hi1, d1), 0.011, 0.011, segs=5)

b.export("ChunYeungMarketAwning", "cyMarketAwning", bevel=0.0, split_angle=0.72)
