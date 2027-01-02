"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/times-square/nw_sign.py -- src/landmarks/times-square/close/nw-sign.js
Times Square (時代廣場) NW Corner Chamfer Vertical 3D Metallic "時 / 代 / 廣 / 場" Signage
mounted directly on the banded granite facade above Tiffany & Co. (refs/05.jpg, 2026-05-02).
Local Three.js coords: centered at (0, 0, 0), height ~14.5 m; projects outward along +Z.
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
mesh_objs = []


def add_char(ch, y_center, target_h=2.70, extrude=0.14, bevel=0.014):
    curve = bpy.data.curves.new(name=f"nw_{ch}", type="FONT")
    curve.body = ch
    curve.font = zh_font
    curve.size = 1.0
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
    obj.location = (0.0, -(0.02 + extrude), y_center)
    bpy.context.view_layer.update()

    deps = bpy.context.evaluated_depsgraph_get()
    me = bpy.data.meshes.new_from_object(obj.evaluated_get(deps))
    me.transform(obj.matrix_world)
    bpy.data.objects.remove(obj, do_unlink=True)
    bpy.data.curves.remove(curve, do_unlink=True)

    mobj = bpy.data.objects.new(f"mesh_{ch}", me)
    bpy.context.collection.objects.link(mobj)
    mesh_objs.append(mobj)


for idx, ch in enumerate(["場", "廣", "代", "時"]):
    add_char(ch, y_center=-5.40 + idx * 3.60)

bm = bmesh.new()
for mobj in mesh_objs:
    bm.from_mesh(mobj.data)
    bpy.data.objects.remove(mobj, do_unlink=True)

bmesh.ops.remove_doubles(bm, verts=list(bm.verts), dist=1e-4)
bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))

final_mesh = bpy.data.meshes.new("TimesSquareNwSign")
bm.to_mesh(final_mesh)
bm.free()

obj = bpy.data.objects.new("TimesSquareNwSign", final_mesh)
bpy.context.collection.objects.link(obj)
es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
es.use_edge_angle = True
es.split_angle = 0.58

deps = bpy.context.evaluated_depsgraph_get()
eval_obj = obj.evaluated_get(deps)
out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    eval_obj.data,
    "tsNwSign",
    out_path,
    "Times Square NW chamfer 3D metallic vertical 時代廣場 signage. Generated from studio/tools/times-square/nw_sign.py",
)
