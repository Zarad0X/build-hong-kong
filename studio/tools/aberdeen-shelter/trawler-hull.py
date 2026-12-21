"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/aberdeen-shelter/trawler-hull.py -- src/landmarks/aberdeen-shelter/close/trawler-hull.js
Loft a traditional Hong Kong wooden stern trawler hull seen in Aberdeen Typhoon Shelter.
Local metres: X beam (-2.6..+2.6), Y length (-9.3 bow -> +9.3 stern; Three.js +Z bow), Z up from waterline (0.0).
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
    (-9.30, 0.08,  0.15, 2.68, 0.25, 0.35),
    (-8.35, 0.72, -0.45, 2.48, 0.45, 0.30),
    (-6.90, 1.56, -0.92, 2.18, 0.65, 0.24),
    (-5.00, 2.18, -1.08, 1.85, 0.80, 0.16),
    (-2.60, 2.52, -1.12, 1.58, 0.88, 0.10),
    ( 0.00, 2.60, -1.12, 1.48, 0.90, 0.08),
    ( 2.80, 2.55, -1.08, 1.52, 0.88, 0.07),
    ( 5.40, 2.42, -0.96, 1.64, 0.85, 0.06),
    ( 7.60, 2.28, -0.78, 1.78, 0.82, 0.05),
    ( 9.30, 2.12, -0.58, 1.92, 0.80, 0.04),
]

BULWARK_T = 0.16
DECK_Z = 1.04
OUT_U = 11


def hull_ring(y, hb, kz, sz, full, flare, inset=0.0):
    pts = []
    hb_i = max(0.03, hb - inset)
    kz_i = kz + inset * 1.1 if inset == 0.0 else DECK_Z
    sz_i = sz - (0.02 if inset > 0 else 0.0)
    for k in range(OUT_U):
        s = -1.0 + 2.0 * k / (OUT_U - 1)
        a = abs(s)
        if inset == 0.0:
            # Flared Cantonese wooden trawler bow & full working bilge
            x = s * hb_i * (a ** (0.86 - 0.28 * full)) * (1.0 + flare * (a ** 2.4))
            z = kz_i + (sz_i - kz_i) * (a ** (1.45 + 0.55 * full))
        else:
            # Inner bulwark + flat working deck
            if a < 0.72:
                x = s * hb_i * 0.96
                z = DECK_Z + (0.45 if y < -5.2 else 0.0) * max(0.0, (-y - 5.2) / 4.1)
            else:
                t = (a - 0.72) / 0.28
                x = s * hb_i * (0.94 + 0.06 * t) * (1.0 + flare * 0.85 * (a ** 2.4))
                deck_here = DECK_Z + (0.45 if y < -5.2 else 0.0) * max(0.0, (-y - 5.2) / 4.1)
                z = deck_here + (sz_i - deck_here) * t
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
    # Cap rail along port & starboard bulwarks
    bm.faces.new((outer_rings[i][0], inner_rings[i][0], inner_rings[i + 1][0], outer_rings[i + 1][0]))
    bm.faces.new((inner_rings[i][-1], outer_rings[i][-1], outer_rings[i + 1][-1], inner_rings[i + 1][-1]))

# Bow stem & transom stern
for k in range(OUT_U - 1):
    bm.faces.new((outer_rings[0][k], outer_rings[0][k + 1], inner_rings[0][k + 1], inner_rings[0][k]))
    bm.faces.new((outer_rings[-1][k], inner_rings[-1][k], inner_rings[-1][k + 1], outer_rings[-1][k + 1]))

# Prominent heavy timber rubbing strakes (2 rows along each side)
for z_off in (-0.22, -0.64):
    for side in (-1.0, 1.0):
        rings = []
        for y, hb, kz, sz, full, flare in STATIONS:
            cx = side * (hb * (1.0 + flare * 0.9) + 0.04)
            cz = sz + z_off
            w = 0.075
            h = 0.065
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


# Curved timber bowsprit / anchor roller timber projecting at bow stem (seen in Ref 16)
add_box(0.0, -9.85, 2.74, 0.34, 1.55, 0.24, pitch=-0.16)
# Twin foredeck mooring bitts & stern mooring bitts
for sx in (-1.35, 1.35):
    add_box(sx, -5.8, 1.72, 0.22, 0.22, 0.62)
    add_box(sx, 8.2, 1.48, 0.24, 0.24, 0.68)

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
    "Traditional Aberdeen Typhoon Shelter wooden fishing trawler lofted hull. Blender 5.2 LTS, 0.1 mm units.",
)
