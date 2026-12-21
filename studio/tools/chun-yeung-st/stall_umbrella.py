"""blender -b --factory-startup --python-exit-code 1 -P studio/tools/chun-yeung-st/stall_umbrella.py -- src/landmarks/chun-yeung-st/close/stall-umbrella.js
Sculpted Hong Kong street-hawker large 8-rib square/octagonal market canopy umbrella
(verified lining the South double-yellow curb beside the tram rails in 05_tram_120_2023.jpg,
06_cys_2023.jpg, 07_cys_june2023.jpg, 09_cys_2015.jpg & 12_bldg_2021_04.jpg):
organic taut catenary gores sagging gently between 8 arched radial ribs, scalloped hanging
valance fringe around all 4 edges, central tubular steel pole with diagonal support struts,
and weighted concrete-filled bucket anchor base.
Local coords: origin (0,0,0) on ground; width 2.76 m x 2.76 m, apex y = 2.76 m.
"""
import sys

sys.dont_write_bytecode = True

from math import cos, sin, pi, hypot
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from mesh_util import MeshBuilder

b = MeshBuilder()

R_CORNER = 1.48    # square canopy half-diagonal (~2.10 m side -> 2.76 m diagonal-ish, let's do 2.68 m square!)
HALF_S = 1.34      # 2.68 m x 2.68 m full hawker stall umbrella!
Y_APEX = 2.76
Y_EAVE = 2.18
THICK = 0.020


def square_edge_radius(theta):
    """Distance from origin to perimeter of square [-HALF_S, +HALF_S]^2 along angle theta."""
    c, s = abs(cos(theta)), abs(sin(theta))
    return HALF_S / max(c, s, 1e-6)


# 1. Sculpted 8-rib arched square canopy roof (organic tensioned fabric sagging between the 8 ribs!)
n_ang = 32   # 4 subdivisions per 45-deg octant (ribs sit cleanly at every multiple of 4!)
n_rad = 7
# Build closed upper + lower canopy shell using concentric rings from apex out to perimeter
top_rings = []
bot_rings = []
for ir in range(1, n_rad + 1):
    fr = ir / n_rad
    t_ring = []
    b_ring = []
    for ia in range(n_ang):
        th = 2.0 * pi * ia / n_ang
        r_max = square_edge_radius(th)
        rr = r_max * fr
        # Position between adjacent ribs (ribs at multiples of pi/4)
        rib_phase = (ia % 4) / 4.0
        gore_sag = 0.042 * sin(rib_phase * pi) * sin(fr * pi)
        # Gentle dome arch curve along ribs + slight dip near perimeter
        arch = (1.0 - fr ** 1.35)
        y_top = Y_EAVE + (Y_APEX - Y_EAVE) * arch - gore_sag - 0.025 * (r_max / HALF_S - 1.0) * fr
        u = rr * cos(th)
        d = rr * sin(th)
        t_ring.append((u, y_top, d))
        b_ring.append((u, y_top - THICK, d))
    top_rings.append(b.row(t_ring))
    bot_rings.append(b.row(b_ring))

# Connect apex cap + concentric rings + perimeter rim closing top & bottom
apex_t = b.row([(0.0, Y_APEX + 0.02, 0.0)])[0]
apex_b = b.row([(0.0, Y_APEX - 0.02, 0.0)])[0]
for ia in range(n_ang):
    jn = (ia + 1) % n_ang
    b.faces.append([apex_t, top_rings[0][ia], top_rings[0][jn]])
    b.faces.append([apex_b, bot_rings[0][jn], bot_rings[0][ia]])
for ir in range(n_rad - 1):
    r0, r1 = top_rings[ir], top_rings[ir + 1]
    br0, br1 = bot_rings[ir], bot_rings[ir + 1]
    for ia in range(n_ang):
        jn = (ia + 1) % n_ang
        b.faces.append([r0[ia], r1[ia], r1[jn], r0[jn]])
        b.faces.append([br0[jn], br1[jn], br1[ia], br0[ia]])
# Perimeter rim closure
rt, rb = top_rings[-1], bot_rings[-1]
for ia in range(n_ang):
    jn = (ia + 1) % n_ang
    b.faces.append([rt[ia], rb[ia], rb[jn], rt[jn]])

# 2. Hanging scalloped perimeter valance skirt (classic market umbrella flap along all 4 sides)
v_top_out, v_bot_out, v_bot_in, v_top_in = [], [], [], []
for ia in range(n_ang):
    th = 2.0 * pi * ia / n_ang
    r_max = square_edge_radius(th)
    rib_phase = (ia % 4) / 4.0
    scallop = 0.045 * abs(sin(rib_phase * 2.0 * pi))
    y_hi = Y_EAVE - 0.015 - 0.025 * (r_max / HALF_S - 1.0)
    y_lo = y_hi - 0.14 - scallop
    u_o, d_o = (r_max + 0.01) * cos(th), (r_max + 0.01) * sin(th)
    u_i, d_i = (r_max - 0.012) * cos(th), (r_max - 0.012) * sin(th)
    v_top_out.append((u_o, y_hi, d_o))
    v_bot_out.append((u_o, y_lo, d_o))
    v_bot_in.append((u_i, y_lo, d_i))
    v_top_in.append((u_i, y_hi, d_i))
b.loft([b.row(v_top_out), b.row(v_bot_out), b.row(v_bot_in), b.row(v_top_in)], closed=True, cap_ends=False)

# 3. Finial cap + central steel pole + 8 diagonal steel canopy struts + concrete-filled bucket base!
b.tube((0.0, Y_APEX, 0.0), (0.0, Y_APEX + 0.09, 0.0), 0.045, 0.018, segs=8)
b.tube((0.0, 0.04, 0.0), (0.0, Y_APEX - 0.02, 0.0), 0.026, 0.024, segs=8)
# 8 internal steel umbrella spreader struts radiating from hub collar (y = 1.92 m) to midpoint of ribs
b.tube((0.0, 1.88, 0.0), (0.0, 1.98, 0.0), 0.045, 0.045, segs=8)
for k in range(8):
    th = k * pi / 4.0
    r_mid = square_edge_radius(th) * 0.58
    b.tube((0.0, 1.93, 0.0), (r_mid * cos(th), 2.38, r_mid * sin(th)), 0.010, 0.009, segs=5)
# Weighted plastic/concrete market bucket anchor base (seen in 04_tram_120_2018.jpg & 07_cys_june2023.jpg!)
b.revolve_y([(0.16, 0.0), (0.19, 0.34), (0.20, 0.36), (0.18, 0.36), (0.17, 0.31)], segs=12, cap_bot=True, cap_top=True)

b.export("ChunYeungStallUmbrella", "cyStallUmbrella", bevel=0.0, split_angle=0.68)
