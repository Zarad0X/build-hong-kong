"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/aberdeen-shelter/junk-sail-mast.py -- src/landmarks/aberdeen-shelter/close/junk-sail-mast.js
Sculpt the tall, slender pale silver-grey steel Chinese junk-sail lattice mast crowning the Aberdeen Promenade Viewing Deck (Ref 03!).
Local metres: narrow slender chord X (-0.55..+1.55), Y subtle sail camber (-0.22..+0.22), Z soaring height (0.0..11.6 m above deck).
"""
import sys
sys.dont_write_bytecode = True
import math
from pathlib import Path
import bpy
import bmesh
from mathutils import Vector

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)
bm = bmesh.new()


def add_lofted_tube(points, radii, sides=8):
    rings = []
    n = len(points)
    for i, (p, rad) in enumerate(zip(points, radii)):
        if i == 0:
            t = (points[1] - points[0]).normalized()
        elif i == n - 1:
            t = (points[-1] - points[-2]).normalized()
        else:
            t = (points[i + 1] - points[i - 1]).normalized()
        up = Vector((0, 1, 0)) if abs(t.y) < 0.92 else Vector((1, 0, 0))
        u = t.cross(up).normalized()
        v = u.cross(t).normalized()
        rx, ry = rad if isinstance(rad, tuple) else (rad, rad)
        ring = []
        for s in range(sides):
            ang = 2.0 * math.pi * s / sides
            ring.append(bm.verts.new(p + u * (math.cos(ang) * rx) + v * (math.sin(ang) * ry)))
        rings.append(ring)
    for i in range(n - 1):
        for s in range(sides):
            sn = (s + 1) % sides
            bm.faces.new((rings[i][s], rings[i][sn], rings[i + 1][sn], rings[i + 1][s]))
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])


# 1) Slender tapered tubular steel main mast (0.0 -> 11.55 m, subtle graceful rake matching Ref 03!)
mast_pts = []
mast_r = []
for k in range(12):
    t = k / 11.0
    z = 0.0 + 11.55 * t
    x = -0.16 * (t ** 1.35)
    r = 0.145 * (1.0 - 0.58 * t)
    mast_pts.append(Vector((x, 0.0, z)))
    mast_r.append(r)
add_lofted_tube(mast_pts, mast_r, sides=10)

# 2) Slender, tall fanned steel junk-sail lattice battens (14 narrow sweeping rungs, Ref 03!)
BATTEN_COUNT = 14
leech_outer = []
luff_outer = []
mid_spine_1 = []
mid_spine_2 = []

for i in range(BATTEN_COUNT):
    u = i / (BATTEN_COUNT - 1)
    z0 = 1.65 + 9.25 * u
    # Narrow slender sail profile (total width ~1.8 m vs 11.5 m height!)
    env = math.sin((0.15 + 0.80 * u) * math.pi)
    aft_len = 0.62 + 0.86 * env * (1.0 - 0.22 * u)
    fwd_len = 0.20 + 0.28 * env * (1.0 - 0.18 * u)
    rise_aft = 0.42 + 0.72 * u
    rise_fwd = -0.14 + 0.24 * u
    pts = []
    rads = []
    for k in range(7):
        s = -1.0 + 2.0 * k / 6.0
        if s < 0:
            x = s * fwd_len - 0.16 * (u ** 1.35)
            z = z0 + rise_fwd * abs(s)
        else:
            x = s * aft_len - 0.16 * (u ** 1.35)
            z = z0 + rise_aft * (s ** 1.12)
        y = 0.14 * math.sin(max(0.0, (s + 1.0) * 0.5) * math.pi) * (0.65 + 0.35 * env)
        pts.append(Vector((x, y, z)))
        rads.append((0.026, 0.042 * (1.0 - 0.30 * abs(s))))
    add_lofted_tube(pts, rads, sides=6)
    luff_outer.append(pts[0])
    leech_outer.append(pts[-1])
    mid_spine_1.append(pts[2])
    mid_spine_2.append(pts[4])

# 3) Sleek outer leech, luff & twin vertical lattice stiffening rods tying all 14 battens cleanly
add_lofted_tube(leech_outer, [(0.036, 0.046)] * len(leech_outer), sides=6)
add_lofted_tube(luff_outer, [(0.032, 0.042)] * len(luff_outer), sides=6)
add_lofted_tube(mid_spine_1, [(0.022, 0.028)] * len(mid_spine_1), sides=5)
add_lofted_tube(mid_spine_2, [(0.024, 0.030)] * len(mid_spine_2), sides=5)

uv_layer = bm.loops.layers.uv.new("UVMap")
for face in bm.faces:
    for loop in face.loops:
        co = loop.vert.co
        u = max(0.01, min(0.99, (co.x + 0.8) / 2.6))
        v = max(0.01, min(0.99, co.z / 11.8))
        loop[uv_layer].uv = (u, v)

mesh = bpy.data.meshes.new("AberdeenJunkSailMast")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("AberdeenJunkSailMast", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

bpy.ops.object.mode_set(mode="EDIT")
bpy.ops.mesh.select_all(action="SELECT")
bpy.ops.mesh.normals_make_consistent(inside=False)
bpy.ops.object.mode_set(mode="OBJECT")

write_mesh(
    obj.data,
    "makeAberdeenJunkSailMast",
    sys.argv[sys.argv.index("--") + 1],
    "Aberdeen Promenade Viewing Deck slender tall silver-grey steel Chinese junk-sail lattice mast with UVs. Blender 5.2 LTS, 0.1 mm units.",
    uv=True,
    stable=True,
)
