"""blender -b --factory-startup --python-exit-code 1 -P studio/tools/chun-yeung-st/market_lamp.py -- src/landmarks/chun-yeung-st/close/market-lamp.js
Sculpted iconic Hong Kong wet-market fluted red translucent dome pendant lamp (街市紅燈罩)
verified hanging over butcher, seafood & fruit stalls in 01_sign_cys.jpg, 16_terminus_2023_1.jpg
and 22_np_cys_wide.jpg:
hanging power cord, stepped ventilated neck collar, 18-flute flared conical pleated lampshade,
and glowing inner bulb silhouette.
Local coords: origin (0,0,0) at top cord hook; pendant shade hangs from y = -0.58 down to y = -0.82 m.
"""
import sys

sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from mesh_util import MeshBuilder

b = MeshBuilder()

# 1. Hanging power cord (y = 0.0 down to y = -0.52 m)
b.tube((0.0, 0.0, 0.0), (0.0, -0.52, 0.0), 0.006, 0.006, segs=6)

# 2. Stepped top socket & ventilated neck cap (y = -0.52 .. -0.60 m)
b.revolve_y([
    (0.022, -0.515),
    (0.028, -0.540),
    (0.036, -0.560),
    (0.056, -0.585),
    (0.068, -0.600),
], segs=16, cap_bot=True, cap_top=True)

# 3. Sculpted 18-flute pleated flared wet-market lampshade (solid closed thin wall!)
# Verified red plastic fluted cone silhouette from HK wet-market pork & fish stalls
n_seg = 36   # 18 flutes (peaks + valleys!)
stations = [
    (-0.598, 0.064, 0.002),
    (-0.635, 0.098, 0.006),
    (-0.690, 0.138, 0.010),
    (-0.755, 0.168, 0.013),
    (-0.808, 0.184, 0.014),
    (-0.820, 0.186, 0.012),
]
outer_rows = []
inner_rows = []
wall = 0.008
for yy, r_base, amp in stations:
    o_pts = []
    i_pts = []
    for i in range(n_seg):
        a = 2.0 * pi * i / n_seg
        flute = amp * (1.0 if i % 2 == 0 else -1.0)
        ro = r_base + flute
        ri = max(0.012, ro - wall)
        o_pts.append((ro * cos(a), yy, ro * sin(a)))
        i_pts.append((ri * cos(a), yy + 0.004, ri * sin(a)))
    outer_rows.append(b.row(o_pts))
    inner_rows.append(b.row(i_pts))

# Loft outer skin down, wrap around bottom rim, loft inner skin back up, close top!
all_rows = outer_rows + inner_rows[::-1]
b.loft(all_rows, closed=True, cap_ends=False)

# 4. Inner bulb globe tucked cleanly inside the fluted dome (y = -0.70 m)
b.ellipsoid(0.0, -0.71, 0.0, 0.038, 0.048, 0.038, nu=10, nv=6)

b.export("ChunYeungMarketLamp", "cyMarketLamp", bevel=0.0, split_angle=0.65)
