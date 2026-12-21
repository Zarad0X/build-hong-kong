"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/happy-valley/winning-post.py -- src/landmarks/happy-valley/close/winning-post.js
Sculpted golden-yellow horseshoe Winning Post finish arch for Happy Valley Racecourse.
Metres. Origin at turf ground level (Z=0); spans X in [-2.6, +2.6] m, height 7.6 m.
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

# Sculpted chamfered hexagonal cross-section swept along a graceful horseshoe/parabolic arch (09.jpg & 02.jpg)
n_arc = 28
rings = []
for i in range(n_arc + 1):
    # Angle sweeps from -18 deg (base right) around crown (90 deg) to 198 deg (base left)
    u = i / n_arc
    ang = math.radians(-16.0 + u * 212.0)
    # Elongated horseshoe arch: radius 2.55 m horizontal, 4.95 m vertical above center z=2.25 m
    cx = 2.55 * math.cos(ang)
    cz = 2.25 + 4.95 * math.sin(ang)
    if cz < 0.0:
        cz = 0.0

    # Tangent along arch
    tx = -2.55 * math.sin(ang)
    tz = 4.95 * math.cos(ang)
    tlen = math.hypot(tx, tz)
    tx, tz = tx / tlen, tz / tlen
    # Outward normal in XZ plane
    nx, nz = tz, -tx

    # Taper radial depth: slender 0.34 m at bases, swelling dramatically to 0.72 m at crown!
    crown = math.sin(u * math.pi)
    rad_w = 0.18 + 0.19 * (crown ** 1.3)
    thick_y = 0.22 + 0.08 * crown

    # 8-point chamfered architectural section in local (n, y)
    sec = [
        (-rad_w * 0.78, -thick_y),
        (rad_w * 0.78, -thick_y),
        (rad_w, -thick_y * 0.62),
        (rad_w, thick_y * 0.62),
        (rad_w * 0.78, thick_y),
        (-rad_w * 0.78, thick_y),
        (-rad_w, thick_y * 0.62),
        (-rad_w, -thick_y * 0.62),
    ]
    ring = [bm.verts.new((cx + nx * dn, dy, cz + nz * dn)) for dn, dy in sec]
    rings.append(ring)

n_sec = len(rings[0])
for i in range(len(rings) - 1):
    r0, r1 = rings[i], rings[i + 1]
    for j in range(n_sec):
        jn = (j + 1) % n_sec
        bm.faces.new((r0[j], r0[jn], r1[jn], r1[j]))
bm.faces.new(list(reversed(rings[0])))
bm.faces.new(rings[-1])

# Twin flared base plinth shoes grounded solidly at Z=0
for sx in (-1, 1):
    px = sx * 2.45
    bmesh.ops.create_cube(
        bm,
        size=1.0,
        matrix=Matrix.Translation((px, 0.0, 0.22)) @ Matrix.Diagonal((0.92, 0.72, 0.44, 1.0)),
    )
    bmesh.ops.create_cube(
        bm,
        size=1.0,
        matrix=Matrix.Translation((px, 0.0, 0.56)) @ Matrix.Diagonal((0.70, 0.58, 0.26, 1.0)),
    )

# Crown circular medallion boss at apex (Z = 7.20 m) for HKJC finish crest
bmesh.ops.create_cone(
    bm,
    cap_ends=True,
    cap_tris=False,
    segments=20,
    radius1=0.62,
    radius2=0.58,
    depth=0.42,
    matrix=Matrix.Translation((0.0, 0.0, 7.22)) @ Matrix.Rotation(math.radians(90), 4, "X"),
)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("HVWinningPost")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("HVWinningPost", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

edge_split = obj.modifiers.new("SharpSplit", "EDGE_SPLIT")
edge_split.split_angle = math.radians(38)
bpy.ops.object.modifier_apply(modifier=edge_split.name)

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(obj.data, "hvWinningPost", out_path,
           "Happy Valley Racecourse sculpted golden Winning Post finish arch. Blender 5.2.6 LTS, 0.1 mm units.")
