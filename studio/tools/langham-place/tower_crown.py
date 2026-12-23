"""Blender 5.2.6 LTS recipe: Langham Place Office Tower sleek flush-radius horizontally-louvered curved crown.

Usage:
  blender -b --factory-startup --python-exit-code 1 -P studio/tools/langham-place/tower_crown.py -- src/landmarks/langham-place/close/tower-crown.js

Matches 14.jpg (2025-11-07), 04.jpg-07.jpg (2016-05-16), and 23.jpg (2006-05):
  - ZERO concentric observatory turret drums, ZERO wireframe hemispherical dome, ZERO spire spike!
  - Continuous full-radius (R = 10.86 m) horizontally-louvered silver-grey cylindrical crown wrap
    rising seamlessly ~11 m above the top glass office floor (local z = 0..10.8 m -> world y = 240.0..250.8 m),
    topped by a subtle low curved beveled crown parapet (local z = 10.8..13.2 m -> world y = 250.8..253.2 m)
    and recessed flat mechanical roof cap.
Local origin: center of highest SE tower drum at crown transition (Three.js: x=-35.30, y=240.0, z=53.59).
Blender Z-up -> Three.js Y-up (X, Z, -Y). Metres.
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


def add_ring(cx, cy, r_in, r_out, z0, z1, segs=36, bevel=0.025):
    """Add a beveled circular horizontal louver fin ring centered at (cx, cy)."""
    prof = [
        (r_in, z0),
        (r_out - bevel, z0),
        (r_out, z0 + bevel),
        (r_out, z1 - bevel),
        (r_out - bevel, z1),
        (r_in, z1),
    ]
    n_p = len(prof)
    rings = []
    for s in range(segs):
        a = 2.0 * math.pi * s / segs
        ca, sa = math.cos(a), math.sin(a)
        rings.append([bm.verts.new((cx + r * ca, cy + r * sa, z)) for (r, z) in prof])
    for s in range(segs):
        s2 = (s + 1) % segs
        for j in range(n_p):
            j2 = (j + 1) % n_p
            bm.faces.new((rings[s][j], rings[s2][j], rings[s2][j2], rings[s][j2]))


def add_cylinder_shell(r, z0, z1, segs=36, cap_top=False):
    """Add a solid cylindrical inner backing drum (recessed behind louvers)."""
    bot = [bm.verts.new((r * math.cos(2 * math.pi * s / segs), r * math.sin(2 * math.pi * s / segs), z0)) for s in range(segs)]
    top = [bm.verts.new((r * math.cos(2 * math.pi * s / segs), r * math.sin(2 * math.pi * s / segs), z1)) for s in range(segs)]
    for s in range(segs):
        s2 = (s + 1) % segs
        bm.faces.new((bot[s], bot[s2], top[s2], top[s]))
    if cap_top:
        center_top = bm.verts.new((0.0, 0.0, z1))
        for s in range(segs):
            s2 = (s + 1) % segs
            bm.faces.new((top[s], top[s2], center_top))


# Authentic flush-radius horizontally-louvered curved crown matching 06.jpg, 14.jpg & 23.jpg!
# Full main lobe radius R = 10.86 m; continuous louver wrap z = 0..10.6 m; subtle low curved parapet z = 10.6..13.2 m.
R_LOBE = 10.86

# 1. Inner solid cylindrical recessed metallic backing drum (blocks sky leaks between louver blades)
add_cylinder_shell(R_LOBE - 0.36, 0.0, 12.15, segs=36, cap_top=True)

# 2. Twenty-four dense, crisp horizontal beveled silver-grey louver rings wrapping the FULL lobe cylinder (z = 0.2..10.6 m)
for k in range(24):
    z_mid = 0.25 + k * 0.445
    is_major = (k % 4 == 0)
    proj = 0.22 if is_major else 0.14
    fin_h = 0.17 if is_major else 0.11
    add_ring(0.0, 0.0, R_LOBE - 0.32, R_LOBE + proj, z_mid - fin_h * 0.5, z_mid + fin_h * 0.5, segs=36, bevel=0.02)

# 3. Gentle rounded shoulder transition into low beveled crown parapet (z = 10.8..13.1 m — NO tall observatory dome!)
crown_steps = [
    (10.95, R_LOBE - 0.18, 0.18),
    (11.38, R_LOBE - 0.48, 0.16),
    (11.78, R_LOBE - 0.92, 0.15),
    (12.15, R_LOBE - 1.52, 0.14),
    (12.48, R_LOBE - 2.35, 0.14),
    (12.76, R_LOBE - 3.45, 0.13),
    (12.98, R_LOBE - 4.80, 0.12),
    (13.14, R_LOBE - 6.40, 0.12),
]
for z_c, r_c, h_c in crown_steps:
    add_ring(0.0, 0.0, max(1.2, r_c - 0.65), r_c + 0.14, z_c - h_c * 0.5, z_c + h_c * 0.5, segs=32, bevel=0.02)

# Solid flush top roof deck sealing the inner skylight ring cleanly
add_cylinder_shell(R_LOBE - 6.20, 12.10, 13.08, segs=24, cap_top=True)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("LanghamTowerCrown")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("TowerCrown", mesh)
bpy.context.collection.objects.link(obj)
es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
es.split_angle = math.radians(48.0)
deps = bpy.context.evaluated_depsgraph_get()
eval_obj = obj.evaluated_get(deps)
eval_mesh = eval_obj.to_mesh()

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    eval_mesh,
    "lpTowerCrown",
    out_path,
    "Langham Place Office Tower sleek flush-radius horizontally-louvered curved crown (Blender 5.2.6 LTS, 0.1 mm units).",
)
eval_obj.to_mesh_clear()
