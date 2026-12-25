"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/central-library/gateway_arch.py -- src/landmarks/central-library/close/gateway-arch.js
Iconic "Gateway of Knowledge" (知識之門) semicircular moulded classical stone arch, scroll-corbelled
stepped keystone, and flanking wing cornices for Hong Kong Central Library (9/F, y=37.60 m).
Calibrated pixel-for-pixel against File:Hong_Kong_Central_Library_2008.jpg and File:Hong_Kong_(2017)_-_793.jpg.
Mounted identically on both front (+Z, Causeway Road) and rear (-Z, Moreton Terrace) facades.
Local coords (Three.js metres): origin (0,0,0) at arch springline center on main wall plane z=0, projecting toward +Z_Three (-Y_Blender).
"""
import sys

sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy
import bmesh

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)

bm = bmesh.new()


def add_box(x0, x1, z_th_back, z_th_front, y0, y1):
    yb0, yb1 = -z_th_front, -z_th_back
    pts = [
        (x0, yb0, y0), (x1, yb0, y0), (x1, yb1, y0), (x0, yb1, y0),
        (x0, yb0, y1), (x1, yb0, y1), (x1, yb1, y1), (x0, yb1, y1),
    ]
    vs = [bm.verts.new(p) for p in pts]
    for f in ((0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)):
        bm.faces.new([vs[i] for i in f])


def add_prism_y(pts_xy, z_th_back, z_th_front):
    yb_f = -z_th_front
    yb_b = -z_th_back
    n = len(pts_xy)
    vf = [bm.verts.new((x, yb_f, y)) for x, y in pts_xy]
    vb = [bm.verts.new((x, yb_b, y)) for x, y in pts_xy]
    bm.faces.new(vf)
    bm.faces.new(list(reversed(vb)))
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new([vf[i], vb[i], vb[j], vf[j]])


# 1. Stepped Concentric Semicircular Archivolt Mouldings (R_in = 3.68 m -> R_out = 4.82 m)
bands = [
    (3.68, 4.05, -0.95, 0.72),
    (4.05, 4.44, -0.55, 1.15),
    (4.44, 4.82, -0.35, 1.54),
]
arc_segs = 28
for r0, r1, zb, zf in bands:
    for i in range(arc_segs):
        a0 = pi * i / arc_segs
        a1 = pi * (i + 1) / arc_segs
        quad = [
            (r0 * cos(a0), r0 * sin(a0)),
            (r1 * cos(a0), r1 * sin(a0)),
            (r1 * cos(a1), r1 * sin(a1)),
            (r0 * cos(a1), r0 * sin(a1)),
        ]
        add_prism_y(quad, z_th_back=zb, z_th_front=zf)

# 2. Iconic Giant Scroll-Corbelled Stepped Keystone rising cleanly to meet Temple Portico balcony at y=5.60 m (37.60+5.60=43.20 m!)
ks_lower = [(-0.94, 3.32), (0.94, 3.32), (1.22, 4.76), (-1.22, 4.76)]
add_prism_y(ks_lower, z_th_back=-0.45, z_th_front=2.18)
add_box(-1.32, 1.32, -0.45, 2.38, 4.58, 4.96)
add_box(-1.46, 1.46, -0.45, 2.58, 4.96, 5.32)
add_box(-1.58, 1.58, -0.45, 2.74, 5.32, 5.66)
# Bold central fluted vertical keystone spine & paired scroll console ribs (01.jpg, 11.jpg!)
add_box(-0.34, 0.34, 1.85, 2.52, 3.50, 5.26)
for sx in (-1.08, 1.08):
    add_box(sx - 0.18, sx + 0.18, 1.72, 2.46, 3.85, 5.26)

# 3. Flanking Stepped Classical Arch Cornice Wings framing the 25.4 m atrium opening
for side in (-1.0, 1.0):
    x_in = side * 3.65
    x_out = side * 12.95
    xa, xb = min(x_in, x_out), max(x_in, x_out)
    add_box(xa, xb, -0.80, 1.12, -0.46, -0.12)
    add_box(xa - (0.14 if side < 0 else 0.0), xb + (0.14 if side > 0 else 0.0), -0.60, 1.46, -0.12, 0.25)
    add_box(xa - (0.28 if side < 0 else 0.0), xb + (0.28 if side > 0 else 0.0), -0.50, 1.76, 0.25, 0.65)
    add_box(xa - (0.42 if side < 0 else 0.0), xb + (0.42 if side > 0 else 0.0), -0.45, 2.02, 0.65, 1.08)

    px0, px1 = min(side * 3.65, side * 4.58), max(side * 3.65, side * 4.58)
    add_box(px0, px1, -0.75, 1.10, -0.98, -0.46)

bmesh.ops.remove_doubles(bm, verts=list(bm.verts), dist=1e-4)
bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))

mesh = bpy.data.meshes.new("CLGatewayArch")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("CLGatewayArch", mesh)
bpy.context.collection.objects.link(obj)
es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
es.use_edge_angle = True
es.split_angle = 0.56

deps = bpy.context.evaluated_depsgraph_get()
eval_obj = obj.evaluated_get(deps)
out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    eval_obj.data,
    "clGatewayArch",
    out_path,
    "Hong Kong Central Library Gateway of Knowledge arch and keystone. Generated from studio/tools/central-library/gateway_arch.py",
)
