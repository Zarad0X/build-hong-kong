"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/aberdeen-shelter/sampan-hull.py -- src/landmarks/aberdeen-shelter/close/sampan-hull.js
Loft a traditional Aberdeen Typhoon Shelter wooden sightseeing sampan & kai-to hull with flared bow, cockpit side benches and rubbing strake.
Local metres: X beam (-1.30..+1.30), Y length (-4.10 bow -> +4.10 stern; Three.js +Z bow), Z up from waterline (0.0).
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

# Cross-section stations based on Aberdeen sightseeing sampan (Ref 05) & Ap Lei Chau kai-to (Ref 28)
STATIONS = [
    (-4.10, 0.24,  0.14, 1.24, 0.42),
    (-3.55, 0.66, -0.18, 1.12, 0.62),
    (-2.75, 1.02, -0.34, 1.00, 0.78),
    (-1.65, 1.24, -0.40, 0.91, 0.88),
    (-0.40, 1.30, -0.42, 0.87, 0.90),
    ( 0.85, 1.28, -0.42, 0.88, 0.90),
    ( 2.05, 1.20, -0.38, 0.92, 0.86),
    ( 3.15, 1.06, -0.30, 0.98, 0.82),
    ( 4.10, 0.92, -0.16, 1.06, 0.78),
]

WALL = 0.085
OUT_U = 9


def station_profile(y, hb, kz, sz, full, inset=0.0):
    pts = []
    hb_i = max(0.04, hb - inset)
    kz_i = kz + inset * 1.25
    sz_i = sz - (0.018 if inset > 0 else 0.0)
    for k in range(OUT_U):
        s = -1.0 + 2.0 * k / (OUT_U - 1)
        a = abs(s)
        x = s * hb_i * (a ** (0.94 - 0.34 * full))
        z = kz_i + (sz_i - kz_i) * (a ** (1.60 + 0.50 * full))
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

# Closed flat bow boarding face (typical Cantonese flat-nosed sampan prow) & sloped stern transom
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


# Raised flat bow boarding deck, inner sole floorboards, longitudinal side benches & stern helm bench
add_plank(-0.82, 0.82, -3.65, -2.15, 0.84, 0.06)
add_plank(-0.88, 0.88, -2.15,  2.55, 0.14, 0.05)
add_plank(-1.14, -0.74, -2.00, 2.35, 0.56, 0.05)
add_plank( 0.74,  1.14, -2.00, 2.35, 0.56, 0.05)
add_plank(-0.92, 0.92,  2.45,  3.95, 0.76, 0.06)

# Heavy timber rubbing strake fender rail along both sheerlines
for side in (-1.0, 1.0):
    rings = []
    for y, hb, kz, sz, full in STATIONS:
        cx = side * (hb + 0.035)
        cz = sz - 0.08
        r_pts = [
            bm.verts.new((cx - side * 0.04, y, cz - 0.05)),
            bm.verts.new((cx + side * 0.035, y, cz - 0.035)),
            bm.verts.new((cx + side * 0.035, y, cz + 0.035)),
            bm.verts.new((cx - side * 0.04, y, cz + 0.05)),
        ]
        rings.append(r_pts)
    for i in range(n_st - 1):
        for j in range(4):
            jn = (j + 1) % 4
            bm.faces.new((rings[i][j], rings[i][jn], rings[i + 1][jn], rings[i + 1][j]))
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])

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
    "Traditional Aberdeen Typhoon Shelter sightseeing sampan and kai-to wooden hull. Blender 5.2 LTS, 0.1 mm units.",
)
