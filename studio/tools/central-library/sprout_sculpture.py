"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/central-library/sprout_sculpture.py -- src/landmarks/central-library/close/sprout-sculpture.js
Permanent public outdoor sculpture "Sprout" (《萌芽》, sculptor Lai Chi-man 黎志文) standing on the
southwest circular rotunda terrace of the 1/F entrance plaza at Hong Kong Central Library.
Verified against File:Hong_Kong_Central_Library.jpg and File:Hong_Kong_Central_Library.jpg (2012, SW circular balcony).
Local coords (Three.js metres): origin (0,0,0) at base center on 1/F balcony deck (world x=27.0, y=5.2, z=40.5).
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
    """Loft a smooth organic sculptural form along [(x, y_bl, z_bl, rx, ry, twist_rad), ...]."""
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

        # Choose reference normal not parallel to tangent
        ref = (0.0, 1.0, 0.0) if abs(ty) < 0.85 else (1.0, 0.0, 0.0)
        # u = normalize(cross(ref, t))
        ux = ref[1] * tz - ref[2] * ty
        uy = ref[2] * tx - ref[0] * tz
        uz = ref[0] * ty - ref[1] * tx
        ul = max(1e-6, sqrt(ux * ux + uy * uy + uz * uz))
        ux, uy, uz = ux / ul, uy / ul, uz / ul
        # v = cross(t, u)
        vx = ty * uz - tz * uy
        vy = tz * ux - tx * uz
        vz = tx * uy - ty * ux

        ct, st = cos(twist), sin(twist)
        ring = []
        for i in range(segs):
            a = 2.0 * pi * i / segs
            ca, sa = cos(a) * rx, sin(a) * ry
            # Rotate ellipse by twist angle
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


# 1. Stepped cylindrical stone pedestal plinth (y = 0.0 .. 0.45 m)
plinth = [
    (0.0, 0.0, 0.00, 0.72, 0.72, 0.0),
    (0.0, 0.0, 0.16, 0.72, 0.72, 0.0),
    (0.0, 0.0, 0.20, 0.62, 0.62, 0.0),
    (0.0, 0.0, 0.44, 0.60, 0.60, 0.0),
]
add_tube(plinth, segs=24)

# 2. Central organic twisting trunk rising from plinth (y = 0.42 .. 1.95 m)
trunk = []
for i in range(12):
    t = i / 11.0
    z_bl = 0.42 + 1.50 * t
    sx = 0.14 * sin(pi * t)
    sy = 0.10 * sin(2.0 * pi * t)
    rx = 0.36 - 0.10 * t + 0.05 * sin(pi * t)
    ry = 0.28 - 0.06 * t
    trunk.append((sx, sy, z_bl, rx, ry, 0.75 * t))
add_tube(trunk, segs=20)

# 3. Twin curving organic sprouting shoots ("萌芽") unfurling gracefully outward and upward (y = 1.65 .. 2.75 m)
for side in (-1.0, 1.0):
    shoot = []
    for i in range(11):
        t = i / 10.0
        # Sweep smoothly outward along ±X and slightly forward, arching upward like twin unfurling buds
        x = side * (0.08 + 0.78 * (t ** 0.85))
        y = side * 0.12 * sin(pi * t)
        z_bl = 1.68 + 0.92 * sin(0.62 * pi * t) + 0.20 * t
        # Swell gracefully in the middle, then round cleanly at the bud tip
        profile = sin(pi * (0.12 + 0.84 * t))
        rx = max(0.04, 0.24 * profile)
        ry = max(0.035, 0.17 * profile)
        shoot.append((x, y, z_bl, rx, ry, side * 0.6 * t))
    add_tube(shoot, segs=16)

bmesh.ops.remove_doubles(bm, verts=list(bm.verts), dist=1e-4)
bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))

mesh = bpy.data.meshes.new("CLSproutSculpture")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("CLSproutSculpture", mesh)
bpy.context.collection.objects.link(obj)
es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
es.use_edge_angle = True
es.split_angle = 0.95  # keep organic sculpture curves silky smooth while keeping pedestal top crisp

deps = bpy.context.evaluated_depsgraph_get()
eval_obj = obj.evaluated_get(deps)
out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    eval_obj.data,
    "clSproutSculpture",
    out_path,
    "Hong Kong Central Library public sculpture Sprout by Lai Chi-man. Generated from studio/tools/central-library/sprout_sculpture.py",
)
