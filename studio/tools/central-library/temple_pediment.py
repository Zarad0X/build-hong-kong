"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/central-library/temple_pediment.py -- src/landmarks/central-library/close/temple-pediment.js
Monumental crowning 6-column classical temple portico & triangular pediment for Hong Kong Central Library (10/F-11/F).
Calibrated pixel-for-pixel against File:Hong_Kong_Central_Library_2008.jpg and File:Hong_Kong_(2017)_-_1,072.jpg.
Mounted identically on both front (+Z, Causeway Road) and rear (-Z, Moreton Terrace) facades at y=43.20 m (apex y=56.80 m).
Local coords (Three.js metres): origin (0,0,0) at centerline of portico, y=0 at underside of projecting balcony deck, z=0 at main sandstone wall face, projecting outward toward +Z_Three (-Y_Blender).
"""
import sys

sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy
import bmesh

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)

bm = bmesh.new()


def add_box(x0, x1, y_back, y_front, z0, z1):
    yb0, yb1 = -y_front, -y_back
    pts = [
        (x0, yb0, z0), (x1, yb0, z0), (x1, yb1, z0), (x0, yb1, z0),
        (x0, yb0, z1), (x1, yb0, z1), (x1, yb1, z1), (x0, yb1, z1),
    ]
    vs = [bm.verts.new(p) for p in pts]
    for f in ((0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)):
        bm.faces.new([vs[i] for i in f])


def add_prism_y(pts_xz, z_th_back, z_th_front):
    yb_f = -z_th_front
    yb_b = -z_th_back
    n = len(pts_xz)
    vf = [bm.verts.new((x, yb_f, z)) for x, z in pts_xz]
    vb = [bm.verts.new((x, yb_b, z)) for x, z in pts_xz]
    bm.faces.new(vf)
    bm.faces.new(list(reversed(vb)))
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new([vf[i], vb[i], vb[j], vf[j]])


def add_revolved_ring(cx, z_th, r_profile, segs=24):
    cy = -z_th
    rings = []
    for r, y_th in r_profile:
        ring = []
        for i in range(segs):
            a = 2.0 * pi * i / segs
            ring.append(bm.verts.new((cx + r * cos(a), cy + r * sin(a), y_th)))
        rings.append(ring)
    for k in range(len(rings) - 1):
        r0, r1 = rings[k], rings[k + 1]
        for i in range(segs):
            j = (i + 1) % segs
            bm.faces.new([r0[i], r0[j], r1[j], r1[i]])
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])


def add_fluted_column(cx, z_th, y_bot, y_top):
    add_box(cx - 0.50, cx + 0.50, z_th - 0.50, z_th + 0.50, y_bot, y_bot + 0.22)
    add_revolved_ring(
        cx, z_th,
        [
            (0.47, y_bot + 0.22),
            (0.48, y_bot + 0.31),
            (0.42, y_bot + 0.39),
            (0.39, y_bot + 0.45),
            (0.43, y_bot + 0.52),
            (0.39, y_bot + 0.58),
        ],
        segs=20,
    )
    y0 = y_bot + 0.58
    y1 = y_top - 0.60
    n_flutes = 16
    segs = n_flutes * 2
    levels = 5
    cy = -z_th
    rings = []
    for lv in range(levels + 1):
        t = lv / levels
        y_curr = y0 + (y1 - y0) * t
        r_base = 0.38 * (1.0 - 0.13 * t) + 0.011 * sin(pi * t)
        ring = []
        for i in range(segs):
            a = 2.0 * pi * i / segs
            flute_fade = 0.0 if (lv == 0 or lv == levels) else 1.0
            r = r_base - (0.025 * flute_fade if i % 2 == 1 else 0.0)
            ring.append(bm.verts.new((cx + r * cos(a), cy + r * sin(a), y_curr)))
        rings.append(ring)
    for k in range(levels):
        r0, r1 = rings[k], rings[k + 1]
        for i in range(segs):
            j = (i + 1) % segs
            bm.faces.new([r0[i], r0[j], r1[j], r1[i]])

    add_revolved_ring(
        cx, z_th,
        [
            (0.34, y1),
            (0.38, y1 + 0.08),
            (0.35, y1 + 0.14),
            (0.44, y1 + 0.32),
            (0.46, y1 + 0.42),
        ],
        segs=20,
    )
    for side in (-1.0, 1.0):
        vx = cx + side * 0.42
        vz_c = y1 + 0.31
        r_vol = 0.145
        vsegs = 12
        ring_f, ring_b = [], []
        for i in range(vsegs):
            a = 2.0 * pi * i / vsegs
            ring_f.append(bm.verts.new((vx + r_vol * cos(a), -(z_th + 0.40), vz_c + r_vol * sin(a))))
            ring_b.append(bm.verts.new((vx + r_vol * cos(a), -(z_th - 0.40), vz_c + r_vol * sin(a))))
        for i in range(vsegs):
            j = (i + 1) % vsegs
            bm.faces.new([ring_f[i], ring_b[i], ring_b[j], ring_f[j]])
        bm.faces.new(ring_f)
        bm.faces.new(list(reversed(ring_b)))
    add_box(cx - 0.54, cx + 0.54, z_th - 0.50, z_th + 0.50, y_top - 0.18, y_top)


# 1. Stepped Projecting Classical Balcony Plinth (y = 0.0 .. 1.05 m)
add_box(-8.00, 8.00, -0.50, 1.65, 0.00, 0.25)
add_box(-8.22, 8.22, -0.50, 1.95, 0.25, 0.52)
add_box(-8.45, 8.45, -0.50, 2.26, 0.52, 0.88)
add_box(-8.55, 8.55, -0.50, 2.36, 0.88, 1.05)

for i in range(-15, 16):
    dx = i * 0.52
    add_box(dx - 0.14, dx + 0.14, 1.55, 1.90, 0.16, 0.29)

for x0, x1 in ((-7.35, -2.20), (2.20, 7.35)):
    add_box(x0, x1, 0.90, 1.52, 1.05, 1.36)

# 2. Six Fluted Classical Ionic Columns (y = 1.05 .. 7.00 m, height 5.95 m)
for cx in (-6.82, -4.78, -2.74, 2.74, 4.78, 6.82):
    add_fluted_column(cx, z_th=1.35, y_bot=1.05, y_top=7.00)

# 3. Classical Entablature: Architrave, Frieze, Dentils & Horizontal Cornice (y = 7.00 .. 8.80 m)
add_box(-8.35, 8.35, -0.60, 1.90, 7.00, 7.34)
add_box(-8.50, 8.50, -0.60, 2.06, 7.34, 7.68)
add_box(-8.45, 8.45, -0.60, 1.96, 7.68, 8.20)
for i in range(-16, 17):
    dx = i * 0.50
    add_box(dx - 0.13, dx + 0.13, 1.88, 2.20, 8.18, 8.38)
add_box(-8.95, 8.95, -0.80, 2.50, 8.38, 8.80)

# 4. Triangular Classical Pediment & Prominent Central Tympanum Lunette Relief (y = 8.80 .. 13.60 m -> world apex 56.80 m!)
tymp_pts = [(-8.10, 8.80), (8.10, 8.80), (0.0, 12.95)]
add_prism_y(tymp_pts, z_th_back=-2.20, z_th_front=1.18)

add_prism_y([(-9.15, 8.80), (-7.65, 8.80), (0.0, 12.82), (0.0, 13.60)], z_th_back=-2.20, z_th_front=2.56)
add_prism_y([(7.65, 8.80), (9.15, 8.80), (0.0, 13.60), (0.0, 12.82)], z_th_back=-2.20, z_th_front=2.56)

add_prism_y([(-7.65, 8.80), (-7.05, 8.80), (0.0, 12.50), (0.0, 12.82)], z_th_back=1.16, z_th_front=2.08)
add_prism_y([(7.05, 8.80), (7.65, 8.80), (0.0, 12.82), (0.0, 12.50)], z_th_back=1.16, z_th_front=2.08)

lun_segs = 16
r_in, r_out = 0.88, 1.42
yc_lun = 9.02
for i in range(lun_segs):
    a0 = pi * i / lun_segs
    a1 = pi * (i + 1) / lun_segs
    quad = [
        (r_in * cos(a0), yc_lun + r_in * sin(a0)),
        (r_out * cos(a0), yc_lun + r_out * sin(a0)),
        (r_out * cos(a1), yc_lun + r_out * sin(a1)),
        (r_in * cos(a1), yc_lun + r_in * sin(a1)),
    ]
    add_prism_y(quad, z_th_back=1.16, z_th_front=2.12)
# Inner stepped semicircular arch ring + radial relief ribs + crowning lunette keystone (01.jpg, 17.jpg!)
add_box(-1.58, 1.58, 1.16, 2.18, 8.80, 9.10)
add_box(-0.26, 0.26, 1.20, 2.26, 10.05, 10.62)
for ang_deg in (30, 60, 90, 120, 150):
    ar = ang_deg * pi / 180.0
    ca, sa = cos(ar), sin(ar)
    px0, py0 = 0.22 * ca, yc_lun + 0.22 * sa
    px1, py1 = 0.90 * ca, yc_lun + 0.90 * sa
    nx, ny = -sa * 0.06, ca * 0.06
    add_prism_y([(px0 - nx, py0 - ny), (px0 + nx, py0 + ny), (px1 + nx, py1 + ny), (px1 - nx, py1 - ny)], z_th_back=1.16, z_th_front=1.74)

bmesh.ops.remove_doubles(bm, verts=list(bm.verts), dist=1e-4)
bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))

mesh = bpy.data.meshes.new("CLTemplePediment")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("CLTemplePediment", mesh)
bpy.context.collection.objects.link(obj)
es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
es.use_edge_angle = True
es.split_angle = 0.56

deps = bpy.context.evaluated_depsgraph_get()
eval_obj = obj.evaluated_get(deps)
out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    eval_obj.data,
    "clTemplePediment",
    out_path,
    "Hong Kong Central Library crowning temple portico and pediment. Generated from studio/tools/central-library/temple_pediment.py",
)
