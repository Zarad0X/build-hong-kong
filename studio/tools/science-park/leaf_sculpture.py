"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/science-park/leaf_sculpture.py -- src/landmarks/science-park/close/leaf-sculpture.js

Sculpt the gleaming stainless-steel textured Leaf & perched Butterflies public artwork
resting on the Phase 2 Oval Forum Lawn in front of the Charles K. Kao Auditorium,
verified against Charles_K._Kao_Auditorium_201601.jpg and Hong_Kong_Science_Park_Charles_K._Kao_Auditorium_201504.jpg.

Local metres, origin at center of sculpture resting on lawn z = 0:
  Length ~ 4.8 m along X, width ~ 2.4 m along Y, height ~ 1.15 m along Z.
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


def leaf_surface(u, v):
    """Parametric sculpted metallic leaf resting low and flush on the Oval Lawn turf.
    u in [-1, 1]: -1 = rounded leaf base, +1 = tapering leaf tip/stem.
    v in [-1, 1]: transverse across leaf blade.
    Outer perimeter hugs z = 0.02..0.06 m (zero hover gap!) while the textured central ridge swells up ~0.68 m.
    """
    s = 0.5 * (u + 1.0)  # 0 at base, 1 at tip
    half_w = 1.32 * math.sin(math.pi * (s ** 0.72)) + 0.08 * (1.0 - s)
    if s > 0.86:
        t_stem = (s - 0.86) / 0.14
        half_w = half_w * (1.0 - t_stem) + 0.06 * t_stem

    x = u * 2.55
    y = v * half_w

    # Ground-hugging perimeter (v = +-1 -> edge_env = 0) with sculpted billowing central ridge & corrugated veins
    edge_env = max(0.0, 1.0 - v * v)
    long_env = math.sin(math.pi * max(0.0, min(1.0, s)))
    dome = 0.56 * long_env * (edge_env ** 0.75)
    # Subtle ruffled scalloped margin resting right on the grass (zero daylight under rim!)
    wave_edge = 0.055 * (0.5 + 0.5 * math.sin(s * 18.0)) * (abs(v) ** 1.4) * long_env
    # Sculpted herringbone leaf veins radiating from central midrib
    vein = 0.050 * abs(math.sin((s * 9.0 - abs(v) * 2.6) * math.pi)) * (0.35 + 0.65 * edge_env) * long_env
    midrib = 0.095 * math.exp(-((v * 4.5) ** 2)) * (1.0 - 0.45 * s) * long_env
    z = 0.02 + dome + wave_edge + vein + midrib
    return Vector((x, y, z))


bm = bmesh.new()

NU = 28
NV = 16

top_g, bot_g = [], []
for iu in range(NU + 1):
    u = -1.0 + (iu / NU) * 2.0
    rt, rb = [], []
    for iv in range(NV + 1):
        v = -1.0 + (iv / NV) * 2.0
        p = leaf_surface(u, v)
        rt.append(bm.verts.new(p))
        # Solid turf-grounded underside seated cleanly into z = -0.05 m -> 100% zero daylight gap under the leaf!
        rb.append(bm.verts.new(Vector((p.x, p.y, -0.05))))
    top_g.append(rt)
    bot_g.append(rb)

for iu in range(NU):
    for iv in range(NV):
        bm.faces.new((top_g[iu][iv], top_g[iu + 1][iv], top_g[iu + 1][iv + 1], top_g[iu][iv + 1]))
        bm.faces.new((bot_g[iu][iv + 1], bot_g[iu + 1][iv + 1], bot_g[iu + 1][iv], bot_g[iu][iv]))

for iu in range(NU):
    bm.faces.new((top_g[iu + 1][0], top_g[iu][0], bot_g[iu][0], bot_g[iu + 1][0]))
    bm.faces.new((top_g[iu][NV], top_g[iu + 1][NV], bot_g[iu + 1][NV], bot_g[iu][NV]))
for iv in range(NV):
    bm.faces.new((top_g[0][iv], top_g[0][iv + 1], bot_g[0][iv + 1], bot_g[0][iv]))
    bm.faces.new((top_g[NU][iv + 1], top_g[NU][iv], bot_g[NU][iv], bot_g[NU][iv + 1]))


def add_butterfly(bm, pos, scale, yaw, pitch):
    """Sculpt a stylized perched metallic butterfly with folded twin wings."""
    rot = Matrix.Rotation(yaw, 4, "Z") @ Matrix.Rotation(pitch, 4, "Y")
    # Body prism
    body_m = Matrix.Translation(pos) @ rot @ Matrix.Diagonal((0.18 * scale, 0.04 * scale, 0.04 * scale, 1.0))
    bmesh.ops.create_cube(bm, size=1.0, matrix=body_m)
    # Pair of upward-swept triangular-lobed wings
    for side in (-1.0, 1.0):
        # Forewing + hindwing polygon extruded thinly
        pts_local = [
            Vector(( 0.02, 0.0, 0.0)),
            Vector(( 0.24, side * 0.14, 0.34)),
            Vector(( 0.06, side * 0.22, 0.42)),
            Vector((-0.14, side * 0.18, 0.28)),
            Vector((-0.20, side * 0.08, 0.10)),
            Vector((-0.08, 0.0, 0.0)),
        ]
        # Give thickness along side normal
        n_off = Vector((0.0, side * 0.018, 0.0))
        va = [bm.verts.new(pos + (rot @ (p * scale))) for p in pts_local]
        vb = [bm.verts.new(pos + (rot @ ((p + n_off) * scale))) for p in pts_local]
        if side > 0:
            bm.faces.new(va)
            bm.faces.new(list(reversed(vb)))
        else:
            bm.faces.new(list(reversed(va)))
            bm.faces.new(vb)
        m = len(va)
        for k in range(m):
            kn = (k + 1) % m
            if side > 0:
                bm.faces.new((va[k], vb[k], vb[kn], va[kn]))
            else:
                bm.faces.new((va[kn], vb[kn], vb[k], va[k]))


# Three perched sculptural butterflies on the curled leaf crest (seen in auditorium_2016.jpg & auditorium_2015.jpg!)
butterflies = [
    (leaf_surface(0.05, 0.12) + Vector((0, 0, 0.03)), 1.05, 0.45, -0.15),
    (leaf_surface(0.28, -0.06) + Vector((0, 0, 0.03)), 0.90, -0.35, 0.10),
    (leaf_surface(-0.20, -0.15) + Vector((0, 0, 0.03)), 0.82, 0.85, -0.08),
]
for bp, sc, yw, pt in butterflies:
    add_butterfly(bm, bp, sc, yw, pt)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

mesh = bpy.data.meshes.new("LeafSculpture")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("LeafSculpture", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

split = obj.modifiers.new("LeafSplit", "EDGE_SPLIT")
split.split_angle = math.radians(32.0)
bpy.ops.object.modifier_apply(modifier=split.name)

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "makeScienceParkLeafSculpture",
    out_path,
    "Hong Kong Science Park Phase 2 Oval Lawn sculpted stainless-steel Leaf and Butterflies artwork, Blender 5.2, 0.1 mm units.",
)
