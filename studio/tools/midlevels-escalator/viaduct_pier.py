"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/midlevels-escalator/viaduct_pier.py -- src/landmarks/midlevels-escalator/close/viaduct-pier.js
Sculpted slender cylindrical-chamfered viaduct pier with compact tapered bearing capital and
clean cylindrical vertical-strip UVs so narrow vertical-ribbed sage-green ceramic tiles wrap
seamlessly around the shaft (evidenced in Cochrane St 09.jpg & under-viaduct 07.jpg photos).
Origin (0,0,0) at viaduct girder soffit; slender 0.82 m diameter shaft extends cleanly down to Z = -4.72 m.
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
uv_layer = bm.loops.layers.uv.new("UVMap")

def ring_oct_rect(w, d, chamfer, n_corner=4):
    """Return a closed 2D ring (x, y) transitioning smoothly between chamfered capital and slender round shaft."""
    hw, hd = w * 0.5, d * 0.5
    c = min(chamfer, hw * 0.96, hd * 0.96)
    pts = []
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

# Slender real-world Central-Mid-Levels viaduct pier (07/09.jpg):
# Compact 1.56 m x 0.96 m bearing head tapering cleanly into a 0.82 m slender round tiled column!
sections = [
    # (z, width_X, depth_Y, chamfer)
    ( 0.00, 1.56, 0.96, 0.10),   # Top bearing pad flush with viaduct soffit
    (-0.12, 1.56, 0.96, 0.10),   # Compact bearing head rim
    (-0.20, 1.44, 0.90, 0.14),   # Crisp shadow reveal groove
    (-0.46, 1.08, 0.84, 0.24),   # Concise architectural taper into column neck
    (-0.72, 0.84, 0.84, 0.38),   # Neck transition into round shaft
    (-0.82, 0.78, 0.78, 0.37),   # Tile collar reveal groove
    (-0.90, 0.82, 0.82, 0.39),   # Slender 0.82 m cylindrical tiled column shaft top
    (-4.72, 0.82, 0.82, 0.39),   # Shaft extending smoothly into base plinth
]

rings = []
n_pts = 0
for z, w, d, ch in sections:
    pts = ring_oct_rect(w, d, ch, n_corner=4)
    n_pts = len(pts)
    rings.append([bm.verts.new((px, py, z)) for px, py in pts])

# Wrap cylindrical metric UVs around perimeter (circumference ~2.58 m -> 2.0 U repeats) and height (Z -> V / 1.5 m)
for i in range(len(rings) - 1):
    r0, r1 = rings[i], rings[i + 1]
    v0 = -sections[i][0] / 1.5
    v1 = -sections[i + 1][0] / 1.5
    for j in range(n_pts):
        jn = (j + 1) % n_pts
        u0 = (j / n_pts) * 2.0
        u1 = ((j + 1) / n_pts) * 2.0
        face = bm.faces.new((r0[j], r1[j], r1[jn], r0[jn]))
        face.loops[0][uv_layer].uv = (u0, v0)
        face.loops[1][uv_layer].uv = (u0, v1)
        face.loops[2][uv_layer].uv = (u1, v1)
        face.loops[3][uv_layer].uv = (u1, v0)

cap_top = bm.faces.new(rings[0])
for loop in cap_top.loops:
    loop[uv_layer].uv = (loop.vert.co.x * 0.5 + 0.5, loop.vert.co.y * 0.5 + 0.5)
cap_bot = bm.faces.new(list(reversed(rings[-1])))
for loop in cap_bot.loops:
    loop[uv_layer].uv = (loop.vert.co.x * 0.5 + 0.5, loop.vert.co.y * 0.5 + 0.5)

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
    "Central-Mid-Levels Escalator slender cylindrical-chamfered viaduct pier with vertical-tile UVs, 0.1 mm units.",
    uv=True,
)
