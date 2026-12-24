"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/aberdeen-shelter/sampan-hull.py -- src/landmarks/aberdeen-shelter/close/sampan-hull.js
Loft a smooth, curved traditional Aberdeen Typhoon Shelter wooden sightseeing sampan & kai-to hull (Ref 07 & Ref 13!)
with rounded full bilges, gracefully swept sheerline, flared flat-nosed prow, inner floorboards, side benches,
diesel engine box and curved rubbing strakes.
Local metres: X beam (-1.30..+1.30), Y length (-4.12 bow -> +4.12 stern; Three.js +Z bow), Z up from waterline (0.0).
UV layout:
  Outer hull & sides: u along length (0 bow .. 1 stern), v = (z + 0.45) / 1.95 in [0.01..0.77] (waterline z=0 -> v=0.231)
  Deck, benches & inner floor: v in [0.80..0.98] for worn timber planking.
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

# 11 smooth stations with gracefully curved sheer & rounded fuller Cantonese wooden hull (Ref 07 & 13)
STATIONS = [
    (-4.12, 0.48,  0.16, 1.24, 0.56),
    (-3.68, 0.78, -0.14, 1.13, 0.70),
    (-3.05, 1.02, -0.32, 1.02, 0.80),
    (-2.25, 1.18, -0.39, 0.94, 0.88),
    (-1.25, 1.28, -0.42, 0.89, 0.92),
    (-0.15, 1.31, -0.43, 0.87, 0.94),
    ( 0.95, 1.29, -0.42, 0.88, 0.93),
    ( 1.95, 1.22, -0.39, 0.92, 0.89),
    ( 2.85, 1.12, -0.32, 0.97, 0.84),
    ( 3.55, 1.02, -0.22, 1.03, 0.78),
    ( 4.12, 0.90, -0.10, 1.09, 0.72),
]

WALL = 0.085
OUT_U = 11


def station_profile(y, hb, kz, sz, full, inset=0.0):
    pts = []
    hb_i = max(0.04, hb - inset)
    kz_i = kz + inset * 1.2
    sz_i = sz - (0.018 if inset > 0 else 0.0)
    for k in range(OUT_U):
        # Smooth circular-arc angular parameterization for rounder bilges (no boxy crease!)
        ang = -math.pi * 0.5 + math.pi * k / (OUT_U - 1)
        s = math.sin(ang)
        c = math.cos(ang)
        # Gentle tumblehome / flare curve matching Ref 07 & 13 wooden hulls
        x = s * hb_i * (1.0 - 0.14 * (1.0 - full) * (1.0 - abs(s)))
        z = kz_i + (sz_i - kz_i) * (1.0 - (c ** (1.35 + 0.45 * full)))
        pts.append(Vector((x, y, z)))
    return pts


outer_rings = []
inner_rings = []
for y, hb, kz, sz, full in STATIONS:
    outer_rings.append([bm.verts.new(p) for p in station_profile(y, hb, kz, sz, full, 0.0)])
    inner_rings.append([bm.verts.new(p) for p in station_profile(y, hb, kz, sz, full, WALL)])

n_st = len(STATIONS)
for i in range(n_st - 1):
    for k in range(OUT_U - 1):
        bm.faces.new((outer_rings[i][k], outer_rings[i + 1][k], outer_rings[i + 1][k + 1], outer_rings[i][k + 1]))
        bm.faces.new((inner_rings[i][k], inner_rings[i][k + 1], inner_rings[i + 1][k + 1], inner_rings[i + 1][k]))
    bm.faces.new((outer_rings[i][0], inner_rings[i][0], inner_rings[i + 1][0], outer_rings[i + 1][0]))
    bm.faces.new((inner_rings[i][-1], outer_rings[i][-1], outer_rings[i + 1][-1], inner_rings[i + 1][-1]))

# Curved Cantonese flat-nosed bow prow & rounded stern transom
for k in range(OUT_U - 1):
    bm.faces.new((outer_rings[0][k], outer_rings[0][k + 1], inner_rings[0][k + 1], inner_rings[0][k]))
    bm.faces.new((outer_rings[-1][k], inner_rings[-1][k], inner_rings[-1][k + 1], outer_rings[-1][k + 1]))


