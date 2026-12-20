"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/cuhk/harmony_banyan.py -- src/landmarks/cuhk/close/harmony-banyan.js

Sculpt the iconic ancient multi-stem buttressed banyan tree trunk, arching boughs, and
cascading aerial root curtains (氣根) rising from the semicircular dark-slate tree pit inside
CUHK New Asia College's Pavilion of Harmony infinity pool (合一亭 / 天人合一池).
Local metres, origin at center of tree pit soil surface:
  Blender +X -> Three.js +X (East)
  Blender +Y -> Three.js -Z (North, toward Tolo Harbour infinity edge)
  Blender +Z -> Three.js +Y (Up)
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


def add_tube(points, radii, sides=7, cap_top=True, cap_bot=True):
    """Sweep a tapered organic circular/fluted tube along 3D polyline points."""
    rings = []
    for idx, (pt, rad) in enumerate(zip(points, radii)):
        p = Vector(pt)
        if idx == 0:
            tangent = (Vector(points[1]) - p).normalized()
        elif idx == len(points) - 1:
            tangent = (p - Vector(points[-2])).normalized()
        else:
            tangent = (Vector(points[idx + 1]) - Vector(points[idx - 1])).normalized()
        up = Vector((0.0, 0.0, 1.0)) if abs(tangent.z) < 0.92 else Vector((1.0, 0.0, 0.0))
        u = tangent.cross(up).normalized()
        v = tangent.cross(u).normalized()
        ring = []
        for s in range(sides):
            ang = 2.0 * math.pi * s / sides
            # Subtle organic bark fluting on thicker stems
            flute = 1.0 + (0.12 * math.sin(ang * 3.0 + idx * 0.9) if rad > 0.16 else 0.0)
            offset = (u * math.cos(ang) + v * math.sin(ang)) * (rad * flute)
            ring.append(bm.verts.new(p + offset))
        rings.append(ring)

    for i in range(len(rings) - 1):
        r0, r1 = rings[i], rings[i + 1]
        for s in range(sides):
            sn = (s + 1) % sides
            bm.faces.new((r0[s], r0[sn], r1[sn], r1[s]))
    if cap_bot:
        bm.faces.new(list(reversed(rings[0])))
    if cap_top:
        bm.faces.new(rings[-1])


# 1. Multi-stem fused ancient banyan trunk core + buttress roots (matches harmony_zr01 & harmony_zr08)
main_stems = [
    ([(0.00, 0.00, -0.15), (0.04, 0.08, 0.95), (0.08, 0.20, 2.20), (-0.10, 0.35, 3.60), (-0.42, 0.55, 5.10)],
     [0.52, 0.44, 0.38, 0.32, 0.22]),
    ([(-0.42, -0.18, -0.15), (-0.36, -0.05, 0.85), (-0.28, 0.12, 2.05), (-0.52, 0.18, 3.30), (-1.15, 0.30, 4.70)],
     [0.34, 0.28, 0.24, 0.20, 0.15]),
    ([(0.44, -0.14, -0.15), (0.40, -0.02, 0.90), (0.35, 0.10, 2.15), (0.62, 0.22, 3.45), (1.35, 0.42, 4.85)],
     [0.36, 0.30, 0.25, 0.21, 0.15]),
    ([(0.12, 0.42, -0.15), (0.14, 0.40, 1.05), (0.16, 0.48, 2.35), (0.28, 0.82, 3.70), (0.65, 1.65, 5.15)],
     [0.30, 0.25, 0.22, 0.18, 0.13]),
    ([(-0.18, 0.36, -0.15), (-0.22, 0.34, 1.15), (-0.34, 0.44, 2.45), (-0.75, 0.90, 3.85), (-1.55, 1.75, 5.20)],
     [0.28, 0.23, 0.20, 0.17, 0.12]),
    ([(-0.08, -0.45, -0.15), (-0.06, -0.35, 0.95), (0.02, -0.24, 2.15), (0.10, -0.48, 3.55), (0.28, -1.25, 5.05)],
     [0.28, 0.23, 0.19, 0.15, 0.11]),
]
for pts, rads in main_stems:
    add_tube(pts, rads, sides=7)

