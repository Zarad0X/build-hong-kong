"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/times-square/lane_crawford_sign.py -- src/landmarks/times-square/close/lane-crawford-sign.js
Times Square (時代廣場) sleek 3D Mirror-Silver Flagship Signage "連卡佛 Lane Crawford" mounted directly on
the warm rose-beige granite fascia beneath the Giant Outdoor LED Screen (refs/04.jpg, 07.jpg, 10.jpg).
Features slim vertical "連 / 卡 / 佛" on the left, slender calligraphic italic "Lane Crawford" across center,
and razor-thin inset silver perimeter trim lines (0.032 m fine molding, zero chunky gold boxes!).
Local Three.js coords: origin at fascia center (width 14.2 m, height 3.55 m); projects outward along +Z.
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


def add_3d_text(text, font, target_h, x_center, y_center, z_face, extrude, space_char=1.0, res_u=1, bevel=0.006, shear=0.0, sx=1.0):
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
    obj.scale = (sx, 1.0, 1.0)
    obj.location = (x_center, -(z_face + extrude), y_center)
    bpy.context.view_layer.update()

    deps = bpy.context.evaluated_depsgraph_get()
    me = bpy.data.meshes.new_from_object(obj.evaluated_get(deps))
    me.transform(obj.matrix_world)
    bpy.data.objects.remove(obj, do_unlink=True)
    bpy.data.curves.remove(curve, do_unlink=True)

    mobj = bpy.data.objects.new(f"mesh_{text[:4]}", me)
    bpy.context.collection.objects.link(mobj)
    mesh_objs.append(mobj)


# Sleek mirror-silver proportions cleanly inset inside the 13.4 × 4.15 m granite fascia (04/07/10.jpg!)
for idx, ch in enumerate(["佛", "卡", "連"]):
    add_3d_text(ch, zh_font, target_h=0.62, x_center=-4.55, y_center=-0.88 + idx * 0.88, z_face=0.025, extrude=0.055, space_char=1.0, res_u=1, bevel=0.005)

add_3d_text("Lane Crawford", en_font, target_h=1.16, x_center=0.82, y_center=-0.02, z_face=0.025, extrude=0.060, space_char=0.94, res_u=1, bevel=0.006, shear=0.28, sx=0.86)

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


# Razor-thin inset silver perimeter trim molding cleanly inside fascia edges (ZERO protrusion or coplanar speckles!)
FW, FH = 12.60, 3.36
add_box(0.0,  FH / 2.0, 0.042, FW + 0.032, 0.032, 0.036)
add_box(0.0, -FH / 2.0, 0.042, FW + 0.032, 0.032, 0.036)
add_box(-FW / 2.0, 0.0, 0.042, 0.032, FH, 0.036)
add_box( FW / 2.0, 0.0, 0.042, 0.032, FH, 0.036)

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
    "Times Square slim 3D mirror-silver Lane Crawford signage. Generated from studio/tools/times-square/lane_crawford_sign.py",
)
