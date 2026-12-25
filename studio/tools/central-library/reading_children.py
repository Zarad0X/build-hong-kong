"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/central-library/reading_children.py -- src/landmarks/central-library/close/reading-children.js
Permanent dark-bronze figurative public sculpture of two children (a boy on the left and a taller girl on the right)
sitting back-to-back on the polished black granite plinth in front of the SW corner white-lattice garden bed at
Hong Kong Central Library, each holding an open book in their lap and reading intently.
Verified against File:HKCL_Hong_Kong_Central_Library_Moreton_Terrace_n_Causeway_Road_garden_sculpture_children_reading_books_n_tree_May_2026_RA7P_02.jpg
and File:HK_CWB_Causeway_Road_Moreton_Terrace_HKCL_April_2021_SS2.jpg.
Local coords (Three.js metres): origin (0,0,0) at top-center of black granite plinth (world x=37.4, y=0.58, z=44.38).
Boy faces -X (left), girl faces +X (right), leaning back-to-back around x=0.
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


def add_limb(pts, segs=10):
    """Loft an organic limb/torso along [(x_th, z_th, y_th, rx, rz), ...] mapped to Blender (x, -z, y)."""
    rings = []
    n = len(pts)
    bpts = [(p[0], -p[1], p[2], p[3], p[4]) for p in pts]
    for k, (px, py, pz, rx, ry) in enumerate(bpts):
        if k == 0:
            tx, ty, tz = bpts[1][0] - px, bpts[1][1] - py, bpts[1][2] - pz
        elif k == n - 1:
            tx, ty, tz = px - bpts[k - 1][0], py - bpts[k - 1][1], pz - bpts[k - 1][2]
        else:
            tx = bpts[k + 1][0] - bpts[k - 1][0]
            ty = bpts[k + 1][1] - bpts[k - 1][1]
            tz = bpts[k + 1][2] - bpts[k - 1][2]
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
        ring = []
        for i in range(segs):
            a = 2.0 * pi * i / segs
            eu, ev = cos(a) * rx, sin(a) * ry
            ring.append(bm.verts.new((px + eu * ux + ev * vx, py + eu * uy + ev * vy, pz + eu * uz + ev * vz)))
        rings.append(ring)
    for k in range(len(rings) - 1):
        r0, r1 = rings[k], rings[k + 1]
        for i in range(segs):
            j = (i + 1) % segs
            bm.faces.new([r0[i], r0[j], r1[j], r1[i]])
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])


def add_ellipsoid(cx, cz, cy, rx, rz, ry, u_segs=12, v_segs=8, tilt_z=0.0):
    """Smooth sculpted head/hair/shoe ellipsoid in Three.js coords (x, z, y)."""
    ct, st = cos(tilt_z), sin(tilt_z)
    rings = []
    for iv in range(1, v_segs):
        phi = pi * iv / v_segs
        sp, cp = sin(phi), cos(phi)
        ring = []
        for iu in range(u_segs):
            th = 2.0 * pi * iu / u_segs
            lx, ly, lz = rx * sp * cos(th), ry * cp, rz * sp * sin(th)
            # Tilt around Z_three (sideways lean)
            wx = cx + lx * ct - ly * st
            wy = cy + lx * st + ly * ct
            wz = cz + lz
            ring.append(bm.verts.new((wx, -wz, wy)))
        rings.append(ring)
    top_v = bm.verts.new((cx - ry * st, -cz, cy + ry * ct))
    bot_v = bm.verts.new((cx + ry * st, -cz, cy - ry * ct))
    for iu in range(u_segs):
        j = (iu + 1) % u_segs
        bm.faces.new([top_v, rings[0][j], rings[0][iu]])
        bm.faces.new([bot_v, rings[-1][iu], rings[-1][j]])
    for k in range(len(rings) - 1):
        for iu in range(u_segs):
            j = (iu + 1) % u_segs
            bm.faces.new([rings[k][iu], rings[k][j], rings[k + 1][j], rings[k + 1][iu]])


def add_open_book(cx, cz, cy, facing_sign, w=0.28, h=0.22, tilt=0.45):
    """V-folded open hardcover book resting in child's hands/lap."""
    t = 0.022
    for page_s in (-1.0, 1.0):
        # Two angled leaves meeting along the spine
        a = tilt + page_s * 0.26
        pts = []
        for dx_l, dy_l in ((0.0, 0.0), (w * 0.55 * page_s, w * 0.18)):
            for dz_l in (-h * 0.5, h * 0.5):
                # Rotate leaf around Z_three so it faces the reader
                rx = dx_l * facing_sign
                ry = dy_l
                wx = cx + rx * cos(a) - ry * sin(a) * facing_sign
                wy = cy + rx * sin(a) * facing_sign + ry * cos(a)
                wz = cz + dz_l
                pts.append((wx, -wz, wy))
        # Extrude thin leaf slab
        v_top = [bm.verts.new(p) for p in pts]
        v_bot = [bm.verts.new((p[0], p[1], p[2] - t)) for p in pts]
        # pts order: (0,-h/2), (0,+h/2), (w,-h/2), (w,+h/2) -> quad 0,1,3,2
        for q in ((0, 1, 3, 2),):
            bm.faces.new([v_top[i] for i in q])
            bm.faces.new([v_bot[i] for i in reversed(q)])
        for a0, a1 in ((0, 1), (1, 3), (3, 2), (2, 0)):
            bm.faces.new([v_top[a0], v_bot[a0], v_bot[a1], v_top[a1]])


