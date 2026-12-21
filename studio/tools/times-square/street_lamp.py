"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/times-square/street_lamp.py -- src/landmarks/times-square/close/street-lamp.js
Times Square (時代廣場) signature Causeway Bay Ornate Curved Shepherd's-Crook Cast-Iron Street Lamp
lining the Open Piazza, Russell Street, and Matheson Street (curated/07.jpg, 08.jpg, 11.jpg, extra/01.jpg, 10.jpg).
Features stepped octagonal plinth base, slender tapered shaft (height 6.75 m), sweeping curved gooseneck arch
with wrought-iron C-scroll decorative filigree inside the crook, and flared domed lantern hood!
Local Three.js coords: origin at base (0, 0, 0); curved lantern arm extends along +Z (facing street/piazza).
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


def pt(x, y, z):
    return (x, -z, y)


def add_lathe(cx, cz, profile_ry, segs=12):
    rings = []
    for r, y in profile_ry:
        if r < 1e-5:
            rings.append([bm.verts.new(pt(cx, y, cz))])
        else:
            ring = []
            for i in range(segs):
                a = 2.0 * pi * i / segs
                ring.append(bm.verts.new(pt(cx + r * cos(a), y, cz + r * sin(a))))
            rings.append(ring)
    for k in range(len(rings) - 1):
        r0, r1 = rings[k], rings[k + 1]
        if len(r0) == 1 and len(r1) > 1:
            for i in range(segs):
                bm.faces.new([r0[0], r1[(i + 1) % segs], r1[i]])
        elif len(r1) == 1 and len(r0) > 1:
            for i in range(segs):
                bm.faces.new([r0[i], r0[(i + 1) % segs], r1[0]])
        elif len(r0) == segs and len(r1) == segs:
            for i in range(segs):
                j = (i + 1) % segs
                bm.faces.new([r0[i], r0[j], r1[j], r1[i]])


def add_tube_path(points_xyz, radius, segs=8):
    n = len(points_xyz)
    rings = []
    for i, (px, py, pz) in enumerate(points_xyz):
        if i == 0:
            tx, ty, tz = (points_xyz[1][0] - px, points_xyz[1][1] - py, points_xyz[1][2] - pz)
        elif i == n - 1:
            tx, ty, tz = (px - points_xyz[i - 1][0], py - points_xyz[i - 1][1], pz - points_xyz[i - 1][2])
        else:
            tx, ty, tz = (
                points_xyz[i + 1][0] - points_xyz[i - 1][0],
                points_xyz[i + 1][1] - points_xyz[i - 1][1],
                points_xyz[i + 1][2] - points_xyz[i - 1][2],
            )
        tl = sqrt(tx * tx + ty * ty + tz * tz) or 1.0
        tx, ty, tz = tx / tl, ty / tl, tz / tl
        rx, ry, rz = (1.0, 0.0, 0.0) if abs(tx) < 0.9 else (0.0, 1.0, 0.0)
        ux, uy, uz = (ty * rz - tz * ry, tz * rx - tx * rz, tx * ry - ty * rx)
        ul = sqrt(ux * ux + uy * uy + uz * uz) or 1.0
        ux, uy, uz = ux / ul, uy / ul, uz / ul
        vx, vy, vz = (uy * tz - uz * ty, uz * tx - ux * tz, ux * ty - uy * tx)
        ring = []
        for k in range(segs):
            a = 2.0 * pi * k / segs
            ca, sa = cos(a) * radius, sin(a) * radius
            ring.append(bm.verts.new(pt(px + ux * ca + vx * sa, py + uy * ca + vy * sa, pz + uz * ca + vz * sa)))
        rings.append(ring)
    for i in range(n - 1):
        for k in range(segs):
            kn = (k + 1) % segs
            bm.faces.new([rings[i][k], rings[i + 1][k], rings[i + 1][kn], rings[i][kn]])
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])


# 1. Stepped octagonal plinth & slender tapered cast-iron pole (y = 0.0 .. 5.85 m)
pole_prof = [
    (0.0, 0.0), (0.18, 0.0), (0.18, 0.14), (0.14, 0.22),
    (0.13, 0.95), (0.15, 1.02), (0.10, 1.12),
    (0.088, 3.60), (0.072, 5.65), (0.095, 5.75), (0.068, 5.85), (0.0, 5.85),
]
add_lathe(0.0, 0.0, pole_prof, segs=10)

# 2. Sweeping semicircular shepherd's-crook gooseneck arm curving out along +Z (curated/08.jpg & extra/10.jpg!)
# Starts at pole top (0, 5.72, 0), arcs up to y = 6.62 m at z = +0.58 m, curves down to lantern neck at (0, 5.92, +1.18)
arm_pts = []
for i in range(15):
    t = i / 14.0
    ang = pi * (1.0 - t)  # pi -> 0
    z_a = 0.59 + 0.59 * cos(ang)
    y_a = 5.95 + 0.68 * sin(ang)
    if i == 0:
        y_a = 5.68
    arm_pts.append((0.0, y_a, z_a))
add_tube_path(arm_pts, radius=0.036, segs=8)

# 3. Signature wrought-iron decorative S/C-scroll filigree nested inside the gooseneck arch (curated/08.jpg!)
scroll1 = []
for i in range(13):
    t = i / 12.0
    ang = pi * 1.45 * t - 0.35
    rr = 0.24 * (1.0 - 0.42 * t)
    scroll1.append((0.0, 6.26 + rr * sin(ang), 0.38 + rr * cos(ang)))
add_tube_path(scroll1, radius=0.018, segs=6)

scroll2 = []
for i in range(11):
    t = i / 10.0
    ang = -pi * 1.35 * t + pi * 0.85
    rr = 0.19 * (1.0 - 0.40 * t)
    scroll2.append((0.0, 6.24 + rr * sin(ang), 0.84 + rr * cos(ang)))
add_tube_path(scroll2, radius=0.018, segs=6)

# Vertical top spike finial above the pole collar
add_lathe(0.0, 0.0, [(0.0, 5.85), (0.045, 5.85), (0.02, 6.18), (0.0, 6.22)], segs=8)

# 4. Flared circular domed Victorian lantern hood hanging at (0, 5.95, +1.18)
hood_prof = [
    (0.0, 6.02), (0.06, 6.02), (0.08, 5.95), (0.20, 5.88),
    (0.32, 5.76), (0.34, 5.70), (0.29, 5.68), (0.24, 5.72), (0.0, 5.74),
]
add_lathe(0.0, 1.18, hood_prof, segs=16)

bmesh.ops.remove_doubles(bm, verts=list(bm.verts), dist=1e-4)
bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))

mesh = bpy.data.meshes.new("TimesSquareStreetLamp")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("TimesSquareStreetLamp", mesh)
bpy.context.collection.objects.link(obj)
es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
es.use_edge_angle = True
es.split_angle = 0.62

deps = bpy.context.evaluated_depsgraph_get()
eval_obj = obj.evaluated_get(deps)
out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    eval_obj.data,
    "tsStreetLamp",
    out_path,
    "Times Square curved scroll street lamp. Generated from studio/tools/times-square/street_lamp.py",
)
