"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/polyu-jcit/south_louvers.py -- src/landmarks/polyu-jcit/close/south-louvers.js
Sculpted horizontal sweeping white aluminum louver ribbons of the South Low Lobe (10 bands, y=12.0..48.0m)
of PolyU Jockey Club Innovation Tower (Zaha Hadid Architects, 2013).
Round 2: High-subdivision (n_u=96) smooth aerodynamic ribbons stepping progressively inward on SW (08.jpg, 10.jpg),
sweeping continuously eastward into the unified 40-deg East prow (16.jpg, 02-04.jpg), with bold twin diagonal
wave modulation (0.18m blade <-> 1.40m spandrel fascia).
Exports window.jcitSouthLouvers(T) in Three.js local metres.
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
import jcit_math as M

bpy.ops.wm.read_factory_settings(use_empty=True)
bm = bmesh.new()


def to_bl(tx, ty, tz):
    return Vector((tx, -tz, ty))


def ribbon_profile(fh, pr):
    up_h = fh * 0.56
    dn_h = fh * 0.44
    return [
        (-0.28, +up_h * 0.96),
        (pr * 0.96, +up_h * 1.00),
        (pr * 1.00, -dn_h * 1.00),
        (-0.28, -dn_h * 0.86),
    ]


def add_closed_ribbon_ring(samples):
    n = len(samples)
    k = 4
    rings = []
    for (x, z, nx, nz, yc, fh, pr) in samples:
        prof = ribbon_profile(fh, pr)
        rings.append([bm.verts.new(to_bl(x + nx * o, yc + dy, z + nz * o)) for (o, dy) in prof])
    for i in range(n):
        ni = (i + 1) % n
        for j in range(k):
            nj = (j + 1) % k
            bm.faces.new((rings[i][j], rings[ni][j], rings[ni][nj], rings[i][nj]))


def add_open_ribbon_arc(samples):
    n = len(samples)
    if n < 3:
        return
    k = 4
    rings = []
    for idx, (x, z, nx, nz, yc, fh, pr) in enumerate(samples):
        end_t = 0.35 if (idx == 0 or idx == n - 1) else (0.72 if (idx == 1 or idx == n - 2) else 1.0)
        prof = ribbon_profile(fh * (0.62 + 0.38 * end_t), pr * end_t)
        rings.append([bm.verts.new(to_bl(x + nx * o, yc + dy, z + nz * o)) for (o, dy) in prof])
    for i in range(n - 1):
        for j in range(k):
            nj = (j + 1) % k
            bm.faces.new((rings[i][j], rings[i + 1][j], rings[i + 1][nj], rings[i][nj]))
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])


# Adaptive curvature-dense u schedule (double resolution at tight West curved nose & East merge!)
def make_u_samples():
    us = []
    for i in range(64):
        u = i / 64.0
        us.append(u)
        if (0.36 <= u < 0.58) or u < 0.06 or u >= 0.90:
            us.append((i + 0.5) / 64.0)
    us.sort()
    return us


U_SAMPLES = make_u_samples()
n_u = len(U_SAMPLES)
for lvl_idx, y in enumerate(M.SOUTH_RIBBON_YS):
    pts = []
    active = []
    for u in U_SAMPLES:
        x, z = M.south_lobe_xy(u, y, 0.0)
        nx, nz = M.south_lobe_normal(u, y)
        ry = M.south_roof_y(x, z)
        fh, pr = M.louver_modulation("south", u, lvl_idx)
        ok = (y <= ry + 0.18)
        pts.append((x, z, nx, nz, y, fh, pr))
        active.append(ok)

    if all(active):
        add_closed_ribbon_ring(pts)
    elif any(active):
        first_false = active.index(False)
        run = []
        for step in range(n_u):
            idx = (first_false + step) % n_u
            if active[idx]:
                run.append(pts[idx])
            else:
                if len(run) >= 3:
                    add_open_ribbon_arc(run)
                run = []
        if len(run) >= 3:
            add_open_ribbon_arc(run)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("JCITSouthLouvers")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("JCITSouthLouvers", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

split = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
split.split_angle = math.radians(38.0)
bpy.ops.object.modifier_apply(modifier=split.name)

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "jcitSouthLouvers",
    out_path,
    "Original Blender 5.2.6 sculpted PolyU JCIT South Low Lobe wave-varying white aluminum louver ribbons (10 bands, n_u=96).",
)
