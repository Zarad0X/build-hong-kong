"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/the-murray/window-bay-short.py -- src/landmarks/the-murray/close/window-bay-short.js
Sculpt Ron Phillips' iconic 1969 45-degree recessed angled sun-shading window coffer module
for the NE (+X) and SW (-X) short facades of The Murray, Hong Kong (22 Cotton Tree Drive).
Built with native opposite handedness (outward normals, det=+1) so rotating +90° (NE) and -90° (SW)
orients EVERY glass window due North (~355°) on NE and due South (~175°) on SW, while solid sun-shading
concrete cheeks block due East (~85°) and due West (~265°) direct tropical sun.
Local metres (Blender Z-up -> Three.js Y-up via write_mesh):
  X in [-1.47, +1.47] (exact short-facade bay width 2.94 m; 8 bays = 23.52 m + 2*3.14 m corners = 29.80 m),
  Y in [-0.11, +1.68], Z in [0.00, 3.32] m.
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


def add_prism(bm, poly_xy, z0, z1):
    n = len(poly_xy)
    b = [bm.verts.new((x, y, z0)) for x, y in poly_xy]
    t = [bm.verts.new((x, y, z1)) for x, y in poly_xy]
    bm.faces.new(list(reversed(b)))
    bm.faces.new(t)
    for i in range(n):
        inext = (i + 1) % n
        bm.faces.new([b[i], b[inext], t[inext], t[i]])


def build_window_bay_short():
    bm = bmesh.new()

    HW = 1.47       # half bay width (full width = 2.94 m; 8 bays = 23.52 m)
    H = 3.32        # floor-to-floor height
    PIER_W = 0.20   # half width of vertical structural pier (full pier = 0.40 m)
    RIB_OUT = -0.11 # proud vertical mullion rib projection
    DEPTH = 1.56    # deep 45-degree triangular pocket back apex Y

    x_l = -HW + PIER_W   # -1.27
    x_r = +HW - PIER_W   # +1.27
    # Opposite handedness relative to long facade:
    # Solid 45-degree sun-shading cheek runs from RIGHT pier (+1.27, 0.0) diagonally back-left to (-0.15, 1.56).
    # Open 45-degree recessed glass aperture runs from LEFT pier (-1.27, 0.0) diagonally back-right to (-0.15, 1.56).
    x_apex = -0.15
    y_apex = DEPTH

    # 1. Right vertical structural pier + deep 45-deg solid sun-shading concrete cheek
    right_cheek_poly = [
        (x_r, RIB_OUT),
        (HW, RIB_OUT),
        (HW, y_apex + 0.14),
        (x_apex - 0.06, y_apex),
        (x_r, 0.08),
    ]
    add_prism(bm, right_cheek_poly, 0.0, H)

    # 2. Left vertical structural pier framing the glass jamb
    left_pier_poly = [
        (-HW, RIB_OUT),
        (x_l, RIB_OUT),
        (x_l, 0.08),
        (x_l - 0.02, 0.36),
        (-HW, 0.54),
    ]
    add_prism(bm, left_pier_poly, 0.0, H)

    # 3. Horizontal floor slab sill (bottom) and deep eyebrow soffit (top)
    slab_poly = [
        (-HW, 0.0),
        (HW, 0.0),
        (HW, y_apex + 0.14),
        (x_apex - 0.12, y_apex + 0.14),
        (-HW, 0.40),
    ]
    add_prism(bm, slab_poly, 0.0, 0.24)
    add_prism(bm, slab_poly, H - 0.24, H)

    # 4. Low interior window sill curb along the 45-deg glass line (from left pier to apex)
    gx0, gy0 = x_l + 0.02, 0.14
    gx1, gy1 = x_apex - 0.04, y_apex - 0.02
    dx, dy = gx1 - gx0, gy1 - gy0
    ln = math.hypot(dx, dy)
    # Normal pointing inward into building (-X, +Y): dx=+1.06, dy=+1.40 -> (-dy, dx)/ln = (-0.80, +0.60)
    nx, ny = -dy / ln, dx / ln
    sill_poly = [
        (gx0, gy0),
        (gx0 + nx * 0.24, gy0 + ny * 0.24),
        (gx1 + nx * 0.24, gy1 + ny * 0.24),
        (gx1, gy1),
    ]
    add_prism(bm, sill_poly, 0.24, 0.52)

    mesh = bpy.data.meshes.new("TheMurrayWindowBayShort")
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new("TheMurrayWindowBayShort", mesh)
    bpy.context.collection.objects.link(obj)
    return obj


obj = build_window_bay_short()
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

bpy.ops.object.mode_set(mode="EDIT")
bpy.ops.mesh.select_all(action="SELECT")
bpy.ops.mesh.remove_doubles(threshold=0.0004)
bpy.ops.mesh.normals_make_consistent(inside=False)
bpy.ops.object.mode_set(mode="OBJECT")

es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
es.split_angle = math.radians(30.0)
bpy.ops.object.modifier_apply(modifier=es.name)

xs = [v.co.x for v in obj.data.vertices]
ys = [v.co.y for v in obj.data.vertices]
zs = [v.co.z for v in obj.data.vertices]
print(f"WindowBayShort bounds: X=[{min(xs):.2f},{max(xs):.2f}] Y=[{min(ys):.2f},{max(ys):.2f}] Z=[{min(zs):.2f},{max(zs):.2f}]")

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "theMurrayWindowBayShort",
    out_path,
    "The Murray Hong Kong short-facade 45-degree recessed sun-shading concrete window bay module, Blender 5.2.6 LTS, 0.1 mm units.",
)
