"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/midlevels-escalator/conduit_portal.py -- src/landmarks/midlevels-escalator/close/conduit-portal.js
Sculpted Conduit Road Terminus (23E) Portal Canopy & Twin Rounded Piers for the Central-Mid-Levels Escalator
(evidenced in Wikimedia 2017 & 2023 Conduit Rd photos).
Origin (0,0,0) at Conduit Rd pavement center between entry piers; portal faces -Y (Three.js +Z), descends toward +Y (Three.js -Z).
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

def add_box(bm_obj, cx, cy, cz, sx, sy, sz):
    ret = bmesh.ops.create_cube(bm_obj, size=1.0)
    for v in ret["verts"]:
        v.co.x = v.co.x * sx + cx
        v.co.y = v.co.y * sy + cy
        v.co.z = v.co.z * sz + cz

def add_cyl(bm_obj, cx, cy, z0, z1, r0, r1, segs=16):
    ring0 = [bm_obj.verts.new((cx + r0 * math.cos(2 * math.pi * i / segs), cy + r0 * math.sin(2 * math.pi * i / segs), z0)) for i in range(segs)]
    ring1 = [bm_obj.verts.new((cx + r1 * math.cos(2 * math.pi * i / segs), cy + r1 * math.sin(2 * math.pi * i / segs), z1)) for i in range(segs)]
    for i in range(segs):
        inext = (i + 1) % segs
        bm_obj.faces.new((ring0[i], ring0[inext], ring1[inext], ring1[i]))
    bm_obj.faces.new(list(reversed(ring0)))
    bm_obj.faces.new(ring1)

def add_swept_profile(bm_obj, profile_2d, frames, cap_ends=True):
    rings = []
    n = len(profile_2d)
    for (ox, oy, oz), (ux, uy, uz), (vx, vy, vz) in frames:
        ring = []
        for u, v in profile_2d:
            ring.append(bm_obj.verts.new((
                ox + u * ux + v * vx,
                oy + u * uy + v * vy,
                oz + u * uz + v * vz,
            )))
        rings.append(ring)
    for i in range(len(rings) - 1):
        r0, r1 = rings[i], rings[i + 1]
        for j in range(n):
            jn = (j + 1) % n
            bm_obj.faces.new((r0[j], r0[jn], r1[jn], r1[j]))
    if cap_ends and len(rings) >= 2:
        bm_obj.faces.new(list(reversed(rings[0])))
        bm_obj.faces.new(rings[-1])

# 1. Twin rounded beige-tiled entry piers at X = +-1.18, Y = 0.0 (with stepped plinth & reveal collars)
for side in (-1.0, 1.0):
    px = side * 1.18
    # Grounded plinth skirt & stepped lower pier drum
    add_cyl(bm, px, 0.0, -0.18, 0.16, 0.295, 0.285, 16)
    add_cyl(bm, px, 0.0,  0.16, 1.16, 0.265, 0.265, 16)
    # Waist coping collar ring matching adjoining balustrade height
    add_cyl(bm, px, 0.0,  1.16, 1.26, 0.285, 0.285, 16)
    # Upper cylindrical shaft & capital collar under portal eaves
    add_cyl(bm, px, 0.0,  1.26, 2.52, 0.245, 0.245, 16)
    add_cyl(bm, px, 0.0,  2.52, 2.66, 0.270, 0.270, 16)

    # Stepped sloped balustrade side wing running down alongside 23E (Y = 0.18 -> 2.35)
    # Four vertices on inner/outer side profiles creating crisp mitered slope coping!
    slope_dy = 0.44  # downward slope over 1.0 m run (~23.7 deg)
    wing_pts = [
        (0.18, -0.15), (0.18, 1.20),
        (0.70, 1.20), (2.35, 1.20 - 1.65 * slope_dy),
        (2.35, -0.15 - 1.65 * slope_dy),
    ]
    w_in  = [bm.verts.new((px - side * 0.15, y, z)) for y, z in wing_pts]
    w_out = [bm.verts.new((px + side * 0.15, y, z)) for y, z in wing_pts]
    m = len(wing_pts)
    if side > 0:
        bm.faces.new(w_in)
        bm.faces.new(list(reversed(w_out)))
        for i in range(m):
            jn = (i + 1) % m
            bm.faces.new((w_out[i], w_in[i], w_in[jn], w_out[jn]))
    else:
        bm.faces.new(list(reversed(w_in)))
        bm.faces.new(w_out)
        for i in range(m):
            jn = (i + 1) % m
            bm.faces.new((w_in[i], w_out[i], w_out[jn], w_in[jn]))

