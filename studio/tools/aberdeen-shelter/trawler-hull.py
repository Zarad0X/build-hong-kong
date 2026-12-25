"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/aberdeen-shelter/trawler-hull.py -- src/landmarks/aberdeen-shelter/close/trawler-hull.js
Loft a traditional Hong Kong wooden stern trawler hull seen in Aberdeen Typhoon Shelter.
Local metres: X beam (-2.6..+2.6), Y length (-9.3 bow -> +9.3 stern; Three.js +Z bow), Z up from waterline (0.0).
UV layout:
  Outer hull & bulwark: u along length (0 bow .. 1 stern), v = (z + 1.15) / 4.0 in [0.01..0.78] (waterline z=0 -> v=0.2875)
  Deck & hatches: v in [0.80..0.98] for weathered caulked timber deck planking.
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

# Stations: (y, half_beam, keel_z, sheer_z, bilge_fullness, flare)
STATIONS = [
    (-9.30, 0.09,  0.14, 2.74, 0.25, 0.36),
    (-8.55, 0.62, -0.38, 2.54, 0.42, 0.31),
    (-7.50, 1.28, -0.82, 2.28, 0.58, 0.26),
    (-6.20, 1.88, -1.02, 2.00, 0.72, 0.20),
    (-4.60, 2.28, -1.10, 1.76, 0.82, 0.14),
    (-2.60, 2.52, -1.12, 1.56, 0.88, 0.10),
    ( 0.00, 2.60, -1.12, 1.48, 0.90, 0.08),
    ( 2.60, 2.56, -1.08, 1.52, 0.88, 0.07),
    ( 4.80, 2.46, -0.98, 1.62, 0.86, 0.06),
    ( 6.80, 2.34, -0.84, 1.74, 0.83, 0.05),
    ( 8.20, 2.22, -0.68, 1.85, 0.81, 0.04),
    ( 9.30, 2.10, -0.54, 1.94, 0.80, 0.04),
]

BULWARK_T = 0.16
DECK_Z = 1.04
OUT_U = 11


def deck_z_at(y):
    return DECK_Z + (0.52 * max(0.0, (-y - 4.8) / 4.5))


def hull_ring(y, hb, kz, sz, full, flare, inset=0.0):
    pts = []
    hb_i = max(0.03, hb - inset)
    kz_i = kz if inset == 0.0 else DECK_Z
    sz_i = sz - (0.02 if inset > 0 else 0.0)
    dz = deck_z_at(y)
    for k in range(OUT_U):
        s = -1.0 + 2.0 * k / (OUT_U - 1)
        a = abs(s)
        if inset == 0.0:
            x = s * hb_i * (a ** (0.86 - 0.28 * full)) * (1.0 + flare * (a ** 2.4))
            z = kz_i + (sz_i - kz_i) * (a ** (1.45 + 0.55 * full))
        else:
            if a < 0.72:
                x = s * hb_i * 0.96
                z = dz
            else:
                t = (a - 0.72) / 0.28
                x = s * hb_i * (0.94 + 0.06 * t) * (1.0 + flare * 0.85 * (a ** 2.4))
                z = dz + (sz_i - dz) * t
        pts.append(Vector((x, y, z)))
    return pts


outer_rings = []
inner_rings = []
for st in STATIONS:
    outer_rings.append([bm.verts.new(p) for p in hull_ring(*st, 0.0)])
    inner_rings.append([bm.verts.new(p) for p in hull_ring(*st, BULWARK_T)])

n_st = len(STATIONS)
for i in range(n_st - 1):
    for k in range(OUT_U - 1):
        bm.faces.new((outer_rings[i][k], outer_rings[i + 1][k], outer_rings[i + 1][k + 1], outer_rings[i][k + 1]))
        bm.faces.new((inner_rings[i][k], inner_rings[i][k + 1], inner_rings[i + 1][k + 1], inner_rings[i + 1][k]))
    bm.faces.new((outer_rings[i][0], inner_rings[i][0], inner_rings[i + 1][0], outer_rings[i + 1][0]))
    bm.faces.new((inner_rings[i][-1], outer_rings[i][-1], outer_rings[i + 1][-1], inner_rings[i + 1][-1]))

for k in range(OUT_U - 1):
    bm.faces.new((outer_rings[0][k], outer_rings[0][k + 1], inner_rings[0][k + 1], inner_rings[0][k]))
    bm.faces.new((outer_rings[-1][k], inner_rings[-1][k], inner_rings[-1][k + 1], outer_rings[-1][k + 1]))

