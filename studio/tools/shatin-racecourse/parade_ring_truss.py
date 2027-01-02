"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/shatin-racecourse/parade_ring_truss.py -- src/landmarks/shatin-racecourse/close/parade-ring-truss.js

Sculpt one dense 3D triangular tubular steel space-truss arch spine, paired saddling-side V-struts,
and bold outward-leaning twin-mast cable-stayed pylon for the Sha Tin Racecourse Parade Ring Roof
(2004, Aedas LPT / MHS), instanced x6 across the 5 bays at 24.4 m spacing.
Upgraded in Round 3 with much denser space-frame truss web bays (28 segments + counter-diagonals +
transverse purlin cantilever outriggers) matching Parade_Ring_(6834953843).jpg (2012-01), while
preserving the exact praised sleek airfoil profile.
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
    return 10.6 + 13.8 * u + 4.4 * (math.sin(math.pi * u) ** 0.85)


def add_strut(p0, p1, r0, r1=None, sides=6):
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

    ring0, ring1 = [], []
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


# 1. Dense 3D triangular tubular steel space-truss arch spine spanning 97 m NW-SE (28 crisp bays!)
segs = 28
truss_h = 2.85
truss_hw = 1.24

top_l, top_r, bot_c = [], [], []
for i in range(segs + 1):
    u = i / segs
    by = HALF_SPAN_Y - u * (2.0 * HALF_SPAN_Y)
    z_top = spine_z(u) + 0.82
    depth = truss_h * (0.64 + 0.36 * math.sin(math.pi * u))
    top_l.append((-truss_hw, by, z_top))
    top_r.append((+truss_hw, by, z_top))
    bot_c.append((0.0, by, z_top - depth))

for i in range(segs):
    add_strut(top_l[i], top_l[i + 1], 0.27, 0.27, 6)
    add_strut(top_r[i], top_r[i + 1], 0.27, 0.27, 6)
    add_strut(bot_c[i], bot_c[i + 1], 0.31, 0.31, 6)
    # Dense triangular ring frame + alternating Warren/X spatial web diagonals
    add_strut(top_l[i], top_r[i], 0.15, 0.15, 4)
    add_strut(top_l[i], bot_c[i], 0.16, 0.16, 4)
    add_strut(top_r[i], bot_c[i], 0.16, 0.16, 4)
    if i % 2 == 0:
        add_strut(top_l[i], bot_c[i + 1], 0.14, 0.14, 4)
        add_strut(top_r[i], bot_c[i + 1], 0.14, 0.14, 4)
        add_strut(top_l[i], top_r[i + 1], 0.11, 0.11, 4)
    else:
        add_strut(bot_c[i], top_l[i + 1], 0.14, 0.14, 4)
        add_strut(bot_c[i], top_r[i + 1], 0.14, 0.14, 4)
        add_strut(top_r[i], top_l[i + 1], 0.11, 0.11, 4)
    # Lateral outrigger brackets tying into the dense transverse purlin ribs on both sides
    if i % 2 == 1 and 1 <= i <= segs - 1:
        tl = top_l[i]
        tr = top_r[i]
        bc = bot_c[i]
        add_strut(bc, (tl[0] - 1.35, tl[1], tl[2] + 0.22), 0.11, 0.10, 4)
        add_strut(bc, (tr[0] + 1.35, tr[1], tr[2] + 0.22), 0.11, 0.10, 4)
add_strut(top_l[-1], top_r[-1], 0.18, 0.18, 4)
add_strut(top_l[-1], bot_c[-1], 0.18, 0.18, 4)
add_strut(top_r[-1], bot_c[-1], 0.18, 0.18, 4)

# 2. Bold outward-leaning twin-mast cable-stayed steel pylon towering ~20 m above the airfoil roof (44.8 m!)
add_box(0.0, 43.2, 0.65, 3.6, 2.8, 1.3)
base_l = (-1.35, 43.2, 0.9)
base_r = (+1.35, 43.2, 0.9)
tip_l = (-0.38, 62.6, 44.8)
tip_r = (+0.38, 62.6, 44.8)
add_strut(base_l, tip_l, 0.72, 0.44, 8)
add_strut(base_r, tip_r, 0.72, 0.44, 8)
for frac in (0.28, 0.56, 0.80, 0.96):
    pl = Vector(base_l).lerp(Vector(tip_l), frac)
    pr = Vector(base_r).lerp(Vector(tip_r), frac)
    add_strut(pl, pr, 0.28, 0.28, 6)

# Rear tie-down anchor cable & tension block
add_box(0.0, 52.0, 0.55, 2.2, 2.2, 1.1)
add_strut((0.0, 52.0, 0.85), (0.0, 62.6, 44.5), 0.20, 0.20, 6)

# Fanned stay cables supporting the airfoil arch spine cleanly across the Parade Ring
pylon_mid = (0.0, 57.5, 33.5)
pylon_top = (0.0, 62.1, 43.8)
for u_idx, src in ((6, pylon_mid), (12, pylon_top), (19, pylon_top), (24, pylon_top)):
    add_strut(src, top_l[u_idx], 0.12, 0.12, 5)
    add_strut(src, top_r[u_idx], 0.12, 0.12, 5)

# 3. Bold Paired White V-Strut Columns right behind the NW Saddling Stalls (prominent in 2012 & 2014 photos!)
add_box(0.0, 29.8, 0.55, 2.6, 2.4, 1.1)
v_foot_l = (-0.65, 29.8, 0.85)
v_foot_r = (+0.65, 29.8, 0.85)
add_strut(v_foot_l, bot_c[3], 0.46, 0.38, 8)
add_strut(v_foot_r, bot_c[3], 0.46, 0.38, 8)
add_strut(v_foot_l, bot_c[8], 0.44, 0.36, 8)
add_strut(v_foot_r, bot_c[8], 0.44, 0.36, 8)
add_strut((0.0, 38.0, 0.7), bot_c[2], 0.42, 0.34, 8)

# 4. Tall SE tubular steel column anchoring cleanly into Grandstand I upper balcony deck
add_strut((0.0, -47.8, 10.0), bot_c[-1], 0.48, 0.38, 8)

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
    "Sha Tin Racecourse Parade Ring dense 3D space-truss spine, paired V-struts & towering pylon, Blender 5.2, 0.1 mm units.",
    stable=True,
)
