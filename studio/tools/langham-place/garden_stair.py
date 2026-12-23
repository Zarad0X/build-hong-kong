"""Blender 5.2.6 LTS recipe: Iconic curved concrete spiral staircase of Langham Place Public Open Space
(山東街休憩處 / Cordis Hotel South Garden).

Usage:
  blender -b --factory-startup --python-exit-code 1 -P studio/tools/langham-place/garden_stair.py -- src/landmarks/langham-place/close/garden-stair.js

100% deterministic pure-math bmesh construction (zero randomness, zero non-deterministic modifiers).
Calibrated to 24_open_space_2013.jpg (2013-07), 27_garden_2026_a.jpg (2026-06-25) & 32_garden_2022_29.jpg (2022-09):
  - Sweeping ~370-degree helical grey concrete ribbon stair rising from ground level (z = 0.0 m)
    out of the sunken dark reflective water pool up to the upper terrace/playground deck (z = 4.65 m).
  - Smooth sculpted curved underside soffit, crisp concrete risers & treads (28 steps), thick outer
    & inner concrete edge curbs (to receive the curved glass balustrades), central cylindrical
    support pier resting solidly inside the water pool, and an S-curved top landing tongue joining
    the upper terrace cleanly.
Local origin: center of spiral well at ground datum (Three.js: x=29.2, y=0.0, z=-61.5).
Blender Z-up -> Three.js Y-up (X, Z, -Y). Metres.
"""
import sys
sys.dont_write_bytecode = True
import bpy
import bmesh
import math
from pathlib import Path
from mathutils import Vector

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)
bm = bmesh.new()


def add_box_prism(p0, p1, p2, p3, z0, z1):
    """Add a closed 6-face prism with quad footprint (p0,p1,p2,p3) from z0 to z1."""
    b = [bm.verts.new((p[0], p[1], z0)) for p in (p0, p1, p2, p3)]
    t = [bm.verts.new((p[0], p[1], z1)) for p in (p0, p1, p2, p3)]
    bm.faces.new((b[3], b[2], b[1], b[0]))
    bm.faces.new((t[0], t[1], t[2], t[3]))
    for i in range(4):
        j = (i + 1) % 4
        bm.faces.new((b[i], b[j], t[j], t[i]))


def add_cylinder(cx, cy, r, z0, z1, segs=24):
    bot = [bm.verts.new((cx + r * math.cos(2 * math.pi * s / segs), cy + r * math.sin(2 * math.pi * s / segs), z0)) for s in range(segs)]
    top = [bm.verts.new((cx + r * math.cos(2 * math.pi * s / segs), cy + r * math.sin(2 * math.pi * s / segs), z1)) for s in range(segs)]
    for s in range(segs):
        s2 = (s + 1) % segs
        bm.faces.new((bot[s], bot[s2], top[s2], top[s]))
    cb = bm.verts.new((cx, cy, z0))
    ct = bm.verts.new((cx, cy, z1))
    for s in range(segs):
        s2 = (s + 1) % segs
        bm.faces.new((bot[s2], bot[s], cb))
        bm.faces.new((top[s], top[s2], ct))


# 1. Helical structural concrete ribbon (smooth curved underside soffit + raised side stringer curbs)
R_IN = 1.15
R_OUT = 3.15
H_TOP = 4.65
STEPS = 30
# Counter-clockwise in Blender XY == clockwise descending / counter-clockwise ascending in Three.js XZ (matches 24_open_space_2013.jpg!)
# Starts at east poolside footpath (a = -160 deg -> Three.js X=27.2, Z=-60.8) and coils +430 deg to north crest (a = +270 deg -> tangent +X West!)
A_START = math.radians(-160.0)
A_SPAN = math.radians(430.0)

SEGS = 64
THICK = 0.44  # structural slab belly thickness
CURB_H = 0.24 # raised concrete side curb holding glass balustrade shoes
CURB_W = 0.16

rings = []
for i in range(SEGS + 1):
    u = i / SEGS
    a = A_START + A_SPAN * u
    ca, sa = math.cos(a), math.sin(a)
    z_walk = H_TOP * u
    z_bot = max(-0.20, z_walk - THICK)
    # Cross-section profile (8 verts around outer curb -> walk deck -> inner curb -> smooth curved soffit)
    prof = [
        (R_IN,           z_bot),
        (R_OUT,          z_bot),
        (R_OUT,          z_walk + CURB_H),
        (R_OUT - CURB_W, z_walk + CURB_H),
        (R_OUT - CURB_W, z_walk),
        (R_IN + CURB_W,  z_walk),
        (R_IN + CURB_W,  z_walk + CURB_H),
        (R_IN,           z_walk + CURB_H),
    ]
    rings.append([bm.verts.new((r * ca, r * sa, z)) for (r, z) in prof])

n_p = len(rings[0])
for i in range(SEGS):
    r0, r1 = rings[i], rings[i + 1]
    for j in range(n_p):
        j2 = (j + 1) % n_p
        bm.faces.new((r0[j], r1[j], r1[j2], r0[j2]))
# End caps
bm.faces.new(list(reversed(rings[0])))
bm.faces.new(rings[-1])

