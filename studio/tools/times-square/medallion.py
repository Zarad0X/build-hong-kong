"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/times-square/medallion.py -- src/landmarks/times-square/close/medallion.js
Times Square (時代廣場) giant concentric stepped Circular Rosy-Granite Entrance Medallion (extra/01.jpg, curated/18.jpg).
Mounted centrally above the monumental 4-column Russell Street / Open Piazza entrance colonnade directly below
the giant semicircular Palladian arched atrium window. Diameter 6.40 m, total depth 0.88 m.
Local Three.js coords: centered at (0, 0, 0) on the facade wall face; projects outward along +Z.
"""
import sys

sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy
import bmesh

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)

bm = bmesh.new()


def pt(x, y, z):
    """Map Three.js (x, y_up, z_out) -> Blender (x, -z_out, y_up)."""
    return (x, -z, y)


# Revolve a crisp classical multi-stepped medallion profile around the +Z axis!
# Profile points (radius_from_Z, z_depth) matching extra/01.jpg & curated/18.jpg:
#   - Outer heavy bevelled granite drum (R = 3.20 m, z = -0.15 .. +0.58 m)
#   - Stepped torus/chamfer outer rim molding (R = 3.20 -> 2.86 m, z = 0.58 .. 0.86 m)
#   - Recessed circular groove ring (R = 2.86 -> 2.66 m, z = 0.86 -> 0.72 m)
#   - Inner raised beveled ring framing the recessed square bronze emblem (R = 2.66 -> 2.42 m, z = 0.72 -> 0.82 m)
#   - Flat circular granite recess backing plate (R = 2.42 -> 0.0, z = 0.64 m)
profile_rz = [
    (0.0, -0.15),
    (3.22, -0.15),
    (3.22, 0.50),
    (3.16, 0.64),
    (3.04, 0.78),
    (2.90, 0.86),
    (2.78, 0.84),
    (2.70, 0.74),
    (2.62, 0.74),
    (2.55, 0.82),
    (2.44, 0.82),
    (2.38, 0.64),
    (0.0, 0.64),
]

segs = 48
rings = []
for r, z in profile_rz:
    if r < 1e-5:
        rings.append([bm.verts.new(pt(0.0, 0.0, z))])
    else:
        ring = []
        for i in range(segs):
            a = 2.0 * pi * i / segs
            ring.append(bm.verts.new(pt(r * cos(a), r * sin(a), z)))
        rings.append(ring)

for k in range(len(rings) - 1):
    r0, r1 = rings[k], rings[k + 1]
    if len(r0) == 1 and len(r1) > 1:
        for i in range(segs):
            bm.faces.new([r0[0], r1[i], r1[(i + 1) % segs]])
    elif len(r1) == 1 and len(r0) > 1:
        for i in range(segs):
            bm.faces.new([r0[i], r0[(i + 1) % segs], r1[0]])
    elif len(r0) == segs and len(r1) == segs:
        for i in range(segs):
            j = (i + 1) % segs
            bm.faces.new([r0[i], r0[j], r1[j], r1[i]])

bmesh.ops.remove_doubles(bm, verts=list(bm.verts), dist=1e-4)
bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))

mesh = bpy.data.meshes.new("TimesSquareMedallion")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("TimesSquareMedallion", mesh)
bpy.context.collection.objects.link(obj)
es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
es.use_edge_angle = True
es.split_angle = 0.52

deps = bpy.context.evaluated_depsgraph_get()
eval_obj = obj.evaluated_get(deps)
out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    eval_obj.data,
    "tsMedallion",
    out_path,
    "Times Square circular granite entrance medallion. Generated from studio/tools/times-square/medallion.py",
)
