"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/polyu-jcit/north_louvers.py -- src/landmarks/polyu-jcit/close/north-louvers.js
Sculpted horizontal sweeping white aluminum louver ribbons of the North High Lobe (17 bands, y=18.0..75.6m)
of PolyU Jockey Club Innovation Tower (Zaha Hadid Architects, 2013).
Round 2: High-subdivision (n_u=96) smooth aerodynamic ribbons with dramatic Zaha Hadid wave-varying profile
(0.18m razor-thin blade <-> 1.42m bold vertical aluminum spandrel) and tight 6-band North crown (09.jpg, 07.jpg, 11.jpg, 16.jpg).
Exports window.jcitNorthLouvers(T) in Three.js local metres.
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
    """Crisp aerodynamic 4-vertex bevelled fascia profile (smooth outer bullnose, sharp upper/lower edges)."""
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


# Adaptive curvature-dense u schedule (76 samples: silk-smooth on West/East noses & diagonal S-waves!)
def make_u_samples():
    us = []
    for i in range(64):
        u = i / 64.0
        us.append(u)
        # Double resolution at tight East prow (u<0.08 or u>0.92) & West curved nose (0.48..0.64)
        if u < 0.08 or u >= 0.92 or (0.48 <= u < 0.64):
            us.append((i + 0.5) / 64.0)
    us.sort()
    return us


U_SAMPLES = make_u_samples()
n_u = len(U_SAMPLES)
for lvl_idx, y in enumerate(M.NORTH_RIBBON_YS):
    pts = []
    active = []
    for u in U_SAMPLES:
        x, z = M.north_lobe_xy(u, y, 0.0)
        nx, nz = M.north_lobe_normal(u, y)
        ry = M.north_roof_y(x, z)
        fh, pr = M.louver_modulation("north", u, lvl_idx)
        ok = (y <= ry + 0.18)
        # Recess softly along interior atrium cleft between lobes (y < 49m)
        if y < 49.0 and 0.60 < u < 0.88:
            cleft_s = M.smoothstep(0.60, 0.67, u) * (1.0 - M.smoothstep(0.81, 0.88, u))
            pr = pr * (1.0 - 0.66 * cleft_s)
            fh = fh * (1.0 - 0.50 * cleft_s)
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
mesh = bpy.data.meshes.new("JCITNorthLouvers")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("JCITNorthLouvers", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

split = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
split.split_angle = math.radians(38.0)
bpy.ops.object.modifier_apply(modifier=split.name)

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "jcitNorthLouvers",
    out_path,
    "Original Blender 5.2.6 sculpted PolyU JCIT North High Lobe wave-varying white aluminum louver ribbons (17 bands, n_u=96).",
)
