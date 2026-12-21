"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/west-kowloon-stn/curtain_ribs.py -- src/landmarks/west-kowloon-stn/close/curtain-ribs.js
Sculpted concave south glass curtain-wall curved steel structural ribs, horizontal transoms,
interior sweeping acoustic vault ceiling ribs, and Exit H folded origami entrance canopies
(ref_01_south_day, ref_04_exit_h, ref_09_south_night, ref_16_east_2021).
Exports window.wksCurtainRibs(T) in Three.js local metres.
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
import wks_math as M

bpy.ops.wm.read_factory_settings(use_empty=True)
bm = bmesh.new()


def to_bl(tx, ty, tz):
    return Vector((tx, -tz, ty))


def add_tube(pts, rx=0.18, ry=0.28, segs=6):
    if len(pts) < 2:
        return
    rings = []
    for i, pt in enumerate(pts):
        p = to_bl(*pt)
        if i == 0:
            d = to_bl(*pts[1]) - p
        elif i == len(pts) - 1:
            d = p - to_bl(*pts[i - 1])
        else:
            d = to_bl(*pts[i + 1]) - to_bl(*pts[i - 1])
        if d.length < 1e-6:
            d = Vector((0, 0, 1))
        d.normalize()
        ref = Vector((1, 0, 0)) if abs(d.x) < 0.85 else Vector((0, 1, 0))
        u = d.cross(ref).normalized()
        v = d.cross(u).normalized()
        ring = []
        for s in range(segs):
            a = (2.0 * math.pi * s) / segs
            off = u * (math.cos(a) * rx) + v * (math.sin(a) * ry)
            ring.append(bm.verts.new(p + off))
        rings.append(ring)
    for i in range(len(rings) - 1):
        for s in range(segs):
            sn = (s + 1) % segs
            bm.faces.new((rings[i][s], rings[i][sn], rings[i + 1][sn], rings[i + 1][s]))
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])


def add_prism(top_poly, bot_poly):
    n = len(top_poly)
    vt = [bm.verts.new(to_bl(*p)) for p in top_poly]
    vb = [bm.verts.new(to_bl(*p)) for p in bot_poly]
    bm.faces.new(vt)
    bm.faces.new(list(reversed(vb)))
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new((vt[i], vb[i], vb[j], vt[j]))


# =============================================================================
# 1. CONCAVE SOUTH CURTAIN WALL: 17 CURVED OUTWARD-LEANING STEEL MULLION RIBS
# =============================================================================
N_BAYS = 16
X_MIN, X_MAX = -12.5, 55.5
for bi in range(N_BAYS + 1):
    x = X_MIN + (X_MAX - X_MIN) * (bi / N_BAYS)
    y_top = M.south_curtain_top_y(x)
    n_seg = 10
    pts = [(x, y_top * (k / n_seg), M.south_curtain_z(x, y_top * (k / n_seg))) for k in range(n_seg + 1)]
    add_tube(pts, rx=0.19, ry=0.36, segs=6)

    if y_top > 11.0:
        z_head = M.south_curtain_z(x, y_top)
        add_tube([(x, y_top - 1.4, z_head - 0.3), (x, y_top + 0.4, z_head - 4.0)], rx=0.11, ry=0.11, segs=5)


# =============================================================================
# 2. CURVED HORIZONTAL STEEL TRANSOMS (10 rows at 2.15m spacing — ref_16!)
# =============================================================================
for row in range(1, 11):
    y = row * 2.15
    span = []
    xs = [X_MIN + (X_MAX - X_MIN) * (i / 34.0) for i in range(35)]
    for x in xs:
        if y <= M.south_curtain_top_y(x) - 0.25:
            span.append((x, y, M.south_curtain_z(x, y)))
        else:
            if len(span) >= 2:
                add_tube(span, rx=0.10, ry=0.18, segs=4)
            span = []
    if len(span) >= 2:
        add_tube(span, rx=0.10, ry=0.18, segs=4)