# =============================================================================
# 1. BOY (left side, x < 0, sitting facing -X with bent knees & open book, 14.jpg)
# =============================================================================
# Seated hips & torso leaning gently back against girl
add_limb([
    (-0.24, 0.00, 0.02, 0.19, 0.18),
    (-0.20, 0.00, 0.16, 0.17, 0.17),
    (-0.14, 0.00, 0.34, 0.14, 0.16),
    (-0.15, 0.00, 0.54, 0.15, 0.19),
    (-0.22, 0.00, 0.65, 0.10, 0.13),
], segs=12)
# Head tilted forward-down looking at book + sculpted short hair crown
add_ellipsoid(-0.27, 0.00, 0.77, 0.115, 0.105, 0.132, tilt_z=0.38)
add_ellipsoid(-0.24, 0.00, 0.80, 0.118, 0.108, 0.100, tilt_z=0.30)
# Legs (left & right bent legs resting on plinth with sneakers)
for sz, lift in ((-0.10, 0.0), (0.10, 0.04)):
    add_limb([
        (-0.26, sz, 0.11, 0.082, 0.078),
        (-0.48, sz * 1.15, 0.14 + lift, 0.070, 0.068),
        (-0.62, sz * 1.05, 0.24 + lift, 0.058, 0.056),
        (-0.76, sz * 0.95, 0.07, 0.050, 0.048),
    ], segs=9)
    add_ellipsoid(-0.82, sz * 0.95, 0.065, 0.095, 0.048, 0.052, u_segs=8, v_segs=6)
# Arms reaching forward to hold open book in lap
for sz in (-0.17, 0.17):
    add_limb([
        (-0.17, sz, 0.54, 0.056, 0.054),
        (-0.29, sz * 1.05, 0.38, 0.048, 0.046),
        (-0.46, sz * 0.68, 0.34, 0.042, 0.040),
    ], segs=8)
add_open_book(-0.50, 0.00, 0.34, facing_sign=-1.0, w=0.26, h=0.22, tilt=0.40)

# =============================================================================
# 2. GIRL (right side, x > 0, slightly taller, sitting facing +X with ponytail, extended bent legs & book, 14.jpg)
# =============================================================================
# Seated hips, pleated skirt drape & torso leaning gently against boy's back
add_limb([
    (0.22, 0.00, 0.02, 0.21, 0.20),
    (0.18, 0.00, 0.18, 0.18, 0.19),
    (0.12, 0.00, 0.38, 0.145, 0.165),
    (0.14, 0.00, 0.60, 0.155, 0.195),
    (0.20, 0.00, 0.72, 0.095, 0.125),
], segs=12)
# Head tilted down reading + gathered ponytail curving down her back (signature detail in 14.jpg!)
add_ellipsoid(0.26, 0.00, 0.85, 0.118, 0.108, 0.136, tilt_z=-0.36)
add_ellipsoid(0.22, 0.00, 0.88, 0.122, 0.112, 0.105, tilt_z=-0.28)
add_limb([
    (0.14, 0.00, 0.82, 0.062, 0.062),
    (0.08, 0.02, 0.72, 0.054, 0.054),
    (0.06, 0.03, 0.60, 0.036, 0.036),
], segs=8)
# Extended knees-up legs & sneakers resting forward on the granite plinth (14.jpg!)
for sz, k_lift, reach in ((-0.10, 0.26, 0.88), (0.11, 0.20, 0.94)):
    add_limb([
        (0.26, sz, 0.11, 0.084, 0.080),
        (0.52, sz * 1.15, k_lift, 0.072, 0.068),
        (0.74, sz * 1.05, 0.14, 0.056, 0.054),
        (reach, sz * 0.95, 0.07, 0.048, 0.046),
    ], segs=9)
    add_ellipsoid(reach + 0.07, sz * 0.95, 0.068, 0.102, 0.050, 0.054, u_segs=8, v_segs=6)
# Arms resting on raised thighs holding open book
for sz in (-0.18, 0.18):
    add_limb([
        (0.16, sz, 0.59, 0.056, 0.054),
        (0.31, sz * 1.05, 0.42, 0.048, 0.046),
        (0.49, sz * 0.70, 0.37, 0.042, 0.040),
    ], segs=8)
add_open_book(0.54, 0.00, 0.37, facing_sign=1.0, w=0.28, h=0.23, tilt=-0.38)

bmesh.ops.remove_doubles(bm, verts=list(bm.verts), dist=1e-4)
bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))

mesh = bpy.data.meshes.new("CLReadingChildren")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("CLReadingChildren", mesh)
bpy.context.collection.objects.link(obj)
es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
es.use_edge_angle = True
es.split_angle = 1.05

deps = bpy.context.evaluated_depsgraph_get()
eval_obj = obj.evaluated_get(deps)
out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    eval_obj.data,
    "clReadingChildren",
    out_path,
    "Hong Kong Central Library SW garden bronze sculpture of reading children. Generated from studio/tools/central-library/reading_children.py",
)
