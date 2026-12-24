"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/peak-tram/tram-car.py -- src/landmarks/peak-tram/close/tram-car.js
Sculpt 6th-generation Peak Tram car monocoque shell (CWA Constructions / Garaventa, 2022).
Single 16.10 m car (+X smoothly rounded convex panoramic front nose, -X articulated gangway end), 2.56 m wide, Z in [0.42, 3.10] m.
Features true rounded corner wraparound 3-pane panoramic windshield (08.jpg, 09.jpg), open side panoramic windows & doorways.
"""
import sys
sys.dont_write_bytecode = True
import math
from pathlib import Path
import bpy
import bmesh

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)


def add_box(bm, x0, x1, y0, y1, z0, z1):
    cx, cy, cz = 0.5 * (x0 + x1), 0.5 * (y0 + y1), 0.5 * (z0 + z1)
    sx, sy, sz = (x1 - x0), (y1 - y0), (z1 - z0)
    if sx <= 1e-5 or sy <= 1e-5 or sz <= 1e-5:
        return
    ret = bmesh.ops.create_cube(bm, size=1.0)
    for v in ret["verts"]:
        v.co.x = cx + v.co.x * sx
        v.co.y = cy + v.co.y * sy
        v.co.z = cz + v.co.z * sz


def add_curved_band(bm, pts_outer, pts_inner, z0, z1):
    """Extrude a curved horizontal wall strip between outer and inner 2D curves from z0 to z1."""
    n = len(pts_outer)
    v_bo = [bm.verts.new((x, y, z0)) for x, y in pts_outer]
    v_to = [bm.verts.new((x, y, z1)) for x, y in pts_outer]
    v_bi = [bm.verts.new((x, y, z0)) for x, y in pts_inner]
    v_ti = [bm.verts.new((x, y, z1)) for x, y in pts_inner]
    for i in range(n - 1):
        bm.faces.new([v_bo[i], v_bo[i + 1], v_to[i + 1], v_to[i]])
        bm.faces.new([v_bi[i + 1], v_bi[i], v_ti[i], v_ti[i + 1]])
        bm.faces.new([v_to[i], v_to[i + 1], v_ti[i + 1], v_ti[i]])
        bm.faces.new([v_bi[i], v_bi[i + 1], v_bo[i + 1], v_bo[i]])
    bm.faces.new([v_bi[0], v_bo[0], v_to[0], v_ti[0]])
    bm.faces.new([v_bo[-1], v_bi[-1], v_ti[-1], v_to[-1]])


def nose_curve_pts(y_start, y_end, steps, inset=0.0):
    """Gracefully rounded sweeping front nose & wraparound corners of the 6th-gen Peak Tram (08.jpg, 09.jpg)."""
    half_w = 1.28 - inset
    x_shoulder = 7.42
    nose_bulge = 0.64 - inset * 0.25
    pts = []
    for k in range(steps + 1):
        t = k / steps
        y = y_start + (y_end - y_start) * t
        yn = max(-1.0, min(1.0, y / half_w))
        # Smooth generous elliptical-rounded nose & wraparound corners (eliminates boxy front corners!)
        bulge = nose_bulge * (max(0.0, 1.0 - abs(yn) ** 2.15) ** 0.58)
        x = x_shoulder + bulge - inset
        pts.append((x, y))
    return pts


def build_tram_car():
    bm = bmesh.new()

    W = 1.28        # half-width (2.56 m full width)
    T = 0.10        # wall thickness
    X_REAR = -8.05  # articulated gangway end
    X_SHLD = 7.42   # front corner shoulder before smooth nose wrap
    Z_BOT = 0.44    # lower body skirt edge
    Z_SILL = 1.44   # panoramic window sill height
    Z_HEAD = 2.86   # panoramic window lintel height
    Z_TOP = 3.10    # roof eaves line

    add_box(bm, X_REAR, X_SHLD, -W + T, W - T, Z_BOT, Z_BOT + 0.14)

    for side in (-1, 1):
        y0 = side * (W - T) if side > 0 else -W
        y1 = side * W if side > 0 else -(W - T)

        add_box(bm, X_REAR, X_SHLD, y0, y1, Z_HEAD, Z_TOP)

        low_segs = [
            (X_REAR, -0.32),
            (1.18, 5.88),
            (6.54, X_SHLD),
        ]
        for xa, xb in low_segs:
            add_box(bm, xa, xb, y0, y1, Z_BOT, Z_SILL)
        add_box(bm, -0.32, 1.18, y0, y1, Z_BOT, Z_BOT + 0.14)
        add_box(bm, 5.88, 6.54, y0, y1, Z_BOT, Z_BOT + 0.14)

        pillars = [
            (X_REAR, -7.75),
            (-6.54, -6.38),
            (-5.06, -4.90),
            (-3.58, -3.42),
            (-2.10, -1.94),
            (-0.44, -0.30),
            (0.39, 0.49),
            (1.16, 1.32),
            (2.74, 2.90),
            (4.26, 4.42),
            (5.74, 5.90),
            (6.52, 6.66),
            (7.30, X_SHLD),
        ]
        for xa, xb in pillars:
            z_lo = Z_BOT + 0.14 if (-0.45 <= xa <= 1.25 or 5.85 <= xa <= 6.60) else Z_SILL
            add_box(bm, xa, xb, y0, y1, z_lo, Z_HEAD)

        ry0 = W if side > 0 else -(W + 0.024)
        ry1 = (W + 0.024) if side > 0 else -W
        add_box(bm, X_REAR, X_SHLD, ry0, ry1, Z_BOT + 0.06, Z_BOT + 0.14)

    # 2. Smoothly rounded sculpted front nose & slender wraparound corner A-pillars (08.jpg, 09.jpg!)
    outer_full = nose_curve_pts(-W, W, 28, inset=0.0)
    inner_full = nose_curve_pts(-W + T, W - T, 28, inset=T)
    add_curved_band(bm, outer_full, inner_full, Z_BOT, Z_SILL)
    add_curved_band(bm, outer_full, inner_full, Z_HEAD, Z_TOP)

    # Slimmer outer corner mullions so wraparound side-corner glass panes sweep generously around front corners!
    front_pillars = [
        (-W, -1.17, 4),
        (-0.56, -0.48, 2),
        (0.48, 0.56, 2),
        (1.17, W, 4),
    ]
    for ya, yb, segs in front_pillars:
        po = nose_curve_pts(ya, yb, segs, inset=0.0)
        pi = nose_curve_pts(ya * (W - T) / W, yb * (W - T) / W, segs, inset=T)
        add_curved_band(bm, po, pi, Z_SILL, Z_HEAD)

    # 3. Rear articulated end bulkhead with central passenger gangway opening
    add_box(bm, X_REAR, X_REAR + 0.14, -W, -0.72, Z_BOT, Z_TOP)
    add_box(bm, X_REAR, X_REAR + 0.14, 0.72, W, Z_BOT, Z_TOP)
    add_box(bm, X_REAR, X_REAR + 0.14, -0.72, 0.72, Z_HEAD - 0.10, Z_TOP)

    # 4. Sculpted lower front bumper skirt wrapping smoothly around curved nose
    outer_skirt = nose_curve_pts(-W + 0.05, W - 0.05, 22, inset=-0.02)
    inner_skirt = nose_curve_pts(-W + 0.13, W - 0.13, 22, inset=0.08)
    add_curved_band(bm, outer_skirt, inner_skirt, Z_BOT - 0.12, Z_BOT + 0.02)

    mesh = bpy.data.meshes.new("PeakTramCarShell")
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new("PeakTramCarShell", mesh)
    bpy.context.collection.objects.link(obj)
    return obj


obj = build_tram_car()
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

bpy.ops.object.mode_set(mode="EDIT")
bpy.ops.mesh.select_all(action="SELECT")
bpy.ops.mesh.remove_doubles(threshold=0.0005)
bpy.ops.mesh.normals_make_consistent(inside=False)
bpy.ops.object.mode_set(mode="OBJECT")

es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
es.split_angle = math.radians(34.0)
bpy.ops.object.modifier_apply(modifier=es.name)

xs = [v.co.x for v in obj.data.vertices]
ys = [v.co.y for v in obj.data.vertices]
zs = [v.co.z for v in obj.data.vertices]
print(f"PeakTramCarShell bounds: X=[{min(xs):.2f},{max(xs):.2f}] Y=[{min(ys):.2f},{max(ys):.2f}] Z=[{min(zs):.2f},{max(zs):.2f}]")

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "peakTramCarShell",
    out_path,
    "6th-generation Peak Tram curved-nose car shell (CWA/Garaventa 2022), Blender 5.2.6 LTS, 0.1 mm units.",
)