# 2. Individual crisp horizontal concrete steps along the spiral (28 risers)
for s in range(STEPS):
    u0 = s / STEPS
    u1 = (s + 1) / STEPS
    a0 = A_START + A_SPAN * u0
    a1 = A_START + A_SPAN * u1
    z_top = H_TOP * u1
    z_base = max(0.0, H_TOP * u0 - 0.12)
    r_a = R_IN + CURB_W - 0.02
    r_b = R_OUT - CURB_W + 0.02
    p0 = (r_a * math.cos(a0), r_a * math.sin(a0))
    p1 = (r_b * math.cos(a0), r_b * math.sin(a0))
    p2 = (r_b * math.cos(a1), r_b * math.sin(a1))
    p3 = (r_a * math.cos(a1), r_a * math.sin(a1))
    add_box_prism(p0, p1, p2, p3, z_base, z_top)

# 3. Graceful C1-continuous S-curved upper concrete landing tongue connecting spiral north crest (a=270 deg, tangent +X)
#    westward cleanly onto the upper West terrace plaza (X=33.8..45.3, y=4.65 m) — matches 24_open_space_2013.jpg!
a_end = A_START + A_SPAN
r_mid = 0.5 * (R_IN + R_OUT)
half_w = 0.5 * (R_OUT - R_IN)
exit_c = Vector((r_mid * math.cos(a_end), r_mid * math.sin(a_end)))  # (0.0, -2.15) in Blender -> Three.js (29.2, 4.65, -59.35)
landing_pts = []
L_SEGS = 14
for k in range(L_SEGS + 1):
    t = k / L_SEGS
    # Smooth cosine S-curve from (0, -r_mid) to (+5.4, 0.0) -> Three.js X=34.6 (seated 0.8 m into upper West plaza!)
    px = exit_c.x + 5.4 * t
    py = exit_c.y * 0.5 * (1.0 + math.cos(t * math.pi))
    landing_pts.append(Vector((px, py)))

l_rings = []
for k in range(L_SEGS + 1):
    p = landing_pts[k]
    if k == 0:
        tg = (landing_pts[1] - landing_pts[0]).normalized()
    elif k == L_SEGS:
        tg = (landing_pts[-1] - landing_pts[-2]).normalized()
    else:
        tg = (landing_pts[k + 1] - landing_pts[k - 1]).normalized()
    nn = Vector((-tg.y, tg.x))  # outward left/right perpendicular
    z_walk = H_TOP
    z_bot = H_TOP - THICK
    prof_l = [
        (p - nn * half_w,                z_bot),
        (p + nn * half_w,                z_bot),
        (p + nn * half_w,                z_walk + CURB_H),
        (p + nn * (half_w - CURB_W),     z_walk + CURB_H),
        (p + nn * (half_w - CURB_W),     z_walk),
        (p - nn * (half_w - CURB_W),     z_walk),
        (p - nn * (half_w - CURB_W),     z_walk + CURB_H),
        (p - nn * half_w,                z_walk + CURB_H),
    ]
    l_rings.append([bm.verts.new((pt.x, pt.y, z)) for (pt, z) in prof_l])

for k in range(L_SEGS):
    r0, r1 = l_rings[k], l_rings[k + 1]
    for j in range(len(r0)):
        j2 = (j + 1) % len(r0)
        bm.faces.new((r0[j], r1[j], r1[j2], r0[j2]))
bm.faces.new(list(reversed(l_rings[0])))
bm.faces.new(l_rings[-1])

# 4. Sturdy grounded structural piers rising cleanly from the sunken pool floor (z = -0.22 m) to support the concrete spiral
add_cylinder(0.0, 0.0, 0.48, -0.22, 4.10, segs=20)
for deg, h_p in [(-70, 1.15), (20, 2.05), (110, 2.95), (200, 3.85), (265, 4.35)]:
    rad = math.radians(deg)
    add_cylinder(r_mid * math.cos(rad), r_mid * math.sin(rad), 0.26, -0.22, h_p, segs=14)
# Pier under S-curved upper landing tongue
add_cylinder(landing_pts[8].x, landing_pts[8].y, 0.32, -0.22, H_TOP - 0.30, segs=16)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

# Clean tri-planar concrete UVs (1 tile = 4 m)
uv_layer = bm.loops.layers.uv.new("UVMap")
for face in bm.faces:
    n = face.normal
    for loop in face.loops:
        co = loop.vert.co
        if abs(n.z) > 0.65:
            loop[uv_layer].uv = (co.x * 0.25, co.y * 0.25)
        elif abs(n.x) > abs(n.y):
            loop[uv_layer].uv = (co.y * 0.25, co.z * 0.25)
        else:
            loop[uv_layer].uv = (co.x * 0.25, co.z * 0.25)

mesh = bpy.data.meshes.new("GardenSpiralStair")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("GardenSpiralStair", mesh)
bpy.context.collection.objects.link(obj)
es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
es.split_angle = math.radians(42.0)
deps = bpy.context.evaluated_depsgraph_get()
eval_obj = obj.evaluated_get(deps)
eval_mesh = eval_obj.to_mesh()

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    eval_mesh,
    "lpGardenStair",
    out_path,
    "Curved grey concrete spiral staircase of Langham Place Public Open Space south of Cordis Hotel (Blender 5.2.6 LTS, 0.1 mm units).",
    uv=True,
)
eval_obj.to_mesh_clear()
