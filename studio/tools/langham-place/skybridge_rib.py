"""Blender 5.2.6 LTS recipe: Sleek white-aluminum glass portal rib for the twin staggered
Shanghai Street glass skybridges connecting Langham Place Mall and Cordis, Hong Kong.

Usage:
  blender -b --factory-startup --python-exit-code 1 -P studio/tools/langham-place/skybridge_rib.py -- src/landmarks/langham-place/close/skybridge-rib.js

Local origin: bridge floor centerline at walking deck y = 0.0.
Span runs along X (rib thickness along X), bridge width runs along Three.js Z (Blender Y).
Matches 16.jpg (2025-11-07) & 17.jpg (2025-10-11):
  - Clean vertical-splayed slim white aluminum vertical mullions & exterior glass-fin blades.
  - Flush-eaved rectangular roof portal beam (no flared overhangs).
  - Clean flat bottom deck beam supporting matte off-white soffit.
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
bm = bmesh.new()


def add_extruded_poly_x(pts_yz, x0, x1):
    n = len(pts_yz)
    f0 = [bm.verts.new((x0, y, z)) for (y, z) in pts_yz]
    f1 = [bm.verts.new((x1, y, z)) for (y, z) in pts_yz]
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new((f0[i], f0[j], f1[j], f1[i]))
    bm.faces.new(list(reversed(f0)))
    bm.faces.new(f1)


# 1. Clean rectangular lower deck fascia beam (z_b = -0.85 .. 0.00, y_b = -2.85 .. +2.85)
deck_beam = [
    (-2.78, -0.85),
    ( 2.78, -0.85),
    ( 2.86, -0.72),
    ( 2.86,  0.02),
    (-2.86,  0.02),
    (-2.86, -0.72),
]
add_extruded_poly_x(deck_beam, -0.10, 0.10)

# 2. Slim crisp white aluminum vertical-splayed portal mullions + subtle exterior glass-fin ribs
for s in (-1.0, 1.0):
    pts = [
        (s * 2.58, 0.00),
        (s * 2.88, 0.00),
        (s * 3.12, 5.20),
        (s * 2.80, 5.20),
    ]
    if s < 0:
        pts.reverse()
    add_extruded_poly_x(pts, -0.09, 0.09)

    fin = [
        (s * 2.86, 0.12),
        (s * 3.04, 0.12),
        (s * 3.28, 5.10),
        (s * 3.10, 5.10),
    ]
    if s < 0:
        fin.reverse()
    add_extruded_poly_x(fin, -0.035, 0.035)

    curb = [
        (s * 2.34, 0.00),
        (s * 2.60, 0.00),
        (s * 2.64, 0.54),
        (s * 2.38, 0.54),
    ]
    if s < 0:
        curb.reverse()
    add_extruded_poly_x(curb, -0.11, 0.11)

# 3. Flush-eaved rectangular roof portal girder (z_b = 5.05 .. 5.65, y_b = -3.14 .. +3.14)
roof_beam = [
    (-2.84, 5.05),
    ( 2.84, 5.05),
    ( 3.14, 5.18),
    ( 3.14, 5.64),
    (-3.14, 5.64),
    (-3.14, 5.18),
]
add_extruded_poly_x(roof_beam, -0.10, 0.10)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("SkybridgeRib")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("SkybridgeRib", mesh)
bpy.context.collection.objects.link(obj)
bev = obj.modifiers.new("Bevel", "BEVEL")
bev.width = 0.018
bev.segments = 2
bev.angle_limit = math.radians(35.0)

deps = bpy.context.evaluated_depsgraph_get()
eval_obj = obj.evaluated_get(deps)
eval_mesh = eval_obj.to_mesh()

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    eval_mesh,
    "lpSkybridgeRib",
    out_path,
    "Langham Place Shanghai Street skybridge slim white aluminum portal rib (Blender 5.2.6 LTS, 0.1 mm units).",
)
eval_obj.to_mesh_clear()
