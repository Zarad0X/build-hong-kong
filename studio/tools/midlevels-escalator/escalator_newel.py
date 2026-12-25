"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/midlevels-escalator/escalator_newel.py -- src/landmarks/midlevels-escalator/close/escalator-newel.js
Sculpted curved stainless-steel escalator/travelator balustrade newel end-unit with sweeping 180-degree
handrail return C-profile, tapered decking, and lower skirt cheek. Origin (0,0,0) at deck base, nose facing -Y (Three.js +Z).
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

# 1. Sweeping 180-degree curved moving-handrail & newel rim (center at Y = 0.0, Z = 0.56, R = 0.38)
# Runs from straight top (Y = +0.55, Z = 0.94), curves around semicircular nose at Y = -0.38, returns underneath to Y = +0.18, Z = 0.18
R = 0.38
cz = 0.56
# Rounded C-section handrail profile (width 0.088 m along X, thickness 0.044 m radially)
hr_prof = [
    (-0.044, -0.020), (-0.032, -0.026), ( 0.032, -0.026), ( 0.044, -0.020),
    ( 0.044,  0.014), ( 0.028,  0.026), (-0.028,  0.026), (-0.044,  0.014),
]

path_pts = []
# Straight top incoming rail
path_pts.append(((0.0,  0.58, cz + R), (0.0, 0.0, 1.0)))
path_pts.append(((0.0,  0.00, cz + R), (0.0, 0.0, 1.0)))
# Semicircular curved newel nose (angle 0 at top -> pi at bottom, bowing toward -Y)
segs = 18
for i in range(1, segs + 1):
    a = math.pi * (i / segs)
    py = -R * math.sin(a)
    pz = cz + R * math.cos(a)
    # Outward radial normal in YZ plane: (0, -sin a, cos a)
    path_pts.append(((0.0, py, pz), (0.0, -math.sin(a), math.cos(a))))
# Return underside entry into lower stainless skirt box
path_pts.append(((0.0,  0.22, cz - R), (0.0, 0.0, -1.0)))

frames = [(pos, (1.0, 0.0, 0.0), nrm) for pos, nrm in path_pts]
add_swept_profile(bm, hr_prof, frames, cap_ends=True)

# 2. Inner brushed stainless curved newel cheek & recessed glass-holder fairing
inner_R = R - 0.035
cheek_pts = [
    ( 0.56, cz + inner_R),
    ( 0.00, cz + inner_R),
]
for i in range(1, 14):
    a = math.pi * (i / 14.0)
    cheek_pts.append((-inner_R * math.sin(a), cz + inner_R * math.cos(a)))
cheek_pts.extend([
    ( 0.00, cz - inner_R),
    ( 0.56, cz - inner_R),
])
# Extrude thin stainless glass-edge cheek (X = -0.024..+0.024)
left_v = [bm.verts.new((-0.024, y, z)) for y, z in cheek_pts]
right_v = [bm.verts.new(( 0.024, y, z)) for y, z in cheek_pts]
m = len(cheek_pts)
bm.faces.new(left_v)
bm.faces.new(list(reversed(right_v)))
for i in range(m):
    inext = (i + 1) % m
    bm.faces.new((left_v[i], right_v[i], right_v[inext], left_v[inext]))

# 3. Sculpted beveled stainless-steel lower skirt & tapered inner/outer deck housing
# Lower skirt pedestal from Z = 0.0 to 0.34, with chamfered nose at Y = -0.32..+0.58
add_box(bm, 0.0, 0.16, 0.14, 0.19, 0.84, 0.28)
# Angled upper bevel deck cap (trapezoidal extrusion along Y)
deck_x = [(-0.115, 0.28), (0.115, 0.28), (0.085, 0.36), (-0.085, 0.36)]
d_front = [bm.verts.new((x, -0.26, z)) for x, z in deck_x]
d_back  = [bm.verts.new((x,  0.58, z)) for x, z in deck_x]
bm.faces.new(list(reversed(d_front)))
bm.faces.new(d_back)
for i in range(4):
    inext = (i + 1) % 4
    bm.faces.new((d_front[i], d_front[inext], d_back[inext], d_back[i]))

# Handrail inlet rubber boot collar at lower return (Y = -0.14, Z = 0.19)
add_box(bm, 0.0, -0.26, 0.19, 0.13, 0.08, 0.12)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

mesh = bpy.data.meshes.new("MLEEscalatorNewel")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("MLEEscalatorNewel", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

split = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
split.split_angle = math.radians(36.0)
bpy.ops.object.modifier_apply(modifier=split.name)

write_mesh(
    obj.data,
    "mleEscalatorNewel",
    sys.argv[sys.argv.index("--") + 1],
    "Central-Mid-Levels Escalator sculpted curved stainless balustrade newel head, 0.1 mm units."
)
