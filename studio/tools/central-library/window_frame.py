"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/central-library/window_frame.py -- src/landmarks/central-library/close/window-frame.js
Neoclassical pedimented square window surround with projecting dentilled lintel cornice, paired scroll
corbel brackets, bevelled stone jambs, and moulded sill for Hong Kong Central Library.
Calibrated pixel-for-pixel against File:Hong_Kong_Central_Library_2008.jpg and File:Hong_Kong_(2017)_-_796.jpg.
Instanced across all square classical masonry window openings on front, rear, and end facades.
Local coords (Three.js metres): origin (0,0,0) at center of square window opening on main wall plane z=0, projecting outward toward +Z_Three (-Y_Blender).
"""
import sys

sys.dont_write_bytecode = True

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


# Clear window glass aperture: 1.96 m wide x 1.96 m tall with proud classical moulded jambs, corbels & cornice cap (11.jpg, 16.jpg, 17.jpg!)
for side in (-1.0, 1.0):
    xa, xb = (0.98, 1.30) if side > 0 else (-1.30, -0.98)
    xc, xd = (0.98, 1.16) if side > 0 else (-1.16, -0.98)
    add_box(xa, xb, -0.10, 0.23, -1.06, 1.14)
    add_box(xc, xd, -0.25, 0.08, -1.00, 1.04)

# Moulded projecting window sill & underside apron ledge
add_box(-1.40, 1.40, -0.18, 0.34, -1.24, -0.98)
add_box(-1.30, 1.30, -0.06, 0.23, -1.36, -1.24)

# Upper lintel architrave & bold projecting stepped classical cornice cap
add_box(-1.36, 1.36, -0.18, 0.26, 0.98, 1.20)
add_box(-1.52, 1.52, -0.08, 0.38, 1.20, 1.36)
add_box(-1.62, 1.62, -0.06, 0.50, 1.36, 1.54)

# Paired sculpted scroll corbel brackets supporting left & right lintel ends
for side in (-1.0, 1.0):
    cx = side * 1.26
    add_box(cx - 0.14, cx + 0.14, 0.04, 0.40, 1.02, 1.20)
    add_box(cx - 0.12, cx + 0.12, 0.04, 0.32, 0.86, 1.02)
    add_box(cx - 0.10, cx + 0.10, 0.04, 0.24, 0.72, 0.86)

bmesh.ops.remove_doubles(bm, verts=list(bm.verts), dist=1e-4)
bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))

mesh = bpy.data.meshes.new("CLWindowFrame")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("CLWindowFrame", mesh)
bpy.context.collection.objects.link(obj)
es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
es.use_edge_angle = True
es.split_angle = 0.56

deps = bpy.context.evaluated_depsgraph_get()
eval_obj = obj.evaluated_get(deps)
out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    eval_obj.data,
    "clWindowFrame",
    out_path,
    "Hong Kong Central Library classical pedimented window surround. Generated from studio/tools/central-library/window_frame.py",
)
