"""blender -b --factory-startup --python-exit-code 1 -P studio/tools/temple-street/lantern.py -- src/landmarks/temple-street/close/lantern.js
Sculpted nearly-spherical vertically-ribbed silk street lantern (廟街夜市圓鼓直紋絲綢花燈籠) strung densely
across Temple Street (verified in 01.jpg, 47.jpg, 51.jpg, 62.jpg, 63.jpg).
Plump near-spherical silhouette (diameter 0.44 m, body height 0.378 m, aspect ~1.16:1 — NOT a flat pancake!)
with 18 crisp deeply-pleated vertical bamboo ribs (直紋), seamless meridian rib UVs (zero seam jump!),
compact dark top & bottom collar caps, short suspension wire, and NO long hanging cone tassel.
Local coords: origin (0,0,0) at cable hook; lantern equator at y = -0.250 m, bottom cap at y = -0.456 m.
"""
import sys

sys.dont_write_bytecode = True

from math import atan2, cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from mesh_util import MeshBuilder

b = MeshBuilder()

# 1. Short top suspension wire stub (y = 0.00 .. -0.048 m)
b.tube((0.0, 0.00, 0.0), (0.0, -0.048, 0.0), 0.008, 0.008, segs=5, cap=True)

# 2. Compact flat top collar cap (y = -0.044 .. -0.068 m)
b.lathe([
    (0.080, -0.044),
    (0.096, -0.054),
    (0.092, -0.068),
], segs=16, cap_bottom=False, cap_top=True)

# 3. Sculpted 18-rib nearly-spherical silk lantern body (diameter 0.44 m x height 0.378 m, equator y = -0.250 m)
n_lat = 10
n_lon = 36  # 18 bold vertical bamboo silk ribs x 2 (crest + crisp recessed valley)
rows = []
for j in range(n_lat + 1):
    theta = (0.445 * pi) * (1.0 - 2.0 * j / n_lat)
    y = -0.250 + 0.190 * sin(theta)
    r_base = 0.218 * (cos(theta) ** 0.92)
    pleat_amp = 0.0155 * (cos(theta) ** 1.10)
    ring = []
    for i in range(n_lon):
        a = 2.0 * pi * i / n_lon
        r = r_base + pleat_amp * (1.0 if i % 2 == 0 else -0.82)
        ring.append((r * cos(a), y, r * sin(a)))
    rows.append(b.row(ring))
b.loft(rows, closed=False, cap_ends=False)

# 4. Compact flat bottom collar cap (y = -0.432 .. -0.456 m, NO dangling cone tassel!)
b.lathe([
    (0.092, -0.432),
    (0.096, -0.444),
    (0.078, -0.453),
    (0.032, -0.456),
], segs=16, cap_bottom=True, cap_top=False)


def lantern_uv(u, y, d):
    # Seamless 18-rib periodic meridian U (0 = deep rib valley, 1 = convex silk crest; ZERO 360-deg seam!)
    # V maps vertical position from bottom cap (0.0) to top cap/wire (1.0) so caps render dark bronze/black!
    ang = atan2(d, u)
    u_rib = 0.5 + 0.5 * cos(18.0 * ang)
    v_h = max(0.0, min(1.0, (y + 0.458) / 0.458))
    return (u_rib, v_h)


b.export("TempleStreetLantern", "tsLantern", bevel=0.0, split_angle=0.56, uv_fn=lantern_uv)
