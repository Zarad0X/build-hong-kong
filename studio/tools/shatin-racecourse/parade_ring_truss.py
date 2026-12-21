"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/shatin-racecourse/parade_ring_truss.py -- src/landmarks/shatin-racecourse/close/parade-ring-truss.js

Sculpt one structural arch-truss spine & leaning twin-mast cable-stayed pylon of the
Sha Tin Racecourse Parade Ring Roof (2004, Aedas LPT / MHS), instanced x6 across the 5 bays
at 24.4 m spacing (X = 36.2 .. 158.2 m).
Verified against ShaTinRaceCourse_Front.jpg, Sha_Tin_Racecourse_Overview_2009.jpg,
Sha_Tin_Racecourse_Covered_Parade_Ring_2014.jpg, and Parade_Ring_6834953843.jpg.

Local metres, origin at ground center of one spine (world local Z=-66.2):
  Blender +X -> Three.js +X (truss width +/- 0.95 m)
  Blender +Y -> Three.js -Z (NW toward Tai Po Road leaning cable-stayed pylon, by=+48.5..+62.0 m)
  Blender -Y -> Three.js +Z (SE toward Grandstand I upper balcony landing, by=-48.5 m)
  Blender +Z -> Three.js +Y (Up: arch spine 11.2..32.2 m, twin pylon masthead soaring to 43.8 m)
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

HALF_SPAN_Y = 48.5


def spine_z(u):
    return 11.2 + 16.5 * u + 11.5 * (math.sin(math.pi * u) ** 0.85)


def add_strut(p0, p1, r0, r1=None, sides=6):
    """Add a closed cylindrical/tapered steel tube between 3D points p0 and p1."""
    if r1 is None:
        r1 = r0
    v0 = Vector(p0)
    v1 = Vector(p1)
    axis = v1 - v0
    if axis.length < 1e-4:
        return
    z_dir = axis.normalized()
    ref = Vector((1.0, 0.0, 0.0)) if abs(z_dir.x) < 0.85 else Vector((0.0, 1.0, 0.0))
    x_dir = z_dir.cross(ref).normalized()
    y_dir = z_dir.cross(x_dir).normalized()

    ring0 = []
    ring1 = []
    for i in range(sides):
        ang = (2.0 * math.pi * i) / sides
        d = x_dir * math.cos(ang) + y_dir * math.sin(ang)
        ring0.append(bm.verts.new(v0 + d * r0))
        ring1.append(bm.verts.new(v1 + d * r1))
    for i in range(sides):
        j = (i + 1) % sides
        bm.faces.new((ring0[i], ring0[j], ring1[j], ring1[i]))
    bm.faces.new(list(reversed(ring0)))
    bm.faces.new(ring1)


def add_box(cx, cy, cz, sx, sy, sz):
    m = bmesh.ops.create_cube(bm, size=1.0)
    for v in m["verts"]:
        v.co.x = v.co.x * sx + cx
        v.co.y = v.co.y * sy + cy
        v.co.z = v.co.z * sz + cz


# 1. Curved 3D triangular space-truss arch spine spanning 97 m NW-SE
segs = 18
truss_h = 2.45
truss_hw = 0.96

top_l, top_r, bot_c = [], [], []
for i in range(segs + 1):
    u = i / segs
    by = HALF_SPAN_Y - u * (2.0 * HALF_SPAN_Y)
    z_top = spine_z(u) + 0.92
    depth = truss_h * (0.60 + 0.40 * math.sin(math.pi * u))
    top_l.append((-truss_hw, by, z_top))
    top_r.append((+truss_hw, by, z_top))
    bot_c.append((0.0, by, z_top - depth))

for i in range(segs):
    add_strut(top_l[i], top_l[i + 1], 0.24, 0.24, 6)
    add_strut(top_r[i], top_r[i + 1], 0.24, 0.24, 6)
    add_strut(bot_c[i], bot_c[i + 1], 0.28, 0.28, 6)
    add_strut(top_l[i], top_r[i], 0.14, 0.14, 4)
    add_strut(top_l[i], bot_c[i], 0.14, 0.14, 4)
    add_strut(top_r[i], bot_c[i], 0.14, 0.14, 4)
    add_strut(top_l[i], bot_c[i + 1], 0.12, 0.12, 4)
    add_strut(top_r[i], bot_c[i + 1], 0.12, 0.12, 4)
add_strut(top_l[-1], top_r[-1], 0.16, 0.16, 4)
add_strut(top_l[-1], bot_c[-1], 0.16, 0.16, 4)
add_strut(top_r[-1], bot_c[-1], 0.16, 0.16, 4)

# 2. Iconic NW inclined twin-mast cable-stayed steel pylon (leaning outward toward Tai Po Road, soaring to 43.8 m)
add_box(0.0, 43.2, 0.60, 3.2, 2.4, 1.2)  # concrete anchor pedestal
base_l = (-1.15, 43.2, 0.8)
base_r = (+1.15, 43.2, 0.8)
tip_l = (-0.34, 62.2, 43.8)
tip_r = (+0.34, 62.2, 43.8)
add_strut(base_l, tip_l, 0.56, 0.34, 8)
add_strut(base_r, tip_r, 0.56, 0.34, 8)
for frac in (0.34, 0.66, 0.94):
    pl = Vector(base_l).lerp(Vector(tip_l), frac)
    pr = Vector(base_r).lerp(Vector(tip_r), frac)
    add_strut(pl, pr, 0.22, 0.22, 6)

# Rear tie-down anchor cable & tension block
add_box(0.0, 51.5, 0.50, 1.8, 1.8, 1.0)
add_strut((0.0, 51.5, 0.8), (0.0, 62.2, 43.6), 0.16, 0.16, 6)

# Fanned cable stays supporting the curved arch spine across the Parade Ring
pylon_mid = (0.0, 57.0, 32.0)
pylon_top = (0.0, 61.7, 42.7)
for u_idx, src in ((4, pylon_mid), (8, pylon_top), (12, pylon_top)):
    add_strut(src, top_l[u_idx], 0.10, 0.10, 5)
    add_strut(src, top_r[u_idx], 0.10, 0.10, 5)

# 3. Sloped V-columns beneath the NW saddling-stall side (verified in Covered_Parade_Ring_2014.jpg)
add_box(0.0, 34.5, 0.45, 2.2, 2.2, 0.9)
nw_foot = (0.0, 34.5, 0.7)
add_strut(nw_foot, bot_c[2], 0.45, 0.36, 8)
add_strut(nw_foot, bot_c[5], 0.42, 0.34, 8)

# 4. Tall slender SE tubular steel column anchoring cleanly into Grandstand I rear roof deck
add_strut((0.0, -47.8, 10.0), bot_c[-1], 0.44, 0.36, 8)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

mesh = bpy.data.meshes.new("ShatinParadeSpine")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("ShatinParadeSpine", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

split = obj.modifiers.new("SpineSplit", "EDGE_SPLIT")
split.split_angle = math.radians(40.0)
bpy.ops.object.modifier_apply(modifier=split.name)

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "makeShatinParadeSpine",
    out_path,
    "Sha Tin Racecourse Parade Ring curved 3D space-truss spine & leaning cable-stayed pylon, Blender 5.2, 0.1 mm units.",
)
