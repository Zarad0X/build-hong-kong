"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/times-square/medallion.py -- src/landmarks/times-square/close/medallion.js
Times Square (時代廣場) giant concentric stepped Circular Rosy-Granite Entrance Medallion (refs/04.jpg, 06.jpg).
Mounted centrally above the monumental 4-column Russell Street / Open Piazza entrance colonnade directly below
the giant semicircular Palladian arched atrium window. Enlarged to true 7.72 m diameter (R = 3.86 m), total depth 0.98 m,
with multi-tiered classical stepped concentric granite moldings framing the recessed 3D golden bronze clock emblem.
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


# Bold classical multi-stepped circular granite medallion profile (R = 3.86 m, matching 04.jpg & 06.jpg!):
profile_rz = [
    (0.0,  -0.18),
    (3.86, -0.18),
    (3.86,  0.54),
    (3.78,  0.70),
    (3.62,  0.86),
    (3.46,  0.96),
    (3.32,  0.94),
    (3.22,  0.80),
    (3.12,  0.80),
    (3.02,  0.92),
    (2.88,  0.92),
    (2.80,  0.66),
    (0.0,   0.66),
]

segs = 56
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
    "Times Square enlarged circular granite entrance medallion. Generated from studio/tools/times-square/medallion.py",
)
