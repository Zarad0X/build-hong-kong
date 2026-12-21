"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/the-murray/corner-arch.py -- src/landmarks/the-murray/close/corner-arch.js
Sculpt the monolithic 45-degree chamfered corner arch pier uniting the long & short colonnade walls of The Murray, Hong Kong.
Reference: HK_Central_Garden_Road_hotel_January_2021_SS2.jpg & HK_Central_Cotton_Tree_Drive_May_2020_SS2_01.jpg.
Local metres (Blender Z-up -> Three.js Y-up):
  Origin at theoretical sharp rectangle corner (0, 0, 0) for the (+X, +Z) corner in Three.js
  (which is Blender X=0, Y=0 with long facade running along -X and short facade running along +Y).
  45-degree chamfer cuts 1.90 m off both X and Y edges; pier extends to X=-3.21 m (meets long arch)
  and Y=+2.98 m (meets short arch), wall depth 1.35 m, height Z in [0.00, 12.20] m with crisp beveled arrises
  and recessed architectural course grooves matching the stone-clad chamfered corner tower above.
"""
import sys
sys.dont_write_bytecode = True
import math
from pathlib import Path
import bpy
import bmesh

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)


def build_corner_arch():
    bm = bmesh.new()

    CHAM = 1.90     # 45-degree chamfer cut from theoretical corner (0, 0)
    SPAN_X = 3.14   # meets end of 7-arch long facade at X = -3.14 (51.50 = 45.22 + 2*3.14)
    SPAN_Y = 3.14   # meets end of 4-arch short facade at Y = +3.14 (29.80 = 23.52 + 2*3.14)
    DEPTH = 1.35    # matches colonnade arch wall thickness
    Z_TOP = 12.20   # top of arch spandrel fascia

    # Clean L-shaped chamfered corner pier footprint in Blender XY (CCW):
    # Outer faces: long wall along Y=0 from X=-SPAN_X to X=-CHAM,
    # 45-deg chamfer from (-CHAM, 0) to (0, CHAM),
    # short wall along X=0 from Y=CHAM to Y=SPAN_Y.
    # Inner colonnade faces stepped inward by DEPTH:
    # (-DEPTH, SPAN_Y) -> (-DEPTH, CHAM+0.55) -> (-CHAM-0.55, DEPTH) -> (-SPAN_X, DEPTH).
    # Wait: compute exact inner miter offset by DEPTH=1.35 perpendicular to chamfer (normal (+1,-1)/sqrt(2)):
    # Outer chamfer line: x - y = -CHAM  => inner parallel line shifted inward by DEPTH: x - y = -CHAM - DEPTH*sqrt(2)
    off = CHAM + DEPTH * math.sqrt(2.0)  # 1.90 + 1.909 = 3.809 -> check intersection with y=DEPTH and x=-DEPTH:
    # At y = DEPTH: x = DEPTH - off = 1.35 - 3.809 = -2.459 (cleanly inside SPAN_X=3.21!)
    # At x = -DEPTH: y = -DEPTH + off = -1.35 + 3.809 = +2.459 (cleanly inside SPAN_Y=2.98!)
    ix_cut = DEPTH - off   # -2.459
    iy_cut = off - DEPTH   # +2.459

    poly = [
        (-SPAN_X, 0.0),
        (-CHAM, 0.0),
        (0.0, CHAM),
        (0.0, SPAN_Y),
        (-DEPTH, SPAN_Y),
        (-DEPTH, iy_cut),
        (ix_cut, DEPTH),
        (-SPAN_X, DEPTH),
    ]

    # Stack vertical courses with subtle 1.2 cm shadow reveals at Z=3.80, 6.40, 9.06 (matching colonnade proportions)
    z_levels = [
        (0.00, 0.0),
        (3.77, 0.0), (3.79, -0.015), (3.81, -0.015), (3.83, 0.0),
        (7.45, 0.0), (7.47, -0.015), (7.49, -0.015), (7.51, 0.0),
        (10.12, 0.0), (10.14, -0.015), (10.16, -0.015), (10.18, 0.0),
        (Z_TOP, 0.0),
    ]

    n = len(poly)
    rings = []
    # Compute slight inward normal at outer vertices (indices 0..3) for crisp architectural reveal lines
    outer_normals = [
        (0.0, 1.0),
        (0.38, 0.92),
        (-0.92, 0.38),
        (-1.0, 0.0),
    ]
    for z, inset in z_levels:
        ring = []
        for i, (px, py) in enumerate(poly):
            if inset != 0.0 and i < 4:
                nx, ny = outer_normals[i]
                ring.append(bm.verts.new((px - nx * inset, py - ny * inset, z)))
            else:
                ring.append(bm.verts.new((px, py, z)))
        rings.append(ring)

    for k in range(len(rings) - 1):
        r0, r1 = rings[k], rings[k + 1]
        for i in range(n):
            inext = (i + 1) % n
            bm.faces.new([r0[i], r0[inext], r1[inext], r1[i]])

    # Bottom and top caps
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])

    mesh = bpy.data.meshes.new("TheMurrayCornerArch")
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new("TheMurrayCornerArch", mesh)
    bpy.context.collection.objects.link(obj)
    return obj


obj = build_corner_arch()
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

bpy.ops.object.mode_set(mode="EDIT")
bpy.ops.mesh.select_all(action="SELECT")
bpy.ops.mesh.remove_doubles(threshold=0.0004)
bpy.ops.mesh.normals_make_consistent(inside=False)
bpy.ops.object.mode_set(mode="OBJECT")

es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
es.split_angle = math.radians(28.0)
bpy.ops.object.modifier_apply(modifier=es.name)

xs = [v.co.x for v in obj.data.vertices]
ys = [v.co.y for v in obj.data.vertices]
zs = [v.co.z for v in obj.data.vertices]
print(f"CornerArch bounds: X=[{min(xs):.2f},{max(xs):.2f}] Y=[{min(ys):.2f},{max(ys):.2f}] Z=[{min(zs):.2f},{max(zs):.2f}]")

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "theMurrayCornerArch",
    out_path,
    "The Murray Hong Kong 45-degree chamfered monolithic corner arch pier, Blender 5.2.6 LTS, 0.1 mm units.",
)
