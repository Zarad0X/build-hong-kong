"""Blender 5.2.6 LTS recipe: Thick beveled faceted 3D 'LP' architectural monogram emblem
mounted over the Argyle St / Portland St corner main entrance.

Usage:
  blender -b --factory-startup --python-exit-code 1 -P studio/tools/langham-place/lp_monogram.py -- src/landmarks/langham-place/close/lp-monogram.js

Local origin: emblem center on rear mounting plane (facing Three.js +Z = Blender -Y).
Width 5.1 m, height 4.2 m, up to 0.76 m deep.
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


def add_faceted_block(poly_xz, y_back, y_front, slant_x=0.0, slant_z=0.0):
    """Extrude a 2D polygon in (Blender X, Blender Z_up) toward -Y (Three.js +Z) with distinct facet tilt."""
    n = len(poly_xz)
    back = [bm.verts.new((x, y_back, z)) for (x, z) in poly_xz]
    front = [bm.verts.new((x, y_front + slant_x * x + slant_z * z, z)) for (x, z) in poly_xz]
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new((back[i], back[j], front[j], front[i]))
    bm.faces.new(back)
    bm.faces.new(list(reversed(front)))


# Outlines traced from the emblem over the entrance (2019-07) and the pale one on Shanghai Street (2025-11-07):
# a left slab, a wedge that narrows downwards, a small slanted slab, and a right slab with a step cut for it.
# The wedge and the small slab stand lower and are bronze; everything else is gold.
LEFT = [(-2.55, -2.08), (-1.13, -2.08), (-1.27, 2.02), (-2.24, 1.90)]
WEDGE = [(-0.95, -2.02), (-0.13, -2.02), (0.18, 1.88), (-1.10, 2.08)]
TAB = [(0.13, -0.08), (1.17, 0.18), (1.28, 1.96), (0.31, 1.66)]
RIGHT = [(-0.02, -2.08), (2.53, -2.08), (2.42, 2.00), (1.45, 2.00), (1.33, 0.02), (0.08, -0.26)]
add_faceted_block(LEFT, 0.0, -0.70, slant_x=-0.03)
add_faceted_block(WEDGE, 0.0, -0.50, slant_x=0.10)
add_faceted_block(TAB, 0.0, -0.46, slant_x=-0.10)
add_faceted_block(RIGHT, 0.0, -0.70, slant_x=0.02)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("LPMonogram")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("LPMonogram", mesh)
bpy.context.collection.objects.link(obj)
bev = obj.modifiers.new("Bevel", "BEVEL")
bev.width = 0.03
bev.segments = 2
bev.angle_limit = math.radians(28.0)

deps = bpy.context.evaluated_depsgraph_get()
eval_obj = obj.evaluated_get(deps)
eval_mesh = eval_obj.to_mesh()

# Add clean planar brushed-gold UVs
bm_uv = bmesh.new()
bm_uv.from_mesh(eval_mesh)
uv_layer = bm_uv.loops.layers.uv.new("UVMap")
inside = lambda p, x, z: all((p[(i + 1) % 4][0] - p[i][0]) * (z - p[i][1]) - (p[(i + 1) % 4][1] - p[i][1]) * (x - p[i][0]) > -0.06 for i in range(4))
for face in bm_uv.faces:
    c = face.calc_center_median()
    low = inside(WEDGE, c.x, c.z) or inside(TAB, c.x, c.z)
    for loop in face.loops:
        co = loop.vert.co
        # The bronze pieces take u from 2 up, so that the page can give them their own metal.
        loop[uv_layer].uv = ((co.x + 2.6) / 5.2 + (2.0 if low else 0.0), (co.z + 2.4) / 4.8)
bm_uv.to_mesh(eval_mesh)
bm_uv.free()

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    eval_mesh,
    "lpMonogram",
    out_path,
    "Langham Place 3D LP emblem in four slabs (Blender 5.2.3 LTS, 0.1 mm units).",
    uv=True,
)
eval_obj.to_mesh_clear()
