"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/times-square/medallion_emblem.py -- src/landmarks/times-square/close/medallion-emblem.js
Times Square (時代廣場) iconic Giant 3D Sculpted Antique Bronze-Gold Art Deco Square Clock Emblem mounted inside
the enlarged 7.72 m circular granite medallion (refs/04.jpg, 06.jpg, 07.jpg):
  - Deep multi-tiered stepped outer square bronze-gold relief frame (3.88 m × 3.88 m) with Art Deco corner bosses
  - Monumental, bold, deeply extruded 3D beveled Art Deco relief lettering reading "TIMES" (top) and "SQUARE" (bottom),
    filling the upper and lower quadrants tightly like the real bronze openwork casting (04.jpg, 07.jpg!)
  - Sculpted stepped Art Deco radial sunray relief fans & vertical fluted bronze pilasters on left/right flanks
  - Layered octagonal/square bronze clock bezel (1.58 m × 1.58 m) with 3D faceted hour indices & sculptural hands
Local Three.js coords match medallion.py: seated at z = 0.66 .. 1.04 m projecting outward along +Z.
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


def add_relief_char(ch, x, y, z_face, size, rot_z_deg=0.0, extrude=0.17, sx=1.0, sy=1.0):
    curve = bpy.data.curves.new(name=f"em_{ch}", type="FONT")
    curve.body = ch
    curve.font = en_font
    curve.size = size
    curve.align_x = "CENTER"
    curve.align_y = "CENTER"
    curve.extrude = extrude
    curve.bevel_depth = 0.024
    curve.bevel_resolution = 1
    curve.resolution_u = 2

    obj = bpy.data.objects.new(curve.name, curve)
    bpy.context.collection.objects.link(obj)
    obj.rotation_euler = (pi / 2.0, rot_z_deg * pi / 180.0, 0.0)
    obj.scale = (sx, sy, 1.0)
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


def add_frame(half_s, thick, z0, depth):
    zc = z0 + depth * 0.5
    add_box(0.0,  half_s - thick * 0.5, zc, half_s * 2.0, thick, depth)
    add_box(0.0, -half_s + thick * 0.5, zc, half_s * 2.0, thick, depth)
    add_box(-half_s + thick * 0.5, 0.0, zc, thick, half_s * 2.0 - thick * 2.0, depth)
    add_box( half_s - thick * 0.5, 0.0, zc, thick, half_s * 2.0 - thick * 2.0, depth)


Z0 = 0.66

# 1. Multi-tiered stepped Art Deco outer square bronze relief frame (3.88 m × 3.88 m)
add_frame(1.94, 0.16, Z0, 0.24)
add_frame(1.84, 0.11, Z0 + 0.14, 0.20)
# Corner Art Deco stepped square bosses anchoring the four corners
for sx in (-1.0, 1.0):
    for sy in (-1.0, 1.0):
        add_box(sx * 1.78, sy * 1.78, Z0 + 0.19, 0.32, 0.32, 0.30)
        add_box(sx * 1.78, sy * 1.78, Z0 + 0.28, 0.20, 0.20, 0.18, rz=pi / 4.0)

# 2. Stepped concentric square + octagonal Art Deco inner clock bezel (1.58 m × 1.58 m)
add_frame(0.82, 0.14, Z0, 0.28)
add_frame(0.73, 0.09, Z0 + 0.14, 0.22)
# Sculpted inner circular bronze dial ring inside the square bezel
segs = 28
r_in, r_out, z_ring0, z_ring1 = 0.58, 0.67, Z0 + 0.06, Z0 + 0.30
for i in range(segs):
    a0 = 2.0 * pi * i / segs
    a1 = 2.0 * pi * (i + 1) / segs
    c0, s0, c1, s1 = cos(a0), sin(a0), cos(a1), sin(a1)
    v = [
        bm.verts.new(pt(r_in * c0, r_in * s0, z_ring0)),
        bm.verts.new(pt(r_out * c0, r_out * s0, z_ring0)),
        bm.verts.new(pt(r_out * c1, r_out * s1, z_ring0)),
        bm.verts.new(pt(r_in * c1, r_in * s1, z_ring0)),
        bm.verts.new(pt(r_in * c0, r_in * s0, z_ring1)),
        bm.verts.new(pt(r_out * c0, r_out * s0, z_ring1)),
        bm.verts.new(pt(r_out * c1, r_out * s1, z_ring1)),
        bm.verts.new(pt(r_in * c1, r_in * s1, z_ring1)),
    ]
    for f in ((0, 3, 2, 1), (4, 5, 6, 7), (1, 2, 6, 5), (3, 0, 4, 7)):
        bm.faces.new([v[k] for k in f])