# Prominent heavy timber rubbing strakes (2 rows along each side)
for z_off in (-0.22, -0.62):
    for side in (-1.0, 1.0):
        rings = []
        for y, hb, kz, sz, full, flare in STATIONS:
            cx = side * (hb * (1.0 + flare * 0.9) + 0.045)
            cz = sz + z_off
            w = 0.08
            h = 0.068
            pts = [
                bm.verts.new((cx - side * w, y, cz - h)),
                bm.verts.new((cx + side * w, y, cz - h * 0.85)),
                bm.verts.new((cx + side * w, y, cz + h * 0.85)),
                bm.verts.new((cx - side * w, y, cz + h)),
            ]
            rings.append(pts)
        for i in range(n_st - 1):
            for j in range(4):
                jn = (j + 1) % 4
                bm.faces.new((rings[i][j], rings[i][jn], rings[i + 1][jn], rings[i + 1][j]))
        bm.faces.new(list(reversed(rings[0])))
        bm.faces.new(rings[-1])


def add_box(cx, cy, cz, sx, sy, sz, pitch=0.0):
    hx, hy, hz = sx * 0.5, sy * 0.5, sz * 0.5
    cp, sp = math.cos(pitch), math.sin(pitch)
    corners = [
        (-hx, -hy, -hz), (hx, -hy, -hz), (hx, hy, -hz), (-hx, hy, -hz),
        (-hx, -hy,  hz), (hx, -hy,  hz), (hx, hy,  hz), (-hx, hy,  hz),
    ]
    vs = []
    for x, y, z in corners:
        ry = y * cp - z * sp
        rz = y * sp + z * cp
        vs.append(bm.verts.new((cx + x, cy + ry, cz + rz)))
    for f in [(0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)]:
        bm.faces.new([vs[i] for i in f])


# Curved timber bowsprit / anchor roller knee at bow stem
add_box(0.0, -9.90, 2.82, 0.36, 1.65, 0.25, pitch=-0.16)
# Raised wooden fish-hold hatch coaming on forward working deck & aft working deck
add_box(0.0, -4.65, 1.30, 2.35, 1.85, 0.42)
add_box(0.0,  4.45, 1.24, 2.15, 2.10, 0.36)
# Stern net-ramp roller lip & transom capping beam
add_box(0.0,  9.36, 1.88, 3.85, 0.24, 0.22)
# Twin foredeck & stern timber mooring bitts + inner bulwark timber ribs
for sx in (-1.35, 1.35):
    add_box(sx, -6.10, 1.84, 0.24, 0.24, 0.72)
    add_box(sx, -5.85, 2.02, 0.52, 0.14, 0.14)
    add_box(sx,  8.15, 1.54, 0.24, 0.24, 0.72)
    add_box(sx,  8.15, 1.76, 0.54, 0.14, 0.14)

for y_rib in (-4.4, -2.0, 0.5, 3.0, 5.5, 7.6):
    dz = deck_z_at(y_rib)
    for sx in (-1.0, 1.0):
        add_box(sx * 2.28, y_rib, dz + 0.28, 0.14, 0.14, 0.54)

# Assign deterministic height-mapped UVs (waterline z=0.0 sits at v=0.2875!)
bm.normal_update()
uv_layer = bm.loops.layers.uv.new("UVMap")
for face in bm.faces:
    n = face.normal
    c = face.calc_center_median()
    is_deck = (n.z > 0.78 and c.z > 0.96 and abs(c.x) < 2.35)
    for loop in face.loops:
        co = loop.vert.co
        u = max(0.01, min(0.99, (co.y + 9.8) / 19.6))
        if is_deck:
            v = 0.81 + 0.17 * max(0.0, min(1.0, (co.x + 2.6) / 5.2))
        else:
            v = max(0.01, min(0.77, (co.z + 1.15) / 4.0))
        loop[uv_layer].uv = (u, v)

mesh = bpy.data.meshes.new("AberdeenTrawlerHull")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("AberdeenTrawlerHull", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

bpy.ops.object.mode_set(mode="EDIT")
bpy.ops.mesh.select_all(action="SELECT")
bpy.ops.mesh.normals_make_consistent(inside=False)
bpy.ops.object.mode_set(mode="OBJECT")

write_mesh(
    obj.data,
    "makeAberdeenTrawlerHull",
    sys.argv[sys.argv.index("--") + 1],
    "Traditional Aberdeen Typhoon Shelter wooden fishing trawler lofted hull with UVs. Blender 5.2 LTS, 0.1 mm units.",
    uv=True,
    stable=True,
)
