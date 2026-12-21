"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/midlevels-escalator/lamp_post.py -- src/landmarks/midlevels-escalator/close/lamp-post.js
Sculpted Hong Kong Highways Dept tapered steel street lamp column with curved outreach arm and streamlined cobra-head luminaire
(evidenced on Cochrane St & Lyndhurst Terrace photos). Origin (0,0,0) at pavement base, arm reaches toward +X.
"""
import sys
sys.dont_write_bytecode = True
import math
from pathlib import Path
import bpy
import bmesh

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)

bm = bmesh.new()

def add_cyl(bm_obj, cx, cy, z0, z1, r0, r1, segs=12):
    ring0 = [bm_obj.verts.new((cx + r0 * math.cos(2 * math.pi * i / segs), cy + r0 * math.sin(2 * math.pi * i / segs), z0)) for i in range(segs)]
    ring1 = [bm_obj.verts.new((cx + r1 * math.cos(2 * math.pi * i / segs), cy + r1 * math.sin(2 * math.pi * i / segs), z1)) for i in range(segs)]
    for i in range(segs):
        inext = (i + 1) % segs
        bm_obj.faces.new((ring0[i], ring0[inext], ring1[inext], ring1[i]))
    bm_obj.faces.new(list(reversed(ring0)))
    bm_obj.faces.new(ring1)

def add_swept_circle(bm_obj, path_pts, radii, segs=10):
    rings = []
    n_p = len(path_pts)
    for idx, (p, r) in enumerate(zip(path_pts, radii)):
        if idx == 0:
            t = (path_pts[1][0] - p[0], path_pts[1][1] - p[1], path_pts[1][2] - p[2])
        elif idx == n_p - 1:
            t = (p[0] - path_pts[idx - 1][0], p[1] - path_pts[idx - 1][1], p[2] - path_pts[idx - 1][2])
        else:
            t = (path_pts[idx + 1][0] - path_pts[idx - 1][0], path_pts[idx + 1][1] - path_pts[idx - 1][1], path_pts[idx + 1][2] - path_pts[idx - 1][2])
        tl = math.hypot(*t) or 1.0
        tx, ty, tz = t[0] / tl, t[1] / tl, t[2] / tl
        # Curve stays in XZ plane (ty == 0), so v = (0, 1, 0), u = (-tz, 0, tx)
        ux, uy, uz = -tz, 0.0, tx
        ring = []
        for k in range(segs):
            a = 2.0 * math.pi * k / segs
            ca, sa = math.cos(a), math.sin(a)
            ring.append(bm_obj.verts.new((
                p[0] + r * ca * ux,
                p[1] + r * sa,
                p[2] + r * ca * uz,
            )))
        rings.append(ring)
    for i in range(len(rings) - 1):
        r0, r1 = rings[i], rings[i + 1]
        for j in range(segs):
            jn = (j + 1) % segs
            bm_obj.faces.new((r0[j], r0[jn], r1[jn], r1[j]))
    bm_obj.faces.new(list(reversed(rings[0])))
    bm_obj.faces.new(rings[-1])

# 1. Stepped octagonal base compartment (Z = -0.35..1.35) + tapered column shaft (Z = 1.35..6.30)
add_cyl(bm, 0.0, 0.0, -0.35, 1.25, 0.115, 0.105, 8)
add_cyl(bm, 0.0, 0.0,  1.25, 1.42, 0.105, 0.072, 12)
add_cyl(bm, 0.0, 0.0,  1.42, 6.28, 0.072, 0.044, 12)
add_cyl(bm, 0.0, 0.0,  6.28, 6.38, 0.048, 0.046, 12)

# 2. Smoothly curved outreach bracket arm reaching +1.32 m toward roadway (+X)
arm_pts = []
arm_rad = []
for i in range(11):
    t = i / 10.0
    # Smooth quadratic curve rising from (0.02, 0, 6.18) to (1.18, 0, 6.62)
    x = 0.02 + 1.16 * t
    z = 6.18 + 0.58 * t - 0.14 * t * t
    arm_pts.append((x, 0.0, z))
    arm_rad.append(0.036 - 0.010 * t)
add_swept_circle(bm, arm_pts, arm_rad, segs=10)

# 3. Sculpted oval cobra-head luminaire hood at tip (X = 1.16..1.76, Z = 6.55..6.72)
hood_sections = [
    # (x, half_y, z_bot, z_top)
    (1.12, 0.055, 6.57, 6.65),
    (1.24, 0.115, 6.56, 6.70),
    (1.46, 0.145, 6.55, 6.72),
    (1.66, 0.115, 6.56, 6.69),
    (1.76, 0.045, 6.58, 6.63),
]
h_rings = []
for x, hy, zb, zt in hood_sections:
    zm = (zb + zt) * 0.5
    hz = (zt - zb) * 0.5
    ring = []
    for k in range(10):
        a = 2.0 * math.pi * k / 10.0
        ring.append(bm.verts.new((x, hy * math.cos(a), zm + hz * math.sin(a))))
    h_rings.append(ring)
for i in range(len(h_rings) - 1):
    r0, r1 = h_rings[i], h_rings[i + 1]
    for j in range(10):
        jn = (j + 1) % 10
        bm.faces.new((r0[j], r1[j], r1[jn], r0[jn]))
bm.faces.new(list(reversed(h_rings[0])))
bm.faces.new(h_rings[-1])

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

mesh = bpy.data.meshes.new("MLELampPost")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("MLELampPost", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

split = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
split.split_angle = math.radians(38.0)
bpy.ops.object.modifier_apply(modifier=split.name)

write_mesh(
    obj.data,
    "mleLampPost",
    sys.argv[sys.argv.index("--") + 1],
    "Hong Kong Central tapered street lamp column with curved arm and cobra-head luminaire, 0.1 mm units."
)
