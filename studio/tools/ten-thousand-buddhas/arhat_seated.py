"""Ten Thousand Buddhas Monastery seated golden Arhat / Buddha statue (坐姿金羅漢／佛像).
Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ten-thousand-buddhas/arhat_seated.py -- src/landmarks/ten-thousand-buddhas/close/arhat-seated.js
Local metres: origin at lotus-throne bottom (Z=0), total height ~1.44 m, faces -Y (Three.js +Z front).
Used along both sides of the winding hillside staircase, pagoda base, east wall, and scaled in the 48 pagoda niches.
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
        @ Matrix.Diagonal((r, r, L * 0.56, 1.0))
    )
    bmesh.ops.create_uvsphere(bm, u_segments=u, v_segments=8, radius=1.0, matrix=M)


# 1. Sculpted lotus-petal rock seat (Z = 0.0 .. 0.24 m)
add_bulb((0.0, 0.02, 0.10), (0.44, 0.36, 0.11))
for i in range(10):
    a = (i / 10.0) * math.tau
    add_bulb((0.35 * math.cos(a), 0.02 + 0.28 * math.sin(a), 0.13), (0.11, 0.10, 0.095), (0.0, 0.0, a))

# 2. Cross-legged lotus knees & draped lower robe lap (Z = 0.20 .. 0.58 m)
add_bulb((0.0, 0.06, 0.34), (0.36, 0.26, 0.18))
add_bulb((-0.26, -0.10, 0.34), (0.19, 0.20, 0.15), (0.12, 0.0, -0.35))  # left knee
add_bulb((0.26, -0.10, 0.34), (0.19, 0.20, 0.15), (0.12, 0.0, 0.35))    # right knee
add_limb((-0.24, -0.18, 0.30), (0.24, -0.18, 0.30), 0.115)              # front crossed shins / draped robe hem
add_bulb((0.0, -0.22, 0.24), (0.24, 0.12, 0.10))                        # cascading robe apron fold

# 3. Seated upright monastic torso & kasaya drapery folds (Z = 0.48 .. 1.04 m)
add_bulb((0.0, 0.05, 0.62), (0.26, 0.20, 0.22))
add_bulb((0.0, 0.03, 0.85), (0.27, 0.18, 0.20))
add_bulb((0.0, 0.03, 0.99), (0.26, 0.145, 0.10))
# Diagonal collar & kasaya folds across chest
add_limb((-0.19, -0.10, 0.99), (0.16, -0.15, 0.56), 0.065)
add_limb((0.18, -0.09, 0.98), (-0.08, -0.15, 0.66), 0.052)

# 4. Arms resting toward knees / meditation mudra in lap
for s in (-1.0, 1.0):
    add_limb((s * 0.24, 0.02, 0.95), (s * 0.28, -0.08, 0.68), 0.088)
    add_limb((s * 0.27, -0.09, 0.67), (s * 0.12, -0.22, 0.54), 0.078)
    add_bulb((s * 0.24, -0.13, 0.56), (0.09, 0.10, 0.13))               # draped sleeve fold over forearm

# Joined hands resting in dhyana mudra at lap
add_bulb((0.0, -0.24, 0.53), (0.12, 0.08, 0.065))

# 5. Neck, rounded bald Arhat/Buddha head & elongated ears (Z = 1.03 .. 1.44 m)
add_limb((0.0, 0.01, 1.00), (0.0, 0.00, 1.12), 0.088)
add_bulb((0.0, -0.01, 1.26), (0.135, 0.152, 0.175), (-0.06, 0.0, 0.0))
add_bulb((0.0, -0.13, 1.22), (0.092, 0.068, 0.105))
add_bulb((0.0, -0.17, 1.23), (0.026, 0.032, 0.032))
add_bulb((0.0, -0.155, 1.17), (0.042, 0.030, 0.024))
add_bulb((0.0, -0.145, 1.29), (0.10, 0.042, 0.028))
for s in (-1.0, 1.0):
    add_limb((s * 0.138, 0.0, 1.27), (s * 0.132, 0.0, 1.14), 0.030)

mesh = bpy.data.meshes.new("TTBArhatSeated")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("TTBArhatSeated", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

mesh.remesh_voxel_size = 0.016
bpy.ops.object.voxel_remesh()

sm = obj.modifiers.new("Smooth", "SMOOTH")
sm.factor = 0.50
sm.iterations = 4

dec = obj.modifiers.new("Decimate", "DECIMATE")
dec.ratio = min(1.0, 2000.0 / max(1, len(obj.data.polygons) * 2))

deps = bpy.context.evaluated_depsgraph_get()
ev = obj.evaluated_get(deps)
out_mesh = ev.to_mesh()

write_mesh(
    out_mesh,
    "ttbArhatSeated",
    sys.argv[sys.argv.index("--") + 1],
    "Ten Thousand Buddhas Monastery seated golden Arhat/Buddha statue, Blender 5.2.6 voxel-sculpted, 0.1 mm units.",
)
ev.to_mesh_clear()
