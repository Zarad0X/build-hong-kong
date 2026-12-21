"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/aberdeen-shelter/fisherman-sculpture.py -- src/landmarks/aberdeen-shelter/close/fisherman-sculpture.js
Sculpt the iconic Aberdeen Promenade bronze heritage fisherman statue (斗笠漁民與魚簍雕塑, Ref 12 & Ref 22).
Local metres: origin at top of granite plinth (Z=0.0), facing -X/front toward promenade walk, height ~1.52 m.
"""
import sys
sys.dont_write_bytecode = True
import math
from pathlib import Path
import bpy
import bmesh
from mathutils import Vector

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)
bm = bmesh.new()


def add_limb(points, radii, sides=8, close_ends=True):
    rings = []
    n = len(points)
    for i, (p, rad) in enumerate(zip(points, radii)):
        if i == 0:
            t = (points[1] - points[0]).normalized()
        elif i == n - 1:
            t = (points[-1] - points[-2]).normalized()
        else:
            t = (points[i + 1] - points[i - 1]).normalized()
        up = Vector((0, 0, 1)) if abs(t.z) < 0.90 else Vector((0, 1, 0))
        u = t.cross(up).normalized()
        v = u.cross(t).normalized()
        rx, ry = rad if isinstance(rad, tuple) else (rad, rad)
        ring = []
        for s in range(sides):
            ang = 2.0 * math.pi * s / sides
            ring.append(bm.verts.new(p + u * (math.cos(ang) * rx) + v * (math.sin(ang) * ry)))
        rings.append(ring)
    for i in range(n - 1):
        for s in range(sides):
            sn = (s + 1) % sides
            bm.faces.new((rings[i][s], rings[i][sn], rings[i + 1][sn], rings[i + 1][s]))
    if close_ends:
        bm.faces.new(list(reversed(rings[0])))
        bm.faces.new(rings[-1])


def add_lathe(cx, cy, profile, sides=16):
    rings = []
    for r, z in profile:
        ring = []
        for s in range(sides):
            ang = 2.0 * math.pi * s / sides
            ring.append(bm.verts.new((cx + math.cos(ang) * r, cy + math.sin(ang) * r, z)))
        rings.append(ring)
    for i in range(len(rings) - 1):
        for s in range(sides):
            sn = (s + 1) % sides
            bm.faces.new((rings[i][s], rings[i][sn], rings[i + 1][sn], rings[i + 1][s]))
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])


# 1) Crouching Fisherman — Feet & Muscular Bent Legs (Ref 12)
# Right foot forward, left leg braced slightly behind
add_limb([
    Vector((0.05,  0.14, 0.00)),
    Vector((0.12,  0.14, 0.10)),
    Vector((0.18,  0.16, 0.44)),
    Vector((0.36,  0.17, 0.72)),
    Vector((0.46,  0.12, 0.88)),
], [0.065, 0.062, 0.088, 0.115, 0.135], sides=8)

add_limb([
    Vector((0.42, -0.15, 0.00)),
    Vector((0.46, -0.15, 0.14)),
    Vector((0.36, -0.17, 0.46)),
    Vector((0.50, -0.16, 0.76)),
    Vector((0.50, -0.11, 0.90)),
], [0.062, 0.060, 0.084, 0.112, 0.132], sides=8)

# 2) Bent Forward Torso & Draped Traditional Fishing Shirt/Shorts
add_limb([
    Vector((0.52,  0.00, 0.88)),
    Vector((0.40,  0.00, 1.02)),
    Vector((0.18,  0.00, 1.12)),
    Vector((-0.08, 0.00, 1.14)),
    Vector((-0.24, 0.00, 1.10)),
], [(0.22, 0.18), (0.21, 0.17), (0.22, 0.18), (0.23, 0.17), (0.16, 0.14)], sides=10)

# 3) Neck & Head tucked beneath the bamboo hat
add_limb([
    Vector((-0.22, 0.00, 1.12)),
    Vector((-0.34, 0.00, 1.15)),
    Vector((-0.39, 0.00, 1.24)),
], [0.09, 0.115, 0.105], sides=8)

# 4) Left Arm resting across the horizontal wooden support bar; Right Arm reaching down toward the ground (Ref 12)
add_limb([
    Vector((-0.10, -0.21, 1.10)),
    Vector((-0.24, -0.24, 0.96)),
    Vector((-0.36, -0.08, 0.93)),
    Vector((-0.38,  0.14, 0.92)),
], [0.082, 0.070, 0.062, 0.052], sides=8)

add_limb([
    Vector((-0.08,  0.22, 1.10)),
    Vector((-0.24,  0.24, 0.88)),
    Vector((-0.34,  0.20, 0.56)),
    Vector((-0.37,  0.16, 0.30)),
], [0.082, 0.072, 0.060, 0.048], sides=8)

# 5) Iconic Wide Woven Bamboo Conical Hat (斗笠) tilted forward over the fisherman's head (Ref 12)
hat_cx, hat_cy, hat_cz = -0.35, 0.00, 1.29
hat_pitch = -0.22  # tilted slightly forward over brow
cp, sp = math.cos(hat_pitch), math.sin(hat_pitch)
hat_prof = [
    (0.02, 0.22),
    (0.11, 0.20),
    (0.16, 0.11),
    (0.28, 0.05),
    (0.42, -0.02),
    (0.43, -0.05),
    (0.28, 0.02),
    (0.14, 0.07),
    (0.02, 0.08),
]
hat_rings = []
sides_h = 18
for r, lz in hat_prof:
    ring = []
    for s in range(sides_h):
        ang = 2.0 * math.pi * s / sides_h
        lx = math.cos(ang) * r
        ly = math.sin(ang) * r
        # Tilt around Y axis
        rx = lx * cp + lz * sp
        rz = -lx * sp + lz * cp
        ring.append(bm.verts.new((hat_cx + rx, hat_cy + ly, hat_cz + rz)))
    hat_rings.append(ring)
for i in range(len(hat_rings) - 1):
    for s in range(sides_h):
        sn = (s + 1) % sides_h
        bm.faces.new((hat_rings[i][s], hat_rings[i][sn], hat_rings[i + 1][sn], hat_rings[i + 1][s]))
bm.faces.new(list(reversed(hat_rings[0])))
bm.faces.new(hat_rings[-1])

# 6) Twin-Legged Wooden Fishing / Clamming Support Frame in front of the fisherman (Ref 12)
# Two slightly angled wooden posts (0 -> 0.94 m) + horizontal top crossbar
add_limb([Vector((-0.44, -0.26, 0.0)), Vector((-0.38, -0.24, 0.94))], [0.036, 0.030], sides=6)
add_limb([Vector((-0.26,  0.22, 0.0)), Vector((-0.34,  0.20, 0.94))], [0.036, 0.030], sides=6)
add_limb([Vector((-0.40, -0.44, 0.93)), Vector((-0.33,  0.34, 0.93))], [0.034, 0.034], sides=6)

# 7) Bulbous Woven Bamboo Fish Creel Basket (魚簍) sitting on plinth beside the frame (Ref 12)
basket_prof = [
    (0.03, 0.00),
    (0.14, 0.01),
    (0.22, 0.08),
    (0.26, 0.21),
    (0.24, 0.34),
    (0.17, 0.43),
    (0.18, 0.47),
    (0.14, 0.47),
    (0.14, 0.40),
    (0.03, 0.36),
]
add_lathe(-0.74, 0.08, basket_prof, sides=14)
# Twin looped basket ear handles
for sy in (-0.17, 0.17):
    add_limb([
        Vector((-0.74, 0.08 + sy * 0.85, 0.44)),
        Vector((-0.74, 0.08 + sy * 1.15, 0.51)),
        Vector((-0.74, 0.08 + sy * 0.65, 0.49)),
    ], [0.016, 0.016, 0.016], sides=5)

mesh = bpy.data.meshes.new("AberdeenFishermanSculpture")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("AberdeenFishermanSculpture", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

bpy.ops.object.mode_set(mode="EDIT")
bpy.ops.mesh.select_all(action="SELECT")
bpy.ops.mesh.normals_make_consistent(inside=False)
bpy.ops.object.mode_set(mode="OBJECT")

write_mesh(
    obj.data,
    "makeAberdeenFishermanSculpture",
    sys.argv[sys.argv.index("--") + 1],
    "Aberdeen Promenade bronze heritage fisherman with bamboo hat, frame and fish basket. Blender 5.2 LTS, 0.1 mm units.",
)
