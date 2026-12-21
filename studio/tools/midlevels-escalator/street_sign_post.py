"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/midlevels-escalator/street_sign_post.py -- src/landmarks/midlevels-escalator/close/street-sign-post.js
Sculpted Hong Kong double-arrow pentagon/hexagon street name sign bezel & cylindrical galvanized post
(evidenced at Cochrane St & Lyndhurst Terrace Feb 2025 photos). Origin (0,0,0) at pavement base, face normal -Y (Three.js +Z).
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

def add_cyl(bm_obj, cx, cy, z0, z1, r0, r1, segs=14):
    ring0 = [bm_obj.verts.new((cx + r0 * math.cos(2 * math.pi * i / segs), cy + r0 * math.sin(2 * math.pi * i / segs), z0)) for i in range(segs)]
    ring1 = [bm_obj.verts.new((cx + r1 * math.cos(2 * math.pi * i / segs), cy + r1 * math.sin(2 * math.pi * i / segs), z1)) for i in range(segs)]
    for i in range(segs):
        inext = (i + 1) % segs
        bm_obj.faces.new((ring0[i], ring0[inext], ring1[inext], ring1[i]))
    bm_obj.faces.new(list(reversed(ring0)))
    bm_obj.faces.new(ring1)

def add_box(bm_obj, cx, cy, cz, sx, sy, sz):
    ret = bmesh.ops.create_cube(bm_obj, size=1.0)
    for v in ret["verts"]:
        v.co.x = v.co.x * sx + cx
        v.co.y = v.co.y * sy + cy
        v.co.z = v.co.z * sz + cz

# 1. Stepped cast base collar + galvanized tubular post (Z = -0.25..2.58 m) + domed top rain cap
add_cyl(bm, 0.0, 0.06, -0.25, 0.12, 0.072, 0.068, 14)
add_cyl(bm, 0.0, 0.06,  0.12, 0.20, 0.068, 0.044, 14)
add_cyl(bm, 0.0, 0.06,  0.20, 2.54, 0.042, 0.042, 14)
add_cyl(bm, 0.0, 0.06,  2.54, 2.60, 0.045, 0.022, 14)

# 2. Rear U-bolt clamp collars & horizontal aluminum stiffening rails holding the sign plate
for zs in (2.18, 2.38):
    add_cyl(bm, 0.0, 0.06, zs - 0.025, zs + 0.025, 0.054, 0.054, 14)
    add_box(bm, 0.0, 0.015, zs, 0.78, 0.028, 0.036)

# 3. Sculpted beveled HK double-arrow / chamfered-corner street sign backing plate
# Center at Z = 2.28, front face at Y = -0.012 (so graphic face at Three.js Z = +0.020 sits cleanly proud!)
w_half = 0.56
h_half = 0.175
cut = 0.045
plate_2d = [
    (-w_half + cut, -h_half),
    ( w_half - cut, -h_half),
    ( w_half,       -h_half + cut),
    ( w_half,        h_half - cut),
    ( w_half - cut,  h_half),
    (-w_half + cut,  h_half),
    (-w_half,        h_half - cut),
    (-w_half,       -h_half + cut),
]
# Beveled backing housing (Y = +0.012 back to -0.012 front rim)
back_v  = [bm.verts.new((x * 0.99,  0.012, 2.28 + z * 0.99)) for x, z in plate_2d]
front_v = [bm.verts.new((x,        -0.012, 2.28 + z))        for x, z in plate_2d]
n = len(plate_2d)
bm.faces.new(back_v)
bm.faces.new(list(reversed(front_v)))
for i in range(n):
    inext = (i + 1) % n
    bm.faces.new((front_v[i], front_v[inext], back_v[inext], back_v[i]))

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

mesh = bpy.data.meshes.new("MLEStreetSignPost")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("MLEStreetSignPost", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

split = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
split.split_angle = math.radians(36.0)
bpy.ops.object.modifier_apply(modifier=split.name)

write_mesh(
    obj.data,
    "mleStreetSignPost",
    sys.argv[sys.argv.index("--") + 1],
    "Hong Kong double-arrow beveled street sign frame and galvanized post, 0.1 mm units."
)
