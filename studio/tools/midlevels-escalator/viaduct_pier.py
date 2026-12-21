"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/midlevels-escalator/viaduct_pier.py -- src/landmarks/midlevels-escalator/close/viaduct-pier.js
Sculpted flared concrete viaduct pier with chamfered cylindrical-octagonal shaft and 4-way hammerhead corbel capital
(evidenced in Cochrane St & Lyndhurst Terrace photos). Origin (0,0,0) at viaduct girder soffit; extends down to Z = -6.8 m.
"""
import sys
sys.dont_write_bytecode = True
import math
from pathlib import Path
import bpy
import bmesh

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)

bm = bmesh.new()

def ring_oct_rect(w, d, chamfer, n_corner=3):
    """Return a clean closed 2D ring (x, y) transitioning smoothly between chamfered rect and rounded drum."""
    hw, hd = w * 0.5, d * 0.5
    c = min(chamfer, hw * 0.96, hd * 0.96)
    pts = []
    # Four rounded/chamfered corners in CCW order
    corners = [
        ( hw - c,  hd - c, 0.0,          math.pi * 0.5),
        (-hw + c,  hd - c, math.pi * 0.5, math.pi),
        (-hw + c, -hd + c, math.pi,       math.pi * 1.5),
        ( hw - c, -hd + c, math.pi * 1.5, math.pi * 2.0),
    ]
    for cx, cy, a0, a1 in corners:
        for k in range(n_corner):
            a = a0 + (a1 - a0) * (k / (n_corner - 1)) if n_corner > 1 else (a0 + a1) * 0.5
            pts.append((cx + c * math.cos(a), cy + c * math.sin(a)))
    return pts

# Lofted pier sections from top bearing pad (Z = 0.0) downward to deep foundation skirt (Z = -6.8 m)
# X is across viaduct (wider flare to support 4.1 m box girder), Y is along viaduct
sections = [
    # (z, width_X, depth_Y, chamfer)
    ( 0.00, 2.38, 1.38, 0.14),   # Top bearing pad flush with viaduct soffit
    (-0.14, 2.38, 1.38, 0.14),   # Capital abacus rim
    (-0.22, 2.26, 1.30, 0.16),   # Stepped capital shadow reveal
    (-0.34, 2.18, 1.24, 0.18),   # Upper corbel lip
    (-0.78, 1.54, 1.06, 0.28),   # Mid flared trapezoidal corbel
    (-1.18, 1.08, 0.98, 0.42),   # Corbel throat transition into shaft
    (-1.32, 0.98, 0.98, 0.46),   # Shaft neck collar groove
    (-1.42, 1.02, 1.02, 0.48),   # Main tiled cylindrical-octagonal shaft top
    (-4.72, 1.02, 1.02, 0.48),   # Shaft extending cleanly into sloped pier collar without poking below y=0
]

rings = []
n_pts = 0
for z, w, d, ch in sections:
    pts = ring_oct_rect(w, d, ch, n_corner=4)
    n_pts = len(pts)
    rings.append([bm.verts.new((px, py, z)) for px, py in pts])

for i in range(len(rings) - 1):
    r0, r1 = rings[i], rings[i + 1]
    for j in range(n_pts):
        jn = (j + 1) % n_pts
        # Note Z decreases from r0 to r1, so outward normal uses (r0[j], r1[j], r1[jn], r0[jn])
        bm.faces.new((r0[j], r1[j], r1[jn], r0[jn]))

# Cap top and bottom
bm.faces.new(rings[0])
bm.faces.new(list(reversed(rings[-1])))

# Add 4 crisp architectural relief ribs along the corbel underside (seen on Cochrane St piers)
for sx, sy, w, d in [
    ( 0.0,  0.54, 0.24, 0.12),
    ( 0.0, -0.54, 0.24, 0.12),
    ( 0.84, 0.0,  0.48, 0.24),
    (-0.84, 0.0,  0.48, 0.24),
]:
    ret = bmesh.ops.create_cube(bm, size=1.0)
    for v in ret["verts"]:
        v.co.x = v.co.x * w + sx
        v.co.y = v.co.y * d + sy
        v.co.z = v.co.z * 0.28 - 0.26

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

mesh = bpy.data.meshes.new("MLEViaductPier")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("MLEViaductPier", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

split = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
split.split_angle = math.radians(32.0)
bpy.ops.object.modifier_apply(modifier=split.name)

write_mesh(
    obj.data,
    "mleViaductPier",
    sys.argv[sys.argv.index("--") + 1],
    "Central-Mid-Levels Escalator flared hammerhead concrete viaduct pier, 0.1 mm units."
)
