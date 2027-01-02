"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/blue-house/corbel_bracket.py -- src/landmarks/blue-house/close/corbel-bracket.js
Sculpted 1920s Lingnan Tong Lau cantilevered concrete balcony corbel bracket (懸臂混凝土托架).
Evidence: Exterior_of_Blue_House.jpg (2023), Blue_House,_Hong_Kong.jpg (2018),
A clinic run by a kung fu master 林鎮顯 - Blue House in February 2025 (cropped).jpg
Local coords: u centered (-0.08..+0.08 m), y=0 at balcony slab soffit descending to -0.52 m,
d=0 at facade wall projecting outward to +1.18 m.
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import Builder

b = Builder()

# Exact stepped & concave ogee-curved corbel profile observed on Blue House 72-74A:
# Deep wall-haunch descending -0.52 m at wall (d=0), sweeping forward in a crisp
# double-stepped chamfered & concave cyma scroll out to the balcony nose (d=1.18 m).
profile_yd = [
    (0.00, 0.00),      # top wall root
    (0.00, 1.18),      # outer underside tip of balcony slab
    (-0.075, 1.18),    # front vertical fascia lip
    (-0.085, 1.12),    # recessed drip notch
    (-0.115, 1.06),    # nose fillet
]

# Smooth concave scroll underside from (y=-0.115, d=1.06) down to lower haunch (y=-0.27, d=0.42)
for i in range(1, 9):
    t = i / 8.0
    # Concave cyma transition
    d = 1.06 - 0.64 * t
    y = -0.115 - 0.145 * (t ** 1.45) - 0.025 * sin(pi * t)
    profile_yd.append((y, d))

# Stepped classical wall knee & vertical haunch back to facade wall
profile_yd.extend([
    (-0.295, 0.38),    # knee horizontal fillet
    (-0.335, 0.34),    # knee drop
    (-0.370, 0.25),    # concave necking
    (-0.445, 0.16),    # lower chamfer sweep
    (-0.485, 0.14),    # vertical bottom toe
    (-0.520, 0.08),    # bottom return
    (-0.520, 0.00),    # wall root bottom
])

# Main sculpted structural rib (width 0.16 m)
b.prism_u(profile_yd, -0.080, 0.080)

# Upper wider moulded soffit flange (width 0.21 m) catching crisp shadow line beneath slab
flange_yd = [
    (0.00, 0.00),
    (0.00, 1.18),
    (-0.055, 1.18),
    (-0.068, 1.12),
    (-0.068, 0.00),
]
b.prism_u(flange_yd, -0.105, 0.105)

# Decorative sunken side-cheek moulding strip along each face of the corbel
cheek_yd = [
    (-0.085, 0.06),
    (-0.085, 0.96),
    (-0.130, 0.88),
    (-0.220, 0.44),
    (-0.320, 0.24),
    (-0.430, 0.06),
]
for side in (-1.0, 1.0):
    u_a = side * 0.080
    u_b = side * 0.094
    b.prism_u(cheek_yd, min(u_a, u_b), max(u_a, u_b))

b.export("BlueHouseCorbelBracket", "blueHouseCorbelBracket", bevel=0.006, split_angle=0.52)
