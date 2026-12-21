"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/midlevels-escalator/stair_hood.py -- src/landmarks/midlevels-escalator/close/stair-hood.js
Sculpted barrel-vault exit staircase hood bay (evidenced at Wellington St & Cochrane St / Lyndhurst Terrace exits):
twin arched aluminum roof ribs, swept curved eaves gutter fascia, diagonal corner braces, and central ridge purlin.
Local metres: X across stair (-1.12..+1.12), Y along stair bay (-1.20..+1.20), Z up from eaves.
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

def add_box(bm_obj, cx, cy, cz, sx, sy, sz):
    ret = bmesh.ops.create_cube(bm_obj, size=1.0)
    for v in ret["verts"]:
        v.co.x = v.co.x * sx + cx
        v.co.y = v.co.y * sy + cy
        v.co.z = v.co.z * sz + cz

half_span = 1.12
rise = 0.34
R = (half_span * half_span + rise * rise) / (2.0 * rise)
zc = rise - R
half_ang = math.asin(half_span / R)

# Twin sculpted curved aluminum arch ribs at Y = -1.16 and Y = +1.16 (plus mid-rib at Y = 0)
rib_prof = [
    (-0.040, -0.055), ( 0.040, -0.055),
    ( 0.040,  0.055), (-0.040,  0.055),
]
for y_rib in (-1.16, 0.0, 1.16):
    frames = []
    for i in range(15):
        a = -half_ang + (2.0 * half_ang) * (i / 14.0)
        px = R * math.sin(a)
        pz = zc + R * math.cos(a)
        frames.append(((px, y_rib, pz), (0.0, 1.0, 0.0), (math.sin(a), 0.0, math.cos(a))))
    add_swept_profile(bm, rib_prof, frames, cap_ends=True)

# Swept curved eaves rainwater gutter fascia beams along both sides (X = +-1.12, Y = -1.22..+1.22)
for side in (-1.0, 1.0):
    # C-profile fascia gutter facing outward
    g_prof = [
        (0.00,  0.05), (0.09 * side,  0.05),
        (0.11 * side, -0.04), (0.11 * side, -0.15),
        (0.02 * side, -0.15), (0.02 * side, -0.08),
        (0.00, -0.08),
    ]
    if side < 0:
        g_prof = list(reversed(g_prof))
    g_frames = [
        ((side * 1.08, -1.22, 0.0), (1.0, 0.0, 0.0), (0.0, 0.0, 1.0)),
        ((side * 1.08,  1.22, 0.0), (1.0, 0.0, 0.0), (0.0, 0.0, 1.0)),
    ]
    add_swept_profile(bm, g_prof, g_frames, cap_ends=True)

# Central longitudinal skylight spine purlin & twin intermediate purlins
add_box(bm, 0.0, 0.0, rise + 0.01, 0.12, 2.42, 0.075)
for sx in (-0.58, 0.58):
    az = math.asin(sx / R)
    pz = zc + R * math.cos(az) + 0.02
    add_box(bm, sx, 0.0, pz, 0.06, 2.40, 0.045)

# Corner bracket collars where hood mounts onto tubular staircase posts
for side in (-1.0, 1.0):
    for yy in (-1.12, 1.12):
        add_box(bm, side * 1.08, yy, -0.20, 0.10, 0.10, 0.14)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

mesh = bpy.data.meshes.new("MLEStairHood")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("MLEStairHood", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

split = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
split.split_angle = math.radians(36.0)
bpy.ops.object.modifier_apply(modifier=split.name)

write_mesh(
    obj.data,
    "mleStairHood",
    sys.argv[sys.argv.index("--") + 1],
    "Central-Mid-Levels Escalator curved barrel-vault staircase exit hood bay, 0.1 mm units."
)
