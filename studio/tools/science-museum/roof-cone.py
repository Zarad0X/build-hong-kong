"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/science-museum/roof-cone.py -- src/landmarks/science-museum/close/roof-cone.js
Iconic tall slender smooth pink conical rooftop tower of the Hong Kong Science Museum
(evidenced in 01.jpg & 27.jpg: rises prominently above parapet with smooth flush pale-pink cone shell).
Local metres: origin at roof deck center (Y=0 in Three.js), Z up in Blender.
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

# Taller, more slender smooth profile (radius, z) in metres for the blush-pink conical shell.
# Base curb R=4.60 -> 4.44 m (z=0..0.46 m), then completely smooth uninterrupted conical taper
# up to the silver-grey spire collar at z=11.15 m (R=0.88 m) with NO horizontal step rings!
profile = [
    (4.60, 0.00),
    (4.60, 0.40),
    (4.46, 0.44),
    (4.44, 0.50),
    (3.73, 2.63),
    (3.02, 4.76),
    (2.31, 6.89),
    (1.60, 9.02),
    (0.89, 11.15),
    (0.86, 11.18),
    (0.00, 11.18),
]

segs = 64
bm = bmesh.new()
rings = []
for r, z in profile:
    if r == 0.0:
        rings.append([bm.verts.new((0.0, 0.0, z))])
    else:
        ring = []
        for i in range(segs):
            a = 2.0 * math.pi * i / segs
            ring.append(bm.verts.new((r * math.cos(a), r * math.sin(a), z)))
        rings.append(ring)

bm.faces.new(list(reversed(rings[0])))

for k in range(len(rings) - 1):
    a_ring = rings[k]
    b_ring = rings[k + 1]
    if len(b_ring) == 1:
        tip = b_ring[0]
        for i in range(segs):
            bm.faces.new((a_ring[i], a_ring[(i + 1) % segs], tip))
    else:
        for i in range(segs):
            j = (i + 1) % segs
            bm.faces.new((a_ring[i], a_ring[j], b_ring[j], b_ring[i]))

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

mesh = bpy.data.meshes.new("ScienceRoofCone")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("ScienceRoofCone", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

split = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
split.use_edge_angle = True
split.split_angle = math.radians(32.0)
bpy.ops.object.modifier_apply(modifier=split.name)

write_mesh(
    obj.data,
    "makeScienceRoofCone",
    sys.argv[sys.argv.index("--") + 1],
    "Hong Kong Science Museum tall smooth pink conical rooftop tower, Blender 5.2, 0.1 mm units.",
    stable=True,
)
