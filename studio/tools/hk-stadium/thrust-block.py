"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/hk-stadium/thrust-block.py -- src/landmarks/hk-stadium/close/thrust-block.js
Monumental smooth-planed concrete arch thrust block (abutment) & sleek rounded steel clevis pin-hinge
at the four springing feet of Hong Kong Stadium's twin tubular steel arches
(verified from RoofSupport.jpg, Entrance_stairs_201801.jpg & 2014(1)/(3) photos).
Origin at stair landing datum beneath pin-joint: pin center sits at Blender (0, 0, 5.8) -> Three.js (0, 5.8, 0).
Sloped front nose faces Blender -Y (Three.js +Z, outward toward Eastern Hospital Road / South hillside).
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

# Mathematically planar 4-sided trapezoidal concrete wedge (ZERO mid-cheek facet crease!):
# Side cheek planes follow exact linear equation: x = +-(1.65 - 0.125*z + 0.045*y)
# Front nose plane follows exact linear equation: y = -5.7 + (4.5/5.2)*z
# Rear plane follows exact linear equation:       y =  1.85 - (0.75/5.2)*z
# Buried footing extends to z = -2.2 so it grounds solidly into sloped stairs & hillside!
def wedge_ring(z):
    yf = -5.70 + (4.50 / 5.20) * z
    yr = 1.85 - (0.75 / 5.20) * z
    xf = 1.65 - 0.125 * z + 0.045 * yf
    xr = 1.65 - 0.125 * z + 0.045 * yr
    return [
        bm.verts.new((-xf, yf, z)),
        bm.verts.new((xf, yf, z)),
        bm.verts.new((xr, yr, z)),
        bm.verts.new((-xr, yr, z)),
    ]

# 2 clean end rings for the monolithic planar faces + buried base apron
r_bot = wedge_ring(-2.2)
r_top = wedge_ring(5.2)

for k in range(4):
    kn = (k + 1) % 4
    bm.faces.new((r_bot[k], r_bot[kn], r_top[kn], r_top[k]))
bm.faces.new(list(reversed(r_bot)))
bm.faces.new(r_top)

# Subtle sculpted chamfered crown shoulder transitioning from concrete top (z=5.2) to clevis seat (z=5.55)
r_cap_b = [bm.verts.new((v.co.x * 0.94, v.co.y * 0.94, 5.2)) for v in r_top]
r_cap_t = [bm.verts.new((v.co.x * 0.80, v.co.y * 0.72, 5.55)) for v in r_top]
for k in range(4):
    kn = (k + 1) % 4
    bm.faces.new((r_cap_b[k], r_cap_b[kn], r_cap_t[kn], r_cap_t[k]))
bm.faces.new(r_cap_t)

# Twin sleek rounded-top steel clevis ear plates rising on either side of the hinge pin at (0, 0, 5.8)
def add_clevis_ear(cx, half_t):
    # Profile in Blender Y-Z plane: flat seated base at z=5.25 rising smoothly into R=0.68 semicircle around (y=0, z=5.80)
    prof = [(-0.92, 5.20), (0.88, 5.20)]
    n_arc = 12
    for i in range(n_arc + 1):
        ang = math.radians(-10.0 + 200.0 * (i / n_arc))
        prof.append((0.68 * math.cos(ang), 5.80 + 0.68 * math.sin(ang)))
    v0 = [bm.verts.new((cx - half_t, py, pz)) for py, pz in prof]
    v1 = [bm.verts.new((cx + half_t, py, pz)) for py, pz in prof]
    n = len(prof)
    for i in range(n):
        ni = (i + 1) % n
        bm.faces.new((v0[i], v0[ni], v1[ni], v1[i]))
    bm.faces.new(list(reversed(v0)))
    bm.faces.new(v1)

add_clevis_ear(-0.76, 0.11)
add_clevis_ear(0.76, 0.11)

# Prominent circular steel bearing hinge pin (diameter 0.82 m) & machined end-cap collars centered at (0, 0, 5.8)
def add_x_cyl(x0, x1, radius, segs=18):
    r0, r1 = [], []
    for k in range(segs):
        a = 2.0 * math.pi * k / segs
        cy = radius * math.cos(a)
        cz = 5.80 + radius * math.sin(a)
        r0.append(bm.verts.new((x0, cy, cz)))
        r1.append(bm.verts.new((x1, cy, cz)))
    for k in range(segs):
        kn = (k + 1) % segs
        bm.faces.new((r0[k], r1[k], r1[kn], r0[kn]))
    bm.faces.new(list(reversed(r0)))
    bm.faces.new(r1)

add_x_cyl(-1.08, 1.08, 0.41, segs=18)
add_x_cyl(-1.18, -1.04, 0.30, segs=14)
add_x_cyl(1.04, 1.18, 0.30, segs=14)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("HKStadiumThrustBlock")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("HKStadiumThrustBlock", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

bevel = obj.modifiers.new("EdgeBevel", "BEVEL")
bevel.width = 0.05
bevel.segments = 1
bevel.angle_limit = math.radians(38)
bpy.ops.object.modifier_apply(modifier=bevel.name)

edge_split = obj.modifiers.new("SharpSplit", "EDGE_SPLIT")
edge_split.split_angle = math.radians(40)
bpy.ops.object.modifier_apply(modifier=edge_split.name)

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "hkStadiumThrustBlock",
    out_path,
    "Hong Kong Stadium smooth-planed concrete arch thrust block & rounded steel clevis pin-hinge. Blender 5.2.6 LTS, 0.1 mm units.",
)
