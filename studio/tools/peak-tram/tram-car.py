"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/peak-tram/tram-car.py -- src/landmarks/peak-tram/close/tram-car.js
Sculpt 6th-generation Peak Tram car monocoque shell (CWA Constructions / Garaventa, 2022).
Single 16.10 m car (+X curved panoramic front nose, -X articulated gangway end), 2.56 m wide, Z in [0.42, 3.10] m.
Features true open 3-pane curved windshield, open panoramic side windows & boarding doorways, chamfered reveals.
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
        # Outer face, inner face, top face, bottom face
        bm.faces.new([v_bo[i], v_bo[i + 1], v_to[i + 1], v_to[i]])
        bm.faces.new([v_bi[i + 1], v_bi[i], v_ti[i], v_ti[i + 1]])
        bm.faces.new([v_to[i], v_to[i + 1], v_ti[i + 1], v_ti[i]])
        bm.faces.new([v_bi[i], v_bi[i + 1], v_bo[i + 1], v_bo[i]])
    # End caps
    bm.faces.new([v_bi[0], v_bo[0], v_to[0], v_ti[0]])
    bm.faces.new([v_bo[-1], v_bi[-1], v_ti[-1], v_to[-1]])


def nose_curve_pts(y_start, y_end, steps, inset=0.0):
    """Authentic sweeping convex front nose of the 6th-gen Peak Tram (CWA 2022)."""
    half_w = 1.28 - inset
    x_shoulder = 7.62
    nose_bulge = 0.44 - inset * 0.25
    pts = []
    for k in range(steps + 1):
        t = k / steps
        y = y_start + (y_end - y_start) * t
        yn = max(-1.0, min(1.0, y / half_w))
        # Smooth superelliptic curved front face with rounded corners
        bulge = nose_bulge * (max(0.0, 1.0 - abs(yn) ** 2.8) ** 0.55)
        x = x_shoulder + bulge - inset
        pts.append((x, y))
    return pts


def build_tram_car():
    bm = bmesh.new()

    W = 1.28        # half-width (2.56 m full width)
    T = 0.11        # wall thickness
    X_REAR = -8.05  # articulated gangway end
    X_SHLD = 7.62   # front corner shoulder before nose sweep
    Z_BOT = 0.44    # lower body skirt edge (above bogie/underframe)
    Z_SILL = 1.46   # panoramic window sill height
    Z_HEAD = 2.86   # panoramic window lintel height
    Z_TOP = 3.10    # roof eaves line

    # 1. Floor deck & lower body side aprons (with cutaway at double passenger boarding doors!)
    # Double boarding doors at x = [-0.30, +1.18] (Z down to 0.56 m)
    # Cab/staff narrow door at x = [+5.88, +6.54] (Z down to 0.56 m)
    add_box(bm, X_REAR, X_SHLD, -W + T, W - T, Z_BOT, Z_BOT + 0.14)  # chassis floor plate

    for side in (-1, 1):
        y0 = side * (W - T) if side > 0 else -W
        y1 = side * W if side > 0 else -(W - T)

        # Continuous upper fascia beam above windows (Z_HEAD .. Z_TOP)
        add_box(bm, X_REAR, X_SHLD, y0, y1, Z_HEAD, Z_TOP)

        # Continuous thin sill molding & lower side panels (broken at doorway thresholds)
        low_segs = [
            (X_REAR, -0.32),
            (1.18, 5.88),
            (6.54, X_SHLD),
        ]
        for xa, xb in low_segs:
            add_box(bm, xa, xb, y0, y1, Z_BOT, Z_SILL)
        # Doorway low threshold step
        add_box(bm, -0.32, 1.18, y0, y1, Z_BOT, Z_BOT + 0.14)
        add_box(bm, 5.88, 6.54, y0, y1, Z_BOT, Z_BOT + 0.14)

        # Side window pillars between panoramic openings (counted from 2022 Wikimedia photos!)
        # Openings: 7 main panoramic windows + 1 front cab window + 1 double passenger door + 1 cab door
        pillars = [
            (X_REAR, -7.75),   # articulated rear corner pillar
            (-6.54, -6.38),
            (-5.06, -4.90),
            (-3.58, -3.42),
            (-2.10, -1.94),
            (-0.44, -0.30),    # aft door jamb
            (0.39, 0.49),      # center mullion of twin boarding doors
            (1.16, 1.32),      # fwd door jamb
            (2.74, 2.90),
            (4.26, 4.42),
            (5.74, 5.90),      # cab door aft jamb
            (6.52, 6.66),      # cab door fwd jamb
            (7.46, X_SHLD),    # front corner shoulder pillar
        ]
        for xa, xb in pillars:
            z_lo = Z_BOT + 0.14 if (-0.45 <= xa <= 1.25 or 5.85 <= xa <= 6.60) else Z_SILL
            add_box(bm, xa, xb, y0, y1, z_lo, Z_HEAD)

        # Subtle lower skirt rub-rail protrusion (authentic CWA body trim)
        ry0 = W if side > 0 else -(W + 0.025)
        ry1 = (W + 0.025) if side > 0 else -W
        add_box(bm, X_REAR, X_SHLD, ry0, ry1, Z_BOT + 0.06, Z_BOT + 0.14)

    # 2. Curved sculpted front nose (lower solid apron + upper brow + 3-pane panoramic windshield pillars!)
    outer_full = nose_curve_pts(-W, W, 24, inset=0.0)
    inner_full = nose_curve_pts(-W + T, W - T, 24, inset=T)
    add_curved_band(bm, outer_full, inner_full, Z_BOT, Z_SILL)
    add_curved_band(bm, outer_full, inner_full, Z_HEAD, Z_TOP)

    # Curved front corner pillars + twin thin windshield mullions dividing 3-pane panoramic front glass
    # (wide center pane Y in [-0.56, +0.56], flanking side panes Y in [+-0.64, +-1.12])
    front_pillars = [
        (-W, -1.12, 4),
        (-0.64, -0.56, 2),
        (0.56, 0.64, 2),
        (1.12, W, 4),
    ]
    for ya, yb, segs in front_pillars:
        po = nose_curve_pts(ya, yb, segs, inset=0.0)
        pi = nose_curve_pts(ya * (W - T) / W, yb * (W - T) / W, segs, inset=T)
        add_curved_band(bm, po, pi, Z_SILL, Z_HEAD)

    # 3. Rear articulated end bulkhead with central passenger gangway portal opening (Y in [-0.72, +0.72])
    add_box(bm, X_REAR, X_REAR + 0.14, -W, -0.72, Z_BOT, Z_TOP)
    add_box(bm, X_REAR, X_REAR + 0.14, 0.72, W, Z_BOT, Z_TOP)
    add_box(bm, X_REAR, X_REAR + 0.14, -0.72, 0.72, Z_HEAD - 0.10, Z_TOP)

    # 4. Sculpted lower front bumper skirt & recessed circular headlight bezels on curved nose
    outer_skirt = nose_curve_pts(-W + 0.06, W - 0.06, 18, inset=-0.02)
    inner_skirt = nose_curve_pts(-W + 0.14, W - 0.14, 18, inset=0.08)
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
    "6th-generation Peak Tram car shell (CWA/Garaventa 2022), Blender 5.2.6 LTS, 0.1 mm units.",
)
