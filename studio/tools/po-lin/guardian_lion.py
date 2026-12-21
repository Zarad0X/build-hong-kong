"""Po Lin Monastery seated guardian stone lion (石獅子) on carved plinth.
Blender -b --factory-startup --python-exit-code 1 -P studio/tools/po-lin/guardian_lion.py -- src/landmarks/po-lin/close/guardian-lion.js
Local metres: origin at plinth bottom (Z=0), total height ~1.62 m, faces -Y (Three.js +Z front).
"""
import sys
sys.dont_write_bytecode = True
from pathlib import Path
import math
import bpy
import bmesh
from mathutils import Vector, Matrix

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)
bm = bmesh.new()


def add_box(pos, size):
    M = Matrix.Translation(pos) @ Matrix.Diagonal((*size, 1.0))
    bmesh.ops.create_cube(bm, size=1.0, matrix=M)


def add_bulb(pos, scale, rot=(0.0, 0.0, 0.0), u=14, v=10):
    M = (
        Matrix.Translation(pos)
        @ Matrix.Rotation(rot[2], 4, "Z")
        @ Matrix.Rotation(rot[1], 4, "Y")
        @ Matrix.Rotation(rot[0], 4, "X")
        @ Matrix.Diagonal((*scale, 1.0))
    )
    bmesh.ops.create_uvsphere(bm, u_segments=u, v_segments=v, radius=1.0, matrix=M)


def add_limb(a, b, r, u=10):
    va, vb = Vector(a), Vector(b)
    d = vb - va
    L = d.length
    if L < 1e-5:
        return
    M = (
        Matrix.Translation(va + d * 0.5)
        @ d.to_track_quat("Z", "X").to_matrix().to_4x4()
        @ Matrix.Diagonal((r, r, L * 0.58, 1.0))
    )
    bmesh.ops.create_uvsphere(bm, u_segments=u, v_segments=8, radius=1.0, matrix=M)


# 1. Stepped waisted stone Sumeru pedestal (須彌座, Z = 0.00 .. 0.56 m)
add_box((0.0, 0.0, 0.07), (0.98, 1.18, 0.14))
add_box((0.0, 0.0, 0.17), (0.90, 1.10, 0.08))
add_box((0.0, 0.0, 0.30), (0.78, 0.96, 0.22))
add_box((0.0, 0.0, 0.45), (0.88, 1.08, 0.09))
add_box((0.0, 0.0, 0.53), (0.94, 1.14, 0.07))

# 2. Seated lion torso, broad chest, tucked haunches (facing -Y)
add_bulb((0.0, 0.14, 0.78), (0.29, 0.33, 0.24), (0.25, 0.0, 0.0))      # rump / seated pelvis
add_bulb((0.0, -0.02, 0.96), (0.27, 0.28, 0.27), (-0.28, 0.0, 0.0))    # ribcage & broad chest
add_bulb((0.0, -0.14, 1.14), (0.24, 0.22, 0.22), (-0.18, 0.0, 0.0))    # neck / ruff
add_bulb((0.0, -0.18, 1.35), (0.25, 0.25, 0.23))                       # head cranium

# Broad Chinese lion snout, open jaws, eyebrows & cheeks
add_bulb((0.0, -0.37, 1.33), (0.16, 0.13, 0.095))                      # upper muzzle
add_bulb((0.0, -0.44, 1.36), (0.085, 0.06, 0.055))                     # wide lion nose
add_bulb((0.0, -0.35, 1.20), (0.13, 0.12, 0.065))                      # open lower jaw

# Paired limbs, paws, brocade ball, ears & curled spiral mane locks
for s in (-1.0, 1.0):
    # Tucked rear haunch & paw
    add_bulb((s * 0.26, 0.20, 0.73), (0.15, 0.24, 0.19), (0.35, 0.0, 0.0))
    add_bulb((s * 0.25, 0.02, 0.61), (0.12, 0.16, 0.08))
    # Upright muscular foreleg & planted paw
    add_limb((s * 0.22, -0.15, 1.02), (s * 0.23, -0.28, 0.62), 0.105)
    add_bulb((s * 0.23, -0.32, 0.61), (0.115, 0.14, 0.075))
    # Brow ridges, round eyes & ears
    add_bulb((s * 0.12, -0.35, 1.44), (0.065, 0.055, 0.048))
    add_bulb((s * 0.21, -0.17, 1.50), (0.07, 0.06, 0.075))
    # Iconic spiral stone-lion mane curls ringing the head & shoulders
    for k in range(6):
        ang = -0.3 + k * 0.42
        mx = s * (0.22 + 0.06 * math.sin(ang))
        my = -0.16 + 0.14 * math.sin(ang * 0.8)
        mz = 1.48 - k * 0.085
        add_bulb((mx, my, mz), (0.078, 0.078, 0.072), u=8, v=6)

# Crown curls across top of head
for i in range(5):
    ang = (i - 2) * 0.42
    add_bulb((0.18 * math.sin(ang), -0.12 + 0.08 * math.cos(ang), 1.54), (0.068, 0.068, 0.062), u=8, v=6)

# Carved brocade ball under front-left paw
add_bulb((-0.02, -0.36, 0.67), (0.115, 0.115, 0.115), u=12, v=8)

# Swept curled tail fanning up the back of the haunches
add_limb((0.0, 0.36, 0.68), (0.0, 0.45, 0.90), 0.085)
add_limb((0.0, 0.45, 0.90), (0.0, 0.37, 1.08), 0.095)
add_bulb((0.0, 0.34, 1.12), (0.12, 0.08, 0.11))

mesh = bpy.data.meshes.new("PoLinGuardianLion")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("PoLinGuardianLion", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

mesh.remesh_voxel_size = 0.017
bpy.ops.object.voxel_remesh()

sm = obj.modifiers.new("Smooth", "SMOOTH")
sm.factor = 0.50
sm.iterations = 4

dec = obj.modifiers.new("Decimate", "DECIMATE")
dec.ratio = min(1.0, 3000.0 / max(1, len(obj.data.polygons) * 2))

deps = bpy.context.evaluated_depsgraph_get()
ev = obj.evaluated_get(deps)
out_mesh = ev.to_mesh()

write_mesh(
    out_mesh,
    "poLinGuardianLion",
    sys.argv[sys.argv.index("--") + 1],
    "Po Lin Monastery seated guardian stone lion on pedestal, Blender 5.2.6 voxel-sculpted, 0.1 mm units.",
)
ev.to_mesh_clear()
