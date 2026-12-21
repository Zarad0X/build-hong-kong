"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/science-museum/roof-cone.py -- src/landmarks/science-museum/close/roof-cone.js
Iconic pink conical rooftop tower of the Hong Kong Science Museum.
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

# Profile (radius, z) in metres for the main blush-pink conical shell.
# Base sits on a stepped circular roof curb (R=4.95m -> 4.78m), tapers smoothly
# at ~22.5 deg half-angle up to the brushed-metal spire collar at z=9.55m (R=0.92m).
# Subtle recessed horizontal cladding seam bands add crisp architectural shadow lines.
profile = [
    (4.96, 0.00),
    (4.96, 0.42),
    (4.84, 0.46),
    (4.78, 0.50),
    (4.74, 0.56),
    (3.96, 2.40),
    (3.91, 2.44),
    (3.91, 2.50),
    (3.93, 2.54),
    (3.15, 4.38),
    (3.10, 4.42),
    (3.10, 4.48),
    (3.12, 4.52),
    (2.34, 6.36),
    (2.29, 6.40),
    (2.29, 6.46),
    (2.31, 6.50),
    (1.52, 8.34),
    (1.47, 8.38),
    (1.47, 8.44),
    (1.49, 8.48),
    (0.95, 9.52),
    (0.90, 9.56),
    (0.00, 9.56),
]

segs = 48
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

# Bottom cap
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

# Split sharp horizontal seam edges so smooth conical curvature stays silky
# while curb steps and cladding grooves stay crisp.
split = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
split.use_edge_angle = True
split.split_angle = math.radians(32.0)
bpy.ops.object.modifier_apply(modifier=split.name)

write_mesh(
    obj.data,
    "makeScienceRoofCone",
    sys.argv[sys.argv.index("--") + 1],
    "Hong Kong Science Museum pink conical rooftop tower, Blender 5.2, 0.1 mm units.",
)
