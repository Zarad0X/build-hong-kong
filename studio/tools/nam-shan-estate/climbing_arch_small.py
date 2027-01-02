"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/nam-shan-estate/climbing_arch_small.py -- src/landmarks/nam-shan-estate/close/climbing-arch-small.js
Iconic Nam Shan Estate rooftop playground small cream-white semicircular metal climbing arch (5 rungs).
Metres, twin rails separated along X, arch spans Y (maps to Three.js Z), Z up (maps to Three.js Y).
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
            ring.append(bm.verts.new(p + (u * math.cos(a) + v * math.sin(a)) * radius))
        rings.append(ring)
    for i in range(n - 1):
        r0, r1 = rings[i], rings[i + 1]
        for s in range(segs):
            sn = (s + 1) % segs
            bm.faces.new((r0[s], r0[sn], r1[sn], r1[s]))
    if cap_ends:
        bm.faces.new(list(reversed(rings[0])))
        bm.faces.new(rings[-1])


def add_cylinder_between(bm, p0, p1, radius, segs=8):
    if (p1 - p0).length < 1e-5:
        return
    add_tube(bm, [p0, p1], radius, segs=segs, cap_ends=True)


bm = bmesh.new()

HALF_W = 0.27          # 0.54 m width between twin rails
Y_RAD = 0.66           # 1.32 m span
STRAIGHT_H = 0.15      # crown height = 0.81 m
RAIL_R = 0.026
RUNG_R = 0.019
COLLAR_R = 0.023
FLANGE_R = 0.055
FLANGE_H = 0.024

for side in (-1.0, 1.0):
    x = side * HALF_W
    pts = [Vector((x, -Y_RAD, 0.0)), Vector((x, -Y_RAD, STRAIGHT_H * 0.55))]
    steps = 22
    for k in range(steps + 1):
        ang = math.pi * (1.0 - k / steps)
        pts.append(Vector((x, Y_RAD * math.cos(ang), STRAIGHT_H + Y_RAD * math.sin(ang))))
    pts.append(Vector((x, Y_RAD, STRAIGHT_H * 0.55)))
    pts.append(Vector((x, Y_RAD, 0.0)))
    add_tube(bm, pts, RAIL_R, segs=10, cap_ends=True)
    for y_end in (-Y_RAD, Y_RAD):
        add_cylinder_between(bm, Vector((x, y_end, 0.0)), Vector((x, y_end, FLANGE_H)), FLANGE_R, segs=10)

N_RUNGS = 5
for i in range(N_RUNGS):
    ang = math.radians(18.0 + i * (144.0 / (N_RUNGS - 1)))
    ry = Y_RAD * math.cos(ang)
    rz = STRAIGHT_H + Y_RAD * math.sin(ang)
    add_cylinder_between(bm, Vector((-HALF_W, ry, rz)), Vector((HALF_W, ry, rz)), RUNG_R, segs=8)
    for sgn in (-1.0, 1.0):
        add_cylinder_between(
            bm,
            Vector((sgn * (HALF_W - 0.015), ry, rz)),
            Vector((sgn * (HALF_W - 0.042), ry, rz)),
            COLLAR_R,
            segs=8,
        )

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("NamShanClimbingArchSmall")
bm.to_mesh(mesh)
bm.free()

write_mesh(
    mesh,
    "nseClimbingArchSmall",
    sys.argv[sys.argv.index("--") + 1],
    "Nam Shan Estate podium playground small 5-rung climbing arch (Blender 5.2.6 LTS), 0.1 mm units.",
)
