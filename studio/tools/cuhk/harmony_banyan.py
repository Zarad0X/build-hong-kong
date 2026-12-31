"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/cuhk/harmony_banyan.py -- src/landmarks/cuhk/close/harmony-banyan.js

Sculpt the iconic ancient multi-stem gnarled banyan tree trunk, twisting spreading boughs,
and fine sinuous cascading aerial root filaments (氣根) rising from the low dark-slate tree pit
inside CUHK New Asia College's Pavilion of Harmony infinity pool (合一亭 / 天人合一池),
matched to Aug 2013 ZR2 01/08/10, July 2016, and March 2026 photos.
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


def add_tube(points, radii, sides=10, cap_top=True, cap_bot=True, flute_amp=0.20, seed=0.0):
    """Sweep a deeply gnarled, fissured organic ancient-banyan bark tube along 3D polyline points."""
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
            if rad > 0.06:
                # Dual-frequency irregular gnarled banyan root fluting & bark burl ridges (never smooth tubes!)
                f1 = math.sin(ang * 3.0 + idx * 0.72 + seed)
                f2 = math.cos(ang * 5.0 - idx * 1.15 + seed * 1.7) * 0.55
                burl = math.sin(idx * 2.1 + ang * 2.0 + seed * 2.3) * 0.35
                flute = 1.0 + flute_amp * (f1 + f2 + burl) * 0.62
            else:
                flute = 1.0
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


# 1. Dense braided gnarled multi-stem ancient banyan trunk bundle & flaring surface buttress roots
#    (Fitted organically inside the compact pitR = 1.65 m tree pit so gnarled roots cloak the pit base!)
main_stems = [
    ([(0.00, 0.00, -0.14), (0.04, 0.08, 0.95), (0.06, 0.22, 2.25), (-0.12, 0.40, 3.70), (-0.45, 0.62, 5.15)],
     [0.54, 0.42, 0.35, 0.28, 0.20]),
    ([(-0.46, -0.18, -0.14), (-0.36, -0.04, 0.85), (-0.28, 0.14, 2.05), (-0.54, 0.22, 3.35), (-1.22, 0.38, 4.75)],
     [0.36, 0.27, 0.21, 0.18, 0.13]),
    ([(0.48, -0.16, -0.14), (0.38, -0.02, 0.90), (0.34, 0.12, 2.15), (0.62, 0.26, 3.50), (1.40, 0.46, 4.90)],
     [0.37, 0.28, 0.22, 0.18, 0.13]),
    ([(0.16, 0.46, -0.14), (0.16, 0.40, 1.05), (0.18, 0.50, 2.38), (0.30, 0.88, 3.75), (0.68, 1.72, 5.18)],
     [0.32, 0.24, 0.19, 0.16, 0.12]),
    ([(-0.24, 0.42, -0.14), (-0.26, 0.36, 1.15), (-0.38, 0.48, 2.48), (-0.82, 0.96, 3.88), (-1.62, 1.82, 5.22)],
     [0.30, 0.23, 0.18, 0.15, 0.11]),
    ([(-0.12, -0.48, -0.14), (-0.08, -0.36, 0.95), (0.02, -0.22, 2.15), (0.12, -0.52, 3.55), (0.30, -1.32, 5.05)],
     [0.30, 0.22, 0.17, 0.14, 0.10]),
    # Extra gnarled braided trunk ribs & wide flaring surface buttress roots gripping the soil pit
    ([(-1.05, 0.30, -0.12), (-0.72, 0.20, 0.38), (-0.42, 0.18, 1.85), (-0.58, 0.34, 3.15)],
     [0.24, 0.18, 0.13, 0.09]),
    ([(1.02, 0.34, -0.12), (0.68, 0.22, 0.42), (0.44, 0.26, 1.95), (0.60, 0.40, 3.30)],
     [0.24, 0.18, 0.13, 0.09]),
    ([(0.48, -0.82, -0.12), (0.32, -0.44, 0.44), (0.22, -0.18, 2.00), (0.38, -0.30, 3.30)],
     [0.22, 0.16, 0.12, 0.09]),
    ([(-0.86, -0.74, -0.12), (-0.54, -0.40, 0.40), (-0.32, -0.18, 1.90), (-0.40, -0.10, 3.05)],
     [0.22, 0.16, 0.12, 0.08]),
    ([(0.16, 1.06, -0.12), (0.14, 0.66, 0.42), (0.16, 0.44, 1.95), (0.24, 0.66, 3.20)],
     [0.22, 0.16, 0.12, 0.08]),
    ([(-0.48, 0.96, -0.12), (-0.34, 0.60, 0.38), (-0.22, 0.36, 1.65)],
     [0.20, 0.14, 0.09]),
    ([(0.72, -0.58, -0.12), (0.50, -0.32, 0.36), (0.32, -0.12, 1.55)],
     [0.19, 0.13, 0.09]),
]
for idx_s, (pts, rads) in enumerate(main_stems):
    add_tube(pts, rads, sides=9, flute_amp=0.22, seed=idx_s * 1.37)

