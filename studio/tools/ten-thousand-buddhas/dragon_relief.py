"""Ten Thousand Buddhas Monastery sculpted five-clawed imperial dragon bas-relief (萬佛殿雙龍戲珠浮雕).
Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ten-thousand-buddhas/dragon_relief.py -- src/landmarks/ten-thousand-buddhas/close/dragon-relief.js
Local metres: relief centered at origin in X/Z plane, protrudes forward toward -Y (Three.js +Z), ~5.4 m wide × 3.4 m tall.
Mounted mirrored (scaleX = +1 left dragon, -1 right dragon) on Man Fat Din's towering crimson facade flanking '萬佛'.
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


def add_bulb(pos, scale, rot=(0.0, 0.0, 0.0), u=10, v=8):
    M = (
        Matrix.Translation(pos)
        @ Matrix.Rotation(rot[2], 4, "Z")
        @ Matrix.Rotation(rot[1], 4, "Y")
        @ Matrix.Rotation(rot[0], 4, "X")
        @ Matrix.Diagonal((*scale, 1.0))
    )
    bmesh.ops.create_uvsphere(bm, u_segments=u, v_segments=v, radius=1.0, matrix=M)


def add_seg(a, b, r, flat_y=0.58):
    va, vb = Vector(a), Vector(b)
    d = vb - va
    L = d.length
    if L < 1e-5:
        return
    # Flattened sculptural relief capsule along X-Z plane
    M = (
        Matrix.Translation(va + d * 0.5)
        @ d.to_track_quat("Z", "X").to_matrix().to_4x4()
        @ Matrix.Diagonal((r, r * flat_y, L * 0.58, 1.0))
    )
    bmesh.ops.create_uvsphere(bm, u_segments=10, v_segments=8, radius=1.0, matrix=M)


# Left dragon spine curve: starts curled tail upper-left (-2.6, +1.5), swoops down (-1.2, -0.6),
# arches up to neck (+0.8, +0.2) and proud horned head facing inward (+X toward central pearl & '萬佛')!
spine = [
    (-2.55, -0.10, 1.48, 0.11),
    (-2.15, -0.14, 0.92, 0.16),
    (-1.82, -0.18, 0.25, 0.21),
    (-1.35, -0.22, -0.35, 0.25),
    (-0.72, -0.24, -0.45, 0.27),
    (-0.08, -0.22, -0.12, 0.28),
    (0.45, -0.24, 0.32, 0.26),
    (0.92, -0.26, 0.52, 0.24),
    (1.28, -0.28, 0.22, 0.22),
    (1.62, -0.30, 0.08, 0.21),
]

for i in range(len(spine) - 1):
    x0, y0, z0, r0 = spine[i]
    x1, y1, z1, r1 = spine[i + 1]
    add_seg((x0, y0, z0), (x1, y1, z1), (r0 + r1) * 0.5)
    # Sculpted dorsal ridge flame fins along upper curve of spine
    mx, my, mz = (x0 + x1) * 0.5, (y0 + y1) * 0.5, (z0 + z1) * 0.5 + r0 * 0.85
    add_bulb((mx, my, mz), (0.14, 0.09, 0.16), (0.0, 0.35, 0.0), u=8, v=6)

# Expressive Imperial Dragon Head facing +X (toward flaming pearl)
hx, hy, hz = 1.82, -0.32, 0.16
add_bulb((hx, hy, hz), (0.34, 0.24, 0.26))                      # skull
add_bulb((hx + 0.34, hy - 0.02, hz + 0.04), (0.24, 0.18, 0.14)) # upper snout
add_bulb((hx + 0.26, hy - 0.02, hz - 0.16), (0.20, 0.15, 0.09)) # roaring lower jaw
# Sweeping antlers & flowing dragon mane/whiskers
add_seg((hx - 0.04, hy, hz + 0.18), (hx - 0.36, hy + 0.04, hz + 0.68), 0.075)
add_seg((hx + 0.08, hy, hz + 0.18), (hx - 0.14, hy + 0.04, hz + 0.72), 0.068)
add_seg((hx + 0.36, hy - 0.04, hz + 0.06), (hx + 0.76, hy, hz + 0.42), 0.052)
add_seg((hx + 0.36, hy - 0.04, hz - 0.02), (hx + 0.74, hy, hz - 0.34), 0.050)
add_seg((hx - 0.18, hy, hz - 0.08), (hx - 0.58, hy + 0.02, hz - 0.32), 0.085)

# Four powerful outstretched five-clawed legs
legs = [
    ((1.12, -0.22, 0.34), (1.58, -0.22, 0.78), (1.96, -0.22, 0.86)),   # upper foreleg reaching up
    ((1.05, -0.22, -0.02), (1.36, -0.22, -0.58), (1.76, -0.22, -0.74)), # lower foreleg reaching down
    ((-0.82, -0.20, -0.26), (-1.18, -0.20, -0.84), (-0.82, -0.20, -1.08)), # rear lower leg
    ((-1.45, -0.18, 0.08), (-2.05, -0.18, -0.22), (-2.42, -0.18, -0.12)),  # rear outer leg
]
for shoulder, elbow, paw in legs:
    add_seg(shoulder, elbow, 0.125)
    add_seg(elbow, paw, 0.10)
    add_bulb(paw, (0.14, 0.10, 0.14), u=8, v=6)
    # Spreading claws
    dx = paw[0] - elbow[0]
    dz = paw[2] - elbow[2]
    base_ang = math.atan2(dz, dx)
    for c in (-0.65, -0.22, 0.22, 0.65):
        a = base_ang + c
        add_seg(paw, (paw[0] + 0.24 * math.cos(a), paw[1], paw[2] + 0.24 * math.sin(a)), 0.038)

# Billowing gilded auspicious cloud scrolls & flame wisps framing the dragon
clouds = [
    (-2.35, -0.10, 0.52, 0.32, 0.18),
    (-1.72, -0.12, -0.96, 0.38, 0.20),
    (-0.20, -0.12, -0.92, 0.42, 0.20),
    (0.85, -0.12, -0.82, 0.36, 0.18),
    (-0.85, -0.12, 0.62, 0.34, 0.18),
    (0.18, -0.12, 0.88, 0.36, 0.18),
]
for cx, cy, cz, rx, rz in clouds:
    add_bulb((cx, cy, cz), (rx, 0.11, rz), u=10, v=7)
    add_bulb((cx + rx * 0.55, cy, cz + rz * 0.25), (rx * 0.6, 0.10, rz * 0.65), u=8, v=6)

# Swirling tail flames
add_seg((-2.55, -0.10, 1.48), (-2.88, -0.08, 1.82), 0.085)
add_seg((-2.55, -0.10, 1.48), (-2.95, -0.08, 1.32), 0.072)

mesh = bpy.data.meshes.new("TTBDragonRelief")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("TTBDragonRelief", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

mesh.remesh_voxel_size = 0.036
bpy.ops.object.voxel_remesh()

sm = obj.modifiers.new("Smooth", "SMOOTH")
sm.factor = 0.45
sm.iterations = 3

dec = obj.modifiers.new("Decimate", "DECIMATE")
dec.ratio = min(1.0, 3200.0 / max(1, len(obj.data.polygons) * 2))

deps = bpy.context.evaluated_depsgraph_get()
ev = obj.evaluated_get(deps)
out_mesh = ev.to_mesh()

write_mesh(
    out_mesh,
    "ttbDragonRelief",
    sys.argv[sys.argv.index("--") + 1],
    "Ten Thousand Buddhas Monastery sculpted imperial dragon facade relief, Blender 5.2.6 voxel-sculpted, 0.1 mm units.",
)
ev.to_mesh_clear()
