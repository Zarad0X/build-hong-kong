"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/central-library/emblem_block.py -- src/landmarks/central-library/close/emblem-block.js
Signature "Gateway of Knowledge" (天圓地方・知識累積成塔) cantilevered sandstone frieze block with
high-relief carved Square-Circle-Triangle geometric medallion for Hong Kong Central Library (6/F-7/F).
Calibrated pixel-for-pixel against File:Hong_Kong_Central_Library_2008.jpg and File:Hong_Kong_(2017)_-_1,072.jpg.
Mounted 14 times across front central loggia (3), rear central loggia (3), and all 4 corner sky-terraces (8).
Local coords (Three.js metres): origin (0,0,0) at bottom-center-back of block (width 4.40 m, height 3.65 m, depth 2.05 m toward +Z_Three).
"""
import sys

sys.dont_write_bytecode = True

from math import cos, sin, pi, hypot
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


def add_bevel_bar(p0, p1, half_w, z_back, z_front):
    dx, dy = p1[0] - p0[0], p1[1] - p0[1]
    L = hypot(dx, dy)
    nx, ny = -dy / L * half_w, dx / L * half_w
    pts = [
        (p0[0] + nx, p0[1] + ny),
        (p0[0] - nx, p0[1] - ny),
        (p1[0] - nx, p1[1] - ny),
        (p1[0] + nx, p1[1] + ny),
    ]
    add_prism_y(pts, z_back, z_front)


W = 4.40
H = 3.65
D = 2.05
hw = W / 2.0
cy = H / 2.0
sq = 1.24

add_box(-hw + 0.05, hw - 0.05, 0.0, D - 0.06, 0.06, H - 0.06)
add_box(-hw, -sq, 0.0, D, 0.0, H)
add_box(sq, hw, 0.0, D, 0.0, H)
add_box(-sq + 0.03, sq - 0.03, 0.0, D, 0.0, cy - sq)
add_box(-sq + 0.03, sq - 0.03, 0.0, D, cy + sq, H)

add_box(-hw, hw, 0.0, D, 0.0, 0.13)
add_box(-hw + 0.25, hw - 0.25, 0.25, D - 0.25, -0.06, 0.02)
add_box(-hw - 0.04, hw + 0.04, 0.0, D + 0.05, H - 0.13, H + 0.04)

# Recessed Square Medallion Backplane
add_box(-sq, sq, D - 0.28, D - 0.14, cy - sq, cy + sq)

# Raised Square Frame ("地")
t_sq = 0.145
add_box(-sq, sq, D - 0.16, D + 0.06, cy - sq, cy - sq + t_sq)
add_box(-sq, sq, D - 0.16, D + 0.06, cy + sq - t_sq, cy + sq)
add_box(-sq, -sq + t_sq, D - 0.16, D + 0.06, cy - sq + t_sq, cy + sq - t_sq)
add_box(sq - t_sq, sq, D - 0.16, D + 0.06, cy - sq + t_sq, cy + sq - t_sq)

# Raised Circle Ring ("天")
r_out = 1.04
r_in = 0.85
csegs = 32
for i in range(csegs):
    a0 = 2.0 * pi * i / csegs
    a1 = 2.0 * pi * (i + 1) / csegs
    quad = [
        (r_in * cos(a0), cy + r_in * sin(a0)),
        (r_out * cos(a0), cy + r_out * sin(a0)),
        (r_out * cos(a1), cy + r_out * sin(a1)),
        (r_in * cos(a1), cy + r_in * sin(a1)),
    ]
    add_prism_y(quad, z_th_back=D - 0.15, z_th_front=D + 0.09)

# Raised Equilateral Triangle ("知識累積成塔")
r_tri = 0.89
tri_pts = [
    (0.0, cy + r_tri),
    (-r_tri * cos(pi / 6.0), cy - r_tri * sin(pi / 6.0)),
    (r_tri * cos(pi / 6.0), cy - r_tri * sin(pi / 6.0)),
]
for i in range(3):
    add_bevel_bar(tri_pts[i], tri_pts[(i + 1) % 3], half_w=0.095, z_back=D - 0.15, z_front=D + 0.12)
for px, py in tri_pts:
    add_box(px - 0.08, px + 0.08, D - 0.15, D + 0.12, py - 0.08, py + 0.08)

bmesh.ops.remove_doubles(bm, verts=list(bm.verts), dist=1e-4)
bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))

mesh = bpy.data.meshes.new("CLEmblemBlock")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("CLEmblemBlock", mesh)
bpy.context.collection.objects.link(obj)
es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
es.use_edge_angle = True
es.split_angle = 0.56

deps = bpy.context.evaluated_depsgraph_get()
eval_obj = obj.evaluated_get(deps)
out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    eval_obj.data,
    "clEmblemBlock",
    out_path,
    "Hong Kong Central Library Square-Circle-Triangle Gateway of Knowledge emblem block. Generated from studio/tools/central-library/emblem_block.py",
)