# 2. Sweeping wide-canopy boughs arching dramatically over the infinity pool & terrace
boughs = [
    ([(-0.45, 0.62, 5.10), (-1.55, 1.45, 5.90), (-3.05, 2.25, 6.42), (-4.55, 2.75, 6.62), (-5.65, 2.90, 6.50)],
     [0.21, 0.16, 0.11, 0.075, 0.038]),
    ([(0.68, 1.72, 5.14), (1.10, 2.85, 6.10), (1.45, 4.05, 6.82), (1.65, 5.05, 7.12)],
     [0.18, 0.13, 0.09, 0.045]),
    ([(-1.22, 0.38, 4.70), (-2.55, 0.78, 5.25), (-4.05, 1.02, 5.60), (-5.35, 0.95, 5.75)],
     [0.16, 0.12, 0.08, 0.04]),
    ([(1.40, 0.46, 4.85), (2.68, 0.90, 5.60), (3.98, 1.25, 6.18), (5.15, 1.38, 6.45)],
     [0.17, 0.12, 0.085, 0.04]),
    ([(-0.45, 0.62, 5.10), (-0.22, 0.92, 6.55), (0.18, 1.22, 7.80), (0.50, 1.50, 8.65)],
     [0.19, 0.14, 0.095, 0.045]),
    ([(-1.62, 1.82, 5.18), (-2.25, 2.90, 6.22), (-2.85, 3.85, 7.05), (-3.35, 4.55, 7.35)],
     [0.15, 0.10, 0.065, 0.035]),
    ([(0.30, -1.32, 5.02), (0.85, -2.50, 5.82), (1.55, -3.55, 6.38)],
     [0.14, 0.095, 0.045]),
    ([(1.40, 0.46, 4.85), (2.35, -0.82, 5.60), (3.45, -1.92, 6.12)],
     [0.14, 0.095, 0.045]),
    ([(-1.22, 0.38, 4.70), (-2.15, -1.05, 5.45), (-3.15, -2.15, 5.95)],
     [0.13, 0.09, 0.04]),
    ([(-3.05, 2.25, 6.42), (-3.75, 3.25, 7.05), (-4.40, 3.95, 7.35)],
     [0.095, 0.06, 0.032]),
    ([(1.10, 2.85, 6.10), (2.25, 3.25, 6.70), (3.30, 3.45, 7.00)],
     [0.095, 0.06, 0.032]),
]
for idx_b, (pts, rads) in enumerate(boughs):
    add_tube(pts, rads, sides=7, flute_amp=0.14, seed=idx_b * 2.1)

# 3. Gnarled sinuous prop roots descending organically into the compact tree pit soil (NOT stiff straight poles!)
prop_specs = [
    ((0.56, 0.28, 3.40), (0.76, 0.46, -0.10), 0.14, 0.5),
    ((-0.54, 0.40, 3.25), (-0.74, 0.56, -0.10), -0.15, 1.4),
    ((0.24, 0.70, 3.60), (0.38, 0.86, -0.10), 0.12, 2.3),
    ((-0.34, -0.44, 3.15), (-0.54, -0.62, -0.10), -0.13, 3.2),
    ((0.76, -0.12, 3.35), (0.94, -0.22, -0.10), 0.13, 4.1),
    ((-0.80, 0.06, 3.20), (-0.98, 0.16, -0.10), -0.14, 5.0),
    ((0.08, -0.66, 3.05), (0.18, -0.84, -0.10), 0.11, 5.8),
    ((-0.24, 0.74, 3.30), (-0.36, 0.92, -0.10), -0.12, 6.4),
]
for idx_p, (p0, p1, sway, phase) in enumerate(prop_specs):
    pts, rads = [], []
    for k in range(9):
        t = k / 8.0
        env = math.sin(t * math.pi)
        x = p0[0] + (p1[0] - p0[0]) * t + sway * env * math.sin(t * 5.2 + phase)
        y = p0[1] + (p1[1] - p0[1]) * t + sway * env * math.cos(t * 4.4 + phase)
        z = p0[2] + (p1[2] - p0[2]) * t
        pts.append((x, y, z))
        rads.append(0.038 + 0.024 * t * t)
    add_tube(pts, rads, sides=5, flute_amp=0.06, seed=idx_p)

