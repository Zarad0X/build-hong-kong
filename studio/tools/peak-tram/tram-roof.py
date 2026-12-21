"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/peak-tram/tram-roof.py -- src/landmarks/peak-tram/close/tram-roof.js
Sculpt 6th-generation Peak Tram vaulted cream-white panoramic skylight roof cap (CWA/Garaventa, 2022).
Single 16.15 m roof cap matching peakTramCarShell: vaulted central spine, swept curved front nose brow,
and twin longitudinal rows of 8 true open skylight bays per side (Peak_Tram_5th_and_6th_generation_carriages.jpg).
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


def roof_z(y, half_w=1.31):
    """Smooth vaulted CWA tram roof profile rising from Z=3.08 m at eaves to Z=3.52 m at crown."""
    yn = max(-1.0, min(1.0, y / half_w))
    return 3.08 + 0.44 * (max(0.0, 1.0 - yn * yn) ** 0.58)


def add_lofted_strip(bm, x0, x1, y_vals, thickness=0.075, x_curve_fn=None):
    """Create a solid curved vault strip spanning x in [x0, x1] across profile y_vals."""
    n = len(y_vals)
    # 2 stations in X (or more if curved)
    nx = 8 if x_curve_fn else 1
    rings_out = []
    rings_in = []
    for ix in range(nx + 1):
        tx = ix / nx
        row_o = []
        row_i = []
        for y in y_vals:
            if x_curve_fn:
                x, y_cur, z_cur = x_curve_fn(tx, y)
            else:
                x = x0 + (x1 - x0) * tx
                y_cur = y
                z_cur = roof_z(y)
            # Inward normal approximation along vault
            yn = max(-0.98, min(0.98, y_cur / 1.31))
            dzdy = -0.44 * 0.58 * 2.0 * yn / (1.31 * (max(0.05, 1.0 - yn * yn) ** 0.42))
            ln = math.hypot(dzdy, 1.0)
            ny, nz = -dzdy / ln, 1.0 / ln
            row_o.append(bm.verts.new((x, y_cur, z_cur)))
            row_i.append(bm.verts.new((x, y_cur - ny * thickness, z_cur - nz * thickness)))
        rings_out.append(row_o)
        rings_in.append(row_i)

    for ix in range(nx):
        for iy in range(n - 1):
            bm.faces.new([rings_out[ix][iy], rings_out[ix + 1][iy], rings_out[ix + 1][iy + 1], rings_out[ix][iy + 1]])
            bm.faces.new([rings_in[ix][iy + 1], rings_in[ix + 1][iy + 1], rings_in[ix + 1][iy], rings_in[ix][iy]])
        # Side edges (iy=0 and iy=n-1)
        bm.faces.new([rings_in[ix][0], rings_out[ix][0], rings_out[ix + 1][0], rings_in[ix + 1][0]])
        bm.faces.new([rings_out[ix][-1], rings_in[ix][-1], rings_in[ix + 1][-1], rings_out[ix + 1][-1]])

    # End caps (ix=0 and ix=nx)
    for iy in range(n - 1):
        bm.faces.new([rings_out[0][iy], rings_out[0][iy + 1], rings_in[0][iy + 1], rings_in[0][iy]])
        bm.faces.new([rings_in[nx][iy], rings_in[nx][iy + 1], rings_out[nx][iy + 1], rings_out[nx][iy]])


def build_tram_roof():
    bm = bmesh.new()

    X_REAR = -8.06
    X_BROW_START = 7.00
    W = 1.31  # slightly overhangs 1.28 m body walls

    # 1. Central solid vaulted cream spine (Y in [-0.36, +0.36]) from X_REAR to X_BROW_START
    y_spine = [-0.36 + 0.72 * k / 6 for k in range(7)]
    add_lofted_strip(bm, X_REAR, X_BROW_START, y_spine, thickness=0.08)

    # 2. Left & right outer roof eaves rails (|Y| in [1.13, 1.31])
    y_eave_r = [1.13 + (W - 1.13) * k / 3 for k in range(4)]
    y_eave_l = [-y for y in reversed(y_eave_r)]
    add_lofted_strip(bm, X_REAR, X_BROW_START, y_eave_r, thickness=0.07)
    add_lofted_strip(bm, X_REAR, X_BROW_START, y_eave_l, thickness=0.07)

    # 3. Nine arched cross-ribs dividing 8 panoramic skylight bays per side (X_REAR .. X_BROW_START)
    n_bays = 8
    span = X_BROW_START - X_REAR
    rib_half = 0.085
    y_sky_r = [0.35 + (1.14 - 0.35) * k / 5 for k in range(6)]
    y_sky_l = [-y for y in reversed(y_sky_r)]
    for b in range(n_bays + 1):
        xc = X_REAR + span * (b / n_bays)
        xa = max(X_REAR, xc - (0.16 if b == n_bays else rib_half))
        xb = min(X_BROW_START, xc + (0.16 if b == 0 else rib_half))
        add_lofted_strip(bm, xa, xb, y_sky_r, thickness=0.065)
        add_lofted_strip(bm, xa, xb, y_sky_l, thickness=0.065)

    # 4. Sculpted sweeping curved front nose roof dome cap (X_BROW_START .. X_NOSE ~ +8.10 m)
    # Curves down smoothly to match the curved front windshield brow in Peak_Tram_Green_light_27-08-2022(2).jpg!
    y_full = [-W + 2.0 * W * k / 18 for k in range(19)]

    def nose_cap_fn(tx, y):
        yn = max(-1.0, min(1.0, y / W))
        # Forward nose contour matches tram-car.py curved windshield plus 6 cm aerodynamic brow overhang
        x_tip = 7.66 + 0.45 * (max(0.0, 1.0 - abs(yn) ** 2.8) ** 0.55)
        x = X_BROW_START + (x_tip - X_BROW_START) * tx
        # Gently droop front roof crown down toward brow lip at tx -> 1
        droop = 0.24 * (tx ** 2.2) * (max(0.0, 1.0 - yn * yn) ** 0.55)
        z = roof_z(y) - droop
        return x, y, z

    add_lofted_strip(bm, X_BROW_START, 8.11, y_full, thickness=0.075, x_curve_fn=nose_cap_fn)

    mesh = bpy.data.meshes.new("PeakTramRoofVault")
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new("PeakTramRoofVault", mesh)
    bpy.context.collection.objects.link(obj)
    return obj


obj = build_tram_roof()
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

bpy.ops.object.mode_set(mode="EDIT")
bpy.ops.mesh.select_all(action="SELECT")
bpy.ops.mesh.remove_doubles(threshold=0.0005)
bpy.ops.mesh.normals_make_consistent(inside=False)
bpy.ops.object.mode_set(mode="OBJECT")

es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
es.split_angle = math.radians(38.0)
bpy.ops.object.modifier_apply(modifier=es.name)

xs = [v.co.x for v in obj.data.vertices]
ys = [v.co.y for v in obj.data.vertices]
zs = [v.co.z for v in obj.data.vertices]
print(f"PeakTramRoofVault bounds: X=[{min(xs):.2f},{max(xs):.2f}] Y=[{min(ys):.2f},{max(ys):.2f}] Z=[{min(zs):.2f},{max(zs):.2f}]")

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "peakTramRoofVault",
    out_path,
    "6th-generation Peak Tram vaulted panoramic skylight roof cap (2022), Blender 5.2.6 LTS, 0.1 mm units.",
)
