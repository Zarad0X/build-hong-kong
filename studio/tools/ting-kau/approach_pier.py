"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ting-kau/approach_pier.py -- src/landmarks/ting-kau/close/approach-pier.js
Sculpted flared-capital concrete transition end pier for Ting Kau Bridge (Ting Kau 127 m side span end
at x = -588.5 m, 2 piers at z = +/-11.45 m).
Ref: File:HK Ting Kau Bridge n beach.JPG & File:Ting Kau Bridge 2020.jpg.
Origin (0,0,0) = exact deck soffit bearing elevation beneath each carriageway (pier descends from Z = 0 down to -76 m).
Metres, Blender X along bridge, Y transverse (-Z in Three.js), Z up (+Y in Three.js).
"""
import sys
sys.dont_write_bytecode = True
import bpy
import bmesh
import math
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)


def chamfer_ring(hx, hy, ch, n_arc=3):
    ch = min(ch, hx * 0.45, hy * 0.45)
    ix, iy = hx - ch, hy - ch
    pts = []
    for cx, cy, a0, a1 in [
        (ix, iy, 0.0, math.pi * 0.5),
        (-ix, iy, math.pi * 0.5, math.pi),
        (-ix, -iy, math.pi, math.pi * 1.5),
        (ix, -iy, math.pi * 1.5, math.pi * 2.0),
    ]:
        for k in range(n_arc + 1):
            a = a0 + (a1 - a0) * (k / n_arc)
            pts.append((cx + ch * math.cos(a), cy + ch * math.sin(a)))
    return pts


def add_loft(bm, sections, cap0=True, cap1=True):
    rings = []
    for z, hx, hy, ch in sections:
        rings.append([bm.verts.new((x, y, z)) for (x, y) in chamfer_ring(hx, hy, ch, 3)])
    n = len(rings[0])
    for k in range(len(rings) - 1):
        r0, r1 = rings[k], rings[k + 1]
        for i in range(n):
            j = (i + 1) % n
            bm.faces.new((r0[i], r0[j], r1[j], r1[i]))
    if cap0:
        bm.faces.new(list(reversed(rings[0])))
    if cap1:
        bm.faces.new(rings[-1])


def add_box(bm, cx, cy, cz, sx, sy, sz):
    hx, hy, hz = sx * 0.5, sy * 0.5, sz * 0.5
    vs = [
        bm.verts.new((cx - hx, cy - hy, cz - hz)),
        bm.verts.new((cx + hx, cy - hy, cz - hz)),
        bm.verts.new((cx + hx, cy + hy, cz - hz)),
        bm.verts.new((cx - hx, cy + hy, cz - hz)),
        bm.verts.new((cx - hx, cy - hy, cz + hz)),
        bm.verts.new((cx + hx, cy - hy, cz + hz)),
        bm.verts.new((cx + hx, cy + hy, cz + hz)),
        bm.verts.new((cx - hx, cy + hy, cz + hz)),
    ]
    for f in [(0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (2, 3, 7, 6), (1, 2, 6, 5), (3, 0, 4, 7)]:
        bm.faces.new([vs[i] for i in f])


bm = bmesh.new()

# Sculpted tapered concrete pier column rising from grounded y=0 footing (Z = -79.85 m) into a bold flared
# hammerhead transition capital (Z = -10.5 to -0.55 m) directly matching ref-beach-under.jpg!
sections = [
    (-79.85, 3.15, 4.55, 0.72),  # Solid footing collar grounded cleanly at y = 0 in mapExterior & viewer
    (-77.80, 3.10, 4.50, 0.70),
    (-77.20, 2.78, 4.14, 0.66),
    (-52.0,  2.55, 3.85, 0.62),
    (-30.0,  2.38, 3.62, 0.58),
    (-11.2,  2.24, 3.45, 0.54),
    (-10.6,  2.20, 3.40, 0.52),  # Crisp capital neck reveal
    (-9.8,   2.35, 3.78, 0.54),  # Smooth outward flare start
    (-6.8,   2.72, 5.15, 0.58),
    (-4.0,   3.10, 6.95, 0.56),
    (-2.2,   3.28, 7.95, 0.48),  # Full hammerhead capital width (15.9 m transverse under 17.7 m deck!)
    (-0.55,  3.28, 7.95, 0.48),
]
add_loft(bm, sections, cap0=True, cap1=True)

# Twin bearing pedestal blocks & tie-down hold-down anchor blocks on capital top (-0.55 to 0.0 m)
for sy in (-5.6, 0.0, 5.6):
    add_box(bm, 0.0, sy, -0.26, 3.8, 2.2, 0.56)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

mesh = bpy.data.meshes.new("TingKauApproachPier")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("TingKauApproachPier", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

edge_split = obj.modifiers.new("CrispEdges", "EDGE_SPLIT")
edge_split.split_angle = math.radians(34.0)
edge_split.use_edge_angle = True
bpy.ops.object.modifier_apply(modifier=edge_split.name)

write_mesh(
    obj.data,
    "makeTingKauApproachPier",
    sys.argv[sys.argv.index("--") + 1],
    "Ting Kau Bridge sculpted flared-capital concrete transition end pier, Blender 5.2.6 LTS, 0.1 mm units.",
    stable=True
)
