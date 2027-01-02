"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/times-square/tiffany_sign.py -- src/landmarks/times-square/close/tiffany-sign.js
Times Square (時代廣場) NW Corner Flagship 3D Mirror-Silver "TIFFANY & CO." Serif Signage
mounted on all three faces of the glossy ribbed seafoam-turquoise glass wrap (refs/05.jpg, 2026-05-02).
Uses classic Tiffany small-caps serif proportions (tall T and C, refined small-caps IFFANY & O.).
Local Three.js coords: centered at (0, 0, 0), width ~9.2 m, height ~1.22 m; projects outward along +Z.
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

en_font = bpy.data.fonts.load(str(font_path("liberation-serif-bold")))
mesh_objs = []


def add_run(text, target_h, x_left, y_base, z_face=0.02, extrude=0.075, space_char=1.08, sx=0.92):
    curve = bpy.data.curves.new(name=f"tif_{text[:3]}", type="FONT")
    curve.body = text
    curve.font = en_font
    curve.size = 1.0
    curve.space_character = space_char
    curve.align_x = "LEFT"
    curve.align_y = "BOTTOM"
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
    curve.bevel_depth = 0.008
    curve.bevel_resolution = 0
    obj.rotation_euler = (pi / 2.0, 0.0, 0.0)
    obj.scale = (sx, 1.0, 1.0)
    obj.location = (x_left, -(z_face + extrude), y_base)
    bpy.context.view_layer.update()

    deps = bpy.context.evaluated_depsgraph_get()
    me = bpy.data.meshes.new_from_object(obj.evaluated_get(deps))
    me.transform(obj.matrix_world)
    bpy.data.objects.remove(obj, do_unlink=True)
    bpy.data.curves.remove(curve, do_unlink=True)

    xs = [v.co.x for v in me.vertices]
    mobj = bpy.data.objects.new(f"mesh_{text[:3]}", me)
    bpy.context.collection.objects.link(mobj)
    mesh_objs.append(mobj)
    return max(xs) if xs else x_left


# Lay out "TIFFANY & CO." in classic tall-cap + small-caps rhythm verbatim from 05.jpg, then center on X=0!
x = 0.0
x = add_run("T",      1.18, x,        -0.52, space_char=1.00, sx=0.92) + 0.04
x = add_run("IFFANY", 0.88, x,        -0.52, space_char=1.08, sx=0.90) + 0.34
x = add_run("&",      0.94, x,        -0.52, space_char=1.00, sx=0.92) + 0.34
x = add_run("C",      1.14, x,        -0.52, space_char=1.00, sx=0.92) + 0.05
x = add_run("O.",     0.86, x,        -0.52, space_char=1.04, sx=0.90)

bm = bmesh.new()
for mobj in mesh_objs:
    bm.from_mesh(mobj.data)
    bpy.data.objects.remove(mobj, do_unlink=True)

xs_all = [v.co.x for v in bm.verts]
cx = (min(xs_all) + max(xs_all)) * 0.5 if xs_all else 0.0
for v in bm.verts:
    v.co.x -= cx

bmesh.ops.remove_doubles(bm, verts=list(bm.verts), dist=1e-4)
bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))

final_mesh = bpy.data.meshes.new("TimesSquareTiffanySign")
bm.to_mesh(final_mesh)
bm.free()

obj = bpy.data.objects.new("TimesSquareTiffanySign", final_mesh)
bpy.context.collection.objects.link(obj)
es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
es.use_edge_angle = True
es.split_angle = 0.58

deps = bpy.context.evaluated_depsgraph_get()
eval_obj = obj.evaluated_get(deps)
out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    eval_obj.data,
    "tsTiffanySign",
    out_path,
    "Times Square NW corner 3D mirror-silver TIFFANY & CO. signage. Generated from studio/tools/times-square/tiffany_sign.py",
)
