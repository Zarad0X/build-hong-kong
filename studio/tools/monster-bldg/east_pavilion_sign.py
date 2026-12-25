"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/monster-bldg/east_pavilion_sign.py -- src/landmarks/monster-bldg/close/east-pavilion-sign.js
Sculpted curved 3D extruded tall slender calligraphy signage "東匯坊 / EAST PAVILION" wrapped onto
the cylindrical northeast corner podium of Yick Fat Building (King's Road x Yau Man Street, Quarry Bay).
Verified in HK QB Quarry Bay King's Road April 2020 SSG 24.jpg & Yick Cheong and Yick Fat Building 2022 07 part1.jpg.
Local coords: origin at center of curvature of corner podium at sign baseline height (y=0),
facing outward radially around +Z (radius R = 7.42 m).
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
# Built-in deterministic Blender sans-serif Bfont for crisp condensed sans-serif "EAST PAVILION" (zero serifs!)
en_font = bpy.data.fonts.get("Bfont") or bpy.data.fonts.get("Bfont Regular")

RADIUS = 7.42
mesh_objs = []


def add_curved_text(
    text, font, size, y_base, extrude, u_offset=0.0, u_scale=1.0, y_scale=1.0,
    space_char=1.0, res_u=1, offset=0.010, bevel_d=0.008
):
    """Build 3D beveled text in flat (u, y, d), apply calligraphic proportions, then cylindrically wrap onto RADIUS."""
    curve = bpy.data.curves.new(name=f"txt_{text[:4]}", type="FONT")
    curve.body = text
    if font is not None:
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
    obj.location = (0.0, -extrude, 0.0)
    bpy.context.view_layer.update()

    deps = bpy.context.evaluated_depsgraph_get()
    eval_obj = obj.evaluated_get(deps)
    me = bpy.data.meshes.new_from_object(eval_obj)
    me.transform(obj.matrix_world)
    bpy.data.objects.remove(obj, do_unlink=True)
    bpy.data.curves.remove(curve, do_unlink=True)

    # Condense horizontally & elongate vertically, then cylindrically wrap onto RADIUS
    for v in me.vertices:
        u = v.co.x * u_scale + u_offset
        d = -v.co.y
        y = v.co.z * y_scale + y_base
        theta = u / RADIUS
        r = RADIUS + d
        v.co.x = r * sin(theta)
        v.co.y = -r * cos(theta)
        v.co.z = y

    mobj = bpy.data.objects.new(f"mesh_{text[:4]}", me)
    bpy.context.collection.objects.link(mobj)
    mesh_objs.append(mobj)


# Tall slender calligraphic "東 匯 坊" matching 06_kings_rd_2020.jpg & 09_yc_yf_2022_1.jpg!
# "東" slightly taller & sweeping on the left, "匯" compact centered, "坊" tall slender on the right
# Total arc span ~4.1 m (condensed horizontal proportions, deep 0.14 m 3D extrusion casting crisp shadows!)
add_curved_text("東", zh_font, size=2.30, y_base=0.50, extrude=0.095, u_offset=-1.34, u_scale=0.60, y_scale=1.24, res_u=1, offset=0.010, bevel_d=0.008)
add_curved_text("匯", zh_font, size=2.05, y_base=0.62, extrude=0.095, u_offset= 0.02, u_scale=0.62, y_scale=1.18, res_u=1, offset=0.010, bevel_d=0.008)
add_curved_text("坊", zh_font, size=2.22, y_base=0.56, extrude=0.095, u_offset= 1.32, u_scale=0.60, y_scale=1.22, res_u=1, offset=0.010, bevel_d=0.008)

# Tight condensed bold sans-serif "EAST PAVILION" neatly centered below "匯坊" (~2.3 m arc span!)
add_curved_text("EAST PAVILION", en_font, size=0.46, y_base=0.14, extrude=0.055, u_offset=0.22, u_scale=0.66, y_scale=1.08, space_char=0.96, res_u=1, offset=0.004, bevel_d=0.003)

bm = bmesh.new()
for mobj in mesh_objs:
    bm.from_mesh(mobj.data)
    bpy.data.objects.remove(mobj, do_unlink=True)

# Subtle concealed mounting standoff pins behind the lettering along the arc
for ang_deg in (-14, -5, 4, 13):
    ang = ang_deg * pi / 180.0
    for py in (0.30, 1.45, 2.25):
        r0, r1 = RADIUS - 0.03, RADIUS + 0.05
        sa, ca = sin(ang), cos(ang)
        tx, ty = ca * 0.025, sa * 0.025
        pts = [
            (r0 * sa - tx, -(r0 * ca + ty), py - 0.025),
            (r0 * sa + tx, -(r0 * ca - ty), py - 0.025),
            (r0 * sa + tx, -(r0 * ca - ty), py + 0.025),
            (r0 * sa - tx, -(r0 * ca + ty), py + 0.025),
            (r1 * sa - tx, -(r1 * ca + ty), py - 0.025),
            (r1 * sa + tx, -(r1 * ca - ty), py - 0.025),
            (r1 * sa + tx, -(r1 * ca - ty), py + 0.025),
            (r1 * sa - tx, -(r1 * ca + ty), py + 0.025),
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
