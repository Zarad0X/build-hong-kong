"""Ten Thousand Buddhas Monastery standing golden Arhat statue (立姿金羅漢).
Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ten-thousand-buddhas/arhat_standing.py -- src/landmarks/ten-thousand-buddhas/close/arhat-standing.js
Local metres: origin at cloud/rock base bottom (Z=0), total height ~1.88 m, faces -Y (Three.js +Z front).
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


# 1. Sculpted cloud / wave plinth base (Z = 0.0 .. 0.22 m)
add_bulb((0.0, 0.0, 0.10), (0.36, 0.30, 0.11))
add_bulb((-0.24, -0.05, 0.11), (0.16, 0.15, 0.10))
add_bulb((0.24, -0.04, 0.12), (0.16, 0.15, 0.11))
add_bulb((0.0, 0.12, 0.11), (0.26, 0.18, 0.10))

# 2. Flowing lower kasaya robe skirt with vertical drapery ridges (Z = 0.18 .. 0.96 m)
for i in range(6):
    t = i / 5.0
    z = 0.22 + t * 0.72
    rx = 0.27 - t * 0.045
    ry = 0.21 - t * 0.035
    add_bulb((0.0, 0.01, z), (rx, ry, 0.15))

# Draped robe vertical fold ridges along front & sides
for ang_deg in (-130, -85, -40, 0, 40, 85, 130):
    a = math.radians(ang_deg)
    add_limb(
        (0.23 * math.sin(a), -0.17 * math.cos(a), 0.22),
        (0.19 * math.sin(a), -0.14 * math.cos(a), 0.96),
        0.055,
    )

# Bare feet peeking at front hem
add_bulb((-0.09, -0.18, 0.19), (0.065, 0.10, 0.048))
add_bulb((0.09, -0.18, 0.19), (0.065, 0.10, 0.048))

# 3. Torso, broad monastic shoulders & diagonal draped kasaya sash (Z = 0.94 .. 1.48 m)
add_bulb((0.0, 0.01, 1.08), (0.23, 0.17, 0.20))
add_bulb((0.0, 0.00, 1.30), (0.25, 0.165, 0.18))
add_bulb((0.0, 0.01, 1.42), (0.24, 0.14, 0.10))
# Diagonal sash fold from left shoulder to right hip
add_limb((-0.18, -0.10, 1.42), (0.16, -0.14, 0.96), 0.065)
add_limb((-0.12, -0.12, 1.40), (0.20, -0.11, 1.04), 0.052)

# 4. Expressive arms & wide hanging robe sleeves clasped in anjali/blessing mudra
for s in (-1.0, 1.0):
    # Shoulder & upper arm
    add_limb((s * 0.23, 0.0, 1.38), (s * 0.25, -0.08, 1.12), 0.085)
    # Wide draped monastic sleeve hanging below elbow
    add_bulb((s * 0.23, -0.12, 1.00), (0.085, 0.11, 0.18), (0.18, 0.0, 0.0))
    # Forearm angled inward to chest
    add_limb((s * 0.23, -0.10, 1.11), (s * 0.06, -0.24, 1.18), 0.068)

# Clasped hands at chest (namaste / mudra)
add_bulb((0.0, -0.26, 1.21), (0.085, 0.075, 0.095))
# Long hanging prayer bead mala loop over chest
for k in range(11):
    t = k / 10.0
    ang = (t - 0.5) * math.pi
    bx = 0.12 * math.sin(ang)
    by = -0.165 - 0.03 * math.cos(ang)
    bz = 1.36 - 0.20 * math.cos(ang)
    add_bulb((bx, by, bz), (0.024, 0.024, 0.024), u=8, v=6)

# 5. Neck, serene bald Arhat head, prominent brow, nose & elongated earlobes (Z = 1.48 .. 1.88 m)
add_limb((0.0, -0.01, 1.44), (0.0, -0.02, 1.56), 0.082)
add_bulb((0.0, -0.03, 1.70), (0.125, 0.145, 0.165), (-0.08, 0.0, 0.0))  # cranium
add_bulb((0.0, -0.14, 1.66), (0.088, 0.065, 0.10))                      # face mask
add_bulb((0.0, -0.18, 1.67), (0.024, 0.032, 0.032))                     # nose bridge
add_bulb((0.0, -0.165, 1.61), (0.038, 0.028, 0.022))                    # serene smile / chin
add_bulb((0.0, -0.155, 1.73), (0.095, 0.042, 0.028))                    # brow ridge
for s in (-1.0, 1.0):
    add_limb((s * 0.128, -0.02, 1.71), (s * 0.122, -0.02, 1.59), 0.028) # long Arhat ears

mesh = bpy.data.meshes.new("TTBArhatStanding")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("TTBArhatStanding", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

mesh.remesh_voxel_size = 0.016
bpy.ops.object.voxel_remesh()

sm = obj.modifiers.new("Smooth", "SMOOTH")
sm.factor = 0.50
sm.iterations = 4

dec = obj.modifiers.new("Decimate", "DECIMATE")
dec.ratio = min(1.0, 2200.0 / max(1, len(obj.data.polygons) * 2))

deps = bpy.context.evaluated_depsgraph_get()
ev = obj.evaluated_get(deps)
out_mesh = ev.to_mesh()

write_mesh(
    out_mesh,
    "ttbArhatStanding",
    sys.argv[sys.argv.index("--") + 1],
    "Ten Thousand Buddhas Monastery standing golden Arhat statue, Blender 5.2.6 voxel-sculpted, 0.1 mm units.",
)
ev.to_mesh_clear()
