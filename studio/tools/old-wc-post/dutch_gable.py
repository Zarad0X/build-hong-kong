"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/old-wc-post/dutch_gable.py -- src/landmarks/old-wc-post/close/dutch-gable.js
Sculpted Edwardian/Dutch Baroque curved stucco gable-end parapet (荷蘭式山牆) of Old Wan Chai Post Office.
Mounted on all three iconic gable ends (North Queen's Road East front, West garden gable, South uphill gable).
Local coords: u in [-2.80, +2.80] m (standard 5.60 m North gable width), y from 0.0 (eaves cornice) to 2.30 m (crest), d in [-0.36, +0.10] m.
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import MeshBuilder, dutch_gable_profile

b = MeshBuilder()

HALF_W = 2.80
D_BACK = -0.34
D_FRONT = 0.0

top_pts = dutch_gable_profile(HALF_W, y_edge=0.64, y_shoulder=1.34, u_shoulder=1.08, r_crest=0.88, y_crest_c=1.42)

# 1. Main watertight Dutch gable parapet masonry wall built as vertical strips from y=0.0 up to curved top_pts
for i in range(len(top_pts) - 1):
    u0, y0 = top_pts[i]
    u1, y1 = top_pts[i + 1]
    b.prism_uy([(u0, 0.0), (u1, 0.0), (u1, y1), (u0, y0)], D_BACK, D_FRONT)

# 2. Stepped horizontal outer eaves cornice returns on left & right corner piers (|u| = 2.36..2.86)
for s in (-1.0, 1.0):
    b.box(s * 2.61, 0.02, 0.04, 0.52, 0.10, 0.14)
    b.box(s * 2.62, -0.06, 0.02, 0.48, 0.06, 0.09)
    # Crisp corner vertical pilaster cap beneath outer Dutch shoulder
    b.box(s * 2.74, 0.34, 0.02, 0.16, 0.62, 0.07)

# 3. Signature echoing curved inner plaster hood-moulding arching across the gable face (~0.52 m below coping)
# Visible clearly in amo_DM040_6.jpg and wc_Old_Wan_Chai_Post_Office_in_February_2025.jpg
arch_pts = []
n_arch = 36
for i in range(n_arch + 1):
    t = -1.0 + 2.0 * i / n_arch
    u = t * 2.38
    au = abs(t)
    # Sweeping cyma-arched rib: springs cleanly from eaves level y=0.0 at |u|=2.38, peaks at y=1.18 m at center
    if au <= 0.42:
        # Central smooth arched crown
        frac = au / 0.42
        y = 1.16 - 0.24 * (frac * frac)
    else:
        # Graceful sweeping side wings curving down into the corner cornice
        frac = (au - 0.42) / 0.58
        s = frac * frac * (3.0 - 2.0 * frac)
        y = 0.92 * (1.0 - s) + 0.04 * sin(pi * frac)
    arch_pts.append((u, y))

rib_sec = [
    (-0.045, -0.01),
    (0.045, -0.01),
    (0.038, 0.065),
    (0.015, 0.088),
    (-0.025, 0.082),
    (-0.045, 0.045),
]
b.sweep_uy(arch_pts, rib_sec, closed=False)

# 4. Crisp white recessed under-coping bed-moulding tracing the entire Dutch gable crest right beneath dark coping
bed_sec = [
    (-0.11, -0.01),
    (-0.01, -0.01),
    (-0.01, 0.065),
    (-0.055, 0.078),
    (-0.11, 0.045),
]
b.sweep_uy(top_pts, bed_sec, closed=False)

b.export("OWCPDutchGable", "owcpDutchGable", bevel=0.0, split_angle=0.58)
