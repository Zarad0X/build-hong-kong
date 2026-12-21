"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/times-square/clock_dome.py -- src/landmarks/times-square/close/clock-dome.js
Times Square (時代廣場) iconic Domed Carillon Clock Tower Bronze Superstructure (1994–2019, curated/15.jpg).
Features 6 tapered cast-bronze columns, double circular entablature rings, 4 circular hooded clock housings
(white dials & animated hands mounted cleanly in Three.js), open ribbed geodesic bronze dome with 8 meridian
ribs + 3 horizontal rings, 16 hanging sculpted bronze carillon bells suspended inside the cage, and finial orb.
Local Three.js coords: origin matches clock_plinth.py (y=4.88 m is top of octagonal stone plinth).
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
    """Map Three.js (x, y_up, z_out) -> Blender (x, -z_out, y_up)."""
    return (x, -z, y)


def add_lathe(cx, cz, profile_ry, segs=16):
    """Revolve profile [(r, y), ...] around vertical axis (cx, *, cz)."""
    rings = []
    for r, y in profile_ry:
        if r < 1e-5:
            v = bm.verts.new(pt(cx, y, cz))
            rings.append([v])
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


def add_torus_ring(cy, r_major, r_minor_x, r_minor_y, segs_major=32, segs_minor=8):
    rings = []
    for i in range(segs_major):
        a = 2.0 * pi * i / segs_major
        ca, sa = cos(a), sin(a)
        ring = []
        for j in range(segs_minor):
            b = 2.0 * pi * j / segs_minor
            rr = r_major + r_minor_x * cos(b)
            yy = cy + r_minor_y * sin(b)
            ring.append(bm.verts.new(pt(rr * ca, yy, rr * sa)))
        rings.append(ring)
    for i in range(segs_major):
        inext = (i + 1) % segs_major
        for j in range(segs_minor):
            jnext = (j + 1) % segs_minor
            bm.faces.new([rings[i][j], rings[inext][j], rings[inext][jnext], rings[i][jnext]])


def add_tube_path(points_xyz, radius, segs=8, closed=False):
    """Sweep a circular cross-section along 3D polyline points_xyz in Three.js coords."""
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
        # Stable frame: pick reference up vector not parallel to tangent
        rx, ry, rz = (0.0, 1.0, 0.0) if abs(ty) < 0.92 else (1.0, 0.0, 0.0)
        # u = normalize(cross(t, r))
        ux, uy, uz = (ty * rz - tz * ry, tz * rx - tx * rz, tx * ry - ty * rx)
        ul = sqrt(ux * ux + uy * uy + uz * uz) or 1.0
        ux, uy, uz = ux / ul, uy / ul, uz / ul
        # v = cross(u, t)
        vx, vy, vz = (uy * tz - uz * ty, uz * tx - ux * tz, ux * ty - uy * tx)
        ring = []
        for k in range(segs):
            a = 2.0 * pi * k / segs
            ca, sa = cos(a) * radius, sin(a) * radius
            ring.append(bm.verts.new(pt(px + ux * ca + vx * sa, py + uy * ca + vy * sa, pz + uz * ca + vz * sa)))
        rings.append(ring)
    count = n if closed else n - 1
    for i in range(count):
        inext = (i + 1) % n
        for k in range(segs):
            knext = (k + 1) % segs
            bm.faces.new([rings[i][k], rings[inext][k], rings[inext][knext], rings[i][knext]])
    if not closed:
        bm.faces.new(list(reversed(rings[0])))
        bm.faces.new(rings[-1])


# 1. Eight slender bronze columns (paired at 4 clock corners like curated/15.jpg!)
# Look closely at curated/15.jpg: there are 8 round bronze columns arranged in 4 pairs flanking the 4 clock housings!
# Actually, 4 clocks at 45°, 135°, 225°, 315° (so front clock faces 135° NE Russell/Matheson corner!),
# with two columns supporting each clock drum (8 columns total at R = 1.92 m, y = 4.86 .. 7.45 m).
R_COL = 1.90
Y_BASE = 4.86
Y_RING_BOT = 7.08
Y_RING_TOP = 7.72

for c_idx in range(4):
    ang_mid = (45.0 + c_idx * 90.0) * pi / 180.0
    for d_ang in (-21.0, 21.0):
        a = ang_mid + d_ang * pi / 180.0
        cx, cz = R_COL * cos(a), R_COL * sin(a)
        col_prof = [
            (0.0, Y_BASE), (0.21, Y_BASE), (0.21, Y_BASE + 0.14),
            (0.16, Y_BASE + 0.22), (0.155, Y_RING_BOT - 0.14),
            (0.19, Y_RING_BOT), (0.19, Y_RING_BOT + 0.10), (0.0, Y_RING_BOT + 0.10),
        ]
        add_lathe(cx, cz, col_prof, segs=12)

# 2. Twin circular cast-bronze entablature rings connecting the 8 columns (y = 7.08 & 7.66 m)
add_torus_ring(Y_RING_BOT + 0.08, R_COL, 0.18, 0.14, segs_major=32, segs_minor=8)
add_torus_ring(Y_RING_TOP - 0.04, R_COL, 0.20, 0.16, segs_major=32, segs_minor=8)

