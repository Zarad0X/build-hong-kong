"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/central-library/entrance_signage.py -- src/landmarks/central-library/close/entrance-signage.js
Monumental 3D beveled bronze architectural calligraphy "香港中央圖書館" and serif uppercase
"HONG KONG CENTRAL LIBRARY" mounted on the 1/F front sandstone entrance fascia of Hong Kong Central Library.
Verified against File:Hong_Kong_Central_Library_13-04-2023.jpg, File:Hong_Kong_Central_Library2.jpg, and File:HK_CWB_Causeway_Road_HKCL_front_terrace_August_2018_SSG_02.jpg.
Local coords (Three.js metres): origin (0,0,0) at bottom-center of sign composition on front fascia plane z=0, projecting outward toward +Z_Three (-Y_Blender).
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

# Pinned open-licence fonts (see studio/tools/fonts.py); never a system path,
# so the rebuild is identical on every machine.
zh_font = bpy.data.fonts.load(str(font_path("lxgw-wenkai-medium")))
en_font = bpy.data.fonts.load(str(font_path("liberation-serif-bold")))

mesh_objs = []


def add_flat_text(text, font, size, y_base, extrude, space_char=1.10, res_u=1, offset=0.025, bevel_d=0.012):
    """Build 3D beveled architectural lettering standing upright facing +Z_Three (-Y_Blender)."""
    curve = bpy.data.curves.new(name=f"txt_{text[:4]}", type="FONT")
    curve.body = text
    curve.font = font
    curve.size = size
    curve.space_character = space_char
    curve.align_x = "CENTER"
    curve.align_y = "BOTTOM"
    curve.offset = offset
    curve.extrude = extrude
    curve.bevel_depth = bevel_d
    curve.bevel_resolution = 0
    curve.resolution_u = res_u

    obj = bpy.data.objects.new(curve.name, curve)
    bpy.context.collection.objects.link(obj)
    obj.rotation_euler = (pi / 2.0, 0.0, 0.0)
    # Stand proud of wall plane z=0 by 0.08 m (standoff gap for real drop shadows!)
    obj.location = (0.0, -(0.08 + extrude), y_base)
    bpy.context.view_layer.update()

    deps = bpy.context.evaluated_depsgraph_get()
    eval_obj = obj.evaluated_get(deps)
    me = bpy.data.meshes.new_from_object(eval_obj)
    me.transform(obj.matrix_world)
    bpy.data.objects.remove(obj, do_unlink=True)
    bpy.data.curves.remove(curve, do_unlink=True)

    mobj = bpy.data.objects.new(f"mesh_{text[:4]}", me)
    bpy.context.collection.objects.link(mobj)
    mesh_objs.append(mobj)


# Proportions verified from 19.jpg & 02.jpg on the ~17.4 m wide x 4.6 m tall front fascia:
# "香港中央圖書館" spans ~16.1 m wide, ~2.05 m tall (LXGW WenKai Medium calibrated to match original UKai bbox)
# "HONG KONG CENTRAL LIBRARY" spans ~10.4 m wide directly beneath (size 0.72 m)
add_flat_text("香港中央圖書館", zh_font, size=2.96, y_base=1.37, extrude=0.11, space_char=1.185, res_u=1, offset=0.006, bevel_d=0.012)
add_flat_text("HONG KONG CENTRAL LIBRARY", en_font, size=0.72, y_base=0.52, extrude=0.065, space_char=1.16, res_u=1, offset=0.008, bevel_d=0.008)

bm = bmesh.new()
for mobj in mesh_objs:
    bm.from_mesh(mobj.data)
    bpy.data.objects.remove(mobj, do_unlink=True)

# Subtle mounting standoff pins connecting back of raised lettering to sandstone fascia (z_three = -0.02..+0.09 m)
for sx in (-6.4, -4.3, -2.2, 0.0, 2.2, 4.3, 6.4):
    for sy in (0.78, 2.45):
        pts = [
            (sx - 0.03, -0.10, sy - 0.03), (sx + 0.03, -0.10, sy - 0.03),
            (sx + 0.03, 0.02, sy - 0.03), (sx - 0.03, 0.02, sy - 0.03),
            (sx - 0.03, -0.10, sy + 0.03), (sx + 0.03, -0.10, sy + 0.03),
            (sx + 0.03, 0.02, sy + 0.03), (sx - 0.03, 0.02, sy + 0.03),
        ]
        vs = [bm.verts.new(p) for p in pts]
        for f in ((0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)):
            bm.faces.new([vs[i] for i in f])

bmesh.ops.remove_doubles(bm, verts=list(bm.verts), dist=1e-4)
bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))

final_mesh = bpy.data.meshes.new("CLEntranceSignage")
bm.to_mesh(final_mesh)
bm.free()

obj = bpy.data.objects.new("CLEntranceSignage", final_mesh)
bpy.context.collection.objects.link(obj)
es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
es.use_edge_angle = True
es.split_angle = 0.58

deps = bpy.context.evaluated_depsgraph_get()
eval_obj = obj.evaluated_get(deps)
out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    eval_obj.data,
    "clEntranceSignage",
    out_path,
    "Hong Kong Central Library 3D bronze entrance signage. Generated from studio/tools/central-library/entrance_signage.py",
)
