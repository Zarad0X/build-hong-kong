"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/times-square/lane_crawford_sign.py -- src/landmarks/times-square/close/lane-crawford-sign.js
Times Square (時代廣場) iconic 3D Gold Extruded Flagship Signage "連卡佛 Lane Crawford" mounted on the
champagne-gold stone fascia directly beneath the Giant Outdoor LED Screen overlooking the Open Piazza
(refs/24.jpg, curated/05.jpg, 18.jpg, extra/09.jpg).
Includes vertical "連 / 卡 / 佛" on the left, sweeping calligraphic italic "Lane Crawford" across center,
and raised gold perimeter trim moldings framing the fascia panel!
Local Three.js coords: origin at fascia center (width 13.6 m, height 3.4 m); projects outward along +Z.
"""
import sys

sys.dont_write_bytecode = True

from math import pi
from pathlib import Path
import bpy
import bmesh

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from export_mesh import write_mesh
from fonts import font_path

bpy.ops.wm.read_factory_settings(use_empty=True)

zh_font = bpy.data.fonts.load(str(font_path("lxgw-wenkai-medium")))
en_font = bpy.data.fonts.load(str(font_path("liberation-serif-bold")))
mesh_objs = []


def add_3d_text(text, font, target_h, x_center, y_center, z_face, extrude, space_char=1.02, res_u=1, bevel=0.010, shear=0.0):
    curve = bpy.data.curves.new(name=f"lc_{text[:4]}", type="FONT")
    curve.body = text
    curve.font = font
    curve.size = 1.0
    curve.space_character = space_char
    curve.shear = shear
    curve.align_x = "CENTER"
    curve.align_y = "CENTER"
    curve.extrude = 0.0
    curve.bevel_depth = 0.0
    curve.resolution_u = res_u

    obj = bpy.data.objects.new(curve.name, curve)
    bpy.context.collection.objects.link(obj)
    bpy.context.view_layer.update()

    deps = bpy.context.evaluated_depsgraph_get()
    raw_me = bpy.data.meshes.new_from_object(obj.evaluated_get(deps))
    ys = [v.co.y for v in raw_me.vertices]
    raw_h = (max(ys) - min(ys)) if ys else 1.0
    bpy.data.meshes.remove(raw_me)

    curve.size = target_h / max(raw_h, 0.05)
    curve.extrude = extrude
    curve.bevel_depth = bevel
    curve.bevel_resolution = 0
    obj.rotation_euler = (pi / 2.0, 0.0, 0.0)
    obj.location = (x_center, -(z_face + extrude), y_center)
    bpy.context.view_layer.update()

    deps = bpy.context.evaluated_depsgraph_get()
    me = bpy.data.meshes.new_from_object(obj.evaluated_get(deps))
    me.transform(obj.matrix_world)
    bpy.data.objects.remove(obj, do_unlink=True)
    bpy.data.curves.remove(curve, do_unlink=True)

    xs = [v.co.x for v in me.vertices]
    zs = [v.co.z for v in me.vertices]
    print(f"  '{text}': x=[{min(xs):.2f}..{max(xs):.2f}] (w={max(xs)-min(xs):.2f}m), y=[{min(zs):.2f}..{max(zs):.2f}] (h={max(zs)-min(zs):.2f}m)")

    mobj = bpy.data.objects.new(f"mesh_{text[:4]}", me)
    bpy.context.collection.objects.link(mobj)
    mesh_objs.append(mobj)


# Proportions matched to refs/24.jpg & extra/09.jpg:
# Panel frame: 13.6 m wide × 3.40 m tall (x = -6.80 .. +6.80)
# Left vertical Chinese: "連 / 卡 / 佛" at x = -4.95 m (each 0.68 m tall, zero overlap!)
# Center italic script: "Lane Crawford" centered at x = +0.98 m, height 1.08 m, spans x ≈ -3.8..+6.0 m
for idx, ch in enumerate(["佛", "卡", "連"]):
    add_3d_text(ch, zh_font, target_h=0.68, x_center=-4.95, y_center=-0.92 + idx * 0.92, z_face=0.02, extrude=0.075, space_char=1.0, res_u=1, bevel=0.008)

add_3d_text("Lane Crawford", en_font, target_h=1.08, x_center=0.98, y_center=-0.04, z_face=0.02, extrude=0.085, space_char=0.96, res_u=1, bevel=0.012, shear=0.22)

bm = bmesh.new()


def pt(x, y, z):
    return (x, -z, y)


def add_box(x0, y0, z0, w, h, d):
    hw, hh, hd = w / 2.0, h / 2.0, d / 2.0
    vs = [
        bm.verts.new(pt(x0 - hw, y0 - hh, z0 - hd)),
        bm.verts.new(pt(x0 + hw, y0 - hh, z0 - hd)),
        bm.verts.new(pt(x0 + hw, y0 + hh, z0 - hd)),
        bm.verts.new(pt(x0 - hw, y0 + hh, z0 - hd)),
        bm.verts.new(pt(x0 - hw, y0 - hh, z0 + hd)),
        bm.verts.new(pt(x0 + hw, y0 - hh, z0 + hd)),
        bm.verts.new(pt(x0 + hw, y0 + hh, z0 + hd)),
        bm.verts.new(pt(x0 - hw, y0 + hh, z0 + hd)),
    ]
    for f in (
        (0, 3, 2, 1), (4, 5, 6, 7),
        (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7),
    ):
        bm.faces.new([vs[i] for i in f])


FW, FH = 13.60, 3.40
add_box(0.0,  FH / 2.0, 0.04, FW + 0.14, 0.09, 0.10)
add_box(0.0, -FH / 2.0, 0.04, FW + 0.14, 0.09, 0.10)
add_box(-FW / 2.0, 0.0, 0.04, 0.09, FH, 0.10)
add_box( FW / 2.0, 0.0, 0.04, 0.09, FH, 0.10)

for mobj in mesh_objs:
    bm.from_mesh(mobj.data)
    bpy.data.objects.remove(mobj, do_unlink=True)

bmesh.ops.remove_doubles(bm, verts=list(bm.verts), dist=1e-4)
bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))

final_mesh = bpy.data.meshes.new("TimesSquareLaneCrawfordSign")
bm.to_mesh(final_mesh)
bm.free()

obj = bpy.data.objects.new("TimesSquareLaneCrawfordSign", final_mesh)
bpy.context.collection.objects.link(obj)
es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
es.use_edge_angle = True
es.split_angle = 0.58

deps = bpy.context.evaluated_depsgraph_get()
eval_obj = obj.evaluated_get(deps)
out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    eval_obj.data,
    "tsLaneCrawfordSign",
    out_path,
    "Times Square 3D Lane Crawford signage. Generated from studio/tools/times-square/lane_crawford_sign.py",
)
