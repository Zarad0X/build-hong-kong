"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/times-square/facade_sign.py -- src/landmarks/times-square/close/facade-sign.js
Times Square (時代廣場) iconic giant 3D Extruded Beveled Metallic Facade Signage mounted on Tower One's
NE chamfered granite corner facing Russell Street / Matheson Street (curated/01.jpg, 07.jpg, 11.jpg, extra/10.jpg):
  - Vertical bold Songti/Mingti Chinese "時 / 代 / 廣 / 場" (~18.0 m tall stack)
  - Horizontal bold Roman serif "TIMES SQUARE" directly below (~13.0 m wide)
Local Three.js coords: origin at center of horizontal "TIMES SQUARE" baseline (y=0, z=0 at granite facade);
letters project outward along +Z (depth 0.42 m with bevelled metallic fronts).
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


def add_3d_text(text, font, target_h, x_center, y_center, z_face, extrude, space_char=1.06, res_u=1, bevel=0.025):
    """Measure flat glyph height cleanly (zero bevel/extrude), then scale to exact target_h in metres."""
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

    # Set exact final size FIRST, then extrude & subtle bevel (prevents bevel collapse on .ttc glyphs!)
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


# Proportions matched to curated/01.jpg, 07.jpg, 11.jpg & extra/10.jpg:
# Tower One NE chamfered flat granite face width = 16.34 m!
#   - Horizontal "TIMES SQUARE": width ~14.2 m, height ~1.48 m centered at y = 0.90 m
#   - Vertical "時 / 代 / 廣 / 場": 4 bold Songti characters, each 3.15 m tall, pitch 4.35 m (y = 5.4..18.5 m)
add_3d_text("TIMES SQUARE", en_font, target_h=1.48, x_center=0.0, y_center=0.90, z_face=0.02, extrude=0.20, space_char=1.03, res_u=1, bevel=0.022)

for idx, ch in enumerate(["場", "廣", "代", "時"]):
    add_3d_text(ch, zh_font, target_h=3.15, x_center=0.0, y_center=5.40 + idx * 4.35, z_face=0.02, extrude=0.22, space_char=1.0, res_u=1, bevel=0.025)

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
    "Times Square 3D facade lettering. Generated from studio/tools/times-square/facade_sign.py",
)