def add_plank(x0, x1, y0, y1, z_top, thick=0.055):
    vs = [
        bm.verts.new((x0, y0, z_top)), bm.verts.new((x1, y0, z_top)),
        bm.verts.new((x1, y1, z_top)), bm.verts.new((x0, y1, z_top)),
        bm.verts.new((x0, y0, z_top - thick)), bm.verts.new((x1, y0, z_top - thick)),
        bm.verts.new((x1, y1, z_top - thick)), bm.verts.new((x0, y1, z_top - thick)),
    ]
    bm.faces.new((vs[0], vs[1], vs[2], vs[3]))
    bm.faces.new((vs[7], vs[6], vs[5], vs[4]))
    for a, b in [(0, 1), (1, 2), (2, 3), (3, 0)]:
        bm.faces.new((vs[a], vs[a + 4], vs[b + 4], vs[b]))


# Raised flat bow boarding deck, inner sole floorboards, longitudinal side benches, stern helm deck & engine box
add_plank(-0.84, 0.84, -3.72, -2.05, 0.86, 0.065)
add_plank(-0.92, 0.92, -2.05,  2.55, 0.16, 0.055)
add_plank(-1.14, -0.72, -1.95, 2.35, 0.56, 0.055)
add_plank( 0.72,  1.14, -1.95, 2.35, 0.56, 0.055)
add_plank(-0.92, 0.92,  2.45,  3.95, 0.76, 0.065)
add_plank(-0.42, 0.42,  0.95,  2.35, 0.68, 0.46)
add_plank(-0.88, 0.88, -2.12, -1.98, 0.92, 0.74)
add_plank(-0.58, 0.58, -4.18, -3.96, 1.22, 0.16)
add_plank(-0.24, 0.24, -3.35, -3.15, 1.04, 0.16)

# Curved heavy timber rubbing strake fender rail along both sheerlines
for side in (-1.0, 1.0):
    rings = []
    for y, hb, kz, sz, full in STATIONS:
        cx = side * (hb + 0.035)
        cz = sz - 0.08
        r_pts = [
            bm.verts.new((cx - side * 0.040, y, cz - 0.050)),
            bm.verts.new((cx + side * 0.036, y, cz - 0.036)),
            bm.verts.new((cx + side * 0.036, y, cz + 0.036)),
            bm.verts.new((cx - side * 0.040, y, cz + 0.050)),
        ]
        rings.append(r_pts)
    for i in range(n_st - 1):
        for j in range(4):
            jn = (j + 1) % 4
            bm.faces.new((rings[i][j], rings[i][jn], rings[i + 1][jn], rings[i + 1][j]))
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])

# Assign height-mapped UVs (waterline z=0.0 sits at v=0.231!)
bm.normal_update()
uv_layer = bm.loops.layers.uv.new("UVMap")
for face in bm.faces:
    n = face.normal
    c = face.calc_center_median()
    is_inner_deck = (abs(c.x) < 1.15 and c.z > 0.05 and (n.z > 0.72 or abs(c.x) < 0.85))
    for loop in face.loops:
        co = loop.vert.co
        u = max(0.01, min(0.99, (co.y + 4.2) / 8.4))
        if is_inner_deck:
            v = 0.80 + 0.18 * max(0.0, min(1.0, (co.x + 1.3) / 2.6))
        else:
            v = max(0.01, min(0.77, (co.z + 0.45) / 1.95))
        loop[uv_layer].uv = (u, v)

mesh = bpy.data.meshes.new("AberdeenSampanHull")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("AberdeenSampanHull", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

bpy.ops.object.mode_set(mode="EDIT")
bpy.ops.mesh.select_all(action="SELECT")
bpy.ops.mesh.normals_make_consistent(inside=False)
bpy.ops.object.mode_set(mode="OBJECT")

write_mesh(
    obj.data,
    "makeAberdeenSampanHull",
    sys.argv[sys.argv.index("--") + 1],
    "Smooth curved traditional Aberdeen Typhoon Shelter sightseeing sampan and kai-to wooden hull with UVs. Blender 5.2 LTS, 0.1 mm units.",
    uv=True,
    stable=True,
)
