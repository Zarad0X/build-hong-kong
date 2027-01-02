"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/times-square/facade_sign.py -- src/landmarks/times-square/close/facade-sign.js
Times Square (時代廣場) restrained 3D Dark-Bronze Metallic Facade Signage mounted tightly inside Tower One's
NE chamfered granite face overlooking Russell Street / Matheson Street (refs/01.jpg, 03.jpg, 15.jpg):
  - Vertical Songti/Mingti Chinese "時 / 代 / 廣 / 場" (each 2.80 m tall, slim 0.11 m extrude)
  - Horizontal Roman serif "TIMES SQUARE" directly below (~11.6 m wide — cleanly inset inside the 16.34 m stone face!)
Local Three.js coords: origin at center of horizontal "TIMES SQUARE" baseline (y=0, z=0 at granite facade).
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


def add_3d_text(text, font, target_h, x_center, y_center, z_face, extrude, space_char=1.02, res_u=1, bevel=0.012, sx=1.0):
    curve = bpy.data.curves.new(name=f"txt_{text[:4]}", type="FONT")
    curve.body = text
    curve.font = font
    curve.size = 1.0
    curve.space_character = space_char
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


# Tightly proportioned well inside the 16.34 m NE granite face (01.jpg & 03.jpg — ZERO edge overhang!):
add_3d_text("TIMES SQUARE", en_font, target_h=1.22, x_center=0.0, y_center=0.80, z_face=0.015, extrude=0.10, space_char=1.01, res_u=1, bevel=0.012, sx=0.92)

for idx, ch in enumerate(["場", "廣", "代", "時"]):
    add_3d_text(ch, zh_font, target_h=2.78, x_center=0.0, y_center=4.85 + idx * 3.95, z_face=0.015, extrude=0.11, space_char=1.0, res_u=1, bevel=0.014)

bm = bmesh.new()
for mobj in mesh_objs:
    bm.from_mesh(mobj.data)
    bpy.data.objects.remove(mobj, do_unlink=True)

bmesh.ops.remove_doubles(bm, verts=list(bm.verts), dist=1e-4)
bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))

final_mesh = bpy.data.meshes.new("TimesSquareFacadeSign")
bm.to_mesh(final_mesh)
bm.free()

obj = bpy.data.objects.new("TimesSquareFacadeSign", final_mesh)
bpy.context.collection.objects.link(obj)
es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
es.use_edge_angle = True
es.split_angle = 0.58

deps = bpy.context.evaluated_depsgraph_get()
eval_obj = obj.evaluated_get(deps)
out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    eval_obj.data,
    "tsFacadeSign",
    out_path,
    "Times Square restrained 3D bronze facade lettering. Generated from studio/tools/times-square/facade_sign.py",
)
