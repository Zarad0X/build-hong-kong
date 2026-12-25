"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/jao-tsung-i/lotus_bloom.py -- src/landmarks/jao-tsung-i/close/lotus-bloom.js
Sculpted botanical lotus cluster (3 undulating upturned scalloped peltate lotus leaves on
arching stems + central multi-petal lotus flower) for the Lower Zone "Light and Shadow"
Lotus Reflecting Pond (天光雲影) and Middle Zone Skylight Atrium lotus basins.
Origin at water level (0, 0, 0), footprint ~0.90 x 0.65 x 0.90 m.
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import MeshBuilder

b = MeshBuilder()


def add_lotus_leaf(u_top, y_top, d_top, rad, tilt_u, tilt_d, phase):
    # Slender arching stem rising from water level (0, -0.05, 0) to leaf center
    stem_pts = [
        (u_top * 0.15, -0.04, d_top * 0.15),
        (u_top * 0.45, y_top * 0.38, d_top * 0.45),
        (u_top * 0.80, y_top * 0.74, d_top * 0.80),
        (u_top, y_top, d_top),
    ]
    b.tube_path(stem_pts, [0.015, 0.013, 0.011, 0.010], segs=6)

    # Peltate cupped & ruffled lotus leaf blade (double-thick concentric rings for solid manifold)
    segs = 18
    rings = [(0.02, -0.015), (0.36, 0.012), (0.74, 0.042), (1.00, 0.072)]
    top_rows = []
    bot_rows = []
    for rf, lift in rings:
        t_pts = []
        b_pts = []
        for i in range(segs):
            a = phase + 2.0 * pi * i / segs
            # Natural scalloped wavy margin on lotus leaf
            wave = 1.0 + 0.065 * sin(7.0 * a) * rf
            ruffle = 0.018 * cos(6.0 * a + phase) * (rf * rf)
            du = rad * rf * wave * cos(a)
            dd = rad * rf * wave * sin(a)
            dy = lift + ruffle + du * tilt_u + dd * tilt_d
            t_pts.append((u_top + du, y_top + dy + 0.008, d_top + dd))
            b_pts.append((u_top + du, y_top + dy - 0.006, d_top + dd))
        top_rows.append(b.row(t_pts))
        bot_rows.append(b.row(b_pts))
    # Loft upper face -> rim -> lower face back to stem center
    b.loft(top_rows + bot_rows[::-1], closed=False, cap_ends=True)


# 3 varied lotus leaves arching gracefully above water
add_lotus_leaf(-0.24, 0.34,  0.16, 0.24,  0.18, -0.14, 0.3)
add_lotus_leaf( 0.26, 0.46,  0.08, 0.27, -0.16,  0.10, 1.9)
add_lotus_leaf(-0.04, 0.22, -0.22, 0.22,  0.08,  0.22, 3.7)

# Central lotus flower stem + cupped double-ring petals (rising to y = 0.56 m)
b.tube_path(
    [(0.02, -0.04, 0.00), (0.04, 0.20, 0.02), (0.03, 0.42, 0.01), (0.01, 0.52, 0.00)],
    [0.015, 0.013, 0.011, 0.012],
    segs=6,
)

# Sculpted multi-layer cupped lotus blossom petals around center (0.01, 0.52, 0.00)
fu, fy, fd = 0.01, 0.52, 0.00
for layer, (n_pet, spread, h_pet, thick, a0) in enumerate([
    (7, 0.135, 0.105, 0.012, 0.0),
    (6, 0.090, 0.125, 0.010, pi / 7.0),
]):
    for k in range(n_pet):
        a = a0 + 2.0 * pi * k / n_pet
        ca, sa = cos(a), sin(a)
        # Tangent perpendicular to radial direction
        tu, td = -sa, ca
        # Loft a cupped 3-section pointed petal from receptacle to petal tip
        p_rows = []
        for s_frac, r_dist, y_off, pw in [
            (0.0, 0.018, 0.000, 0.020),
            (0.4, spread * 0.58, h_pet * 0.32, 0.042 - layer * 0.008),
            (0.8, spread * 0.94, h_pet * 0.78, 0.030 - layer * 0.006),
            (1.0, spread * 0.88, h_pet * 1.00, 0.008),
        ]:
            cx = fu + r_dist * ca
            cz = fd + r_dist * sa
            cy = fy + y_off
            # Slight diamond/elliptical cross-section per petal slice
            p_rows.append(b.row([
                (cx - pw * tu, cy, cz - pw * td),
                (cx, cy + thick, cz),
                (cx + pw * tu, cy, cz + pw * td),
                (cx, cy - thick * 0.5, cz),
            ]))
        b.loft(p_rows, closed=False, cap_ends=True)

# Central lotus seed pod
b.lathe_y([(fy + 0.01, 0.018), (fy + 0.055, 0.038), (fy + 0.072, 0.034)], fu, fd, segs=10)

b.export("JtiaLotus", "jtiaLotus", bevel=0.0, split_angle=0.82)