base_pts = [(X_MIN + (X_MAX - X_MIN) * (i / 24.0), 0.25, M.south_curtain_z(X_MIN + (X_MAX - X_MIN) * (i / 24.0), 0.0)) for i in range(25)]
add_tube(base_pts, rx=0.24, ry=0.28, segs=4)


# =============================================================================
# 3. SWEEPING INTERIOR STRUCTURAL VAULT ARCH RIBS (ref_07/08 & ref_09_south_night!)
# =============================================================================
for arch_z in (56.0, 46.0, 36.0, 26.0, 14.0, 2.0, -12.0, -26.0):
    xa_l, ya_l = M.shell_profile_y("A", arch_z, -0.82)
    xa_c, ya_c = M.shell_profile_y("A", arch_z,  0.0)
    xb_c, yb_c = M.shell_profile_y("B", arch_z,  0.0)
    xc_c, yc_c = M.shell_profile_y("C", arch_z,  0.0)
    xc_r, yc_r = M.shell_profile_y("C", arch_z,  0.82)
    ctrl = [
        (xa_l, max(4.5, ya_l - 2.2), arch_z),
        (xa_c, max(5.5, ya_c - 1.8), arch_z),
        (xb_c, max(5.5, yb_c - 1.7), arch_z),
        (xc_c, max(5.5, yc_c - 1.8), arch_z),
        (xc_r, max(4.5, yc_r - 2.2), arch_z),
    ]
    rib_pts = [M.catmull_rom(ctrl, k / 16.0) for k in range(17)]
    add_tube(rib_pts, rx=0.34, ry=0.50, segs=6)


# =============================================================================
# 4. EXIT H FOLDED ORIGAMI CANTILEVERED ENTRANCE CANOPIES (ref_04_exit_h & ref_16!)
# Positioned cleanly below Shell E1 (y=13.8m) with ZERO clip above crimson MTR logo!
# =============================================================================
# Upper sharp faceted origami wing canopy cleanly framing the crimson MTR logo (y=10.4..11.5m)
add_prism(
    [
        (55.4, 11.2, 61.8),
        (68.0, 10.6, 61.4),
        (70.8, 11.0, 66.8),
        (64.6, 11.6, 69.2),
        (56.0, 11.5, 67.6),
    ],
    [
        (55.4, 10.5, 61.8),
        (67.8, 10.1, 61.4),
        (70.4, 10.6, 66.4),
        (64.4, 11.1, 68.6),
        (56.0, 10.8, 67.1),
    ],
)

# Lower sharp faceted origami canopy projecting over right entrance doors (y=4.8..5.7m, ref_04_exit_h!)
add_prism(
    [
        (60.0, 5.5, 61.8),
        (70.8, 4.8, 61.5),
        (72.8, 5.2, 66.8),
        (66.6, 5.8, 69.0),
        (60.6, 5.7, 67.0),
    ],
    [
        (60.0, 4.9, 61.8),
        (70.6, 4.4, 61.5),
        (72.4, 4.8, 66.4),
        (66.4, 5.3, 68.4),
        (60.6, 5.1, 66.5),
    ],
)

# Exit H sloped glass entrance vertical framing mullions
for ex in (55.5, 58.2, 60.9, 63.6, 66.3, 68.8):
    y_hi = 13.6 - 0.52 * max(0.0, ex - 56.0)
    add_tube([(ex, 0.0, 61.4), (ex, y_hi, 61.4 + 0.14 * y_hi)], rx=0.11, ry=0.16, segs=4)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("WKSCurtainRibs")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("WKSCurtainRibs", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

split = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
split.split_angle = math.radians(34.0)
bpy.ops.object.modifier_apply(modifier=split.name)

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "wksCurtainRibs",
    out_path,
    "Original Blender 5.2.6 sculpted concave south curtain-wall steel ribs, interior ceiling arches, and Exit H folded canopies.",
)
