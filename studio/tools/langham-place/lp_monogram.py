"""Blender 5.2.6 LTS recipe: Sculpted 3D geometric 'LP' architectural monogram emblem
mounted over the Argyle St / Portland St corner main entrance and Shanghai St granite prow.

Usage:
  blender -b --factory-startup --python-exit-code 1 -P studio/tools/langham-place/lp_monogram.py -- src/landmarks/langham-place/close/lp-monogram.js

Local origin: emblem center on rear mounting plane (facing Three.js +Z = Blender -Y).
Dimensions: width 4.90 m (X), height 4.55 m (Three.js Y / Blender Z), relief depth 0.56 m.
Matches Langham_Place_Enterance_201907.jpg & Shanghai_Street_name_sign_November_2025_N13P.jpg!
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


def add_faceted_block(poly_xz, y_back, y_front, slant_top=0.0):
    """Extrude a 2D polygon in (Blender X, Blender Z_up) from y_back toward -Y (front in Three.js +Z)."""
    n = len(poly_xz)
    # In Three.js, front is +Z -> Blender -Y!
    # Back face at y_back (e.g. 0.0), front face at y_front (e.g. -0.52)
    back = [bm.verts.new((x, y_back, z)) for (x, z) in poly_xz]
    front = [bm.verts.new((x, y_front + slant_top * z, z)) for (x, z) in poly_xz]
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new((back[i], back[j], front[j], front[i]))
    bm.faces.new(back)
    bm.faces.new(list(reversed(front)))


# Faithful sculptural geometry of the Langham Place 'LP' architectural relief monogram
# (see 19_entrance_2019.jpg and 22_shanghai_sign.jpg):
# Left block: bold slanted-top 'L' monolith
l_stem = [
    (-2.42, -2.22),
    (-0.20, -2.22),
    (-0.20, -0.82),
    (-1.02, -0.82),
    (-1.02,  2.28),
    (-2.12,  1.88),
]
add_faceted_block(l_stem, 0.0, -0.48, slant_top=-0.025)

# Inner sculptural relief block (bridge / shadow-gap center vertical bar of the 'LP' motif)
mid_block = [
    (-0.92, -0.72),
    ( 0.08, -0.72),
    ( 0.08,  2.14),
    (-0.92,  2.26),
]
add_faceted_block(mid_block, 0.0, -0.34, slant_top=0.015)

# Right block: bold stepped 'P' monolith with vertical outer cheek and central recessed notch
p_block = [
    ( 0.22, -2.22),
    ( 2.42, -2.22),
    ( 2.42,  2.05),
    ( 1.24,  2.24),
    ( 1.24,  0.34),
    ( 0.22,  0.34),
]
add_faceted_block(p_block, 0.0, -0.52, slant_top=-0.02)

# Recessed inner 'P' counter-tab catching raking light
p_tab = [
    ( 0.22,  0.46),
    ( 1.12,  0.46),
    ( 1.12,  1.62),
    ( 0.22,  1.42),
]
add_faceted_block(p_tab, 0.0, -0.24, slant_top=0.01)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("LPMonogram")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("LPMonogram", mesh)
bpy.context.collection.objects.link(obj)
bev = obj.modifiers.new("Bevel", "BEVEL")
bev.width = 0.045
bev.segments = 2
bev.angle_limit = math.radians(30.0)

deps = bpy.context.evaluated_depsgraph_get()
eval_obj = obj.evaluated_get(deps)
eval_mesh = eval_obj.to_mesh()

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    eval_mesh,
    "lpMonogram",
    out_path,
    "Langham Place 3D sculpted geometric LP architectural monogram emblem (Blender 5.2.6 LTS, 0.1 mm units).",
)
eval_obj.to_mesh_clear()
