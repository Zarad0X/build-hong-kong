"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/monster-bldg/east_pavilion_sign.py -- src/landmarks/monster-bldg/close/east-pavilion-sign.js
Sculpted curved 3D extruded calligraphy signage "東匯坊 / EAST PAVILION" wrapped onto the cylindrical
northeast corner podium of Yick Fat Building (King's Road x Yau Man Street, Quarry Bay).
Verified in HK QB Quarry Bay King's Road April 2020 SSG 24.jpg & Yick Cheong and Yick Fat Building 2022 07 part1.jpg.
Local coords: origin at center of curvature of corner podium at sign baseline height (y=0),
facing outward radially around +Z (radius R = 7.42 m, arc span ~-30 deg..+30 deg).
"""
import sys

sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy
import bmesh

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from export_mesh import write_mesh
from fonts import font_path

bpy.ops.wm.read_factory_settings(use_empty=True)

zh_font = bpy.data.fonts.load(str(font_path("lxgw-wenkai-medium")))
en_font = bpy.data.fonts.load(str(font_path("liberation-serif-bold")))

RADIUS = 7.42
mesh_objs = []


def add_curved_text(text, font, size, y_base, extrude, space_char=1.05, res_u=2, offset=0.016, bevel_d=0.012):
    """Build 3D beveled text in flat (u, y, d), then cylindrically bend onto corner cylinder of radius RADIUS."""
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
    # Stand text upright facing -Y_Blender (= +Z_Three)
    obj.rotation_euler = (pi / 2.0, 0.0, 0.0)
    obj.location = (0.0, -extrude, y_base)
    bpy.context.view_layer.update()

    deps = bpy.context.evaluated_depsgraph_get()
    eval_obj = obj.evaluated_get(deps)
    me = bpy.data.meshes.new_from_object(eval_obj)
    me.transform(obj.matrix_world)
    bpy.data.objects.remove(obj, do_unlink=True)
    bpy.data.curves.remove(curve, do_unlink=True)

    # Cylindrically wrap Blender coords (u = v.x, d = -v.y, y = v.z) onto cylinder centered at (0, 0) of radius RADIUS
    # Export maps Blender (x, y, z) -> Three (x, z, -y), so outward +Z_Three is -Y_Blender:
    #   theta = u / RADIUS
    #   x_new = (RADIUS + d) * sin(theta)
    #   z_three = (RADIUS + d) * cos(theta)   => y_blender = -(RADIUS + d) * cos(theta)
    for v in me.vertices:
        u = v.co.x
        d = -v.co.y
        y = v.co.z
        theta = u / RADIUS
        r = RADIUS + d
        v.co.x = r * sin(theta)
        v.co.y = -r * cos(theta)
        v.co.z = y

    mobj = bpy.data.objects.new(f"mesh_{text[:4]}", me)
    bpy.context.collection.objects.link(mobj)
    mesh_objs.append(mobj)


# Bold 3D red calligraphy "東匯坊" (~2.02 m tall, spanning ~6.13 m around the curved corner)
# + "EAST PAVILION" capitals directly underneath (~0.33 m tall)
add_curved_text("東匯坊", zh_font, size=2.95, y_base=0.49, extrude=0.085, space_char=0.98, res_u=1, offset=0.016, bevel_d=0.015)
add_curved_text("EAST PAVILION", en_font, size=0.58, y_base=0.08, extrude=0.055, space_char=1.08, res_u=1, offset=0.008, bevel_d=0.008)

bm = bmesh.new()
for mobj in mesh_objs:
    bm.from_mesh(mobj.data)
    bpy.data.objects.remove(mobj, do_unlink=True)

# Subtle mounting standoff pins behind the lettering along the arc
for ang_deg in (-22, -11, 0, 11, 22):
    ang = ang_deg * pi / 180.0
    for py in (0.32, 1.55, 2.35):
        r0, r1 = RADIUS - 0.04, RADIUS + 0.05
        # Small rectangular standoff pin along radial direction
        sa, ca = sin(ang), cos(ang)
        tx, ty = ca * 0.03, sa * 0.03
        pts = [
            (r0 * sa - tx, -(r0 * ca + ty), py - 0.03),
            (r0 * sa + tx, -(r0 * ca - ty), py - 0.03),
            (r0 * sa + tx, -(r0 * ca - ty), py + 0.03),
            (r0 * sa - tx, -(r0 * ca + ty), py + 0.03),
            (r1 * sa - tx, -(r1 * ca + ty), py - 0.03),
            (r1 * sa + tx, -(r1 * ca - ty), py - 0.03),
            (r1 * sa + tx, -(r1 * ca - ty), py + 0.03),
            (r1 * sa - tx, -(r1 * ca + ty), py + 0.03),
        ]
        vs = [bm.verts.new(p) for p in pts]
        for f in ((0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)):
            bm.faces.new([vs[i] for i in f])

bmesh.ops.remove_doubles(bm, verts=list(bm.verts), dist=1e-4)
bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))

final_mesh = bpy.data.meshes.new("MonsterEastPavilionSign")
bm.to_mesh(final_mesh)
bm.free()

obj = bpy.data.objects.new("MonsterEastPavilionSign", final_mesh)
bpy.context.collection.objects.link(obj)
es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
es.use_edge_angle = True
es.split_angle = 0.58

deps = bpy.context.evaluated_depsgraph_get()
eval_obj = obj.evaluated_get(deps)
out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    eval_obj.data,
    "mbEastPavilionSign",
    out_path,
    "Monster Building. Generated from studio/tools/monster-bldg/east_pavilion_sign.py",
)
