"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/happy-valley/canopy-column.py -- src/landmarks/happy-valley/close/canopy-column.js
Sculpted V-strut steel tree-column for Happy Valley Racecourse Public Entrance glass canopy.
Metres. Origin at forecourt paving (Z=0); 4 inclined tubular steel struts splay to Z=7.35 m.
"""
import sys
sys.dont_write_bytecode = True
import math
from pathlib import Path
import bpy
import bmesh
from mathutils import Matrix, Vector

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)

bm = bmesh.new()

def add_cyl(p0, p1, r0, r1=None, segs=16):
    if r1 is None:
        r1 = r0
    v0, v1 = Vector(p0), Vector(p1)
    dv = v1 - v0
    length = dv.length
    if length < 1e-5:
        return
    mid = (v0 + v1) * 0.5
    quat = dv.normalized().to_track_quat("Z", "Y")
    mat = Matrix.Translation(mid) @ quat.to_matrix().to_4x4()
    bmesh.ops.create_cone(
        bm,
        cap_ends=True,
        cap_tris=False,
        segments=segs,
        radius1=r0,
        radius2=r1,
        depth=length,
        matrix=mat,
    )

# 1. Cylindrical clad base plinth drum with architectural shadow reveal collars (matches 01.jpg / 02.jpg)
add_cyl((0, 0, 0.0), (0, 0, 0.16), 0.72, 0.70, segs=20)      # base granite kerb ring
add_cyl((0, 0, 0.16), (0, 0, 2.28), 0.62, 0.62, segs=20)     # main cylindrical silver-grey plinth drum
add_cyl((0, 0, 2.28), (0, 0, 2.38), 0.56, 0.56, segs=20)     # recessed shadow groove
add_cyl((0, 0, 2.38), (0, 0, 2.54), 0.65, 0.54, segs=20)     # cast-steel cap collar

# 2. Four splayed inclined tubular steel V-struts radiating up to the tilted glass roof canopy
# Canopy slopes upward toward street (+Z in Three.js -> -Y in Blender)
strut_tops = [
    (-2.05, -1.55, 7.55),
    (2.05, -1.55, 7.55),
    (-1.90, 1.55, 6.90),
    (1.90, 1.55, 6.90),
]
for tx, ty, tz in strut_tops:
    # Lower cast-steel clevis boot on plinth cap
    bx, by, bz = tx * 0.16, ty * 0.16, 2.48
    add_cyl((bx, by, bz), (bx * 1.4, by * 1.4, 2.92), 0.17, 0.145, segs=12)
    # Main tapered circular steel strut
    add_cyl((bx * 1.4, by * 1.4, 2.92), (tx, ty, tz - 0.25), 0.135, 0.125, segs=12)
    # Upper pinned clevis knuckle & bolted canopy beam flange plate
    add_cyl((tx, ty, tz - 0.28), (tx, ty, tz), 0.16, 0.20, segs=10)
    bmesh.ops.create_cube(
        bm,
        size=1.0,
        matrix=Matrix.Translation((tx, ty, tz + 0.04)) @ Matrix.Diagonal((0.44, 0.44, 0.08, 1.0)),
    )

# Horizontal perimeter tie collar linking the four struts near base node
for i in range(4):
    a = strut_tops[i]
    b = strut_tops[(i + 1) % 4]
    p0 = (a[0] * 0.28, a[1] * 0.28, 3.40)
    p1 = (b[0] * 0.28, b[1] * 0.28, 3.40)
    add_cyl(p0, p1, 0.042, 0.042, segs=8)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("HVCanopyColumn")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("HVCanopyColumn", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

edge_split = obj.modifiers.new("SharpSplit", "EDGE_SPLIT")
edge_split.split_angle = math.radians(38)
bpy.ops.object.modifier_apply(modifier=edge_split.name)

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(obj.data, "hvCanopyColumn", out_path,
           "Happy Valley Racecourse Public Entrance V-strut canopy tree-column. Blender 5.2.6 LTS, 0.1 mm units.")
