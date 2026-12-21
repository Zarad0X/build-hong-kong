"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/aberdeen-shelter/junk-sail-mast.py -- src/landmarks/aberdeen-shelter/close/junk-sail-mast.js
Sculpt the soaring Chinese junk-sail batten mast landmark crowning the Aberdeen Promenade Viewing Deck (Ref 21).
Local metres: X sail spread (-1.1..+2.6), Y thickness (-0.45..+0.45), Z height from upper viewing deck (0.0..9.8).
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


# 1) Sculpted flared mast base collar (matches circular bronze/terracotta pedestals in Ref 21)
base_pts = [
    Vector((0.0, 0.0, 0.0)),
    Vector((0.0, 0.0, 0.35)),
    Vector((0.0, 0.0, 0.95)),
    Vector((0.0, 0.0, 1.35)),
]
base_r = [0.46, 0.42, 0.32, 0.24]
add_lofted_tube(base_pts, base_r, sides=10)

# 2) Main gently raked tapered timber mast (0.0 -> 9.65 m)
mast_pts = []
mast_r = []
for k in range(11):
    t = k / 10.0
    z = 0.2 + 9.45 * t
    x = -0.14 * (t ** 1.3)
    r = 0.22 * (1.0 - 0.56 * t)
    mast_pts.append(Vector((x, 0.0, z)))
    mast_r.append(r)
add_lofted_tube(mast_pts, mast_r, sides=10)

# 3) Sculpted twin fanned Chinese junk-sail battens (10 pairs radiating from mast, billowing gently in Y)
BATTEN_COUNT = 10
leech_outer = []
luff_outer = []
for i in range(BATTEN_COUNT):
    u = i / (BATTEN_COUNT - 1)
    z0 = 1.95 + 6.95 * u
    # Classic Chinese lugsail profile: wider near lower-middle, sweeping up toward peak
    env = math.sin((0.18 + 0.78 * u) * math.pi)
    aft_len = 1.15 + 1.45 * env
    fwd_len = 0.42 + 0.58 * env
    rise_aft = 0.52 + 0.82 * u
    rise_fwd = -0.18 + 0.32 * u
    pts = []
    rads = []
    for k in range(9):
        s = -1.0 + 2.0 * k / 8.0  # -1 = forward luff tip, 0 = mast, +1 = aft leech tip
        if s < 0:
            x = s * fwd_len - 0.14 * (u ** 1.3)
            z = z0 + rise_fwd * abs(s)
        else:
            x = s * aft_len - 0.14 * (u ** 1.3)
            z = z0 + rise_aft * (s ** 1.15)
        # Subtle wind-filled belly curve in Y
        y = 0.22 * math.sin(max(0.0, (s + 1.0) * 0.5) * math.pi) * (0.65 + 0.35 * env)
        pts.append(Vector((x, y, z)))
        rads.append((0.048, 0.072 * (1.0 - 0.35 * abs(s))))
    add_lofted_tube(pts, rads, sides=6)
    luff_outer.append(pts[0])
    leech_outer.append(pts[-1])

# 4) Sweeping outer leech & luff sail edge spars tying all battens together into one crisp sculptural sail silhouette
add_lofted_tube(leech_outer, [(0.052, 0.068)] * len(leech_outer), sides=6)
add_lofted_tube(luff_outer, [(0.046, 0.062)] * len(luff_outer), sides=6)

# Mid-sail vertical batten spine for extra visual richness from oblique angles
mid_spine = []
for i in range(BATTEN_COUNT):
    u = i / (BATTEN_COUNT - 1)
    z0 = 1.95 + 6.95 * u
    env = math.sin((0.18 + 0.78 * u) * math.pi)
    aft_len = 1.15 + 1.45 * env
    rise_aft = 0.52 + 0.82 * u
    s = 0.52
    x = s * aft_len - 0.14 * (u ** 1.3)
    z = z0 + rise_aft * (s ** 1.15)
    y = 0.22 * math.sin(0.76 * math.pi) * (0.65 + 0.35 * env)
    mid_spine.append(Vector((x, y, z)))
add_lofted_tube(mid_spine, [(0.036, 0.046)] * len(mid_spine), sides=6)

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
    "Aberdeen Promenade Viewing Deck sculpted wooden Chinese junk-sail batten mast. Blender 5.2 LTS, 0.1 mm units.",
)