# 4. Ultra-delicate flexible cascading free-hanging aerial root curtains (氣根, 01.jpg, 09.jpg, 18.jpg & 20.jpg!)
#    42 fine 5.5..9.5 mm filaments with graceful 9-point breeze-draped sinuous curves (NEVER stiff sticks!)
filament_anchors = [
    (-1.42, 1.36, 5.80, 3.30, 0.22, 0.4),
    (-1.54, 1.44, 5.85, 2.55, 0.18, 1.1),
    (-1.68, 1.52, 5.90, 3.65, 0.26, 1.9),
    (-1.84, 1.62, 5.94, 2.90, 0.16, 2.6),
    (-2.02, 1.72, 6.02, 3.55, 0.23, 0.9),
    (-2.18, 1.80, 6.08, 2.80, 0.19, 2.2),
    (-2.32, 1.88, 6.15, 3.45, 0.24, 3.1),
    (-2.48, 1.98, 6.22, 2.65, 0.19, 3.8),
    (-2.66, 2.06, 6.26, 3.10, 0.25, 4.4),
    (-2.88, 2.14, 6.32, 3.40, 0.26, 1.3),
    (-3.06, 2.22, 6.36, 2.75, 0.21, 2.9),
    (-3.24, 2.28, 6.40, 3.25, 0.28, 4.9),
    (-3.45, 2.38, 6.46, 2.40, 0.21, 5.4),
    (-3.72, 2.46, 6.50, 3.15, 0.25, 0.5),
    (-3.98, 2.54, 6.54, 2.95, 0.27, 5.9),
    (-4.35, 2.66, 6.58, 2.35, 0.22, 0.8),
    (0.96, 2.64, 5.94, 3.35, 0.20, 1.4),
    (1.12, 2.84, 6.08, 2.50, 0.17, 2.1),
    (1.28, 3.32, 6.38, 3.15, 0.24, 2.8),
    (1.42, 3.84, 6.66, 2.85, 0.21, 3.5),
    (-2.18, 0.66, 5.12, 2.85, 0.19, 4.0),
    (-2.54, 0.78, 5.24, 2.40, 0.16, 4.7),
    (-2.96, 0.86, 5.36, 2.95, 0.22, 1.7),
    (-3.48, 0.92, 5.46, 2.65, 0.23, 5.2),
    (1.92, 0.68, 5.25, 3.10, 0.19, 3.4),
    (2.38, 0.80, 5.46, 2.95, 0.18, 5.8),
    (2.86, 0.94, 5.72, 2.75, 0.21, 2.0),
    (3.32, 1.08, 5.94, 2.60, 0.20, 0.6),
    (-2.05, 2.68, 6.08, 2.85, 0.24, 1.6),
    (-2.36, 3.04, 6.32, 2.45, 0.20, 2.4),
    (-1.72, 2.25, 5.82, 3.25, 0.22, 3.7),
    (-1.12, 1.14, 4.95, 3.15, 0.17, 4.5),
    (-0.78, 0.88, 4.65, 2.90, 0.15, 3.3),
    (-0.52, 0.96, 4.72, 2.45, 0.14, 4.1),
    (-0.24, 1.04, 4.82, 3.05, 0.16, 0.3),
    (0.32, 1.02, 4.80, 2.95, 0.15, 1.8),
    (0.68, 0.92, 4.75, 2.80, 0.16, 4.9),
    (0.84, 1.12, 4.88, 2.35, 0.15, 5.6),
    # Cascading rear-trunk aerial root veil visible on left side of 18.jpg!
    (-0.88, -0.52, 4.45, 3.20, -0.14, 1.2),
    (-1.26, -0.78, 4.62, 2.85, -0.16, 2.5),
    (0.82, -0.64, 4.50, 3.10, 0.15, 3.9),
    (1.24, -0.88, 4.72, 2.75, 0.17, 5.1),
]
for ax, ay, az, length, drift, phase in filament_anchors:
    pts, rads = [], []
    for k in range(9):
        t = k / 8.0
        # Graceful cascading whip-curve with multi-wave organic breeze drape
        wx = ax + drift * (t * t) + 0.085 * math.sin(t * 6.4 + phase) * math.sin(t * math.pi * 0.85)
        wy = ay + drift * 0.55 * (t * t) + 0.065 * math.cos(t * 5.6 + phase * 1.3) * math.sin(t * math.pi * 0.85)
        wz = az - length * t
        pts.append((wx, wy, wz))
        rads.append(0.0095 * (1.0 - 0.45 * t))
    add_tube(pts, rads, sides=4, cap_top=False, cap_bot=True, flute_amp=0.0)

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
    "CUHK Pavilion of Harmony ancient gnarled multi-stem banyan trunk & sinuous aerial root filaments, Blender 5.2, 0.1 mm units.",
    stable=True,
)
