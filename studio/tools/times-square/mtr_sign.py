"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/times-square/mtr_sign.py -- src/landmarks/times-square/close/mtr-sign.js
Times Square (時代廣場) MTR Causeway Bay Station Exit A 3D Brushed-Metal Pier Lettering:
"銅 鑼 灣 站" above "Causeway Bay Station" mounted directly proud of the coarse polished grey-brown granite
pier (refs/19.jpg, 2014-07-10).
Local Three.js coords: centered at (0, 0, 0), width ~2.30 m, height ~0.78 m; projects outward along +Z.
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


def add_3d_text(text, font, target_h, x_center, y_center, z_face=0.01, extrude=0.036, space_char=1.04, bevel=0.004, sx=1.0):
    curve = bpy.data.curves.new(name=f"mtr_{text[:3]}", type="FONT")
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

    mobj = bpy.data.objects.new(f"mesh_{text[:3]}", me)
    bpy.context.collection.objects.link(mobj)
    mesh_objs.append(mobj)


for idx, ch in enumerate(["銅", "鑼", "灣", "站"]):
    add_3d_text(ch, zh_font, target_h=0.36, x_center=-0.78 + idx * 0.52, y_center=0.18, extrude=0.036, bevel=0.004)

add_3d_text("Causeway Bay Station", en_font, target_h=0.19, x_center=0.0, y_center=-0.20, extrude=0.030, space_char=1.02, bevel=0.003, sx=0.92)

bm = bmesh.new()
for mobj in mesh_objs:
    bm.from_mesh(mobj.data)
    bpy.data.objects.remove(mobj, do_unlink=True)

bmesh.ops.remove_doubles(bm, verts=list(bm.verts), dist=1e-4)
bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))

final_mesh = bpy.data.meshes.new("TimesSquareMtrSign")
bm.to_mesh(final_mesh)
bm.free()

obj = bpy.data.objects.new("TimesSquareMtrSign", final_mesh)
bpy.context.collection.objects.link(obj)
es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
es.use_edge_angle = True
es.split_angle = 0.58

deps = bpy.context.evaluated_depsgraph_get()
eval_obj = obj.evaluated_get(deps)
out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    eval_obj.data,
    "tsMtrSign",
    out_path,
    "Times Square 3D brushed-metal MTR Causeway Bay Station Exit A lettering. Generated from studio/tools/times-square/mtr_sign.py",
)
