"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/shatin-racecourse/winning_post_arch.py -- src/landmarks/shatin-racecourse/close/winning-post-arch.js

Sculpt the iconic arched yellow Sha Tin Racecourse Winning Post Arch & Finish Line Post
verified against Sha_Tin_Racecourse_Display_2014.jpg and Southeast_Panorama_over_the_Sha_Tin_Horse_Race_course_Hong_Kong.JPG.

Local metres, origin at ground center of the Winning Post along the inner turf rail (world X=118.0, Z=83.8):
  Blender +X -> Three.js +X (along home straight, arch spans X in [-5.8, +5.8])
  Blender +Y -> Three.js -Z (facing NW directly toward Grandstand I & Judges' Box)
  Blender +Z -> Three.js +Y (Up, arch crest at 7.1 m)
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


# 1. Sweeping semi-circular yellow arch band (r_in = 4.65 m, r_out = 5.72 m, spring height z = 1.45 m -> crest z = 7.17 m)
#    Extruded cleanly along Y with recessed face bevel + projecting outer & inner flanged ribs
SPRING_Z = 1.45
R_IN = 4.65
R_OUT = 5.72
HY_MAIN = 0.22
HY_FLANGE = 0.30
SEGS = 32


def build_arch_band(r0, r1, hy):
    rings_f = []
    rings_b = []
    for i in range(SEGS + 1):
        ang = math.pi * (1.0 - i / SEGS)  # pi (left -X) -> 0 (right +X)
        ca, sa = math.cos(ang), math.sin(ang)
        v_in_f = bm.verts.new(Vector((r0 * ca, +hy, SPRING_Z + r0 * sa)))
        v_out_f = bm.verts.new(Vector((r1 * ca, +hy, SPRING_Z + r1 * sa)))
        v_out_b = bm.verts.new(Vector((r1 * ca, -hy, SPRING_Z + r1 * sa)))
        v_in_b = bm.verts.new(Vector((r0 * ca, -hy, SPRING_Z + r0 * sa)))
        rings_f.append((v_in_f, v_out_f))
        rings_b.append((v_in_b, v_out_b))

    for i in range(SEGS):
        a0, a1 = rings_f[i]
        b0, b1 = rings_f[i + 1]
        c0, c1 = rings_b[i]
        d0, d1 = rings_b[i + 1]
        bm.faces.new((a0, a1, b1, b0))  # front (+Y -> Three.js -Z facing Grandstand)
        bm.faces.new((c1, c0, d0, d1))  # back (-Y)
        bm.faces.new((a1, c1, d1, b1))  # outer extrados
        bm.faces.new((c0, a0, b0, d0))  # inner intrados
    # End caps at spring line
    bm.faces.new((rings_f[0][0], rings_b[0][0], rings_b[0][1], rings_f[0][1]))
    bm.faces.new((rings_f[-1][1], rings_b[-1][1], rings_b[-1][0], rings_f[-1][0]))


build_arch_band(R_IN, R_OUT, HY_MAIN)
build_arch_band(R_OUT - 0.12, R_OUT + 0.06, HY_FLANGE)  # crisp outer rim molding
build_arch_band(R_IN - 0.06, R_IN + 0.12, HY_FLANGE)    # crisp inner rim molding

# 2. Stepped architectural plinth legs anchoring both ends of the arch to the trackside floral bed
for sx in (-1.0, 1.0):
    cx = sx * 0.5 * (R_IN + R_OUT)
    add_box(cx, 0.0, 0.72, 1.18, 0.58, 1.44)
    add_box(cx, 0.0, 0.22, 1.48, 0.86, 0.44)

# 3. Iconic central vertical Winning Post column (octagonal shaft + stepped base + spherical finial + top tie to arch crest)
add_box(0.0, 0.0, 0.25, 0.92, 0.92, 0.50)
add_cylinder(0.0, 0.0, 0.50, 6.18, 0.20, 0.15, 8)
# Decorative ring collars along the winning post (matching Display_2014.jpg!)
for zc in (1.45, 2.90, 4.35, 5.65):
    add_cylinder(0.0, 0.0, zc, zc + 0.14, 0.25, 0.25, 10)
# Crossbar strut linking the central winning post cleanly into the arch crown
add_box(0.0, 0.0, 5.98, 0.34, 0.36, 0.45)

# 4. Sculpted circular HKJC Medallion Crest ring perched at the upper-right inner pocket of the arch (matching Display_2014.jpg!)
MED_X, MED_Z, MED_R = -1.55, 4.92, 1.05
med_segs = 24
r_front = []
r_back = []
for i in range(med_segs):
    a = 2.0 * math.pi * i / med_segs
    px = MED_X + MED_R * math.cos(a)
    pz = MED_Z + MED_R * math.sin(a)
    r_front.append(bm.verts.new(Vector((px, +0.20, pz))))
    r_back.append(bm.verts.new(Vector((px, -0.20, pz))))
for i in range(med_segs):
    j = (i + 1) % med_segs
    bm.faces.new((r_front[i], r_front[j], r_back[j], r_back[i]))
bm.faces.new(r_front)
bm.faces.new(list(reversed(r_back)))
# Connecting bracket arm from central winning post to the medallion ring
add_box(-0.75, 0.0, 4.92, 1.35, 0.18, 0.24)

# 5. Trackside Photo-Finish Mirror / Sensor pedestal housing beside the winning post base
add_box(1.35, -0.15, 0.85, 0.55, 0.45, 1.70)
add_box(-1.35, -0.15, 0.65, 0.45, 0.45, 1.30)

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
    "Sha Tin Racecourse iconic arched yellow Winning Post Arch & finish-line post, Blender 5.2, 0.1 mm units.",
)
