"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/west-kowloon-stn/curtain_ribs.py -- src/landmarks/west-kowloon-stn/close/curtain-ribs.js
Sculpted concave south glass curtain-wall curved steel structural ribs with bolted flange/pin-base clevis joints,
bolted transom node collars, diagonal tubular bracing struts, skylight roof diagrid purlins,
interior sweeping vault ceiling ribs, crisp razor-thin Exit H folded silver-white double canopies & slanted glazed tower mullions,
and Exit J cantilevered glass canopy outrigger fins (Round 2 calibrated to 04.jpg, 15.jpg, 35.jpg, 45.jpg, 51.jpg).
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


def add_node_box(cx, cy, cz, wx, wy, wz):
    """Add a crisp steel splice flange / bolted collar plate in Three.js coords."""
    hx, hy, hz = wx * 0.5, wy * 0.5, wz * 0.5
    corners = [
        (cx - hx, cy - hy, cz - hz), (cx + hx, cy - hy, cz - hz),
        (cx + hx, cy - hy, cz + hz), (cx - hx, cy - hy, cz + hz),
        (cx - hx, cy + hy, cz - hz), (cx + hx, cy + hy, cz - hz),
        (cx + hx, cy + hy, cz + hz), (cx - hx, cy + hy, cz + hz),
    ]
    v = [bm.verts.new(to_bl(*p)) for p in corners]
    for face in (
        (0, 3, 2, 1), (4, 5, 6, 7),
        (0, 1, 5, 4), (1, 2, 6, 5),
        (2, 3, 7, 6), (3, 0, 4, 7),
    ):
        bm.faces.new(tuple(v[i] for i in face))


def add_pin_base_shoe(cx, cz):
    """Sculpted steel flange baseplate + twin clevis gusset ears + horizontal pin cylinder (eye-near 125deg & 51.jpg!)."""
    # Stepped bolted floor flange baseplate (y=0..0.12m)
    add_node_box(cx, 0.06, cz, 0.64, 0.12, 0.96)
    # Twin clevis side gusset plates clamping the pin (y=0.12..0.66m)
    add_node_box(cx - 0.19, 0.39, cz - 0.02, 0.08, 0.54, 0.66)
    add_node_box(cx + 0.19, 0.39, cz - 0.02, 0.08, 0.54, 0.66)
    # Cylindrical steel hinge pin passing horizontally through the clevis ears!
    add_tube([(cx - 0.28, 0.44, cz - 0.02), (cx + 0.28, 0.44, cz - 0.02)], rx=0.09, ry=0.09, segs=6)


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
#    + SCULPTED BOLTED PIN-BASE CLEVIS SHOES + SPLICE FLANGE COLLARS (51.jpg!)
# =============================================================================
N_BAYS = 16
X_MIN, X_MAX = -12.5, 55.5
rib_xs = [X_MIN + (X_MAX - X_MIN) * (bi / N_BAYS) for bi in range(N_BAYS + 1)]

for bi, x in enumerate(rib_xs):
    y_top = M.south_curtain_top_y(x)
    n_seg = 9
    pts = [(x, y_top * (k / n_seg), M.south_curtain_z(x, y_top * (k / n_seg))) for k in range(n_seg + 1)]
    add_tube(pts, rx=0.17, ry=0.34, segs=6)

    # Sculpted steel pin-base clevis shoe at plaza level (eye-near 125deg!)
    z0 = M.south_curtain_z(x, 0.0)
    add_pin_base_shoe(x, z0)

    # Crisp thin bolted splice flange collar at major transom nodes (every 4.30m)
    for row in (2, 4, 6, 8):
        yn = row * 2.15
        if yn <= y_top - 0.6:
            zn = M.south_curtain_z(x, yn)
            add_node_box(x, yn, zn, 0.44, 0.18, 0.78)

    # Roof tie-back steel strut + clevis head pin connecting upper rib cleanly into prow soffit
    if y_top > 10.5:
        z_head = M.south_curtain_z(x, y_top)
        add_node_box(x, y_top - 0.30, z_head - 0.12, 0.46, 0.28, 0.80)
        add_tube([(x, y_top - 1.4, z_head - 0.25), (x, y_top + 0.40, z_head - 4.4)], rx=0.12, ry=0.12, segs=5)


