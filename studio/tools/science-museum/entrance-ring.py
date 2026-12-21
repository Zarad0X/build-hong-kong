"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/science-museum/entrance-ring.py -- src/landmarks/science-museum/close/entrance-ring.js
Signature cantilevered mirror-stainless circular halo ring piercing the Upper Piazza glass portal.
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

# Closed cross-section profile (radius, z) swept 360 deg around Z axis.
# Outer radius 3.05 m, inner clear opening radius 2.60 m, height 1.06 m,
# with two horizontal recessed architectural shadow-reveal grooves on the outer drum
# (visible in DiscoverHK main entrance photo) and crisp beveled soffit lips.
section = [
    (2.60, 0.00),
    (3.02, 0.00),
    (3.05, 0.04),
    (3.05, 0.30),
    (3.00, 0.32),
    (3.00, 0.36),
    (3.05, 0.38),
    (3.05, 0.68),
    (3.00, 0.70),
    (3.00, 0.74),
    (3.05, 0.76),
    (3.05, 1.02),
    (3.02, 1.06),
    (2.60, 1.06),
    (2.58, 1.02),
    (2.58, 0.90),
    (2.64, 0.86),
    (2.64, 0.20),
    (2.58, 0.16),
    (2.58, 0.04),
]

segs = 64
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
    "Hong Kong Science Museum main entrance cantilevered stainless halo ring, Blender 5.2, 0.1 mm units.",
)
