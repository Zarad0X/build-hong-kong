"""Po Lin Monastery carved granite coiling-dragon column (八角盤龍石柱).
Blender -b --factory-startup --python-exit-code 1 -P studio/tools/po-lin/dragon_pillar.py -- src/landmarks/po-lin/close/dragon-pillar.js
Local metres: origin at octagonal plinth bottom (Z=0), total height 4.40 m, dragon head faces -Y (Three.js +Z front).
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


def add_prism(profile, segs=8):
    rings = []
    for r, z in profile:
        ring = []
        for i in range(segs):
            a = 2.0 * math.pi * i / segs + math.pi / segs
            ring.append(bm.verts.new((r * math.cos(a), r * math.sin(a), z)))
        rings.append(ring)
    for k in range(len(rings) - 1):
        r0, r1 = rings[k], rings[k + 1]
        for i in range(segs):
            j = (i + 1) % segs
            bm.faces.new((r0[i], r0[j], r1[j], r1[i]))
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])


def add_bulb(pos, scale, rot=(0.0, 0.0, 0.0), u=12, v=8):
    M = (
        Matrix.Translation(pos)
        @ Matrix.Rotation(rot[2], 4, "Z")
        @ Matrix.Rotation(rot[1], 4, "Y")
        @ Matrix.Rotation(rot[0], 4, "X")
        @ Matrix.Diagonal((*scale, 1.0))
    )
    bmesh.ops.create_uvsphere(bm, u_segments=u, v_segments=v, radius=1.0, matrix=M)


def add_helix_tube(pts, radii, segs=8):
    for i in range(len(pts) - 1):
        a = Vector(pts[i])
        b = Vector(pts[i + 1])
        d = b - a
        L = d.length
        if L < 1e-5:
            continue
        r = 0.5 * (radii[i] + radii[i + 1])
        M = (
            Matrix.Translation(a + d * 0.5)
            @ d.to_track_quat("Z", "X").to_matrix().to_4x4()
            @ Matrix.Diagonal((r, r, L * 0.65, 1.0))
        )
        bmesh.ops.create_uvsphere(bm, u_segments=segs, v_segments=6, radius=1.0, matrix=M)


# 1. Octagonal carved granite plinth + waisted lotus collar (Z = 0.00 .. 0.62 m)
add_prism(
    [
        (0.46, 0.00),
        (0.46, 0.14),
        (0.43, 0.18),
        (0.43, 0.44),
        (0.45, 0.48),
        (0.39, 0.55),
        (0.35, 0.62),
    ],
    segs=8,
)

# 2. Core cylindrical shaft (Z = 0.58 .. 4.16 m)
add_prism([(0.295, 0.58), (0.295, 2.35), (0.285, 4.16)], segs=16)

# 3. High-relief 3D helical coiling dragon ascending 2.25 turns from Z=0.72 to Z=3.65 m
# Ends facing -Y (angle = -pi/2) so dragon head projects dramatically toward front (+Z in Three.js)
n_steps = 46
pts = []
rads = []
for i in range(n_steps):
    t = i / (n_steps - 1)
    # Spiral angle finishing at -pi/2 (-Y front)
    ang = -math.pi / 2.0 - 2.15 * 2.0 * math.pi * (1.0 - t)
    z = 0.72 + t * 2.92 + 0.08 * math.sin(t * 6.0 * math.pi)
    rr = 0.335 + 0.025 * math.sin(t * 5.0 * math.pi)
    pts.append((rr * math.cos(ang), rr * math.sin(ang), z))
    rads.append(0.055 + 0.058 * math.sin(math.pi * (0.12 + 0.82 * t)))
add_helix_tube(pts, rads, segs=8)

# Sculpted dorsal ridge spines & swirling cloud medallions along the dragon coil
for i in range(4, n_steps - 3, 2):
    t = i / (n_steps - 1)
    p = Vector(pts[i])
    radial = Vector((p.x, p.y, 0.0)).normalized()
    # Spine fin sticking radially outward
    add_bulb(p + radial * 0.085 + Vector((0, 0, 0.03)), (0.048, 0.048, 0.055), u=7, v=5)
    # Swirling cloud cluster alternating sides of the coil
    if i % 4 == 0:
        ang = math.atan2(p.y, p.x) + 0.55
        cz = max(0.78, min(3.85, p.z + 0.14))
        add_bulb((0.33 * math.cos(ang), 0.33 * math.sin(ang), cz), (0.09, 0.09, 0.075), u=8, v=6)

# Sculpted dragon head thrusting outward toward -Y (Three.js +Z front) at Z = 3.58 m
add_bulb((0.0, -0.40, 3.60), (0.155, 0.175, 0.145))          # cranium
add_bulb((0.0, -0.53, 3.56), (0.12, 0.13, 0.095))            # upper snout
add_bulb((0.0, -0.49, 3.43), (0.105, 0.115, 0.065))          # lower jaw
for s in (-1.0, 1.0):
    add_bulb((s * 0.11, -0.45, 3.69), (0.055, 0.055, 0.05))  # brow ridge
    add_bulb((s * 0.16, -0.35, 3.75), (0.045, 0.095, 0.055), (0.35, 0.0, s * -0.4))  # swept horn
    add_bulb((s * 0.17, -0.36, 3.55), (0.075, 0.085, 0.10))  # mane tuft

# Dragon claws clutching shaft at lower & upper coil
for ang, zc in [(-2.4, 1.55), (-0.7, 2.55), (-1.2, 3.22)]:
    cx, cy = 0.36 * math.cos(ang), 0.36 * math.sin(ang)
    add_bulb((cx, cy, zc), (0.095, 0.095, 0.08), u=8, v=6)

# 4. Moulded lotus-bowl capital (Z = 4.08 .. 4.40 m)
add_prism(
    [
        (0.32, 4.08),
        (0.41, 4.18),
        (0.44, 4.29),
        (0.42, 4.35),
        (0.46, 4.40),
    ],
    segs=16,
)

mesh = bpy.data.meshes.new("PoLinDragonPillar")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("PoLinDragonPillar", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

mesh.remesh_voxel_size = 0.028
bpy.ops.object.voxel_remesh()

sm = obj.modifiers.new("Smooth", "SMOOTH")
sm.factor = 0.45
sm.iterations = 3

dec = obj.modifiers.new("Decimate", "DECIMATE")
dec.ratio = min(1.0, 3600.0 / max(1, len(obj.data.polygons) * 2))

deps = bpy.context.evaluated_depsgraph_get()
ev = obj.evaluated_get(deps)
out_mesh = ev.to_mesh()

write_mesh(
    out_mesh,
    "poLinDragonPillar",
    sys.argv[sys.argv.index("--") + 1],
    "Po Lin Monastery carved granite coiling-dragon pillar, Blender 5.2.6 voxel-sculpted, 0.1 mm units.",
)
ev.to_mesh_clear()
