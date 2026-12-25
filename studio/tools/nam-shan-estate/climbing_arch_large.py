"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/nam-shan-estate/climbing_arch_large.py -- src/landmarks/nam-shan-estate/close/climbing-arch-large.js
Iconic Nam Shan Estate rooftop playground large dark-green semicircular metal climbing arch (9 rungs).
Metres, twin rails separated along X, arch spans Y (maps to Three.js Z), Z up (maps to Three.js Y).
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


def add_tube(bm, points, radius, segs=10, cap_ends=True):
    rings = []
    n = len(points)
    for i, p in enumerate(points):
        if i == 0:
            t = (points[1] - p).normalized()
        elif i == n - 1:
            t = (p - points[i - 1]).normalized()
        else:
            t = (points[i + 1] - points[i - 1]).normalized()
        ref = Vector((1.0, 0.0, 0.0)) if abs(t.x) < 0.85 else Vector((0.0, 0.0, 1.0))
        u = t.cross(ref).normalized()
        v = t.cross(u).normalized()
        ring = []
        for s in range(segs):
            a = 2.0 * math.pi * s / segs
            pos = p + (u * math.cos(a) + v * math.sin(a)) * radius
            ring.append(bm.verts.new(pos))
        rings.append(ring)
    for i in range(n - 1):
        r0, r1 = rings[i], rings[i + 1]
        for s in range(segs):
            sn = (s + 1) % segs
            bm.faces.new((r0[s], r0[sn], r1[sn], r1[s]))
    if cap_ends:
        bm.faces.new(list(reversed(rings[0])))
        bm.faces.new(rings[-1])


def add_cylinder_between(bm, p0, p1, radius, segs=10):
    d = p1 - p0
    if d.length < 1e-5:
        return
    add_tube(bm, [p0, p1], radius, segs=segs, cap_ends=True)


def arch_point(y_radius, straight_h, frac):
    # frac in [0, 1] along arch curve from -Y base to +Y base
    ang = math.pi * (1.0 - frac)
    return Vector((0.0, y_radius * math.cos(ang), straight_h + y_radius * math.sin(ang)))


bm = bmesh.new()

HALF_W = 0.36          # 0.72 m width between twin rails
Y_RAD = 1.66           # 3.32 m span
STRAIGHT_H = 0.22      # vertical foot leg height; crown z = 1.88 m
RAIL_R = 0.032         # 64 mm OD chunky painted steel pipe (matching 15/45.jpg)
RUNG_R = 0.022         # 44 mm OD horizontal rung pipe
COLLAR_R = 0.028
FLANGE_R = 0.066
FLANGE_H = 0.028

# Twin parallel semicircular curved tubular rails with short straight vertical legs
for side in (-1.0, 1.0):
    x = side * HALF_W
    pts = [Vector((x, -Y_RAD, 0.0)), Vector((x, -Y_RAD, STRAIGHT_H * 0.55))]
    steps = 30
    for k in range(steps + 1):
        pt = arch_point(Y_RAD, STRAIGHT_H, k / steps)
        pts.append(Vector((x, pt.y, pt.z)))
    pts.append(Vector((x, Y_RAD, STRAIGHT_H * 0.55)))
    pts.append(Vector((x, Y_RAD, 0.0)))
    add_tube(bm, pts, RAIL_R, segs=10, cap_ends=True)
    # Anchored circular steel base plates flush at z = 0
    for y_end in (-Y_RAD, Y_RAD):
        add_cylinder_between(
            bm,
            Vector((x, y_end, 0.0)),
            Vector((x, y_end, FLANGE_H)),
            FLANGE_R,
            segs=12,
        )

# 9 evenly spaced tubular horizontal rungs + subtle weld collars
N_RUNGS = 9
for i in range(N_RUNGS):
    # Angles from 13° to 167° matching 2024 photos (9 visible rungs including base legs & top crown)
    ang_deg = 13.0 + i * (154.0 / (N_RUNGS - 1))
    ang = math.radians(ang_deg)
    ry = Y_RAD * math.cos(ang)
    rz = STRAIGHT_H + Y_RAD * math.sin(ang)
    pL = Vector((-HALF_W, ry, rz))
    pR = Vector((HALF_W, ry, rz))
    add_cylinder_between(bm, pL, pR, RUNG_R, segs=8)
    # Weld collars where rung meets each rail
    for sgn in (-1.0, 1.0):
        c0 = Vector((sgn * (HALF_W - 0.018), ry, rz))
        c1 = Vector((sgn * (HALF_W - 0.052), ry, rz))
        add_cylinder_between(bm, c0, c1, COLLAR_R, segs=8)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("NamShanClimbingArchLarge")
bm.to_mesh(mesh)
bm.free()

write_mesh(
    mesh,
    "nseClimbingArchLarge",
    sys.argv[sys.argv.index("--") + 1],
    "Nam Shan Estate podium playground large 9-rung climbing arch (Blender 5.2.6 LTS), 0.1 mm units.",
)
