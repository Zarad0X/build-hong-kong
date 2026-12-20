"""blender -b --factory-startup --python-exit-code 1 -P studio/tools/goldfish/goldfish_cluster.py -- src/landmarks/goldfish/close/goldfish-cluster.js
Sculpted cluster of 4 plump fantail goldfish silhouettes matching the exact interior water bellies of gfBagCluster.
Each goldfish has a plump curved oranda body, dorsal fin crest and flowing twin forked fantail, sized generously
so vivid orange and golden goldfish read unmistakably through the translucent water bags from sidewalk distance.
"""
from math import cos, sin, pi
from pathlib import Path
import sys
import bpy

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
from mesh_util import MeshBuilder

b = MeshBuilder()

# Exact bag water-belly centers matching bag_cluster.py: (u, y, d, yaw_rad, pitch_rad, scale)
fish_specs = [
    (-0.200, -0.195, 0.064,  0.18,  0.08, 1.24),
    (-0.070, -0.205, 0.066,  2.95, -0.06, 1.18),
    ( 0.072, -0.188, 0.062, -0.24,  0.10, 1.26),
    ( 0.202, -0.200, 0.064,  3.30, -0.05, 1.20),
]

# Plump oranda body + broad flowing fantail along local s (head=+0.040 -> tail=-0.052)
body_stations = [
    ( 0.040, 0.005, 0.007,  0.001),  # snout
    ( 0.028, 0.014, 0.018,  0.002),  # head / wen bulge
    ( 0.012, 0.018, 0.025,  0.001),  # plump oranda belly
    (-0.006, 0.013, 0.020,  0.002),  # mid body
    (-0.020, 0.007, 0.011,  0.001),  # peduncle waist
    (-0.034, 0.011, 0.024,  0.000),  # flaring fantail base
    (-0.052, 0.015, 0.032, -0.002),  # broad flowing fantail tip
]

segs = 6
for u0, y0, d0, yaw, pitch, sc in fish_specs:
    cy, sy = cos(yaw), sin(yaw)
    cp, sp = cos(pitch), sin(pitch)

    def xform(lx, ly, lz):
        px = lx * cp - ly * sp
        py = lx * sp + ly * cp
        pz = lz
        rx = px * cy + pz * sy
        rz = -px * sy + pz * cy
        return (u0 + rx * sc, y0 + py * sc, d0 + rz * sc)

    rows = []
    for s, hw, hh, yo in body_stations:
        sway = 0.005 * sin(s * 50.0)
        ring = []
        for i in range(segs):
            a = 2.0 * pi * i / segs
            ca, sa = cos(a), sin(a)
            fork = (1.0 - 0.45 * abs(ca)) if s < -0.028 else 1.0
            ly = yo + hh * sa
            lz = sway + hw * ca * fork
            ring.append(xform(s, ly, lz))
        rows.append(b.row(ring))
    b.loft(rows, closed=False, cap_ends=True)

    # Dorsal crest fin
    fin_l = [xform(0.014, 0.022, -0.002), xform(0.002, 0.037, -0.001), xform(-0.016, 0.026, -0.002), xform(-0.016, 0.010, -0.002)]
    fin_r = [xform(0.014, 0.022,  0.002), xform(0.002, 0.037,  0.001), xform(-0.016, 0.026,  0.002), xform(-0.016, 0.010,  0.002)]
    b.loft([b.row(fin_l), b.row(fin_r)], closed=False, cap_ends=True)

b.export("GoldfishSilhouetteCluster", "gfFishCluster", bevel=0.0, split_angle=1.2)
