"""blender -b --factory-startup --python-exit-code 1 -P studio/tools/goldfish/ac_unit.py -- src/landmarks/goldfish/close/ac-unit.js
Sculpted Hong Kong exterior split-system air-conditioner condenser unit on welded L-brackets,
with circular recessed fan grille shroud, sloped rain hood lip, and curved insulated refrigerant/drip piping.
Local coords: origin (0,0,0) at wall mounting center (d=0), housing projects along +Z (d = 0.06..0.40 m).
"""
from math import cos, sin, pi
from pathlib import Path
import sys
import bpy

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
from mesh_util import MeshBuilder

b = MeshBuilder()

# 1. Main condenser cabinet with subtly chamfered top rain-hood overhang (w=0.78, h=0.54, d=0.07..0.37)
W, H = 0.78, 0.54
D0, D1 = 0.07, 0.37
b.box(0.0, 0.0, (D0 + D1) * 0.5, W, H, D1 - D0)

# Sloped corrugated top rain-drip plate overhanging front to shed tropical rain
hood_rows = [
    b.row([
        (-W * 0.52, H * 0.50 + 0.03, 0.01),
        ( W * 0.52, H * 0.50 + 0.03, 0.01),
        ( W * 0.52, H * 0.50 + 0.01, 0.01),
        (-W * 0.52, H * 0.50 + 0.01, 0.01),
    ]),
    b.row([
        (-W * 0.52, H * 0.50 + 0.005, D1 + 0.05),
        ( W * 0.52, H * 0.50 + 0.005, D1 + 0.05),
        ( W * 0.52, H * 0.50 - 0.015, D1 + 0.05),
        (-W * 0.52, H * 0.50 - 0.015, D1 + 0.05),
    ]),
]
b.loft(hood_rows, closed=False, cap_ends=True)

# 2. Raised circular condenser fan shroud ring on left-front face (u = -0.14, y = -0.01, d = D1)
fu, fy, r_out, r_in = -0.13, -0.01, 0.215, 0.175
segs = 14
ring_b = []
ring_f = []
for i in range(segs):
    a = 2.0 * pi * i / segs
    ca, sa = cos(a), sin(a)
    ring_b.append((fu + r_out * ca, fy + r_out * sa, D1 - 0.002))
    ring_f.append((fu + r_in * ca, fy + r_in * sa, D1 + 0.024))
b.loft([b.row(ring_b), b.row(ring_f)], closed=False, cap_ends=False)
# Protective horizontal fan grille bars across circular opening
for gy in (-0.11, -0.04, 0.03, 0.10):
    hw = (max(0.01, r_in * r_in - gy * gy)) ** 0.5
    b.box(fu, fy + gy, D1 + 0.016, hw * 1.92, 0.014, 0.012)
# Central hub cap
b.tube((fu, fy, D1 - 0.005), (fu, fy, D1 + 0.018), 0.045, 0.040, segs=8, cap=True)

# 3. Welded galvanized steel L-brackets & diagonal knee struts bolted to wall at d = 0
for su in (-0.28, 0.28):
    # Vertical wall anchor bar
    b.box(su, -H * 0.50 - 0.10, 0.022, 0.042, 0.34, 0.032)
    # Horizontal supporting shelf rail
    b.box(su, -H * 0.50 - 0.02, 0.20, 0.042, 0.038, 0.38)
    # Diagonal triangulation knee brace
    b.tube((su, -H * 0.50 - 0.24, 0.025), (su, -H * 0.50 - 0.03, 0.33), 0.016, 0.016, segs=6)

# 4. Curved insulated copper refrigerant pipe loop & condensate drip hose on right side
pipe_pts = [
    (W * 0.50, -0.10, 0.24),
    (W * 0.50 + 0.08, -0.12, 0.22),
    (W * 0.50 + 0.10, -0.02, 0.14),
    (W * 0.50 + 0.09,  0.14, 0.07),
    (W * 0.50 + 0.04,  0.22, 0.02),
]
b.poly_tube(pipe_pts, 0.024, segs=6, cap=True)

# Downward PVC condensate drip hose curling underneath
drip_pts = [
    (0.18, -H * 0.50, 0.22),
    (0.24, -H * 0.50 - 0.10, 0.20),
    (0.32, -H * 0.50 - 0.22, 0.12),
    (0.35, -H * 0.50 - 0.34, 0.05),
]
b.poly_tube(drip_pts, 0.014, segs=6, cap=True)

b.export("GoldfishAcUnit", "gfAcUnit", bevel=0.0, split_angle=0.62)