# 2. Heavy cantilevered champagne portal eaves beams with sharp downward knee-bend into 23E!
# Cross-section of eaves beam: u along X (width 0.34 m), v along vertical normal (height 0.44 m)
eave_prof = [
    (-0.17, -0.22), ( 0.17, -0.22),
    ( 0.17,  0.22), (-0.17,  0.22),
]
slope_ang = math.atan(0.44)
for side in (-1.0, 1.0):
    ex = side * 1.24
    # Horizontal forward brow (Y = -0.62 -> +0.44 at Z = 2.86), then bent downward to Y = +2.35
    y_end = 2.35
    z_end = 2.86 - (y_end - 0.44) * 0.44
    n_bend = (0.0, math.sin(slope_ang * 0.5), math.cos(slope_ang * 0.5))
    n_slp  = (0.0, math.sin(slope_ang), math.cos(slope_ang))
    frames = [
        ((ex, -0.62, 2.86), (1.0, 0.0, 0.0), (0.0, 0.0, 1.0)),
        ((ex,  0.44, 2.86), (1.0, 0.0, 0.0), n_bend),
        ((ex,  y_end, z_end), (1.0, 0.0, 0.0), n_slp),
    ]
    add_swept_profile(bm, eave_prof, frames, cap_ends=True)

# 3. Sculpted curved barrel-vault portal arch fascia ribs (front brow Y = -0.58, pier line Y = 0.0, knee Y = +0.44)
half_span = 1.24
rise = 0.44
R = (half_span * half_span + rise * rise) / (2.0 * rise)
zc = 2.86 + rise - R
half_ang = math.asin(half_span / R)

arch_prof_front = [(-0.075, -0.075), (0.075, -0.075), (0.075, 0.075), (-0.075, 0.075)]
arch_prof_inner = [(-0.048, -0.060), (0.048, -0.060), (0.048, 0.060), (-0.048, 0.060)]

for y_rib, prof in ((-0.56, arch_prof_front), (0.00, arch_prof_inner), (0.44, arch_prof_inner)):
    frames = []
    segs = 18
    for i in range(segs + 1):
        a = -half_ang + (2.0 * half_ang) * (i / segs)
        px = R * math.sin(a)
        pz = zc + R * math.cos(a)
        frames.append(((px, y_rib, pz), (0.0, 1.0, 0.0), (math.sin(a), 0.0, math.cos(a))))
    add_swept_profile(bm, prof, frames, cap_ends=True)

# 4. Cantilevered central soffit spine blade & suspended LED status housing box (16_conduit_near.jpg!)
add_box(bm, 0.0, -0.10, 2.84, 0.56, 1.18, 0.08)
add_box(bm, 0.0, -0.18, 2.50, 0.78, 0.16, 0.36)
# Twin hanger brackets from crown spine down to LED box
for sx in (-0.24, 0.24):
    add_box(bm, sx, -0.18, 2.74, 0.045, 0.055, 0.18)

# 5. Subtle longitudinal skylight purlins tying portal arch ribs together
for sx in (-0.64, 0.0, 0.64):
    a = math.asin(sx / R)
    pz = zc + R * math.cos(a) + 0.03
    add_box(bm, sx, -0.06, pz, 0.055, 1.06, 0.045)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

mesh = bpy.data.meshes.new("MLEConduitPortal")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("MLEConduitPortal", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

split = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
split.split_angle = math.radians(36.0)
bpy.ops.object.modifier_apply(modifier=split.name)

write_mesh(
    obj.data,
    "mleConduitPortal",
    sys.argv[sys.argv.index("--") + 1],
    "Central-Mid-Levels Escalator Conduit Road Terminus (23E) curved portal canopy and twin rounded entry piers, 0.1 mm units."
)
