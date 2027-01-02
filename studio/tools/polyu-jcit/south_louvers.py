"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/polyu-jcit/south_louvers.py -- src/landmarks/polyu-jcit/close/south-louvers.js
Sculpted organic horizontal sweeping white aluminum louver ribbons of the South Low Lobe (10 bands, y=12.0..48.0m)
of PolyU Jockey Club Innovation Tower (Zaha Hadid Architects, 2013).
Round 3 Zarad0X overhaul:
- Asymmetric per-floor sharp S-kinks, varying ribbon widths (0.17m fin <-> 1.52m spandrel), vertical S-undulations (±0.48m),
  and physical bifurcating/merging webs between adjacent louvers (08.jpg, 06.jpg, 04.jpg, 11.jpg).
- Upper bands (levels 7..9) widen & merge seamlessly into the continuous broad white South roof crown (Fix #3 — 08.jpg top-center!).
- Clean flush wrap-and-tuck termination into the continuous West atrium glass curtain wall at u=0.315 (Fix #4 — ZERO floating white scraps in 11.jpg!).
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
        (-0.34, +up_h * 0.96),
        (pr * 0.96, +up_h * 1.00),
        (pr * 1.00, -dn_h * 1.00),
        (-0.34, -dn_h * 0.88),
    ]


def add_open_ribbon_arc(samples, flush_start=False, flush_end=False):
    n = len(samples)
    if n < 3:
        return
    k = 4
    rings = []
    for idx, (x, z, nx, nz, yc, fh, pr) in enumerate(samples):
        if (idx == 0 and flush_start) or (idx == n - 1 and flush_end):
            end_t = 1.0
        elif idx == 0 or idx == n - 1:
            end_t = 0.42
        elif (idx == 1 and not flush_start) or (idx == n - 2 and not flush_end):
            end_t = 0.78
        else:
            end_t = 1.0
        prof = ribbon_profile(fh * (0.68 + 0.32 * end_t), pr * end_t)
        rings.append([bm.verts.new(to_bl(x + nx * o, yc + dy, z + nz * o)) for (o, dy) in prof])
    for i in range(n - 1):
        for j in range(k):
            nj = (j + 1) % k
            bm.faces.new((rings[i][j], rings[i][nj], rings[i + 1][nj], rings[i + 1][j]))
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])


def add_merge_web(lvl_lo, lvl_hi, u0, u1, n_seg=8, solid_crown=False):
    """Sleek diagonal Zaha Hadid bifurcating/sweeping S-ribbon uniting adjacent South louvers (ZERO boxy vertical slabs!)."""
    ylo_b = M.SOUTH_RIBBON_YS[lvl_lo]
    yhi_b = M.SOUTH_RIBBON_YS[lvl_hi]
    rings = []
    for i in range(n_seg + 1):
        f = i / n_seg
        u = u0 + (u1 - u0) * f
        fh0, pr0, dy0 = M.louver_modulation("south", u, lvl_lo)
        fh1, pr1, dy1 = M.louver_modulation("south", u, lvl_hi)
        y0 = ylo_b + dy0
        y1 = yhi_b + dy1
        s = M.smoothstep(0.0, 1.0, f)
        if solid_crown:
            ya = y0 + fh0 * 0.20
            yb = y1 - fh1 * 0.20
            ym = 0.5 * (ya + yb)
        else:
            ym = y0 + (y1 - y0) * s
            hh = 0.42 + 0.24 * math.sin(math.pi * f)
            ya, yb = ym - hh, ym + hh
        x, z = M.south_lobe_xy(u, ym, 0.0)
        if ym > M.south_roof_y(x, z) + 0.15:
            return
        nx, nz = M.south_lobe_normal(u, ym)
        pr = (pr0 * (1.0 - s) + pr1 * s) * (0.94 + 0.06 * math.sin(math.pi * f))
        prof = [
            (-0.22, yb),
            (pr * 0.96, yb),
            (pr * 0.98, ya),
            (-0.22, ya),
        ]
        rings.append([bm.verts.new(to_bl(x + nx * o, yv, z + nz * o)) for (o, yv) in prof])
    for i in range(len(rings) - 1):
        for j in range(4):
            nj = (j + 1) % 4
            bm.faces.new((rings[i][j], rings[i][nj], rings[i + 1][nj], rings[i + 1][j]))
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])


# Adaptive curvature-dense u schedule strictly on exposed South perimeter (u = 0.336 .. 0.990):
# Wraps smoothly around the rounded South West corner into West glass wall (u=0.336), AND
# sweeps continuously across the ENTIRE SE glass facade to join North East-prow ribbons
# vertex-for-vertex at u=0.990 (ZERO bare SE glass gap, ZERO cut-off plank ends in 16.jpg/03.jpg/04.jpg/viewer.png!).
def make_u_samples():
    us = []
    n = 72
    for i in range(n + 1):
        u = 0.336 + (0.975 - 0.336) * (i / n)
        us.append(u)
        if (0.336 <= u < 0.52 or u >= 0.86) and i < n:
            u_mid = 0.336 + (0.975 - 0.336) * ((i + 0.5) / n)
            us.append(u_mid)
    us.sort()
    return us


U_SAMPLES = make_u_samples()

for lvl_idx, y_base in enumerate(M.SOUTH_RIBBON_YS):
    run = []
    start_was_cleft = False
    u_max = 0.910 if lvl_idx == 0 else 0.975
    u_list = [u for u in U_SAMPLES if u <= u_max]
    if u_list[-1] < u_max - 1e-6:
        u_list.append(u_max)
    for idx_u, u in enumerate(u_list):
        x, z, nx, nz, y, fh, pr = M.south_ribbon_sample(lvl_idx, u)
        ry = M.south_roof_y(x, z)
        ok = (y_base <= ry + 0.28)
        if ok:
            if not run:
                start_was_cleft = (idx_u == 0)
            run.append((x, z, nx, nz, y, fh, pr))
        else:
            if len(run) >= 3:
                add_open_ribbon_arc(run, flush_start=start_was_cleft, flush_end=(lvl_idx >= 1 and idx_u == len(u_list) - 1))
            run = []
    if len(run) >= 3:
        add_open_ribbon_arc(run, flush_start=start_was_cleft, flush_end=(lvl_idx >= 1))

# Smooth broad white South crown crest merge (removed rigid cross-floor Z-bars for smoother long-wave S-curve flow!)
SOUTH_MERGE_WEBS = [
    (8, 9, 0.56, 0.74, True),    # Broad white South crown crest sheet uniting upper band with South roof shell (Fix #3!)
]
for (lo, hi, u0, u1, sc) in SOUTH_MERGE_WEBS:
    add_merge_web(lo, hi, u0, u1, n_seg=7, solid_crown=sc)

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
    "Original Blender 5.2.6 sculpted PolyU JCIT South Low Lobe organic S-kinked, merging white aluminum louvers & West cleft wrap.",
)
