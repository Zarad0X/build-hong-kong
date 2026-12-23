"""Blender 5.2.6 LTS recipe: Thick beveled faceted 3D 'LP' architectural monogram emblem
mounted over the Argyle St / Portland St corner main entrance.

Usage:
  blender -b --factory-startup --python-exit-code 1 -P studio/tools/langham-place/lp_monogram.py -- src/landmarks/langham-place/close/lp-monogram.js

Local origin: emblem center on rear mounting plane (facing Three.js +Z = Blender -Y).
Dimensions: width 5.10 m (X), height 4.70 m (Three.js Y / Blender Z), deep 0.72 m beveled relief
with distinct facet tilts so brushed champagne-gold catches bright highlights & rich bronze shadows
matching 19.jpg (2021-03-10) & 21.jpg (2019-07)!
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


# Distinctly tilted beveled sculptural slabs creating genuine champagne-gold vs warm-bronze 3D shading (21.jpg!)
# Left block: bold slanted-top 'L' monolith catching bright upper-left champagne highlight
l_stem = [
    (-2.48, -2.26),
    (-0.20, -2.26),
    (-0.20, -0.80),
    (-1.02, -0.80),
    (-1.02,  2.32),
    (-2.18,  1.92),
]
add_faceted_block(l_stem, 0.0, -0.64, slant_x=-0.06, slant_z=-0.05)

# Inner recessed sculptural bridge slab tilted opposite to catch deep warm bronze shadow
mid_block = [
    (-0.92, -0.70),
    ( 0.08, -0.70),
    ( 0.08,  2.18),
    (-0.92,  2.30),
]
add_faceted_block(mid_block, 0.0, -0.34, slant_x=0.14, slant_z=0.06)

# Right block: bold stepped 'P' monolith angled crisply outward
p_block = [
    ( 0.22, -2.26),
    ( 2.48, -2.26),
    ( 2.48,  2.08),
    ( 1.24,  2.28),
    ( 1.24,  0.34),
    ( 0.22,  0.34),
]
add_faceted_block(p_block, 0.0, -0.68, slant_x=0.05, slant_z=-0.05)

# Recessed inner 'P' counter-tab catching darker metallic raking light
p_tab = [
    ( 0.22,  0.46),
    ( 1.12,  0.46),
    ( 1.12,  1.66),
    ( 0.22,  1.44),
]
add_faceted_block(p_tab, 0.0, -0.26, slant_x=-0.12, slant_z=0.08)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("LPMonogram")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("LPMonogram", mesh)
bpy.context.collection.objects.link(obj)
bev = obj.modifiers.new("Bevel", "BEVEL")
bev.width = 0.095
bev.segments = 3
bev.angle_limit = math.radians(28.0)

deps = bpy.context.evaluated_depsgraph_get()
eval_obj = obj.evaluated_get(deps)
eval_mesh = eval_obj.to_mesh()

# Add clean planar brushed-gold UVs
bm_uv = bmesh.new()
bm_uv.from_mesh(eval_mesh)
uv_layer = bm_uv.loops.layers.uv.new("UVMap")
for face in bm_uv.faces:
    for loop in face.loops:
        co = loop.vert.co
        loop[uv_layer].uv = ((co.x + 2.6) / 5.2, (co.z + 2.4) / 4.8)
bm_uv.to_mesh(eval_mesh)
bm_uv.free()

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    eval_mesh,
    "lpMonogram",
    out_path,
    "Langham Place 3D thick beveled faceted brushed champagne-gold LP monogram (Blender 5.2.6 LTS, 0.1 mm units).",
    uv=True,
)
eval_obj.to_mesh_clear()
