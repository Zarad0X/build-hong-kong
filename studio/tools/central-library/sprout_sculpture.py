"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/central-library/sprout_sculpture.py -- src/landmarks/central-library/close/sprout-sculpture.js
Permanent public outdoor sculpture "Sprout" (《萌芽》, sculptor Lai Chi-man 黎志文) standing on the
southwest circular rotunda terrace of the 1/F entrance plaza at Hong Kong Central Library.
Refined graceful tall S-curved slender split organic fork silhouette matching 13.jpg (Apr 2021) & 15.jpg (Nov 2017).
Local coords (Three.js metres): origin (0,0,0) at base center on 1/F balcony deck (world x=27.0, y=5.02, z=39.8).
"""
import sys

sys.dont_write_bytecode = True

from math import cos, sin, pi, sqrt
from pathlib import Path
import bpy
import bmesh

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)

bm = bmesh.new()


def add_tube(spine_pts, segs=18):
    """Loft a sleek smooth organic form along [(x, y_bl, z_bl, rx, ry, twist_rad), ...]."""
    rings = []
    n = len(spine_pts)
    for k, (px, py, pz, rx, ry, twist) in enumerate(spine_pts):
        if k == 0:
            tx, ty, tz = spine_pts[1][0] - px, spine_pts[1][1] - py, spine_pts[1][2] - pz
        elif k == n - 1:
            tx, ty, tz = px - spine_pts[k - 1][0], py - spine_pts[k - 1][1], pz - spine_pts[k - 1][2]
        else:
            tx = spine_pts[k + 1][0] - spine_pts[k - 1][0]
            ty = spine_pts[k + 1][1] - spine_pts[k - 1][1]
            tz = spine_pts[k + 1][2] - spine_pts[k - 1][2]
        tl = max(1e-6, sqrt(tx * tx + ty * ty + tz * tz))
        tx, ty, tz = tx / tl, ty / tl, tz / tl

        ref = (0.0, 1.0, 0.0) if abs(ty) < 0.85 else (1.0, 0.0, 0.0)
        ux = ref[1] * tz - ref[2] * ty
        uy = ref[2] * tx - ref[0] * tz
        uz = ref[0] * ty - ref[1] * tx
        ul = max(1e-6, sqrt(ux * ux + uy * uy + uz * uz))
        ux, uy, uz = ux / ul, uy / ul, uz / ul
        vx = ty * uz - tz * uy
        vy = tz * ux - tx * uz
        vz = tx * uy - ty * ux

        ct, st = cos(twist), sin(twist)
        ring = []
        for i in range(segs):
            a = 2.0 * pi * i / segs
            ca, sa = cos(a) * rx, sin(a) * ry
            eu = ca * ct - sa * st
            ev = ca * st + sa * ct
            ring.append(bm.verts.new((px + eu * ux + ev * vx, py + eu * uy + ev * vy, pz + eu * uz + ev * vz)))
        rings.append(ring)

    for k in range(len(rings) - 1):
        r0, r1 = rings[k], rings[k + 1]
        for i in range(segs):
            j = (i + 1) % segs
            bm.faces.new([r0[i], r0[j], r1[j], r1[i]])
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])


# 1. Low circular granite pedestal plinth (y = 0.0 .. 0.36 m)
plinth = [
    (0.0, 0.0, 0.00, 0.68, 0.68, 0.0),
    (0.0, 0.0, 0.14, 0.68, 0.68, 0.0),
    (0.0, 0.0, 0.18, 0.56, 0.56, 0.0),
    (0.0, 0.0, 0.36, 0.52, 0.52, 0.0),
]
add_tube(plinth, segs=24)

# 2. Slender sinuous S-curved central stem rising from plinth (y = 0.34 .. 1.95 m, elegant sculptural waist)
trunk = []
for i in range(14):
    t = i / 13.0
    z_bl = 0.34 + 1.62 * t
    sx = 0.18 * sin(1.25 * pi * t) - 0.08 * t
    sy = 0.12 * sin(1.8 * pi * t)
    rx = 0.28 * (1.0 - 0.36 * t) + 0.04 * sin(pi * t)
    ry = 0.20 * (1.0 - 0.32 * t)
    trunk.append((sx, sy, z_bl, rx, ry, 0.90 * t))
add_tube(trunk, segs=18)

# 3. Asymmetric sleek S-curved forked blades unfurling tall and graceful (13.jpg: left taller S-hook, right sweeping arc!)
# Left primary tall sinuous sprout blade (y = 1.72 .. 3.45 m)
left_blade = []
for i in range(14):
    t = i / 13.0
    x = -0.08 - 0.52 * sin(0.85 * pi * t) - 0.12 * t
    y = 0.14 * sin(1.3 * pi * t)
    z_bl = 1.72 + 1.72 * (t ** 0.92)
    prof = sin(pi * (0.08 + 0.88 * t))
    rx = max(0.028, 0.18 * (1.0 - 0.55 * t) * (0.45 + 0.55 * prof))
    ry = max(0.022, 0.11 * (1.0 - 0.55 * t) * (0.45 + 0.55 * prof))
    left_blade.append((x, y, z_bl, rx, ry, -0.55 * t))
add_tube(left_blade, segs=16)

# Right counter-sweeping slender organic sprout blade (y = 1.68 .. 3.10 m)
right_blade = []
for i in range(14):
    t = i / 13.0
    x = 0.06 + 0.68 * (t ** 0.78) - 0.16 * (t ** 2.2)
    y = -0.16 * sin(1.1 * pi * t)
    z_bl = 1.68 + 1.40 * sin(0.58 * pi * t) + 0.12 * t
    prof = sin(pi * (0.08 + 0.88 * t))
    rx = max(0.025, 0.16 * (1.0 - 0.58 * t) * (0.45 + 0.55 * prof))
    ry = max(0.020, 0.10 * (1.0 - 0.58 * t) * (0.45 + 0.55 * prof))
    right_blade.append((x, y, z_bl, rx, ry, 0.70 * t))
add_tube(right_blade, segs=16)

bmesh.ops.remove_doubles(bm, verts=list(bm.verts), dist=1e-4)
bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))

mesh = bpy.data.meshes.new("CLSproutSculpture")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("CLSproutSculpture", mesh)
bpy.context.collection.objects.link(obj)
es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
es.use_edge_angle = True
es.split_angle = 1.05

deps = bpy.context.evaluated_depsgraph_get()
eval_obj = obj.evaluated_get(deps)
out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    eval_obj.data,
    "clSproutSculpture",
    out_path,
    "Hong Kong Central Library public sculpture Sprout by Lai Chi-man. Generated from studio/tools/central-library/sprout_sculpture.py",
)