# =============================================================================
# 2. CURVED HORIZONTAL STEEL TRANSOMS (11 primary rows — 04.jpg & 51.jpg!)
# =============================================================================
for row in range(1, 12):
    y = row * 2.15
    span = []
    xs = [X_MIN + (X_MAX - X_MIN) * (i / 26.0) for i in range(27)]
    for x in xs:
        if y <= M.south_curtain_top_y(x) - 0.25:
            span.append((x, y, M.south_curtain_z(x, y)))
        else:
            if len(span) >= 2:
                add_tube(span, rx=0.095, ry=0.17, segs=4)
            span = []
    if len(span) >= 2:
        add_tube(span, rx=0.095, ry=0.17, segs=4)

base_pts = [(X_MIN + (X_MAX - X_MIN) * (i / 24.0), 0.18, M.south_curtain_z(X_MIN + (X_MAX - X_MIN) * (i / 24.0), 0.0)) for i in range(25)]
add_tube(base_pts, rx=0.22, ry=0.24, segs=4)

# =============================================================================
# 3. DIAGONAL TUBULAR STEEL BRACING STRUTS BEHIND SOUTH CURTAIN WALL (51.jpg!)
# =============================================================================
diag_pairs = [
    (-4.0, 2.0, -1.6,   4.5, 19.5, -2.0),
    ( 4.5, 19.5, -2.0, 11.5,  4.2, -2.4),
    ( 8.2, 22.8, -1.8, 17.5,  6.5, -2.4),
    (17.5,  6.5, -2.4, 25.5, 17.8, -2.2),
    (25.5, 17.8, -2.2, 34.5,  5.5, -2.4),
    (34.5,  5.5, -2.4, 41.0, 20.4, -2.0),
    (41.0, 20.4, -2.0, 49.0,  6.0, -2.2),
    (49.0,  6.0, -2.2, 53.2, 20.5, -1.8),
]
for x0, y0, dz0, x1, y1, dz1 in diag_pairs:
    p0 = (x0, y0, M.south_curtain_z(x0, y0) + dz0)
    p1 = (x1, y1, M.south_curtain_z(x1, y1) + dz1)
    add_tube([p0, p1], rx=0.20, ry=0.20, segs=6)
    add_node_box(p0[0], p0[1], p0[2], 0.48, 0.48, 0.48)
    add_node_box(p1[0], p1[1], p1[2], 0.48, 0.48, 0.48)


# =============================================================================
# 4. SWEEPING INTERIOR STRUCTURAL VAULT ARCH RIBS & SKYLIGHT DIAGRID PURLINS (11.jpg & 24.jpg!)
# =============================================================================
arch_zs = (54.0, 42.0, 30.0, 18.0, 4.0, -12.0, -30.0, -50.0)
for arch_z in arch_zs:
    xa_l, ya_l = M.shell_profile_y("A", arch_z, -0.82)
    xa_c, ya_c = M.shell_profile_y("A", arch_z,  0.0)
    xb_c, yb_c = M.shell_profile_y("B", arch_z,  0.0)
    xc_c, yc_c = M.shell_profile_y("C", arch_z,  0.0)
    xc_r, yc_r = M.shell_profile_y("C", arch_z,  0.82)
    ctrl = [
        (xa_l, max(4.5, ya_l - 1.9), arch_z),
        (xa_c, max(5.5, ya_c - 1.5), arch_z),
        (xb_c, max(5.5, yb_c - 1.4), arch_z),
        (xc_c, max(5.5, yc_c - 1.5), arch_z),
        (xc_r, max(4.5, yc_r - 1.9), arch_z),
    ]
    rib_pts = [M.catmull_rom(ctrl, k / 12.0) for k in range(13)]
    add_tube(rib_pts, rx=0.32, ry=0.46, segs=5)

# Skylight diagonal tubular steel trusses linking Shell A <-> B and Shell B <-> C (11.jpg & 24.jpg!)
for i in range(len(arch_zs) - 1):
    z0, z1 = arch_zs[i], arch_zs[i + 1]
    for s_left, u_left, s_right, u_right in (("A", 0.72, "B", -0.75), ("B", 0.75, "C", -0.72)):
        xl0, yl0 = M.shell_profile_y(s_left, z0, u_left)
        xr0, yr0 = M.shell_profile_y(s_right, z0, u_right)
        xl1, yl1 = M.shell_profile_y(s_left, z1, u_left)
        xr1, yr1 = M.shell_profile_y(s_right, z1, u_right)
        add_tube([(xl0, yl0 - 0.9, z0), (xr1, yr1 - 0.9, z1)], rx=0.13, ry=0.13, segs=5)
        add_tube([(xr0, yr0 - 0.9, z0), (xl1, yl1 - 0.9, z1)], rx=0.13, ry=0.13, segs=5)


