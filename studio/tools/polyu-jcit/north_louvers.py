"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/polyu-jcit/north_louvers.py -- src/landmarks/polyu-jcit/close/north-louvers.js
Sculpted organic horizontal sweeping white aluminum louver ribbons of the North High Lobe (17 bands, y=18.0..75.6m)
of PolyU Jockey Club Innovation Tower (Zaha Hadid Architects, 2013).
Round 3 Zarad0X overhaul:
- Asymmetric per-floor Zaha Hadid sharp S-kinks, varying ribbon widths (0.17m fin <-> 1.52m spandrel),
  vertical y-shift undulations (±0.48m), and physical bifurcating/merging webs between adjacent bands (09.jpg, 08.jpg, 04.jpg).
- Broad continuous white-paneled crown bands carved by deep narrow recessed dark slits (Fix #3 — no detached dark block!).
- Clean flush wrap-and-tuck termination into the continuous West atrium glass curtain wall at u=0.632 (Fix #4 — zero floating scraps in 11.jpg!).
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
    """Crisp aerodynamic 4-vertex bevelled fascia profile."""
    up_h = fh * 0.56
    dn_h = fh * 0.44
    return [
        (-0.34, +up_h * 0.96),
        (pr * 0.96, +up_h * 1.00),
        (pr * 1.00, -dn_h * 1.00),
        (-0.34, -dn_h * 0.88),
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
            bm.faces.new((rings[i][j], rings[i][nj], rings[ni][nj], rings[ni][j]))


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
    """Sleek diagonal Zaha Hadid bifurcating/sweeping S-ribbon uniting adjacent louvers (ZERO boxy vertical slabs!)."""
    ylo_b = M.NORTH_RIBBON_YS[lvl_lo]
    yhi_b = M.NORTH_RIBBON_YS[lvl_hi]
    rings = []
    for i in range(n_seg + 1):
        f = i / n_seg
        u = u0 + (u1 - u0) * f
        fh0, pr0, dy0 = M.louver_modulation("north", u, lvl_lo)
        fh1, pr1, dy1 = M.louver_modulation("north", u, lvl_hi)
        y0 = ylo_b + dy0
        y1 = yhi_b + dy1
        s = M.smoothstep(0.0, 1.0, f)
        if solid_crown:
            ya = y0 + fh0 * 0.22
            yb = y1 - fh1 * 0.22
            ym = 0.5 * (ya + yb)
        else:
            # Sleek diagonal S-curve ribbon sweeping cleanly from lower louver UP into upper louver!
            ym = y0 + (y1 - y0) * s
            hh = 0.42 + 0.24 * math.sin(math.pi * f)
            ya, yb = ym - hh, ym + hh
        x, z = M.north_lobe_xy(u, ym, 0.0)
        if ym > M.north_roof_y(x, z) - 0.20:
            return
        nx, nz = M.north_lobe_normal(u, ym)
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


# Adaptive curvature-dense u schedule (76 samples: silk-smooth on West/East noses & crisp S-kinks!)
def make_u_samples():
    us = []
    for i in range(64):
        u = i / 64.0
        us.append(u)
        if u < 0.08 or u >= 0.92 or (0.48 <= u < 0.64):
            us.append((i + 0.5) / 64.0)
    us.sort()
    return us


U_SAMPLES = make_u_samples()

for lvl_idx, y_base in enumerate(M.NORTH_RIBBON_YS):
    u_join = M.south_east_join_u(lvl_idx) if lvl_idx <= 7 else None
    u_list = sorted(set(U_SAMPLES + ([u_join] if u_join is not None else [])))
    n_u = len(u_list)
    pts = []
    active = []
    is_cleft_cut = []
    for u in u_list:
        fh, pr, dy = M.louver_modulation("north", u, lvl_idx)
        y = y_base + dy
        x, z = M.north_lobe_xy(u, y, 0.0)
        nx, nz = M.north_lobe_normal(u, y)
        ry = M.north_roof_y(x, z)
        # West cleft (11.jpg): wrap around West nose and tuck smoothly into West glass wall (u=0.625).
        # East prow (16.jpg, 03.jpg, 04.jpg): for lvl_idx 0..7 (y <= 46.35m), omit the hidden South-overlap arc
        # and start flush at EXACT u = u_join where South louver (lvl_idx + 1) joins vertex-for-vertex!
        in_cleft = (u_join is not None and 0.625 < u < u_join - 1e-6)
        ok = (y_base <= ry + 0.25) and (not in_cleft)
        if y_base <= 44.2 and 0.578 <= u <= 0.625:
            tuck = M.smoothstep(0.578, 0.625, u)
            pr = pr * (1.0 - 0.82 * tuck)
        # Above bridge roof (y > 46.5m), softly tuck inside South-roof intersection zone (u in 0.64..0.82)
        if y_base > 46.5 and y_base < 51.5 and 0.64 < u < 0.82:
            s_tuck = M.smoothstep(0.64, 0.69, u) * (1.0 - M.smoothstep(0.77, 0.82, u))
            pr = pr * (1.0 - 0.42 * s_tuck)
        pts.append((x, z, nx, nz, y, fh, pr))
        active.append(ok)
        is_cleft_cut.append(in_cleft)

    if all(active):
        add_closed_ribbon_ring(pts)
    elif any(active):
        first_false = active.index(False)
        run = []
        run_idxs = []
        for step in range(n_u):
            idx = (first_false + step) % n_u
            if active[idx]:
                run.append(pts[idx])
                run_idxs.append(idx)
            else:
                if len(run) >= 3:
                    prev_i = (run_idxs[0] - 1) % n_u
                    next_i = (run_idxs[-1] + 1) % n_u
                    add_open_ribbon_arc(run, flush_start=is_cleft_cut[prev_i], flush_end=is_cleft_cut[next_i])
                run = []
                run_idxs = []
        if len(run) >= 3:
            prev_i = (run_idxs[0] - 1) % n_u
            next_i = (run_idxs[-1] + 1) % n_u
            add_open_ribbon_arc(run, flush_start=is_cleft_cut[prev_i], flush_end=is_cleft_cut[next_i])

# Smooth continuous crown-sheet merges ONLY (removed the 3 sharp Z-kink cross-floor diagonal bars on North right per R3 09.jpg!)
NORTH_MERGE_WEBS = [
    (10, 11, 0.28, 0.40, True),  # Seamlessly bridges glazed top into white West crown sheet (09.jpg!)
    (11, 12, 0.32, 0.44, True),  # Continuous West-shoulder white crown panel (09.jpg!)
    (14, 15, 0.30, 0.44, True),  # Upper West-shoulder continuous white crown (09.jpg!)
    (14, 15, 0.58, 0.70, True),  # Top-left South-side continuous white crown crest (leaving East prow crisp slits open in 08.jpg/04.jpg!)
    (15, 16, 0.56, 0.72, True),  # Broad white crown cap crest (08.jpg top-right!)
]
for (lo, hi, u0, u1, sc) in NORTH_MERGE_WEBS:
    add_merge_web(lo, hi, u0, u1, n_seg=7, solid_crown=sc)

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
    "Original Blender 5.2.6 sculpted PolyU JCIT North High Lobe organic S-kinked, merging white aluminum louvers & broad white-slit crown.",
)
