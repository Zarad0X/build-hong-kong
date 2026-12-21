"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/lee-tung-ave/lantern.py -- src/landmarks/lee-tung-ave/close/lantern.js
Lee Tung Avenue signature ribbed traditional Chinese palace lantern with fluted silk ribs,
moulded crown/base collars, and woven silk tassel.
Evidenced by 13_lanterns_night_03.jpg, 15_lanterns_benefit.jpg, 26_cny_2026_01.jpg, 27_cny_2026_06.jpg.
Local coords: origin at center of lantern body (0, 0, 0), diameter 0.64 m, height ~0.82 m with tassel.
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from meshkit import MeshKit

k = MeshKit()

# 1. Oblate spheroid silk lantern body with 16 soft bamboo-frame ribs (y = -0.22 .. +0.22 m, r_max = 0.32 m)
body_profile = []
n_lat = 10
for i in range(n_lat + 1):
    t = -pi / 2 + pi * i / n_lat
    # Slightly flattened classic Cantonese palace lantern silhouette
    y = 0.215 * sin(t)
    r = 0.105 + 0.215 * (cos(t) ** 0.78)
    body_profile.append((y, r))
k.lathe(body_profile, segs=16, flute_amp=0.048, flute_n=16)

# 2. Upper & lower moulded brass-gold retaining collar rings + top hanging bail
top_collar = [
    (0.205, 0.118),
    (0.232, 0.125),
    (0.248, 0.105),
    (0.268, 0.048),
    (0.300, 0.014),
]
k.lathe(top_collar, segs=12)

bot_collar = [
    (-0.205, 0.118),
    (-0.232, 0.125),
    (-0.248, 0.100),
    (-0.265, 0.046),
]
k.lathe(bot_collar, segs=12)

# 3. Sculpted traditional woven silk tassel dangling below (y = -0.26 .. -0.48 m)
tassel_profile = [
    (-0.262, 0.032),
    (-0.290, 0.042),   # decorative knot bead
    (-0.312, 0.028),   # bound tassel waist
    (-0.370, 0.052),   # flared silk fringe body
    (-0.465, 0.062),   # fringe bottom hem
    (-0.480, 0.015),
]
k.lathe(tassel_profile, segs=10, flute_amp=0.06, flute_n=10)

k.export("LtaLantern", "ltaLantern", bevel=0.0, split_angle=0.72)
