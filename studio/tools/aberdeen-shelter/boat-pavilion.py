"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/aberdeen-shelter/boat-pavilion.py -- src/landmarks/aberdeen-shelter/close/boat-pavilion.js
Sculpt the iconic Aberdeen Promenade compact arched wooden sampan seating pavilion (圓拱舢舨造型涼亭, Ref 03 right!).
Features upturned curved sampan hull, built-in curved benches with slatted backrests, dark arched portal frames,
and a DENSE curved horizontal wood-slat shade canopy (24 close-set cedar battens).
Local metres: X length (-2.35..+2.35), Y width (-1.22..+1.22), Z up from boardwalk deck (0.0..2.72).
UV split: u in [0.02..0.68] = weathered cedar hull, benches & shade slats; u in [0.74..0.98] = dark steel/timber arch frames & posts.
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
dark_faces = set()


def add_swept_tube(points, rx, rz, sides=6, is_dark=False):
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
    created = []
    for i in range(n - 1):
        for s in range(sides):
            sn = (s + 1) % sides
            created.append(bm.faces.new((rings[i][s], rings[i][sn], rings[i + 1][sn], rings[i + 1][s])))
    created.append(bm.faces.new(list(reversed(rings[0]))))
    created.append(bm.faces.new(rings[-1]))
    if is_dark:
        dark_faces.update(created)
    return created


def add_box_slab(x0, x1, y0, y1, z0, z1, is_dark=False):
    vs = [
        bm.verts.new((x0, y0, z0)), bm.verts.new((x1, y0, z0)),
        bm.verts.new((x1, y1, z0)), bm.verts.new((x0, y1, z0)),
        bm.verts.new((x0, y0, z1)), bm.verts.new((x1, y0, z1)),
        bm.verts.new((x1, y1, z1)), bm.verts.new((x0, y1, z1)),
    ]
    created = [
        bm.faces.new((vs[3], vs[2], vs[1], vs[0])),
        bm.faces.new((vs[4], vs[5], vs[6], vs[7])),
    ]
    for a, b in [(0, 1), (1, 2), (2, 3), (3, 0)]:
        created.append(bm.faces.new((vs[a], vs[b], vs[b + 4], vs[a + 4])))
    if is_dark:
        dark_faces.update(created)


# 1) Sculpted wooden sampan-boat seat hull (length 4.5 m along X, compact upturned prows, Ref 03 right!)
BOAT_STATIONS = [
    (-2.28, 0.24, 0.28, 0.86),
    (-1.90, 0.68, 0.08, 0.68),
    (-1.35, 1.02, 0.04, 0.56),
    (-0.65, 1.18, 0.04, 0.52),
    ( 0.00, 1.22, 0.04, 0.50),
    ( 0.65, 1.18, 0.04, 0.52),
    ( 1.35, 1.02, 0.04, 0.56),
    ( 1.90, 0.68, 0.08, 0.68),
    ( 2.28, 0.24, 0.28, 0.86),
]

OUT_U = 9
WALL = 0.085


def boat_ring(x, hw, z0, z1, inset=0.0):
    pts = []
    hw_i = max(0.04, hw - inset)
    z0_i = z0 + inset * 0.85
    z1_i = z1 - (0.015 if inset > 0 else 0.0)
    for k in range(OUT_U):
        s = -1.0 + 2.0 * k / (OUT_U - 1)
        a = abs(s)
        y = s * hw_i * (a ** 0.72)
        z = z0_i + (z1_i - z0_i) * (a ** 1.55)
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

# Dark structural hull plinth base so boat sits firmly on boardwalk
add_box_slab(-1.55, 1.55, -0.78, 0.78, 0.0, 0.08, is_dark=True)

# 2) Built-in curved slatted wooden seating benches & backrests inside hull (Ref 03 right!)
for sy in (-1.0, 1.0):
    seat_pts = [Vector((x, sy * (0.76 - 0.06 * x * x), 0.46)) for x in (-1.35, -0.68, 0.0, 0.68, 1.35)]
    add_swept_tube(seat_pts, 0.24, 0.042, sides=4)
    # Slatted backrests leaning slightly outward
    for bz in (0.68, 0.84):
        back_pts = [Vector((x, sy * (0.98 - 0.07 * x * x), bz)) for x in (-1.30, -0.65, 0.0, 0.65, 1.30)]
        add_swept_tube(back_pts, 0.032, 0.065, sides=4)
    # Dark steel seat support legs
    for lx in (-1.10, 0.0, 1.10):
        add_swept_tube([Vector((lx, sy * 0.78, 0.08)), Vector((lx, sy * 0.96, 0.90))], 0.028, 0.028, sides=4, is_dark=True)

# 3) Deep curved dark-framed portal arches framing the arched sampan pavilion (3 strong ribs, Ref 03 right!)
for ax in (-1.42, 0.0, 1.42):
    arc_pts = []
    for j in range(17):
        ang = -0.14 + (math.pi + 0.28) * j / 16.0
        y = -math.cos(ang) * 1.18
        z = 0.62 + math.sin(ang) * 2.02
        if z < 0.05:
            z = 0.05
        arc_pts.append(Vector((ax, y, z)))
    # Outer dark structural hoop
    add_swept_tube(arc_pts, 0.058, 0.072, sides=6, is_dark=True)
    # Vertical side legs anchoring arch cleanly to deck
    for sy in (-1.18, 1.18):
        add_swept_tube([Vector((ax, sy, 0.0)), Vector((ax, sy, 0.66))], 0.052, 0.052, sides=6, is_dark=True)

# 4) DENSE Curved Horizontal Cedar Shade Slats spanning the full arched canopy (24 wide close-set slats!)
N_SLATS = 24
for j in range(N_SLATS):
    ang = 0.16 + (math.pi - 0.32) * j / (N_SLATS - 1)
    y = -math.cos(ang) * 1.24
    z = 0.62 + math.sin(ang) * 2.08
    slat_pts = []
    for k in range(7):
        u = -1.0 + 2.0 * k / 6.0
        x = u * 1.62
        dz = 0.07 * (u ** 2) * math.sin(ang)
        slat_pts.append(Vector((x, y, z + dz)))
    # Wide flat timber battens forming a dense slatted sun-hood matching Ref 03!
    add_swept_tube(slat_pts, 0.024, 0.068, sides=4)

# Inner curved dark-timber shade roof soffit strips along crown so canopy casts rich shade
for j in range(8):
    ang = 0.45 + (math.pi - 0.90) * j / 7.0
    y = -math.cos(ang) * 1.19
    z = 0.62 + math.sin(ang) * 2.02
    add_swept_tube([Vector((-1.48, y, z)), Vector((1.48, y, z))], 0.018, 0.045, sides=4, is_dark=True)

uv_layer = bm.loops.layers.uv.new("UVMap")
for face in bm.faces:
    is_d = face in dark_faces
    for loop in face.loops:
        co = loop.vert.co
        if is_d:
            u = 0.74 + 0.24 * max(0.0, min(1.0, (co.y + 1.3) / 2.6))
        else:
            u = 0.02 + 0.66 * max(0.0, min(1.0, (co.x + 2.4) / 4.8))
        v = max(0.02, min(0.98, (co.z + 0.1) / 2.85))
        loop[uv_layer].uv = (u, v)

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
    "Aberdeen Promenade compact arched wooden sampan seating pavilion with dense slatted canopy, dark arch ribs and built-in benches. Blender 5.2 LTS, 0.1 mm units.",
    uv=True,
    stable=True,
)
