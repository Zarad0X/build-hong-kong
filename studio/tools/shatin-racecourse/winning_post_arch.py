"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/shatin-racecourse/winning_post_arch.py -- src/landmarks/shatin-racecourse/close/winning-post-arch.js

Sculpt the iconic arched yellow Sha Tin Racecourse Winning Post Arch & Finish Line Post
verified against Sha_Tin_Racecourse_Display_2014.jpg.
Updated in Round 2 (F19): sleeker taller arch curvature + central apex circular HKJC medallion disc
dividing the left/right bilingual lettering, plus inner pocket medallion & mirror target post.
"""
import sys
sys.dont_write_bytecode = True
import bpy
import bmesh
import math
from mathutils import Vector
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)

bm = bmesh.new()


def add_box(cx, cy, cz, sx, sy, sz):
    m = bmesh.ops.create_cube(bm, size=1.0)
    for v in m["verts"]:
        v.co.x = v.co.x * sx + cx
        v.co.y = v.co.y * sy + cy
        v.co.z = v.co.z * sz + cz


def add_cylinder(cx, cy, z0, z1, r0, r1=None, segs=12):
    if r1 is None:
        r1 = r0
    ring0 = [bm.verts.new(Vector((cx + r0 * math.cos(2 * math.pi * i / segs), cy + r0 * math.sin(2 * math.pi * i / segs), z0))) for i in range(segs)]
    ring1 = [bm.verts.new(Vector((cx + r1 * math.cos(2 * math.pi * i / segs), cy + r1 * math.sin(2 * math.pi * i / segs), z1))) for i in range(segs)]
    for i in range(segs):
        j = (i + 1) % segs
        bm.faces.new((ring0[i], ring0[j], ring1[j], ring1[i]))
    bm.faces.new(list(reversed(ring0)))
    bm.faces.new(ring1)


def add_disc(cx, cz, rad, hy, segs=24):
    r_front, r_back = [], []
    for i in range(segs):
        a = 2.0 * math.pi * i / segs
        px = cx + rad * math.cos(a)
        pz = cz + rad * math.sin(a)
        r_front.append(bm.verts.new(Vector((px, +hy, pz))))
        r_back.append(bm.verts.new(Vector((px, -hy, pz))))
    for i in range(segs):
        j = (i + 1) % segs
        bm.faces.new((r_front[i], r_front[j], r_back[j], r_back[i]))
    bm.faces.new(r_front)
    bm.faces.new(list(reversed(r_back)))


# 1. Taller, more graceful semi-circular yellow arch band (Display_2014.jpg!)
SPRING_Z = 1.90
R_IN = 4.42
R_OUT = 5.46
HY_MAIN = 0.22
HY_FLANGE = 0.30
SEGS = 32


def build_arch_band(r0, r1, hy):
    rings_f, rings_b = [], []
    for i in range(SEGS + 1):
        ang = math.pi * (1.0 - i / SEGS)
        ca, sa = math.cos(ang), math.sin(ang)
        rings_f.append((bm.verts.new(Vector((r0 * ca, +hy, SPRING_Z + r0 * sa))),
                        bm.verts.new(Vector((r1 * ca, +hy, SPRING_Z + r1 * sa)))))
        rings_b.append((bm.verts.new(Vector((r0 * ca, -hy, SPRING_Z + r0 * sa))),
                        bm.verts.new(Vector((r1 * ca, -hy, SPRING_Z + r1 * sa)))))
    for i in range(SEGS):
        a0, a1 = rings_f[i]
        b0, b1 = rings_f[i + 1]
        c0, c1 = rings_b[i]
        d0, d1 = rings_b[i + 1]
        bm.faces.new((a0, a1, b1, b0))
        bm.faces.new((c1, c0, d0, d1))
        bm.faces.new((a1, c1, d1, b1))
        bm.faces.new((c0, a0, b0, d0))
    bm.faces.new((rings_f[0][0], rings_b[0][0], rings_b[0][1], rings_f[0][1]))
    bm.faces.new((rings_f[-1][1], rings_b[-1][1], rings_b[-1][0], rings_f[-1][0]))


build_arch_band(R_IN, R_OUT, HY_MAIN)
build_arch_band(R_OUT - 0.12, R_OUT + 0.06, HY_FLANGE)
build_arch_band(R_IN - 0.06, R_IN + 0.12, HY_FLANGE)

# 2. Stepped plinth legs anchoring arch into floral bed
for sx in (-1.0, 1.0):
    cx = sx * 0.5 * (R_IN + R_OUT)
    add_box(cx, 0.0, 0.95, 1.14, 0.56, 1.90)
    add_box(cx, 0.0, 0.24, 1.46, 0.86, 0.48)

# 3. Central vertical Winning Post column (octagonal shaft + collar rings + top tie)
add_box(0.0, 0.0, 0.25, 0.92, 0.92, 0.50)
add_cylinder(0.0, 0.0, 0.50, 6.45, 0.20, 0.15, 8)
for zc in (1.50, 3.00, 4.50, 5.85):
    add_cylinder(0.0, 0.0, zc, zc + 0.14, 0.25, 0.25, 10)
add_box(0.0, 0.0, 6.20, 0.34, 0.36, 0.50)

# 4. Iconic TOP-APEX circular HKJC medallion disc mounted dead-center on the yellow arch crown (Display_2014.jpg!)
add_disc(0.0, SPRING_Z + 0.5 * (R_IN + R_OUT), 0.72, 0.33, 24)

# 5. Inner right-pocket circular HKJC medallion disc & bracket arm (Display_2014.jpg!)
add_disc(-1.50, 5.20, 0.96, 0.20, 24)
add_box(-0.72, 0.0, 5.20, 1.32, 0.18, 0.24)

# 6. Photo-finish mirror & sensor pedestals
add_box(1.30, -0.15, 0.85, 0.52, 0.44, 1.70)
add_box(-1.30, -0.15, 0.65, 0.44, 0.44, 1.30)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

mesh = bpy.data.meshes.new("ShatinWinningArch")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("ShatinWinningArch", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

bevel = obj.modifiers.new("ArchBevel", "BEVEL")
bevel.width = 0.025
bevel.segments = 1
bevel.angle_limit = math.radians(38.0)
bpy.ops.object.modifier_apply(modifier=bevel.name)

split = obj.modifiers.new("ArchSplit", "EDGE_SPLIT")
split.split_angle = math.radians(38.0)
bpy.ops.object.modifier_apply(modifier=split.name)

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "makeShatinWinningArch",
    out_path,
    "Sha Tin Racecourse arched yellow Winning Post Arch with central apex & pocket HKJC medallions, Blender 5.2, 0.1 mm units.",
    stable=True,
)
