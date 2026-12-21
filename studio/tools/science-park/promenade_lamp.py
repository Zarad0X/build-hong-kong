"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/science-park/promenade_lamp.py -- src/landmarks/science-park/close/promenade-lamp.js

Sculpt the signature Pak Shek Kok Promenade indirect reflector-dish waterfront light column,
verified against Pak_Shek_Kok_Promenade_201504.jpg and Pak_Shek_Kok_Promenade_View1_201601.jpg.

Local metres, origin at pole base on promenade ground z = 0:
  Height ~ 6.1 m, tilted oval reflector canopy disc at top (~1.24 m x 0.78 m).
"""
import sys
sys.dont_write_bytecode = True
import bpy
import bmesh
import math
from mathutils import Vector, Matrix
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)


def add_cylinder_ring(bm, z_r_pairs, segs=10):
    rings = []
    for z, r in z_r_pairs:
        ring = [bm.verts.new(Vector((r * math.cos(a), r * math.sin(a), z)))
                for a in (k * math.tau / segs for k in range(segs))]
        rings.append(ring)
    for i in range(len(rings) - 1):
        ra, rb = rings[i], rings[i + 1]
        for j in range(segs):
            jn = (j + 1) % segs
            bm.faces.new((ra[j], ra[jn], rb[jn], rb[j]))
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])


def add_tube(bm, p0, p1, r0, r1=None, segs=8):
    if r1 is None:
        r1 = r0
    d = p1 - p0
    if d.length < 1e-4:
        return
    z_dir = d.normalized()
    ref = Vector((1, 0, 0)) if abs(z_dir.x) < 0.8 else Vector((0, 1, 0))
    x_dir = z_dir.cross(ref).normalized()
    y_dir = z_dir.cross(x_dir).normalized()
    r_a = [bm.verts.new(p0 + (x_dir * math.cos(a) + y_dir * math.sin(a)) * r0)
           for a in (k * math.tau / segs for k in range(segs))]
    r_b = [bm.verts.new(p1 + (x_dir * math.cos(a) + y_dir * math.sin(a)) * r1)
           for a in (k * math.tau / segs for k in range(segs))]
    for j in range(segs):
        jn = (j + 1) % segs
        bm.faces.new((r_a[j], r_a[jn], r_b[jn], r_b[j]))
    bm.faces.new(list(reversed(r_a)))
    bm.faces.new(r_b)


bm = bmesh.new()

# 1. Tapered anodized silver aluminum pole with stepped lower base collar
add_cylinder_ring(bm, [
    (0.00, 0.145),
    (0.12, 0.145),
    (0.15, 0.115),
    (1.10, 0.105),
    (5.10, 0.072),
    (5.28, 0.085),
    (5.36, 0.068),
], segs=10)

# 2. Upward-aimed indirect luminaire pod at top of mast
add_cylinder_ring(bm, [
    (5.32, 0.10),
    (5.48, 0.13),
    (5.54, 0.11),
], segs=10)

# 3. Sculptural angled twin support arms reaching up to hold the tilted oval reflector canopy
arm_base = Vector((0.0, 0.0, 5.18))
arm_mid = Vector((0.0, -0.32, 5.58))
arm_top = Vector((0.0, -0.18, 5.92))
add_tube(bm, arm_base, arm_mid, 0.036, 0.030, segs=6)
add_tube(bm, arm_mid, arm_top, 0.030, 0.026, segs=6)

# 4. Iconic tilted concave elliptical reflector canopy disc (clearly visible in promenade_2015.jpg!)
disc_center = Vector((0.0, 0.08, 6.02))
disc_tilt = Matrix.Rotation(math.radians(-26.0), 4, "X")  # Tilted gracefully toward the promenade (+Y/-Y)
SEGS = 16
RX = 0.42
RY = 0.66
TH = 0.045

top_rim, bot_rim = [], []
for k in range(SEGS):
    a = k * math.tau / SEGS
    lx, ly = RX * math.cos(a), RY * math.sin(a)
    # Slight domed crown on top, slight concave scoop underneath
    lz_t = TH * 0.5
    lz_b = -TH * 0.5
    top_rim.append(bm.verts.new(disc_center + (disc_tilt @ Vector((lx, ly, lz_t)))))
    bot_rim.append(bm.verts.new(disc_center + (disc_tilt @ Vector((lx, ly, lz_b)))))

top_c = bm.verts.new(disc_center + (disc_tilt @ Vector((0.0, 0.0, TH * 1.45))))
bot_c = bm.verts.new(disc_center + (disc_tilt @ Vector((0.0, 0.0, -TH * 0.15))))

for k in range(SEGS):
    kn = (k + 1) % SEGS
    bm.faces.new((top_c, top_rim[k], top_rim[kn]))
    bm.faces.new((bot_c, bot_rim[kn], bot_rim[k]))
    bm.faces.new((top_rim[kn], top_rim[k], bot_rim[k], bot_rim[kn]))

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

mesh = bpy.data.meshes.new("PromenadeLamp")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("PromenadeLamp", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

split = obj.modifiers.new("LampSplit", "EDGE_SPLIT")
split.split_angle = math.radians(36.0)
bpy.ops.object.modifier_apply(modifier=split.name)

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "makeScienceParkPromenadeLamp",
    out_path,
    "Pak Shek Kok Promenade indirect oval reflector-dish streetlamp column, Blender 5.2, 0.1 mm units.",
)
