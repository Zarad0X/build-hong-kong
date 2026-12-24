"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/west-kowloon-stn/atrium_totem.py -- src/landmarks/west-kowloon-stn/close/atrium-totem.js
Sculpted bespoke brushed bronze-grey stainless cylindrical atrium air-diffuser & lantern totem of Hong Kong West Kowloon Station
(Round 2 smooth 20-segment lathe verified from 11.jpg, 21.jpg, 24.jpg, 36.jpg: smooth brushed shaft with seam grooves,
refined tapered conical perforated diffuser crown collar, 10 recessed jet nozzles, and clean upper warm-lantern housing).
Origin (0, 0, 0) at concourse floor; total height 5.94 m.
Exports window.wksAtriumTotem(T) in Three.js local metres.
"""
import sys
sys.dont_write_bytecode = True
import math
from pathlib import Path
import bpy
import bmesh
from mathutils import Vector

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)
bm = bmesh.new()


def to_bl(tx, ty, tz):
    return Vector((tx, -tz, ty))


# Silky-smooth 20-segment lathe profile (y, radius) matching 11.jpg, 24.jpg & 36.jpg!
profile = [
    (0.00, 0.38),   # Recessed floor plinth collar
    (0.14, 0.36),
    (0.18, 0.30),
    (0.24, 0.27),   # Lower cylindrical bronze-grey stainless shaft
    (1.30, 0.27),
    (1.34, 0.258),  # Crisp circumferential panel reveal groove
    (1.38, 0.27),
    (2.38, 0.27),
    (2.48, 0.32),   # Lower chamfer transition
    (2.64, 0.48),   # Signature sleek conical air-diffuser crown collar (24.jpg!)
    (2.88, 0.56),   # Flared nozzle belt rim
    (3.04, 0.52),   # Upper collar rim
    (3.20, 0.32),   # Smooth conical taper back to upper column
    (3.30, 0.24),   # Upper slender column shaft
    (4.32, 0.24),
    (4.42, 0.30),   # Lantern base bezel collar
    (4.50, 0.22),   # Lantern mounting core
    (5.76, 0.22),
    (5.84, 0.29),   # Lantern crown bezel cap
    (5.94, 0.16),
]

SEGS = 20
rings = []
for y, rad in profile:
    ring = []
    for s in range(SEGS):
        a = (2.0 * math.pi * s) / SEGS
        ring.append(bm.verts.new(to_bl(rad * math.cos(a), y, rad * math.sin(a))))
    rings.append(ring)

for i in range(len(rings) - 1):
    for s in range(SEGS):
        sn = (s + 1) % SEGS
        bm.faces.new((rings[i][s], rings[i][sn], rings[i + 1][sn], rings[i + 1][s]))
bm.faces.new(list(reversed(rings[0])))
bm.faces.new(rings[-1])

# 10 finely modeled circular jet-diffuser nozzles arranged evenly around the flared conical collar (24.jpg & 36.jpg!)
for k in range(10):
    ang = (2.0 * math.pi * k) / 10.0
    ca, sa = math.cos(ang), math.sin(ang)
    p0 = to_bl(0.46 * ca, 2.84, 0.46 * sa)
    p1 = to_bl(0.60 * ca, 2.88, 0.60 * sa)
    d = (p1 - p0).normalized()
    u = Vector((0, 0, 1)).cross(d).normalized()
    v = d.cross(u).normalized()
    nr0, nr1 = [], []
    for s in range(10):
        a = (2.0 * math.pi * s) / 10.0
        off0 = (u * math.cos(a) + v * math.sin(a)) * 0.068
        off1 = (u * math.cos(a) + v * math.sin(a)) * 0.052
        nr0.append(bm.verts.new(p0 + off0))
        nr1.append(bm.verts.new(p1 + off1))
    for s in range(10):
        sn = (s + 1) % 10
        bm.faces.new((nr0[s], nr0[sn], nr1[sn], nr1[s]))
    bm.faces.new(nr1)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("WKSAtriumTotem")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("WKSAtriumTotem", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

split = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
split.split_angle = math.radians(42.0)
bpy.ops.object.modifier_apply(modifier=split.name)

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "wksAtriumTotem",
    out_path,
    "Original Blender 5.2.6 smooth 20-segment brushed bronze-grey stainless atrium air-diffuser and lantern totem.",
)
