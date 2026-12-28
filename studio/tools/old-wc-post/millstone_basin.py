"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/old-wc-post/millstone_basin.py -- src/landmarks/old-wc-post/close/millstone-basin.js
Preserved hand-carved monolithic circular granite millstone water fountain basin mounted into the mossy
Cantonese green-brick (青磚) retaining wall niche in the Old Wan Chai Post Office rear courtyard (11.jpg, 2017).
Local coords: centered on millstone axis (u=0, d=0), y=0 at underside of basin, short sloped pouring spout along +d.
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin, asin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import MeshBuilder

b = MeshBuilder()

def chisel(u, y, d, amp=0.0018):
    """Deterministic gentle hand-dressed granite undulation (smooth carved stone, zero harsh facets)."""
    v = (
        sin(u * 28.0 + d * 21.0 + y * 37.0) * 0.50
        + cos(u * 53.0 - d * 43.0 + y * 23.0) * 0.35
        + sin(u * 83.0 + d * 71.0 - y * 59.0) * 0.15
    )
    return v * amp

# 1. Solid monolithic circular hand-dressed lower basin body (y=0.0..0.118 m, smooth 56-seg curve)
# Rounded belly matching 11.jpg carved stone basin silhouette.
R_OUT = 0.408
R_IN = 0.332
R_DISC = 0.272
H_RIM = 0.212
Y_FLOOR = 0.116

base_profile = [
    (0.000, 0.008),
    (0.000, R_OUT - 0.068),
    (0.012, R_OUT - 0.038),
    (0.030, R_OUT - 0.016),
    (0.056, R_OUT - 0.003),
    (0.086, R_OUT),
    (Y_FLOOR, R_OUT),
    (Y_FLOOR, 0.008),
]
b.lathe_y(base_profile, segs=56)

# 2. Continuous circular raised granite rim seamlessly meeting the short pouring spout cheeks (ZERO gap!)
half_open = asin(0.052 / R_IN)
a_start = pi / 2.0 + half_open
a_end = 2.5 * pi - half_open
n_rim = 52
rim_rows = []
for i in range(n_rim + 1):
    a = a_start + (a_end - a_start) * i / n_rim
    ca, sa = cos(a), sin(a)
    r_o_bot = R_OUT + chisel(R_OUT * ca, Y_FLOOR, R_OUT * sa, 0.0016)
    r_o_mid = R_OUT + 0.002 + chisel(R_OUT * ca, 0.162, R_OUT * sa, 0.0020)
    r_o_shd = R_OUT - 0.002 + chisel(R_OUT * ca, 0.200, R_OUT * sa, 0.0016)
    r_o_top = R_OUT - 0.012 + chisel(R_OUT * ca, H_RIM, R_OUT * sa, 0.0014)
    r_i_top = R_IN + 0.010
    r_i_shd = R_IN + 0.002
    y_top = H_RIM + chisel(R_OUT * ca, H_RIM, R_OUT * sa, 0.0012)
    rim_rows.append(b.row([
        (R_IN * ca, Y_FLOOR - 0.004, R_IN * sa),
        (r_o_bot * ca, Y_FLOOR - 0.004, r_o_bot * sa),
        (r_o_mid * ca, 0.162, r_o_mid * sa),
        (r_o_shd * ca, y_top - 0.012, r_o_shd * sa),
        (r_o_top * ca, y_top, r_o_top * sa),
        (r_i_top * ca, y_top, r_i_top * sa),
        (r_i_shd * ca, y_top - 0.012, r_i_shd * sa),
        (R_IN * ca, Y_FLOOR + 0.022, R_IN * sa),
    ]))
b.loft(rim_rows, closed=False, cap_ends=True)

# 3. Integrated compact tapered monolithic pouring spout (+d from d=0.300 to 0.502 m, matching 11.jpg!)
# Smooth multi-station loft with softly rounded shoulders & sloped interior trough.
spout_stations = [
    # (d, half_w_out, half_w_in, y_bot, y_chan, y_top)
    (0.300, 0.146, 0.047, 0.024, 0.116, 0.210),
    (0.348, 0.138, 0.046, 0.018, 0.106, 0.202),
    (0.398, 0.128, 0.045, 0.014, 0.095, 0.190),
    (0.448, 0.116, 0.044, 0.012, 0.084, 0.176),
    (0.488, 0.106, 0.043, 0.012, 0.076, 0.164),
    (0.502, 0.098, 0.043, 0.018, 0.072, 0.156),
]
spout_rows = []
for d, wo, wi, yb, yc, yt in spout_stations:
    pts = [
        (-wo + 0.024, yb, d),
        ( wo - 0.024, yb, d),
        ( wo - 0.006, yb + 0.016, d),
        ( wo, yb + 0.036, d),
        ( wo - 0.003, yt - 0.016, d),
        ( wo - 0.014, yt, d),
        ( wi + 0.010, yt, d),
        ( wi + 0.002, yt - 0.010, d),
        ( wi, yc + 0.008, d),
        ( wi - 0.008, yc, d),
        (-wi + 0.008, yc, d),
        (-wi, yc + 0.008, d),
        (-wi - 0.002, yt - 0.010, d),
        (-wi - 0.010, yt, d),
        (-wo + 0.014, yt, d),
        (-wo + 0.003, yt - 0.016, d),
        (-wo, yb + 0.036, d),
        (-wo + 0.006, yb + 0.016, d),
    ]
    spout_rows.append(b.row([
        (u + chisel(u, y, d, 0.0014), y + chisel(u, y, d, 0.0010), d)
        for (u, y, d) in pts
    ]))
b.loft(spout_rows, closed=False, cap_ends=True)

# 4. Inner raised circular carved granite grinding millstone disc (y=0.112..0.194 m, smooth 48-seg bevelled lip)
b.lathe_y([
    (0.110, R_DISC + 0.004),
    (0.180, R_DISC),
    (0.190, R_DISC - 0.005),
    (0.194, R_DISC - 0.014),
    (0.196, 0.024),
    (0.182, 0.018),
    (0.182, 0.004),
], segs=48)

b.export("OWCPMillstoneBasin", "owcpMillstoneBasin", bevel=0.0, split_angle=0.95)
