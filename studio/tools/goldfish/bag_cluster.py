"""blender -b --factory-startup --python-exit-code 1 -P studio/tools/goldfish/bag_cluster.py -- src/landmarks/goldfish/close/bag-cluster.js
Sculpted cluster of 4 hanging air-inflated water-filled plastic goldfish bags with pinched bottom gussets,
cinched knotted necks, flared plastic crowns and subtle organic hang angles.
Local coords: u in [-0.28, +0.28], y in [-0.29, +0.03] hanging downward from hook bar, d in [0, +0.12] outward (+Z).
"""
from math import cos, sin, pi
from pathlib import Path
import sys
import bpy

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
from mesh_util import MeshBuilder

b = MeshBuilder()

# 4 organically varied plump bags across a 0.56 m horizontal rack bay
specs = [
    (-0.205,  0.000, 0.060, 0.065, 0.048,  0.04,  0.00),
    (-0.068, -0.008, 0.062, 0.063, 0.049, -0.05,  0.03),
    ( 0.070,  0.004, 0.059, 0.066, 0.047,  0.03, -0.02),
    ( 0.206, -0.005, 0.061, 0.062, 0.048, -0.04,  0.02),
]

# Vertical profile (y_rel from knot=0 downward to bottom=-0.28, radius_u_scale, radius_d_scale, gusset_pinch)
profile = [
    ( 0.034, 0.36, 0.16, 0.28),   # flared ruffled top plastic crown
    ( 0.000, 0.11, 0.11, 0.00),   # rubber-band cinched neck
    (-0.032, 0.62, 0.56, 0.00),   # upper air shoulder
    (-0.088, 0.94, 0.90, 0.04),   # puffed oxygen dome / water meniscus
    (-0.165, 1.04, 0.98, 0.08),   # water-filled belly (plumpest!)
    (-0.228, 1.06, 0.80, 0.24),   # lower water bulge flattening toward sealed bottom seam
    (-0.268, 1.08, 0.24, 0.34),   # pinched triangular bottom corners!
    (-0.280, 0.90, 0.07, 0.20),   # heat-sealed flat bottom edge
]

segs = 10
for u0, y0, d0, ru, rd, lean_u, lean_d in specs:
    rows = []
    for yr, su, sd, pinch in profile:
        t = max(0.0, -yr / 0.28)
        cx = u0 + lean_u * t * 0.22
        cz = d0 + lean_d * t * 0.20 + 0.008 * sin(t * pi)
        cy = y0 + yr
        ring = []
        for i in range(segs):
            a = 2.0 * pi * i / segs
            ca, sa = cos(a), sin(a)
            corner = 1.0 + pinch * (ca * ca - 0.35)
            ruffle = 1.0 + (0.14 * sin(a * 3.0) if yr > 0.01 else 0.0)
            px = cx + ru * su * corner * ruffle * ca
            pz = cz + rd * sd * (1.0 - 0.25 * pinch * abs(ca)) * sa
            py = cy - (0.009 * abs(ca) if yr < -0.25 else 0.0)
            ring.append((px, py, pz))
        rows.append(b.row(ring))
    b.loft(rows, closed=False, cap_ends=True)

b.export("GoldfishBagCluster", "gfBagCluster", bevel=0.0, split_angle=1.15)
