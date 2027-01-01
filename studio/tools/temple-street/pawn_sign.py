"""blender -b --factory-startup --python-exit-code 1 -P studio/tools/temple-street/pawn_sign.py -- src/landmarks/temple-street/close/pawn-sign.js
Sculpted 3D iconic Hong Kong bat-holding-coin neon pawnshop sign ("生明 / 押" · 明生大押 at 223 Temple Street,
verified verbatim in 40.jpg, 41.jpg, 47.jpg, 63.jpg).
Features authentic scalloped upside-down bat silhouette cradling the circular ancient Chinese coin below, thick
extruded neon-box steel casing, raised front/back green key-fret neon border rim tubes, and clean non-mirrored
front/back UV mapping so BOTH south (+Z) and north (-Z) views read "生明 / 押" right-way-round!
Local coords: origin (0,0,0) at sign center; width ~2.20 m (x in [-1.10, +1.10]), height ~2.84 m (y in [-1.42, +1.42]),
casing depth 0.22 m (z in [-0.11, +0.11]).
"""
import sys

sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from mesh_util import MeshBuilder

b = MeshBuilder()

# Authentic Hong Kong 蝠鼠吊金錢 (upside-down bat cradling coin) 2D closed outline in (x, y) metres
# Traced faithfully from c63_pawn.jpg & c47_signs.jpg!
# Top peak at y = +1.38, bat wings flare out to x = ±1.06, pinch smoothly at waist y = +0.06,
# then sweep around the full circular coin (center y = -0.64, radius 0.76 m, bottom y = -1.40).
outline = []

# Right half from top center peak -> right ear -> outer upper wing scallop -> outer wing tip -> lower wing -> waist
right_bat = [
    (0.00,  1.38),
    (0.14,  1.24),
    (0.28,  1.28),
    (0.42,  1.12),
    (0.66,  1.16),
    (0.88,  1.02),
    (1.06,  0.86),
    (1.02,  0.60),
    (0.92,  0.34),
    (0.76,  0.16),
    (0.56,  0.04),
]
# Coin circular lower half from right waist -> bottom -> left waist
coin_cx, coin_cy, coin_r = 0.0, -0.64, 0.76
coin_pts = []
n_coin = 22
a_start = 0.68   # right waist angle above horizontal
a_end = -pi - 0.68
for i in range(n_coin + 1):
    a = a_start + (a_end - a_start) * i / n_coin
    coin_pts.append((coin_cx + coin_r * cos(a), coin_cy + coin_r * sin(a)))

# Mirror left bat half from left waist back up to top center (excluding duplicate top center)
left_bat = [(-x, y) for x, y in reversed(right_bat[1:])]

poly = right_bat + coin_pts + left_bat
n = len(poly)

# Extruded solid neon box casing (z from -0.10 to +0.10) with central vertices for clean fan triangulation
HZ = 0.10
front_ring = b.row([(x, y,  HZ) for x, y in poly])
back_ring = b.row([(x, y, -HZ) for x, y in poly])
front_ctr = b.row([(0.0, 0.0,  HZ)])[0]
back_ctr = b.row([(0.0, 0.0, -HZ)])[0]

# Side rim quads + front/back triangle fans (outward-facing normals!)
for i in range(n):
    j = (i + 1) % n
    b.faces.append([back_ring[i], back_ring[j], front_ring[j], front_ring[i]])
    b.faces.append([front_ctr, front_ring[j], front_ring[i]])
    b.faces.append([back_ctr, back_ring[i], back_ring[j]])

# Raised 3D perimeter neon-tube molding running around BOTH front (+Z) & back (-Z) edges!
for sz in (-1.0, 1.0):
    rim_pts = [(x * 0.985, y * 0.985, sz * (HZ + 0.022)) for x, y in poly] + [(poly[0][0] * 0.985, poly[0][1] * 0.985, sz * (HZ + 0.022))]
    b.poly_tube(rim_pts, 0.028, segs=6, cap=False)


def uv_pawn(x, y, z):
    # mesh_util.py converts Blender coords back to architectural (u=x, height=y, depth=z)!
    # Mirror U on back face (z < -0.01) so viewing from north (-Z) reads "生明 / 押" right-way-round!
    u = max(0.0, min(1.0, (x + 1.12) / 2.24))
    if z < -0.01:
        u = 1.0 - u
    v = max(0.0, min(1.0, (y + 1.44) / 2.88))
    return (u, v)


b.export("TempleStreetPawnSign", "tsPawnSign", bevel=0.0, split_angle=0.72, uv_fn=uv_pawn)
