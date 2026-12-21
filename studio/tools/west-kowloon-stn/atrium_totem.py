"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/west-kowloon-stn/atrium_totem.py -- src/landmarks/west-kowloon-stn/close/atrium-totem.js
Sculpted bespoke brushed-steel cylindrical atrium air-diffuser & lantern totem of Hong Kong West Kowloon Station
(ref_07_atrium_1.jpg & ref_08_atrium_2.jpg: cylindrical steel column with iconic flared faceted louver crown collar,
jet air nozzles, tapered upper neck, and cylindrical lantern housing).
Origin (0, 0, 0) at concourse floor; total height 5.90 m.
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


# Lathe profile (y, radius) of the iconic West Kowloon Station brushed-steel air-diffuser totem (ref_07 & ref_08!)
profile = [
    (0.00, 0.36),   # Floor base flange
    (0.18, 0.34),
    (0.22, 0.27),   # Main brushed-steel lower cylinder
    (2.35, 0.27),
    (2.50, 0.31),   # Lower chamfer beneath diffuser collar
    (2.68, 0.52),   # Signature flared faceted air-diffuser crown collar!
    (2.96, 0.56),   # Outer rim of diffuser collar
    (3.14, 0.44),   # Upper chamfer of diffuser collar
    (3.26, 0.24),   # Upper slender shaft
    (4.35, 0.24),
    (4.42, 0.29),   # Lantern base bezel ring
    (4.52, 0.22),   # Recessed lantern core mounting
    (5.78, 0.22),   # Lantern top cap bezel
    (5.86, 0.28),
    (5.94, 0.16),
]

SEGS = 12
rings = []
for y, rad in profile:
    ring = []
    for s in range(SEGS):
        a = (2.0 * math.pi * s) / SEGS
        # Subtle 6-fold faceted scallop on the flared diffuser crown collar (y = 2.68..3.14, ref_07!)
        r_eff = rad
        if 2.60 <= y <= 3.16:
            r_eff = rad * (1.0 + 0.07 * math.cos(6.0 * a))
        ring.append(bm.verts.new(to_bl(r_eff * math.cos(a), y, r_eff * math.sin(a))))
    rings.append(ring)

for i in range(len(rings) - 1):
    for s in range(SEGS):
        sn = (s + 1) % SEGS
        bm.faces.new((rings[i][s], rings[i][sn], rings[i + 1][sn], rings[i + 1][s]))
bm.faces.new(list(reversed(rings[0])))
bm.faces.new(rings[-1])

# 6 sculpted protruding circular jet-diffuser nozzles arranged around the flared collar (ref_07!)
for k in range(6):
    ang = (2.0 * math.pi * k) / 6.0
    ca, sa = math.cos(ang), math.sin(ang)
    p0 = to_bl(0.46 * ca, 2.84, 0.46 * sa)
    p1 = to_bl(0.62 * ca, 2.86, 0.62 * sa)
    d = (p1 - p0).normalized()
    u = Vector((0, 0, 1)).cross(d).normalized()
    v = d.cross(u).normalized()
    nr0, nr1 = [], []
    for s in range(8):
        a = (2.0 * math.pi * s) / 8.0
        off0 = (u * math.cos(a) + v * math.sin(a)) * 0.085
        off1 = (u * math.cos(a) + v * math.sin(a)) * 0.068
        nr0.append(bm.verts.new(p0 + off0))
        nr1.append(bm.verts.new(p1 + off1))
    for s in range(8):
        sn = (s + 1) % 8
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
split.split_angle = math.radians(34.0)
bpy.ops.object.modifier_apply(modifier=split.name)

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "wksAtriumTotem",
    out_path,
    "Original Blender 5.2.6 sculpted brushed-steel atrium air-diffuser and lantern totem for Hong Kong West Kowloon Station.",
)
