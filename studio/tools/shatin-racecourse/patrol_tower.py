"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/shatin-racecourse/patrol_tower.py -- src/landmarks/shatin-racecourse/close/patrol-tower.js

Sculpt the iconic dark-green open steel lattice Stewards' Patrol / Broadcast Camera Tower
standing around Sha Tin Racecourse turf & straight tracks (instanced x4).
Verified against Royal_Ascot.JPG, Sha_Tin_Racecourse_23-10-2022_1_.jpg, and Penfold_Park_Overview_2009.jpg.

Local metres, origin at ground center of the concrete base plinth:
  Footprint 3.2 m x 3.2 m tapering gently to 2.7 m x 2.7 m across 5 cross-braced steel lattice tiers,
  topped by a projecting glazed-bay observation cabin frame (y=11.8..14.4 m) and cantilevered camera roof deck (15.8 m).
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


def add_strut(p0, p1, r=0.075, sides=4):
    v0, v1 = Vector(p0), Vector(p1)
    axis = v1 - v0
    if axis.length < 1e-4:
        return
    z_dir = axis.normalized()
    ref = Vector((1.0, 0.0, 0.0)) if abs(z_dir.x) < 0.85 else Vector((0.0, 1.0, 0.0))
    x_dir = z_dir.cross(ref).normalized()
    y_dir = z_dir.cross(x_dir).normalized()
    r0, r1 = [], []
    for i in range(sides):
        a = (2.0 * math.pi * i) / sides + math.pi / 4.0
        d = x_dir * math.cos(a) + y_dir * math.sin(a)
        r0.append(bm.verts.new(v0 + d * r))
        r1.append(bm.verts.new(v1 + d * r))
    for i in range(sides):
        j = (i + 1) % sides
        bm.faces.new((r0[i], r0[j], r1[j], r1[i]))
    bm.faces.new(list(reversed(r0)))
    bm.faces.new(r1)


def add_box(cx, cy, cz, sx, sy, sz):
    m = bmesh.ops.create_cube(bm, size=1.0)
    for v in m["verts"]:
        v.co.x = v.co.x * sx + cx
        v.co.y = v.co.y * sy + cy
        v.co.z = v.co.z * sz + cz


# Concrete footing pads
add_box(0.0, 0.0, 0.25, 3.7, 3.7, 0.50)

# 5-tier open cross-braced steel lattice shaft (z = 0.50 -> 11.75 m)
TIERS = 5
Z_START, Z_END = 0.50, 11.75
W_BOT, W_TOP = 1.55, 1.32


def corner_pts(z):
    t = (z - Z_START) / (Z_END - Z_START)
    hw = W_BOT + (W_TOP - W_BOT) * t
    return [(-hw, -hw, z), (hw, -hw, z), (hw, hw, z), (-hw, hw, z)]


# Four continuous corner angle legs
c_bot = corner_pts(Z_START)
c_top = corner_pts(Z_END)
for k in range(4):
    add_strut(c_bot[k], c_top[k], 0.11, 4)

# Horizontal girts and X-diagonals on all 4 faces of each tier
for i in range(TIERS):
    z0 = Z_START + (Z_END - Z_START) * (i / TIERS)
    z1 = Z_START + (Z_END - Z_START) * ((i + 1) / TIERS)
    p0 = corner_pts(z0)
    p1 = corner_pts(z1)
    for k in range(4):
        nk = (k + 1) % 4
        add_strut(p1[k], p1[nk], 0.065, 4)
        add_strut(p0[k], p1[nk], 0.052, 4)
        add_strut(p0[nk], p1[k], 0.052, 4)

# Cantilevered observation cabin platform & ribbed octagonal-chamfered booth frame (z = 11.75 .. 14.35 m)
add_box(0.0, 0.0, 11.90, 3.45, 3.45, 0.30)  # cabin floor slab
add_box(0.0, 0.0, 12.45, 3.10, 3.10, 0.86)  # lower opaque steel parapet walls
# Corner mullions framing the wraparound viewing windows (z = 12.88 .. 14.18 m)
for sx in (-1.42, 1.42):
    for sy in (-1.42, 1.42):
        add_box(sx, sy, 13.52, 0.18, 0.18, 1.35)
for s in (-1.42, 1.42):
    add_box(s, 0.0, 13.52, 0.12, 0.14, 1.35)
    add_box(0.0, s, 13.52, 0.14, 0.12, 1.35)

# Upper cantilevered camera deck roof overhang & tubular safety railings (z = 14.20 .. 15.65 m)
add_box(0.0, 0.0, 14.32, 3.85, 3.85, 0.28)
# Upper camera roof guardrail posts & double rails
R_HW = 1.82
for sx in (-R_HW, 0.0, R_HW):
    for sy in (-R_HW, R_HW):
        add_box(sx, sy, 15.00, 0.07, 0.07, 1.12)
for sy in (0.0,):
    for sx in (-R_HW, R_HW):
        add_box(sx, sy, 15.00, 0.07, 0.07, 1.12)
for zr in (15.02, 15.52):
    add_box(0.0, -R_HW, zr, 2 * R_HW + 0.08, 0.06, 0.06)
    add_box(0.0, +R_HW, zr, 2 * R_HW + 0.08, 0.06, 0.06)
    add_box(-R_HW, 0.0, zr, 0.06, 2 * R_HW + 0.08, 0.06)
    add_box(+R_HW, 0.0, zr, 0.06, 2 * R_HW + 0.08, 0.06)

# Cantilevered front camera hood frame (seen clearly in Sha_Tin_Racecourse_23-10-2022_1_.jpg)
add_box(0.0, 1.88, 15.58, 2.40, 0.65, 0.16)
add_strut((-1.15, 1.82, 14.40), (-1.15, 2.15, 15.55), 0.055, 4)
add_strut((+1.15, 1.82, 14.40), (+1.15, 2.15, 15.55), 0.055, 4)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

mesh = bpy.data.meshes.new("ShatinPatrolTower")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("ShatinPatrolTower", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

split = obj.modifiers.new("PatrolSplit", "EDGE_SPLIT")
split.split_angle = math.radians(38.0)
bpy.ops.object.modifier_apply(modifier=split.name)

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "makeShatinPatrolTower",
    out_path,
    "Sha Tin Racecourse open steel lattice Stewards' Patrol & Camera Tower, Blender 5.2, 0.1 mm units.",
)
