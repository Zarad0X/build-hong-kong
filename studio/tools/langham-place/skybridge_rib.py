"""Blender 5.2.6 LTS recipe: Splayed trapezoidal structural steel portal rib for the twin
Shanghai Street glass skybridges connecting Langham Place Mall and Cordis, Hong Kong.

Usage:
  blender -b --factory-startup --python-exit-code 1 -P studio/tools/langham-place/skybridge_rib.py -- src/landmarks/langham-place/close/skybridge-rib.js

Local origin: bridge floor centerline at walking deck y = 0.0.
Span runs along X (rib thickness along X), bridge width runs along Three.js Z (Blender Y).
Matches 12_cordis_sign_2025.jpg, 13_skybridge_2021.jpg, 14_skybridge_hotel.jpg, 18_cordis_from_office.jpg:
  - Outward-splayed trapezoidal glass walls (bottom width 5.60 m -> top width 6.50 m over height 5.65 m).
  - Beveled deep steel side mullions with exterior glass-fin blades.
  - Tapered chamfered lower cantilever deck beam & curved-knee roof portal girder.
"""
import sys
sys.dont_write_bytecode = True
import bpy
import bmesh
import math
from pathlib import Path
from mathutils import Vector

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)
bm = bmesh.new()


def add_extruded_poly_x(pts_yz, x0, x1):
    """Extrude a 2D CCW polygon in (Blender Y, Blender Z) from x0 to x1."""
    n = len(pts_yz)
    f0 = [bm.verts.new((x0, y, z)) for (y, z) in pts_yz]
    f1 = [bm.verts.new((x1, y, z)) for (y, z) in pts_yz]
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new((f0[i], f0[j], f1[j], f1[i]))
    bm.faces.new(list(reversed(f0)))
    bm.faces.new(f1)


# 1. Main splayed closed portal frame (outer contour vs inner clear passage)
#    Build as 4 cleanly mitered beveled members: lower deck beam, 2 splayed side ribs, top girder
# Lower chamfered cantilever beam (z_b = -0.92 .. 0.00, y_b = -2.85 .. +2.85)
deck_beam = [
    (-2.35, -0.92),
    ( 2.35, -0.92),
    ( 2.86, -0.35),
    ( 2.86,  0.02),
    (-2.86,  0.02),
    (-2.86, -0.35),
]
add_extruded_poly_x(deck_beam, -0.14, 0.14)

# Left (-Y) and Right (+Y) outward-splayed tapered steel portal mullions (leaning outward ~5 deg!)
for s in (-1.0, 1.0):
    # Inner face leans from y=2.56 at z=0.0 to y=3.02 at z=5.55; outer face from 2.94 to 3.42
    pts = [
        (s * 2.54, 0.00),
        (s * 2.94, 0.00),
        (s * 3.44, 5.65),
        (s * 2.98, 5.65),
    ]
    if s < 0:
        pts.reverse()
    add_extruded_poly_x(pts, -0.13, 0.13)

    # Exterior slender projecting vertical glass-fin / spider-clamp blade
    fin = [
        (s * 2.92, 0.15),
        (s * 3.16, 0.15),
        (s * 3.66, 5.52),
        (s * 3.42, 5.52),
    ]
    if s < 0:
        fin.reverse()
    add_extruded_poly_x(fin, -0.045, 0.045)

    # Interior sloped sill curb knee bracket (visible in 13_skybridge_2021.jpg!)
    curb = [
        (s * 2.32, 0.00),
        (s * 2.60, 0.00),
        (s * 2.66, 0.56),
        (s * 2.36, 0.56),
    ]
    if s < 0:
        curb.reverse()
    add_extruded_poly_x(curb, -0.15, 0.15)

# Top chamfered roof portal girder (z_b = 5.42 .. 6.12, y_b = -3.48 .. +3.48)
roof_beam = [
    (-3.00, 5.42),
    ( 3.00, 5.42),
    ( 3.48, 5.68),
    ( 3.48, 6.08),
    ( 3.20, 6.18),
    (-3.20, 6.18),
    (-3.48, 6.08),
    (-3.48, 5.68),
]
add_extruded_poly_x(roof_beam, -0.14, 0.14)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("SkybridgeRib")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("SkybridgeRib", mesh)
bpy.context.collection.objects.link(obj)
bev = obj.modifiers.new("Bevel", "BEVEL")
bev.width = 0.025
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
    "Langham Place Shanghai Street skybridge splayed steel portal rib (Blender 5.2.6 LTS, 0.1 mm units).",
)
eval_obj.to_mesh_clear()