# 2. Sweeping spreading canopy boughs arching dramatically over the infinity pool (+Y, -X, +X)
boughs = [
    # Long bough arching NW over the mirror pool toward the glass pavilion
    ([(-0.42, 0.55, 5.05), (-1.45, 1.35, 5.85), (-2.85, 2.10, 6.35), (-4.25, 2.60, 6.55)],
     [0.22, 0.17, 0.12, 0.07]),
    # High sweeping bough arching straight North over the infinity edge
    ([(0.65, 1.65, 5.10), (1.05, 2.75, 6.05), (1.35, 3.85, 6.75), (1.50, 4.75, 7.05)],
     [0.18, 0.14, 0.10, 0.06]),
    # West-northwest lower reaching branch
    ([(-1.15, 0.30, 4.65), (-2.40, 0.72, 5.20), (-3.85, 0.95, 5.55), (-5.05, 0.85, 5.70)],
     [0.16, 0.13, 0.09, 0.05]),
    # East sweeping branch toward Chih Hsing Hall
    ([(1.35, 0.42, 4.80), (2.55, 0.85, 5.55), (3.80, 1.15, 6.10), (4.85, 1.25, 6.35)],
     [0.17, 0.13, 0.09, 0.05]),
    # Upper central crown leaders
    ([(-0.42, 0.55, 5.05), (-0.20, 0.85, 6.45), (0.15, 1.15, 7.65), (0.45, 1.45, 8.45)],
     [0.20, 0.15, 0.10, 0.06]),
    ([(-1.55, 1.75, 5.15), (-2.15, 2.75, 6.15), (-2.65, 3.65, 6.95)],
     [0.15, 0.11, 0.06]),
    # Southern bough back toward courtyard terrace
    ([(0.28, -1.25, 5.00), (0.75, -2.35, 5.75), (1.35, -3.35, 6.30)],
     [0.14, 0.10, 0.06]),
    # Secondary east-south branch
    ([(1.35, 0.42, 4.80), (2.25, -0.75, 5.55), (3.25, -1.75, 6.05)],
     [0.14, 0.10, 0.05]),
]
for pts, rads in boughs:
    add_tube(pts, rads, sides=6)

# 3. Sculpted cascading aerial root curtains (氣根) hanging from trunk & over-pool boughs
#    Visible in harmony_2016.jpg and harmony_zr08.jpg!
aerial_roots = [
    # Grounded prop-root columns wrapping the main trunk inside the tree pit
    [(0.62, 0.30, 3.40), (0.68, 0.38, 1.70), (0.74, 0.45, -0.10)],
    [(-0.56, 0.42, 3.25), (-0.64, 0.48, 1.65), (-0.70, 0.52, -0.10)],
    [(0.24, 0.72, 3.60), (0.30, 0.76, 1.85), (0.36, 0.82, -0.10)],
    [(-0.34, -0.44, 3.15), (-0.42, -0.52, 1.55), (-0.48, -0.58, -0.10)],
    # Slender free-hanging aerial root curtains dangling over the mirror water!
    [(-1.55, 1.40, 5.75), (-1.58, 1.44, 4.10), (-1.54, 1.42, 2.35)],
    [(-2.45, 1.90, 6.15), (-2.42, 1.94, 4.40), (-2.46, 1.92, 2.85)],
    [(-3.30, 2.28, 6.38), (-3.28, 2.30, 4.85), (-3.32, 2.26, 3.45)],
    [(1.05, 2.70, 5.95), (1.08, 2.74, 4.35), (1.04, 2.72, 2.65)],
    [(1.30, 3.60, 6.55), (1.32, 3.64, 5.10), (1.28, 3.60, 3.70)],
    [(-2.35, 0.72, 5.15), (-2.38, 0.75, 3.55), (-2.34, 0.73, 2.15)],
    [(2.45, 0.82, 5.45), (2.48, 0.85, 3.85), (2.44, 0.82, 2.40)],
]
for idx, pts in enumerate(aerial_roots):
    if idx < 4:
        add_tube(pts, [0.075, 0.062, 0.095], sides=5)
    else:
        add_tube(pts, [0.042, 0.034, 0.026], sides=5)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

mesh = bpy.data.meshes.new("HarmonyBanyanTrunk")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("HarmonyBanyanTrunk", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "makeCuhkHarmonyBanyan",
    out_path,
    "CUHK Pavilion of Harmony ancient multi-stem banyan trunk & aerial roots, Blender 5.2, 0.1 mm units.",
)
