"""Ten Thousand Buddhas Monastery gilded guardian lion (金獅子) on stepped plinth.
Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ten-thousand-buddhas/guardian_lion.py -- src/landmarks/ten-thousand-buddhas/close/guardian-lion.js
Local metres: origin at plinth bottom (Z=0), total height ~1.56 m, faces -Y (Three.js +Z front).
Flanks the Man Fat Din entrance steps and Pagoda south entrance arch.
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


# 1. Stepped gilded pedestal base (Z = 0.00 .. 0.44 m)
add_box((0.0, 0.0, 0.07), (0.94, 1.12, 0.14))
add_box((0.0, 0.0, 0.22), (0.80, 0.96, 0.18))
add_box((0.0, 0.0, 0.37), (0.88, 1.06, 0.12))

# 2. Muscular seated Chinese guardian lion body (facing -Y)
add_bulb((0.0, 0.14, 0.68), (0.30, 0.34, 0.24), (0.26, 0.0, 0.0))
add_bulb((0.0, -0.03, 0.88), (0.28, 0.29, 0.27), (-0.28, 0.0, 0.0))
add_bulb((0.0, -0.15, 1.08), (0.24, 0.23, 0.22), (-0.18, 0.0, 0.0))
add_bulb((0.0, -0.19, 1.30), (0.26, 0.26, 0.23))

# Wide roaring jaws, nose & brow
add_bulb((0.0, -0.39, 1.28), (0.17, 0.14, 0.10))
add_bulb((0.0, -0.46, 1.32), (0.088, 0.065, 0.058))
add_bulb((0.0, -0.37, 1.15), (0.135, 0.125, 0.068))

for s in (-1.0, 1.0):
    add_bulb((s * 0.27, 0.21, 0.64), (0.16, 0.25, 0.20), (0.34, 0.0, 0.0))
    add_bulb((s * 0.26, 0.02, 0.51), (0.125, 0.165, 0.08))
    add_limb((s * 0.22, -0.15, 0.95), (s * 0.24, -0.29, 0.52), 0.11)
    add_bulb((s * 0.24, -0.33, 0.51), (0.12, 0.145, 0.075))
    add_bulb((s * 0.12, -0.37, 1.40), (0.068, 0.058, 0.050))
    add_bulb((s * 0.22, -0.18, 1.46), (0.072, 0.062, 0.078))
    for k in range(6):
        ang = -0.28 + k * 0.42
        mx = s * (0.23 + 0.06 * math.sin(ang))
        my = -0.17 + 0.14 * math.sin(ang * 0.8)
        mz = 1.44 - k * 0.085
        add_bulb((mx, my, mz), (0.08, 0.08, 0.074), u=8, v=6)

for i in range(5):
    ang = (i - 2) * 0.42
    add_bulb((0.18 * math.sin(ang), -0.13 + 0.08 * math.cos(ang), 1.50), (0.070, 0.070, 0.064), u=8, v=6)

# Carved brocade ball under front paw
add_bulb((-0.02, -0.37, 0.57), (0.12, 0.12, 0.12), u=12, v=8)

# Swept curled dorsal tail
add_limb((0.0, 0.37, 0.58), (0.0, 0.47, 0.84), 0.088)
add_limb((0.0, 0.47, 0.84), (0.0, 0.38, 1.04), 0.098)
add_bulb((0.0, 0.35, 1.09), (0.125, 0.085, 0.115))

mesh = bpy.data.meshes.new("TTBGuardianLion")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("TTBGuardianLion", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

mesh.remesh_voxel_size = 0.017
bpy.ops.object.voxel_remesh()

sm = obj.modifiers.new("Smooth", "SMOOTH")
sm.factor = 0.50
sm.iterations = 4

dec = obj.modifiers.new("Decimate", "DECIMATE")
dec.ratio = min(1.0, 2600.0 / max(1, len(obj.data.polygons) * 2))

deps = bpy.context.evaluated_depsgraph_get()
ev = obj.evaluated_get(deps)
out_mesh = ev.to_mesh()

write_mesh(
    out_mesh,
    "ttbGuardianLion",
    sys.argv[sys.argv.index("--") + 1],
    "Ten Thousand Buddhas Monastery seated golden guardian lion, Blender 5.2.6 voxel-sculpted, 0.1 mm units.",
)
ev.to_mesh_clear()
