"""Ten Thousand Buddhas Monastery ceramic roof-ridge dragon chiwen finial (琉璃鴟吻／正脊龍吻).
Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ten-thousand-buddhas/chiwen.py -- src/landmarks/ten-thousand-buddhas/close/chiwen.js
Local metres: origin at ridge-seat base (Z=0), ~0.78 m tall, mouth grips ridge along -X, curled tail sweeps +X/+Z.
Matches glazed ceramic ridge finials on Samantabhadra Pavilion, Manjusri Pavilion & Eighteen Arhats Corridor.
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


def add_bulb(pos, scale, rot=(0.0, 0.0, 0.0), u=12, v=8):
    M = (
        Matrix.Translation(pos)
        @ Matrix.Rotation(rot[2], 4, "Z")
        @ Matrix.Rotation(rot[1], 4, "Y")
        @ Matrix.Rotation(rot[0], 4, "X")
        @ Matrix.Diagonal((*scale, 1.0))
    )
    bmesh.ops.create_uvsphere(bm, u_segments=u, v_segments=v, radius=1.0, matrix=M)


def add_seg(a, b, r):
    va, vb = Vector(a), Vector(b)
    d = vb - va
    L = d.length
    if L < 1e-5:
        return
    M = (
        Matrix.Translation(va + d * 0.5)
        @ d.to_track_quat("Z", "X").to_matrix().to_4x4()
        @ Matrix.Diagonal((r, r * 0.72, L * 0.58, 1.0))
    )
    bmesh.ops.create_uvsphere(bm, u_segments=10, v_segments=8, radius=1.0, matrix=M)


# 1. Ridge-biting dragon jaws & cheeks (Z = 0.02 .. 0.28 m)
add_bulb((0.0, 0.0, 0.12), (0.24, 0.16, 0.14))
add_bulb((-0.18, 0.0, 0.18), (0.16, 0.13, 0.10))   # upper jaw swallowing ridge
add_bulb((-0.14, 0.0, 0.05), (0.13, 0.11, 0.06))   # lower jaw
for s in (-1.0, 1.0):
    add_bulb((-0.06, s * 0.12, 0.24), (0.065, 0.05, 0.06))  # bulging dragon eyes

# 2. Sweeping arched fish-dragon spine & curled tail crest (Z = 0.18 .. 0.78 m)
pts = [
    (0.02, 0.0, 0.18, 0.16),
    (0.14, 0.0, 0.34, 0.15),
    (0.18, 0.0, 0.52, 0.135),
    (0.10, 0.0, 0.68, 0.115),
    (-0.04, 0.0, 0.75, 0.095),
    (-0.14, 0.0, 0.66, 0.075),
]
for i in range(len(pts) - 1):
    x0, y0, z0, r0 = pts[i]
    x1, y1, z1, r1 = pts[i + 1]
    add_seg((x0, y0, z0), (x1, y1, z1), (r0 + r1) * 0.5)

# Serrated dorsal crest fins along outer back curve
for i in range(6):
    t = i / 5.0
    ang = -0.3 + t * 2.1
    fx = 0.18 + 0.12 * math.cos(ang)
    fz = 0.26 + 0.44 * t
    add_bulb((fx, 0.0, fz), (0.08, 0.045, 0.065), (0.0, -0.4 + t * 0.8, 0.0), u=8, v=6)

# Rear scroll sword-hilt handle & curling tail plume
add_seg((0.18, 0.0, 0.38), (0.34, 0.0, 0.46), 0.055)
add_bulb((0.36, 0.0, 0.48), (0.07, 0.05, 0.08))

mesh = bpy.data.meshes.new("TTBChiwen")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("TTBChiwen", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

mesh.remesh_voxel_size = 0.014
bpy.ops.object.voxel_remesh()

sm = obj.modifiers.new("Smooth", "SMOOTH")
sm.factor = 0.48
sm.iterations = 3

dec = obj.modifiers.new("Decimate", "DECIMATE")
dec.ratio = min(1.0, 1400.0 / max(1, len(obj.data.polygons) * 2))

deps = bpy.context.evaluated_depsgraph_get()
ev = obj.evaluated_get(deps)
out_mesh = ev.to_mesh()

write_mesh(
    out_mesh,
    "ttbChiwen",
    sys.argv[sys.argv.index("--") + 1],
    "Ten Thousand Buddhas Monastery glazed ceramic ridge chiwen finial, Blender 5.2.6 voxel-sculpted, 0.1 mm units.",
)
ev.to_mesh_clear()
