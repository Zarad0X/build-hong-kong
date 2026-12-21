"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/aberdeen-shelter/boat-pavilion.py -- src/landmarks/aberdeen-shelter/close/boat-pavilion.js
Sculpt the iconic Aberdeen Promenade wooden fishing-boat seating pavilion (漁船造型涼亭) seen on the boardwalk plaza (Ref 21).
Local metres: X length (-3.4..+3.4), Y width (-1.25..+1.25), Z up from boardwalk deck (0.0).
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


def add_swept_tube(points, rx, rz, sides=6):
    rings = []
    n = len(points)
    for i, p in enumerate(points):
        if i == 0:
            t = (points[1] - points[0]).normalized()
        elif i == n - 1:
            t = (points[-1] - points[-2]).normalized()
        else:
            t = (points[i + 1] - points[i - 1]).normalized()
        up = Vector((0, 0, 1)) if abs(t.z) < 0.92 else Vector((1, 0, 0))
        u = t.cross(up).normalized()
        v = u.cross(t).normalized()
        ring = []
        for s in range(sides):
            ang = 2.0 * math.pi * s / sides
            pt = p + u * (math.cos(ang) * rx) + v * (math.sin(ang) * rz)
            ring.append(bm.verts.new(pt))
        rings.append(ring)
    for i in range(n - 1):
        for s in range(sides):
            sn = (s + 1) % sides
            bm.faces.new((rings[i][s], rings[i][sn], rings[i + 1][sn], rings[i + 1][s]))
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])


# 1) Sculpted wooden sampan-boat seat hull (length 6.8 m along X, sweeping upward at both prows)
BOAT_STATIONS = [
    (-3.35, 0.16, 0.42, 1.08),
    (-2.80, 0.56, 0.14, 0.88),
    (-2.05, 0.92, 0.06, 0.72),
    (-1.10, 1.12, 0.04, 0.62),
    ( 0.00, 1.16, 0.04, 0.60),
    ( 1.10, 1.12, 0.04, 0.62),
    ( 2.05, 0.92, 0.06, 0.72),
    ( 2.80, 0.56, 0.14, 0.88),
    ( 3.35, 0.16, 0.42, 1.08),
]

OUT_U = 7
WALL = 0.09


def boat_ring(x, hw, z0, z1, inset=0.0):
    pts = []
    hw_i = max(0.03, hw - inset)
    z0_i = z0 + inset * 0.9
    z1_i = z1 - (0.015 if inset > 0 else 0.0)
    for k in range(OUT_U):
        s = -1.0 + 2.0 * k / (OUT_U - 1)
        a = abs(s)
        y = s * hw_i * (a ** 0.78)
        z = z0_i + (z1_i - z0_i) * (a ** 1.65)
        pts.append(Vector((x, y, z)))
    return pts


o_rings = [[bm.verts.new(p) for p in boat_ring(*st, 0.0)] for st in BOAT_STATIONS]
i_rings = [[bm.verts.new(p) for p in boat_ring(*st, WALL)] for st in BOAT_STATIONS]
for i in range(len(BOAT_STATIONS) - 1):
    for k in range(OUT_U - 1):
        bm.faces.new((o_rings[i][k], o_rings[i + 1][k], o_rings[i + 1][k + 1], o_rings[i][k + 1]))
        bm.faces.new((i_rings[i][k], i_rings[i][k + 1], i_rings[i + 1][k + 1], i_rings[i + 1][k]))
    bm.faces.new((o_rings[i][0], i_rings[i][0], i_rings[i + 1][0], o_rings[i + 1][0]))
    bm.faces.new((i_rings[i][-1], o_rings[i][-1], o_rings[i + 1][-1], i_rings[i + 1][-1]))
for k in range(OUT_U - 1):
    bm.faces.new((o_rings[0][k], o_rings[0][k + 1], i_rings[0][k + 1], i_rings[0][k]))
    bm.faces.new((o_rings[-1][k], i_rings[-1][k], i_rings[-1][k + 1], o_rings[-1][k + 1]))

# Internal wooden seating benches along both inner sides of boat hull
for sy in (-0.72, 0.72):
    pts = [Vector((x, sy, 0.45)) for x in (-1.85, 0.0, 1.85)]
    add_swept_tube(pts, 0.22, 0.04, sides=4)

# 2) Three parabolic arched ribs framing the sampan-canopy pavilion (Ref 21)
ARCH_XS = (-1.95, 0.0, 1.95)
for ax in ARCH_XS:
    arc_pts = []
    for j in range(15):
        ang = -0.18 + (math.pi + 0.36) * j / 14.0
        # Horseshoe arch springing from gunwale up to z=2.55 m
        y = -math.cos(ang) * 1.18
        z = 0.56 + math.sin(ang) * 1.98
        if z < 0.46:
            z = 0.46
        arc_pts.append(Vector((ax, y, z)))
    add_swept_tube(arc_pts, 0.055, 0.065, sides=6)

# 3) Curved horizontal slatted-timber shade battens spanning across the arched canopy (15 slats!)
for j in range(15):
    ang = 0.26 + (math.pi - 0.52) * j / 14.0
    y = -math.cos(ang) * 1.24
    z = 0.56 + math.sin(ang) * 2.04
    # Slight upward camber at ends evoking traditional woven bamboo sampan hood
    slat_pts = []
    for k in range(9):
        u = -1.0 + 2.0 * k / 8.0
        x = u * 2.38
        dz = 0.14 * (u ** 2) * math.sin(ang)
        slat_pts.append(Vector((x, y, z + dz)))
    add_swept_tube(slat_pts, 0.028, 0.052, sides=4)

# Ground support pedestals under hull keel so it never floats
for px in (-1.65, 0.0, 1.65):
    add_swept_tube([Vector((px, -0.58, 0.0)), Vector((px, 0.58, 0.0))], 0.14, 0.09, sides=4)

mesh = bpy.data.meshes.new("AberdeenBoatPavilion")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("AberdeenBoatPavilion", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

bpy.ops.object.mode_set(mode="EDIT")
bpy.ops.mesh.select_all(action="SELECT")
bpy.ops.mesh.normals_make_consistent(inside=False)
bpy.ops.object.mode_set(mode="OBJECT")

write_mesh(
    obj.data,
    "makeAberdeenBoatPavilion",
    sys.argv[sys.argv.index("--") + 1],
    "Aberdeen Promenade wooden fishing-boat shaped seating pavilion with curved timber canopy. Blender 5.2 LTS, 0.1 mm units.",
)
