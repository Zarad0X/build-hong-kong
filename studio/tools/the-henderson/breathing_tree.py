"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/the-henderson/breathing_tree.py -- src/landmarks/the-henderson/close/breathing-tree.js
Ned Kahn's ~7.2 m tall hyperboloid flared stainless-steel lattice sculpture (Breathing Tree / Art Garden focal pavilion)
in Lambeth Walk Rest Garden (The Henderson Art Garden, 09.jpg & garden_01.jpg).
Built in local metres about its circular reflecting-disc centre (mounted at [0.0, 0.12, 42.5]).
Exports window.hendersonBreathingTree(T) in Three.js local metres.
"""
import sys
sys.dont_write_bytecode = True
import math
from pathlib import Path
import bpy
import bmesh
from mathutils import Vector

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))
sys.path.insert(0, str(HERE))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)
bm = bmesh.new()


def to_bl(tx, ty, tz):
    return Vector((tx, -tz, ty))


def hyperboloid_radius(y):
    """Exact graceful trumpet flare profile from 09.jpg & garden_01.jpg:
      base y=0.0m -> r=2.12m, pinched waist y=3.35m -> r=1.32m, flared canopy y=6.75m -> r=4.65m."""
    if y <= 3.35:
        t = (3.35 - y) / 3.35
        return 1.32 + 0.80 * (t ** 1.65)
    else:
        t = (y - 3.35) / 3.45
        return 1.32 + 3.38 * (t ** 2.15)


def add_curved_rod(pts, rad=0.042, sides=4):
    rings = []
    n = len(pts)
    for i in range(n):
        p = Vector(pts[i])
        p0 = Vector(pts[max(0, i - 1)])
        p1 = Vector(pts[min(n - 1, i + 1)])
        t = p1 - p0
        if t.length < 1e-6:
            t = Vector((0.0, 1.0, 0.0))
        t.normalize()
        ref = Vector((0.0, 0.0, 1.0)) if abs(t.z) < 0.9 else Vector((1.0, 0.0, 0.0))
        u = t.cross(ref).normalized()
        v = t.cross(u).normalized()
        # Gently taper canopy tip rods
        r_eff = rad * (0.55 if i == n - 1 else 1.0)
        ring = []
        for s in range(sides):
            ang = 2.0 * math.pi * s / sides
            q = p + (u * math.cos(ang) + v * math.sin(ang)) * r_eff
            ring.append(bm.verts.new(to_bl(q.x, q.y, q.z)))
        rings.append(ring)
    for i in range(n - 1):
        r0, r1 = rings[i], rings[i + 1]
        for j in range(sides):
            nj = (j + 1) % sides
            bm.faces.new((r0[j], r1[j], r1[nj], r0[nj]))
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])


# 1) 28 gracefully flaring hyperboloid metallic lattice ribs with alternating outer kinetic branch spikes (09.jpg, garden_01.jpg!)
N_RIBS = 28
for k in range(N_RIBS):
    ang0 = 2.0 * math.pi * k / N_RIBS
    # Subtle helical twist & alternating canopy tip elevation matching garden_01.jpg
    tip_lift = 0.22 if (k % 2 == 0) else -0.10
    tip_ext = 0.45 if (k % 2 == 0) else 0.10
    pts = []
    steps = 11
    for s in range(steps + 1):
        t = s / steps
        y = 6.72 * t + (tip_lift * (t ** 3))
        r = hyperboloid_radius(min(6.8, y)) + tip_ext * (t ** 4)
        ang = ang0 + 0.14 * math.sin(math.pi * t)
        pts.append((r * math.cos(ang), y, r * math.sin(ang)))
    add_curved_rod(pts, rad=0.048, sides=4)

# 2) 9 Concentric Horizontal Structural Stainless Rings binding the lattice cage
ring_ys = [0.28, 1.15, 2.05, 2.95, 3.80, 4.55, 5.20, 5.75, 6.22]
N_SEG = 28
for ry in ring_ys:
    rr = hyperboloid_radius(ry)
    w = 0.042 if ry < 5.0 else 0.036
    rings = []
    for i in range(N_SEG):
        ang = 2.0 * math.pi * i / N_SEG
        ca, sa = math.cos(ang), math.sin(ang)
        sec = [(-w, -w), (+w, -w), (+w, +w), (-w, +w)]
        rings.append([bm.verts.new(to_bl((rr + dr) * ca, ry + dy, (rr + dr) * sa)) for dr, dy in sec])
    for i in range(N_SEG):
        ni = (i + 1) % N_SEG
        r0, r1 = rings[i], rings[ni]
        for j in range(4):
            nj = (j + 1) % 4
            bm.faces.new((r0[j], r1[j], r1[nj], r0[nj]))

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("HendersonBreathingTree")
bm.to_mesh(mesh)
bm.free()

out = sys.argv[sys.argv.index("--") + 1]
write_mesh(mesh, "hendersonBreathingTree", out,
           "Ned Kahn Breathing Tree hyperboloid sculpture in Lambeth Walk Art Garden (Blender 5.2.6 LTS, 0.1 mm units).")