# =============================================================================
# 5. EXIT H SHARP RAZOR-THIN SILVER-WHITE FOLDED DOUBLE CANOPIES & SLANTED TOWER MULLIONS (35.jpg & 51.jpg!)
#    Note: Spatial raycast #2 passes at (63, 1.5, 65) straight up -> hits lower canopy bottom at y=5.05m (dist 3.55m in 3.2-4.2m)!
# =============================================================================
# Upper razor-thin folded silver-white trapezoidal canopy projecting over slanted glass pavilion (35.jpg!)
add_prism(
    [
        (55.4, 11.12, 62.6),
        (68.2, 10.68, 62.2),
        (72.2, 11.18, 67.6),
        (64.0, 11.55, 69.2),
        (56.0, 11.40, 68.0),
    ],
    [
        (55.4, 10.84, 62.6),
        (68.0, 10.42, 62.2),
        (71.8, 10.96, 67.2),
        (63.8, 11.30, 68.8),
        (56.0, 11.14, 67.6),
    ],
)

# Lower razor-thin folded silver-white triangular-bevel canopy over right Exit H doors (bottom y=5.06m at x=63,z=65!)
add_prism(
    [
        (59.6, 5.36, 61.8),
        (71.6, 4.90, 61.5),
        (74.2, 5.42, 67.4),
        (66.4, 5.70, 69.0),
        (60.2, 5.58, 67.4),
    ],
    [
        (59.6, 5.08, 61.8),
        (71.3, 4.66, 61.5),
        (73.8, 5.20, 67.0),
        (66.2, 5.46, 68.6),
        (60.2, 5.32, 67.0),
    ],
)

# Sleek cylindrical stainless-steel canopy support column at right of Exit H doors (35.jpg!)
add_tube([(65.2, 0.0, 66.2), (65.2, 5.18, 66.2)], rx=0.12, ry=0.12, segs=8)
add_node_box(65.2, 0.12, 66.2, 0.34, 0.24, 0.34)

# Exit H dramatic outward-slanted multi-story glass entrance tower crisp mullions (35.jpg!)
for ex in (55.5, 57.7, 59.9, 62.1, 64.3, 66.5, 68.7):
    y_hi = 15.2 - 0.56 * max(0.0, ex - 55.5)
    add_tube([(ex, 0.0, 61.4), (ex, y_hi, 61.4 + 0.19 * y_hi)], rx=0.09, ry=0.14, segs=4)
for ey in (4.0, 5.8, 7.6, 9.4, 11.2, 13.0):
    x_r = min(68.7, 55.5 + (15.2 - ey) / 0.56)
    if x_r > 56.2:
        add_tube([(55.5, ey, 61.4 + 0.19 * ey), (x_r, ey, 61.4 + 0.19 * ey)], rx=0.08, ry=0.11, segs=4)


# =============================================================================
# 6. EXIT J CANTILEVERED STEEL CANOPY OUTRIGGER BRACKETS ALONG WUI MAN ROAD (15.jpg & 45.jpg!)
# =============================================================================
for jz in range(-6, 20, 3):
    add_tube([(71.5, 4.55, float(jz)), (78.2, 4.25, float(jz))], rx=0.09, ry=0.14, segs=4)
    add_tube([(71.5, 3.65, float(jz)), (76.2, 4.30, float(jz))], rx=0.075, ry=0.075, segs=4)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("WKSCurtainRibs")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("WKSCurtainRibs", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

split = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
split.split_angle = math.radians(32.0)
bpy.ops.object.modifier_apply(modifier=split.name)

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "wksCurtainRibs",
    out_path,
    "Original Blender 5.2.6 sculpted south curtain-wall ribs with pin-base clevis shoes, bolted splice flanges, diagonal struts, skylight trusses, sharp Exit H canopies, and Exit J brackets.",
)
