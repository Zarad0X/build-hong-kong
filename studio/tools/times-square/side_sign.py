"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/times-square/side_sign.py -- src/landmarks/times-square/close/side-sign.js
Times Square (時代廣場) 3D Sculpted Metallic 3-Line Signage "TIMES / SQUARE / 時代廣場"
used on Matheson Street covered side entrance (polished dark-grey granite fascia, 3D mirror chrome, refs/17.jpg)
and on Tower Two SW chamfer & lower-left stepped corner (3D dark bronze metal, refs/18.jpg).
Local Three.js coords: centered at (0, 0, 0), width ~7.8 m, height ~4.0 m; projects outward along +Z.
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


def add_3d_line(text, font, target_h, x_center, y_center, z_face=0.015, extrude=0.11, space_char=1.18, bevel=0.012, sx=1.0):
    curve = bpy.data.curves.new(name=f"sd_{text[:4]}", type="FONT")
    curve.body = text
    curve.font = font
    curve.size = 1.0
    curve.space_character = space_char
    curve.align_x = "CENTER"
    curve.align_y = "CENTER"
    curve.extrude = 0.0
    curve.bevel_depth = 0.0
    curve.resolution_u = 1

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


# Exact proportions from 17.jpg (Matheson St chrome sign) & 18.jpg (Tower Two SW bronze signs):
add_3d_line("TIMES",   en_font, target_h=0.96, x_center=0.0, y_center= 1.28, space_char=1.22, sx=1.02)
add_3d_line("SQUARE",  en_font, target_h=0.96, x_center=0.0, y_center= 0.02, space_char=1.14, sx=1.02)
for idx, ch in enumerate(["時", "代", "廣", "場"]):
    add_3d_line(ch, zh_font, target_h=0.94, x_center=-2.55 + idx * 1.70, y_center=-1.28, space_char=1.0, bevel=0.012)

bm = bmesh.new()
for mobj in mesh_objs:
    bm.from_mesh(mobj.data)
    bpy.data.objects.remove(mobj, do_unlink=True)

bmesh.ops.remove_doubles(bm, verts=list(bm.verts), dist=1e-4)
bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))

final_mesh = bpy.data.meshes.new("TimesSquareSideSign")
bm.to_mesh(final_mesh)
bm.free()

obj = bpy.data.objects.new("TimesSquareSideSign", final_mesh)
bpy.context.collection.objects.link(obj)
es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
es.use_edge_angle = True
es.split_angle = 0.58

deps = bpy.context.evaluated_depsgraph_get()
eval_obj = obj.evaluated_get(deps)
out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    eval_obj.data,
    "tsSideSign",
    out_path,
    "Times Square 3D metallic TIMES / SQUARE / 時代廣場 side & SW signage. Generated from studio/tools/times-square/side_sign.py",
)