# 3. Four cylindrical hooded bronze clock-face drums facing NE (135°), NW (45°), SW (315°), SE (225°)!
# Each clock drum: outer diameter 1.88 m (r=0.94), depth 0.56 m, centered at y = 7.76 m, radial offset R = 1.98 m
R_CLOCK = 0.94
Y_CLOCK = 7.76
for c_idx in range(4):
    ang = (45.0 + c_idx * 90.0) * pi / 180.0
    nx, nz = cos(ang), sin(ang)
    tx, tz = -nz, nx
    segs_c = 24
    # Build rear cap, outer cylinder barrel, recessed bezel lip so Three.js white dial sits cleanly at front!
    r_outer = R_CLOCK
    r_inner = R_CLOCK - 0.14
    d_back = 1.66
    d_front = 2.24
    d_recess = 2.16
    ring_b, ring_fo, ring_fi, ring_rec = [], [], [], []
    for i in range(segs_c):
        a = 2.0 * pi * i / segs_c
        ca, sa = cos(a), sin(a)
        px0, py0, pz0 = tx * ca, sa, tz * ca
        ring_b.append(bm.verts.new(pt(nx * d_back + px0 * r_outer, Y_CLOCK + py0 * r_outer, nz * d_back + pz0 * r_outer)))
        ring_fo.append(bm.verts.new(pt(nx * d_front + px0 * r_outer, Y_CLOCK + py0 * r_outer, nz * d_front + pz0 * r_outer)))
        ring_fi.append(bm.verts.new(pt(nx * d_front + px0 * r_inner, Y_CLOCK + py0 * r_inner, nz * d_front + pz0 * r_inner)))
        ring_rec.append(bm.verts.new(pt(nx * d_recess + px0 * r_inner, Y_CLOCK + py0 * r_inner, nz * d_recess + pz0 * r_inner)))
    bm.faces.new(list(reversed(ring_b)))
    bm.faces.new(ring_rec)
    for i in range(segs_c):
        j = (i + 1) % segs_c
        bm.faces.new([ring_b[i], ring_b[j], ring_fo[j], ring_fo[i]])
        bm.faces.new([ring_fo[i], ring_fo[j], ring_fi[j], ring_fi[i]])
        bm.faces.new([ring_fi[i], ring_fi[j], ring_rec[j], ring_rec[i]])

# 4. Open Ribbed Bronze Geodesic Bell-Cage Dome (y = 8.15 .. 10.28 m, radius R_DOME = 1.98 m)
Y_DOME0 = 8.18
R_DOME = 1.96
# 8 curved meridian ribs arching from base ring up to top crown oculus ring
for m in range(8):
    az = (m * 45.0) * pi / 180.0
    ca, sa = cos(az), sin(az)
    pts = []
    for k in range(11):
        lat = (k / 10.0) * (pi * 0.44)  # 0 deg to ~80 deg
        rr = R_DOME * cos(lat)
        yy = Y_DOME0 + R_DOME * 1.06 * sin(lat)
        pts.append((rr * ca, yy, rr * sa))
    add_tube_path(pts, radius=0.055, segs=6, closed=False)

# 4 horizontal circular latitude rings binding the open dome ribs (curated/15.jpg!)
for lat_deg in (4.0, 26.0, 50.0, 74.0):
    lat = lat_deg * pi / 180.0
    rr = R_DOME * cos(lat)
    yy = Y_DOME0 + R_DOME * 1.06 * sin(lat)
    add_torus_ring(yy, rr, 0.052, 0.052, segs_major=28, segs_minor=6)

# Crown collar & iconic bronze/gold orb finial at the apex (y = 10.22 .. 10.68 m)
finial_prof = [
    (0.0, 10.16), (0.34, 10.16), (0.30, 10.26), (0.14, 10.30), (0.10, 10.36),
    (0.18, 10.42), (0.21, 10.50), (0.18, 10.58), (0.10, 10.64), (0.0, 10.67),
]
add_lathe(0.0, 0.0, finial_prof, segs=14)

# 5. Sculpted Hanging Carillon Bronze Bells inside the open dome (16 bells in two tiers, curated/15.jpg!)
def add_bell(bx, by_top, bz, scale=1.0):
    s = scale
    prof = [
        (0.0, by_top), (0.04 * s, by_top), (0.04 * s, by_top - 0.08 * s),
        (0.14 * s, by_top - 0.14 * s), (0.17 * s, by_top - 0.28 * s),
        (0.22 * s, by_top - 0.42 * s), (0.28 * s, by_top - 0.48 * s),
        (0.24 * s, by_top - 0.50 * s), (0.06 * s, by_top - 0.44 * s), (0.0, by_top - 0.46 * s),
    ]
    add_lathe(bx, bz, prof, segs=10)

# Lower tier: 10 larger carillon bells around R = 1.24 m, suspended from y = 8.98 m
for i in range(10):
    a = (i * 36.0 + 18.0) * pi / 180.0
    add_bell(1.24 * cos(a), 8.98, 1.24 * sin(a), scale=0.92)

# Upper tier: 6 medium carillon bells around R = 0.72 m, suspended from y = 9.72 m
for i in range(6):
    a = (i * 60.0) * pi / 180.0
    add_bell(0.72 * cos(a), 9.72, 0.72 * sin(a), scale=0.72)

# Central largest tenor bell hanging in the heart of the dome
add_bell(0.0, 9.85, 0.0, scale=1.18)

bmesh.ops.remove_doubles(bm, verts=list(bm.verts), dist=1e-4)
bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))

mesh = bpy.data.meshes.new("TimesSquareClockDome")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("TimesSquareClockDome", mesh)
bpy.context.collection.objects.link(obj)
es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
es.use_edge_angle = True
es.split_angle = 0.62

deps = bpy.context.evaluated_depsgraph_get()
eval_obj = obj.evaluated_get(deps)
out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    eval_obj.data,
    "tsClockDome",
    out_path,
    "Times Square Clock Tower bronze carillon dome. Generated from studio/tools/times-square/clock_dome.py",
)
