"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/shatin-racecourse/parade_ring_membrane.py -- src/landmarks/shatin-racecourse/close/parade-ring-membrane.js

Sculpt the iconic 5-bay retractable translucent PTFE fabric airfoil barrel-vault membrane roof
over Sha Tin Racecourse Parade Ring (Aedas LPT / MHS, opened Nov 2004, OSM way/775258669).
Reshaped in Round 2 to match the sleek, low-slung airfoil profile verified in ShaTinRaceCourse_Front.jpg
and Sha_Tin_Racecourse_Covered_Parade_Ring_2014.jpg.

Local metres, origin at ground center of the Parade Ring canopy (world local X=97.2, Z=-66.2):
  Blender +X -> Three.js +X (NE along Grandstand I, span 122.0 m across 5 equal 24.4 m bays)
  Blender +Y -> Three.js -Z (NW toward Tai Po Road cable-stayed pylons, by=+48.5 m)
  Blender -Y -> Three.js +Z (SE toward Grandstand I upper balconies, by=-48.5 m)
  Blender +Z -> Three.js +Y (Up, sweeping cleanly from ~10.8 m NW eaves to ~26.2 m airfoil crest)
"""
import sys
sys.dont_write_bytecode = True
import bpy
import bmesh
import math
from mathutils import Vector
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)

bm = bmesh.new()

HALF_SPAN_Y = 48.5
BAY_W = 24.4
BAYS = 5
X_START = -0.5 * BAYS * BAY_W


def spine_z(u):
    """Sleek low-slung airfoil arch centreline from NW eaves (u=0) over paddock to SE grandstand (u=1)."""
    return 10.6 + 13.8 * u + 4.4 * (math.sin(math.pi * u) ** 0.85)


def add_barrel_bay(x0, x1, uv_layer):
    """Build one sleek double-curved PTFE barrel-vault membrane shell with per-bay UVs."""
    nu = 20  # along NW-SE airfoil sweep
    nv = 8   # across each 24.4 m barrel vault width
    margin_x = 0.65  # daylight skylight strip along each mega-truss spine
    xa = x0 + margin_x
    xb = x1 - margin_x
    thick = 0.22

    top_grid = []
    bot_grid = []
    for iu in range(nu + 1):
        u = iu / nu
        by = HALF_SPAN_Y - u * (2.0 * HALF_SPAN_Y)
        base_z = spine_z(u)
        rib_bump = 0.11 * abs(math.sin(u * 14.0 * math.pi))
        end_taper = math.sin(math.pi * u) ** 0.25 if 0.0 < u < 1.0 else 0.35
        row_t = []
        row_b = []
        for iv in range(nv + 1):
            v = iv / nv
            x = xa + v * (xb - xa)
            arch_h = 1.75 * math.sin(math.pi * v) * (0.45 + 0.55 * end_taper)
            zt = base_z + 0.85 + arch_h + rib_bump * math.sin(math.pi * v)
            zb = zt - thick
            row_t.append((bm.verts.new(Vector((x, by, zt))), u, v))
            row_b.append((bm.verts.new(Vector((x, by, zb))), u, v))
        top_grid.append(row_t)
        bot_grid.append(row_b)

    def make_uv_face(quad):
        f = bm.faces.new(tuple(v for v, _, _ in quad))
        for loop, (_, uu, vv) in zip(f.loops, quad):
            loop[uv_layer].uv = (vv, uu)
        return f

    for iu in range(nu):
        for iv in range(nv):
            make_uv_face((top_grid[iu][iv], top_grid[iu][iv + 1], top_grid[iu + 1][iv + 1], top_grid[iu + 1][iv]))
            make_uv_face((bot_grid[iu][iv], bot_grid[iu + 1][iv], bot_grid[iu + 1][iv + 1], bot_grid[iu][iv + 1]))

    for iv in range(nv):
        make_uv_face((top_grid[0][iv], bot_grid[0][iv], bot_grid[0][iv + 1], top_grid[0][iv + 1]))
        make_uv_face((top_grid[nu][iv + 1], bot_grid[nu][iv + 1], bot_grid[nu][iv], top_grid[nu][iv]))
    for iu in range(nu):
        make_uv_face((top_grid[iu + 1][0], bot_grid[iu + 1][0], bot_grid[iu][0], top_grid[iu][0]))
        make_uv_face((top_grid[iu][nv], bot_grid[iu][nv], bot_grid[iu + 1][nv], top_grid[iu + 1][nv]))


uv_layer = bm.loops.layers.uv.new("UVMap")
for b in range(BAYS):
    add_barrel_bay(X_START + b * BAY_W, X_START + (b + 1) * BAY_W, uv_layer)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

mesh = bpy.data.meshes.new("ShatinParadeMembrane")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("ShatinParadeMembrane", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

split = obj.modifiers.new("MembraneSplit", "EDGE_SPLIT")
split.split_angle = math.radians(52.0)
bpy.ops.object.modifier_apply(modifier=split.name)

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "makeShatinParadeMembrane",
    out_path,
    "Sha Tin Racecourse Parade Ring sleek 5-bay retractable PTFE airfoil membrane roof with UVs, Blender 5.2, 0.1 mm units.",
    uv=True,
    stable=True,
)
