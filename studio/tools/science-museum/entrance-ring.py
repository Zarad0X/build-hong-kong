"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/science-museum/entrance-ring.py -- src/landmarks/science-museum/close/entrance-ring.js
Signature cantilevered mirror-stainless circular halo ring piercing the Upper Piazza glass portal.
Slim smooth mirror-polished circular drum with NO horizontal grooves (evidenced in Nov 2017 26.jpg & 27.jpg).
Local metres: origin at center of ring at its bottom edge (Y=0 in Three.js), Z up in Blender.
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

# Slim smooth closed cross-section (radius, z) swept 360 deg around Z axis.
# Outer radius 2.94 m, inner clear radius 2.68 m (0.26 m sleek wall), height 0.72 m,
# completely smooth vertical mirror-stainless drum with crisp 1.5 cm top/bottom chamfers.
section = [
    (2.70, 0.00),
    (2.925, 0.00),
    (2.94, 0.015),
    (2.94, 0.705),
    (2.925, 0.72),
    (2.70, 0.72),
    (2.68, 0.70),
    (2.68, 0.02),
]

segs = 80
bm = bmesh.new()
n_prof = len(section)
grid = []
for i in range(segs):
    a = 2.0 * math.pi * i / segs
    ca, sa = math.cos(a), math.sin(a)
    ring = []
    for r, z in section:
        ring.append(bm.verts.new((r * ca, r * sa, z)))
    grid.append(ring)

for i in range(segs):
    j = (i + 1) % segs
    for k in range(n_prof):
        kn = (k + 1) % n_prof
        bm.faces.new((grid[i][k], grid[j][k], grid[j][kn], grid[i][kn]))

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

mesh = bpy.data.meshes.new("ScienceEntranceRing")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("ScienceEntranceRing", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

split = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
split.use_edge_angle = True
split.split_angle = math.radians(30.0)
bpy.ops.object.modifier_apply(modifier=split.name)

write_mesh(
    obj.data,
    "makeScienceEntranceRing",
    sys.argv[sys.argv.index("--") + 1],
    "Hong Kong Science Museum main entrance slim smooth cantilevered mirror-stainless halo ring, Blender 5.2, 0.1 mm units.",
    stable=True,
)
