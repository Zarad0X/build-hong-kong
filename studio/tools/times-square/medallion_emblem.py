"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/times-square/medallion_emblem.py -- src/landmarks/times-square/close/medallion-emblem.js
Times Square (時代廣場) iconic 3D Sculpted Bronze-Gold Square Clock Emblem mounted inside the circular stone medallion
(extra/01.jpg, curated/02.jpg, 18.jpg): outer square frame (2.96 m × 2.96 m), inner square clock frame (1.26 m × 1.26 m),
3D sculpted bronze clock hands at 10:10, and bold 3D extruded relief lettering "TIMES" / "SQUARE" wrapping the perimeter!
Local Three.js coords match medallion.py: seated at z = 0.64 .. 0.88 m projecting outward along +Z.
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

en_font = bpy.data.fonts.load(str(font_path("liberation-serif-bold")))
mesh_objs = []


def add_relief_char(ch, x, y, z_face, size, rot_z_deg=0.0, extrude=0.09):
    curve = bpy.data.curves.new(name=f"em_{ch}", type="FONT")
    curve.body = ch
    curve.font = en_font
    curve.size = size
    curve.align_x = "CENTER"
    curve.align_y = "CENTER"
    curve.extrude = extrude
    curve.bevel_depth = 0.012
    curve.bevel_resolution = 0
    curve.resolution_u = 1

    obj = bpy.data.objects.new(curve.name, curve)
    bpy.context.collection.objects.link(obj)
    # Stand vertical facing +Z_Three (-Y_Blender), then spin around facing axis
    obj.rotation_euler = (pi / 2.0, rot_z_deg * pi / 180.0, 0.0)
    obj.location = (x, -(z_face + extrude), y)
    bpy.context.view_layer.update()

    deps = bpy.context.evaluated_depsgraph_get()
    me = bpy.data.meshes.new_from_object(obj.evaluated_get(deps))
    me.transform(obj.matrix_world)
    bpy.data.objects.remove(obj, do_unlink=True)
    bpy.data.curves.remove(curve, do_unlink=True)

    mobj = bpy.data.objects.new(f"m_{ch}", me)
    bpy.context.collection.objects.link(mobj)
    mesh_objs.append(mobj)


bm = bmesh.new()


def pt(x, y, z):
    return (x, -z, y)


def add_box(x0, y0, z0, w, h, d, rz=0.0):
    hw, hh, hd = w / 2.0, h / 2.0, d / 2.0
    ca, sa = cos(rz), sin(rz)
    corners = [
        (-hw, -hh, -hd), (hw, -hh, -hd), (hw, hh, -hd), (-hw, hh, -hd),
        (-hw, -hh, hd), (hw, -hh, hd), (hw, hh, hd), (-hw, hh, hd),
    ]
    vs = []
    for lx, ly, lz in corners:
        rx = lx * ca - ly * sa
        ry = lx * sa + ly * ca
        vs.append(bm.verts.new(pt(x0 + rx, y0 + ry, z0 + lz)))
    for f in (
        (0, 3, 2, 1), (4, 5, 6, 7),
        (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7),
    ):
        bm.faces.new([vs[i] for i in f])


Z0 = 0.65
Z_MID = 0.77
D_BAR = 0.22

# Outer square bronze border frame (2.96 m × 2.96 m, bar thickness 0.16 m)
S_OUT = 1.48
add_box(0.0, S_OUT - 0.08, Z_MID, S_OUT * 2.0, 0.16, D_BAR)
add_box(0.0, -S_OUT + 0.08, Z_MID, S_OUT * 2.0, 0.16, D_BAR)
add_box(-S_OUT + 0.08, 0.0, Z_MID, 0.16, S_OUT * 2.0 - 0.32, D_BAR)
add_box(S_OUT - 0.08, 0.0, Z_MID, 0.16, S_OUT * 2.0 - 0.32, D_BAR)

# Inner square clock dial frame (1.28 m × 1.28 m, bar thickness 0.12 m)
S_IN = 0.64
add_box(0.0, S_IN - 0.06, Z_MID, S_IN * 2.0, 0.12, D_BAR)
add_box(0.0, -S_IN + 0.06, Z_MID, S_IN * 2.0, 0.12, D_BAR)
add_box(-S_IN + 0.06, 0.0, Z_MID, 0.12, S_IN * 2.0 - 0.24, D_BAR)
add_box(S_IN - 0.06, 0.0, Z_MID, 0.12, S_IN * 2.0 - 0.24, D_BAR)

# Central bronze clock hub & 3D stylized hands at ~10:10 (matching extra/01.jpg!)
add_box(0.0, 0.0, Z_MID + 0.02, 0.14, 0.14, 0.16, rz=pi / 4.0)
# Hour hand pointing up-left (~10 o'clock = +150 deg from +X)
add_box(-0.18, 0.12, Z_MID + 0.02, 0.44, 0.09, 0.10, rz=-0.56)
# Minute hand pointing up-right (~2 o'clock = +30 deg from +X)
add_box(0.22, 0.15, Z_MID + 0.02, 0.54, 0.08, 0.10, rz=0.58)

# Sculpted 3D relief letters wrapping the 4 sides around the square clock dial (exact iconic Times Square logo layout!)
# Top: T I M E  |  Right: S  |  Left: S  |  Bottom: Q U A R E (with playful radial slant like extra/01.jpg!)
top_letters = [("T", -0.96, 1.02, -12), ("I", -0.42, 1.02, -4), ("M", 0.20, 1.02, 4), ("E", 0.92, 1.02, 12)]
bot_letters = [("Q", -0.96, -1.00, 10), ("U", -0.42, -1.00, 4), ("A", 0.12, -1.00, -2), ("R", 0.62, -1.00, -8), ("E", 1.08, -1.00, -14)]
side_letters = [("S", -1.02, 0.02, 8), ("S", 1.02, 0.06, -8)]

for ch, lx, ly, rot in top_letters + bot_letters + side_letters:
    add_relief_char(ch, lx, ly, Z0 + 0.04, size=0.72, rot_z_deg=rot, extrude=0.09)

for mobj in mesh_objs:
    bm.from_mesh(mobj.data)
    bpy.data.objects.remove(mobj, do_unlink=True)

bmesh.ops.remove_doubles(bm, verts=list(bm.verts), dist=1e-4)
bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))

final_mesh = bpy.data.meshes.new("TimesSquareMedallionEmblem")
bm.to_mesh(final_mesh)
bm.free()

obj = bpy.data.objects.new("TimesSquareMedallionEmblem", final_mesh)
bpy.context.collection.objects.link(obj)
es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
es.use_edge_angle = True
es.split_angle = 0.58

deps = bpy.context.evaluated_depsgraph_get()
eval_obj = obj.evaluated_get(deps)
out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    eval_obj.data,
    "tsMedallionEmblem",
    out_path,
    "Times Square 3D bronze clock emblem. Generated from studio/tools/times-square/medallion_emblem.py",
)
