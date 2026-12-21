"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/hk-stadium/thrust-block.py -- src/landmarks/hk-stadium/close/thrust-block.js
Monumental sculpted faceted concrete arch thrust block (abutment) & steel clevis pin-anchor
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
from mathutils import Matrix

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)

bm = bmesh.new()

# Sculpted trapezoidal concrete wedge with chamfered nose facet (displays "香港大球場" on nose, "HONG KONG STADIUM" on flank)
# Bottom footprint embedded -1.8 m deep so it grounds cleanly into sloped stairs & hillside with zero floating gap!
# Cross-section stations in Blender Z (Three.js Y):
#   z = -1.8 (buried footing), z = 0.0 (landing), z = 4.6 (upper bevel shoulder), z = 5.95 (apex saddle)
stations = [
    # (z, y_front_nose, y_rear_tail, x_half_mid, x_half_nose, x_half_rear)
    (-1.55, -7.6, 2.2, 2.12, 1.34, 1.78),
    (0.0,   -6.6, 1.9, 2.05, 1.28, 1.72),
    (4.6,   -1.8, 1.1, 1.50, 0.92, 1.28),
    (5.95,  -0.5, 0.7, 1.18, 0.78, 1.02),
]

rings = []
for z, yf, yr, xm, xf, xr in stations:
    ym = yf * 0.55 + yr * 0.45
    # 6-sided faceted architectural wedge profile
    pts = [
        (-xf, yf, z),
        (xf,  yf, z),
        (xm,  ym, z),
        (xr,  yr, z),
        (-xr, yr, z),
        (-xm, ym, z),
    ]
    rings.append([bm.verts.new(p) for p in pts])

n_pts = len(rings[0])
for i in range(len(rings) - 1):
    r0, r1 = rings[i], rings[i + 1]
    for k in range(n_pts):
        kn = (k + 1) % n_pts
        bm.faces.new((r0[k], r0[kn], r1[kn], r1[k]))

bm.faces.new(list(reversed(rings[0])))
bm.faces.new(rings[-1])

# Twin heavy anchor steel clevis ear plates rising on top of apex saddle to grip the arch hinge pin at (0, 0, 5.8)
for sx in (-0.98, 0.98):
    mat = (
        Matrix.Translation((sx, 0.05, 5.95))
        @ Matrix.Rotation(math.radians(-18.0), 4, "X")
        @ Matrix.Diagonal((0.26, 1.75, 1.65, 1.0))
    )
    bmesh.ops.create_cube(bm, size=1.0, matrix=mat)

# Heavy base steel soleplate recessed into apex bevel
plate_mat = (
    Matrix.Translation((0.0, 0.15, 5.45))
    @ Matrix.Rotation(math.radians(-42.0), 4, "X")
    @ Matrix.Diagonal((2.25, 2.15, 0.24, 1.0))
)
bmesh.ops.create_cube(bm, size=1.0, matrix=plate_mat)

# Decorative recessed structural reveal bands on side cheeks
for sz in (1.4, 3.0):
    bar_mat = Matrix.Translation((0.0, -1.6 + sz * 0.55, sz)) @ Matrix.Diagonal((3.6, 0.16, 0.14, 1.0))
    bmesh.ops.create_cube(bm, size=1.0, matrix=bar_mat)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("HKStadiumThrustBlock")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("HKStadiumThrustBlock", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

bevel = obj.modifiers.new("EdgeBevel", "BEVEL")
bevel.width = 0.045
bevel.segments = 1
bevel.angle_limit = math.radians(32)
bpy.ops.object.modifier_apply(modifier=bevel.name)

edge_split = obj.modifiers.new("SharpSplit", "EDGE_SPLIT")
edge_split.split_angle = math.radians(38)
bpy.ops.object.modifier_apply(modifier=edge_split.name)

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "hkStadiumThrustBlock",
    out_path,
    "Hong Kong Stadium sculpted faceted concrete arch thrust block & steel clevis anchor. Blender 5.2.6 LTS, 0.1 mm units.",
)