# 3. Sculpted Art Deco sunburst relief fans & stepped vertical bronze pilasters on left/right flanks (04/07.jpg!)
for s in (-1.0, 1.0):
    # Stepped vertical bronze pilaster ribs connecting top & bottom letter bands cleanly
    add_box(s * 1.12, 0.0, Z0 + 0.14, 0.14, 1.56, 0.24)
    add_box(s * 1.46, 0.0, Z0 + 0.16, 0.16, 1.46, 0.28)
    # Sculpted radial relief sunburst wedges radiating outward from central clock bezel
    for ang_deg, w_bar in ((-28, 0.15), (-14, 0.14), (0, 0.18), (14, 0.14), (28, 0.15)):
        ang = ang_deg * pi / 180.0
        cx = s * 1.30
        cy = sin(ang) * 0.65
        add_box(cx, cy, Z0 + 0.15, 0.96, w_bar, 0.24, rz=s * ang)
    # Diagonal Art Deco corner chevron rays bridging into upper & lower corners
    for sy in (-1.0, 1.0):
        add_box(s * 1.24, sy * 0.78, Z0 + 0.15, 0.88, 0.14, 0.24, rz=s * sy * 0.56)

# 4. Sculpted 3D bronze clock hub, faceted hour wedges & stylized Art Deco hands at 10:10
add_box(0.0, 0.0, Z0 + 0.24, 0.20, 0.20, 0.20, rz=pi / 4.0)
for ang_deg in range(0, 360, 30):
    a = ang_deg * pi / 180.0
    is_card = (ang_deg % 90 == 0)
    r0 = 0.46
    add_box(cos(a) * r0, sin(a) * r0, Z0 + 0.20, 0.15 if is_card else 0.09, 0.065 if is_card else 0.048, 0.14, rz=a)
add_box(-0.18, 0.13, Z0 + 0.26, 0.46, 0.11, 0.14, rz=-0.56)
add_box( 0.22, 0.17, Z0 + 0.26, 0.56, 0.095, 0.14, rz=0.58)

# 5. MONUMENTAL, BOLD, DEEPLY EXTRUDED 3D ART DECO "TIMES" (top) & "SQUARE" (bottom) RELIEF LETTERING!
#    Tightly fills the upper & lower relief quadrants just like 04.jpg, 06.jpg & 07.jpg!
top_letters = [
    ("T", -1.32, 1.28, -12, 1.18, 1.12),
    ("I", -0.70, 1.32,  -5, 1.16, 1.14),
    ("M", -0.02, 1.32,   0, 1.16, 1.12),
    ("E",  0.72, 1.30,   6, 1.16, 1.12),
    ("S",  1.34, 1.26,  12, 1.16, 1.12),
]
bot_letters = [
    ("S", -1.38, -1.26,  12, 1.06, 1.12),
    ("Q", -0.84, -1.30,   7, 1.06, 1.10),
    ("U", -0.27, -1.32,   2, 1.06, 1.12),
    ("A",  0.29, -1.32,  -2, 1.06, 1.12),
    ("R",  0.84, -1.30,  -7, 1.06, 1.12),
    ("E",  1.38, -1.26, -12, 1.06, 1.12),
]

for ch, lx, ly, rot, sz, sy in top_letters + bot_letters:
    add_relief_char(ch, lx, ly, Z0 + 0.03, size=sz, rot_z_deg=rot, extrude=0.17, sx=0.98, sy=sy)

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
    "Times Square monumental 3D antique bronze-gold Art Deco clock relief emblem. Generated from studio/tools/times-square/medallion_emblem.py",
)
