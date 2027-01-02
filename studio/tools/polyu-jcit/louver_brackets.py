"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/polyu-jcit/louver_brackets.py -- src/landmarks/polyu-jcit/close/louver-brackets.js
Dark perforated metal maintenance catwalk grilles & angled diagonal steel outrigger support struts
underneath every overhanging white aluminum louver ribbon of PolyU JCIT (11.jpg, 06.jpg, 08.jpg, 16.jpg!).
Round 3: Follows exact vertical S-undulation (y_shift) & clean flush West-cleft glass cutoffs
(u <= 0.630 on North, u >= 0.318 on South) so zero brackets protrude into the West atrium glass wall!
Exports window.jcitLouverBrackets(T) in Three.js local metres.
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


def add_catwalk_band(samples):
    n = len(samples)
    if n < 3:
        return
    rings = []
    for (x, z, nx, nz, y, p_in, p_out) in samples:
        prof = [
            (p_in,  +0.030),
            (p_out,  0.000),
            (p_in,  -0.035),
        ]
        rings.append([bm.verts.new(to_bl(x + nx * o, y + dy, z + nz * o)) for (o, dy) in prof])
    for i in range(n - 1):
        for j in range(3):
            nj = (j + 1) % 3
            bm.faces.new((rings[i][j], rings[i][nj], rings[i + 1][nj], rings[i + 1][j]))
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])


def add_diagonal_strut(x, z, nx, nz, y_top, proj):
    tx, tz = -nz, nx
    w = 0.042
    p0 = (x + nx * 0.02, y_top - 0.56, z + nz * 0.02)
    p1 = (x + nx * (proj * 0.86), y_top - 0.03, z + nz * (proj * 0.86))
    dx, dy, dz = p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]
    ln = math.sqrt(dx * dx + dy * dy + dz * dz) or 1.0
    vx, vy, vz = -nx * (dy / ln), (nx * dx + nz * dz) / ln, -nz * (dy / ln)
    h = 0.042
    r0 = [
        bm.verts.new(to_bl(p0[0] - tx * w - vx * h * 0.5, p0[1] - vy * h * 0.5, p0[2] - tz * w - vz * h * 0.5)),
        bm.verts.new(to_bl(p0[0] + tx * w - vx * h * 0.5, p0[1] - vy * h * 0.5, p0[2] + tz * w - vz * h * 0.5)),
        bm.verts.new(to_bl(p0[0] + vx * h, p0[1] + vy * h, p0[2] + vz * h)),
    ]
    r1 = [
        bm.verts.new(to_bl(p1[0] - tx * w - vx * h * 0.5, p1[1] - vy * h * 0.5, p1[2] - tz * w - vz * h * 0.5)),
        bm.verts.new(to_bl(p1[0] + tx * w - vx * h * 0.5, p1[1] - vy * h * 0.5, p1[2] + tz * w - vz * h * 0.5)),
        bm.verts.new(to_bl(p1[0] + vx * h, p1[1] + vy * h, p1[2] + vz * h)),
    ]
    for i in range(3):
        ni = (i + 1) % 3
        bm.faces.new((r0[i], r1[i], r1[ni], r0[ni]))


def build_catwalks_and_struts():
    # 1. NORTH LOBE: continuous perforated maintenance catwalk grilles & angled struts under main louvers (lvls 0..10)
    for lvl in range(11):
        yr_base = M.NORTH_RIBBON_YS[lvl]
        u_join = M.south_east_join_u(lvl) if lvl <= 7 else None
        run = []
        n_s = 44
        for s in range(n_s + 1):
            u = (s % n_s) / n_s
            fh, pr, dy = M.louver_modulation("north", u, lvl)
            yr = yr_base + dy
            x, z = M.north_lobe_xy(u, yr, 0.0)
            in_cleft = (u_join is not None and 0.592 < u < u_join) or (u_join is None and yr_base < 51.5 and 0.64 < u < 0.84)
            if yr_base > M.north_roof_y(x, z) - 0.35 or in_cleft:
                if len(run) >= 3:
                    add_catwalk_band(run)
                run = []
                continue
            nx, nz = M.north_lobe_normal(u, yr)
            y_cat = yr - fh * 0.44 - 0.05
            run.append((x, z, nx, nz, y_cat, 0.04, pr * 0.80))
        if len(run) >= 3:
            add_catwalk_band(run)

        for k in range(18):
            u = k / 18.0
            if u_join is not None and 0.590 < u < u_join:
                continue
            if u_join is None and yr_base < 51.5 and 0.64 < u < 0.84:
                continue
            fh, pr, dy = M.louver_modulation("north", u, lvl)
            yr = yr_base + dy
            x, z = M.north_lobe_xy(u, yr, 0.0)
            if yr_base > M.north_roof_y(x, z) - 0.45:
                continue
            nx, nz = M.north_lobe_normal(u, yr)
            add_diagonal_strut(x, z, nx, nz, yr - fh * 0.44, pr)

        if lvl < 10:
            ym = yr_base + 2.02
            u_start_mid = u_join if u_join is not None else 0.87
            span_mid = (1.0 - u_start_mid) + 0.29
            arc = []
            for s in range(20):
                u = (u_start_mid + s * (span_mid / 19.0)) % 1.0
                x, z = M.north_lobe_xy(u, ym, 0.0)
                if ym > M.north_roof_y(x, z) - 0.55:
                    if len(arc) >= 3:
                        add_catwalk_band(arc)
                    arc = []
                    continue
                nx, nz = M.north_lobe_normal(u, ym)
                prow_b = max(1.0 - M.smoothstep(0.0, 0.08, u), M.smoothstep(0.92, 1.0, u))
                arc.append((x, z, nx, nz, ym, 0.04, 0.44 + 0.26 * prow_b))
            if len(arc) >= 3:
                add_catwalk_band(arc)

    # 2. SOUTH LOBE: continuous perforated maintenance catwalks & angled diagonal struts (lvls 0..8)
    # Follows exact M.south_ribbon_sample sweep from West glass wall (u=0.358) seamlessly to East prow junction (u=0.988)!
    for lvl in range(9):
        yr_base = M.SOUTH_RIBBON_YS[lvl]
        u_end = 0.86 if lvl == 0 else 0.972
        run = []
        n_s = 40
        for s in range(n_s):
            u = 0.358 + s * ((u_end - 0.358) / (n_s - 1))
            x, z, nx, nz, yr, fh, pr = M.south_ribbon_sample(lvl, u)
            if yr_base > M.south_roof_y(x, z) - 0.35:
                if len(run) >= 3:
                    add_catwalk_band(run)
                run = []
                continue
            y_cat = yr - fh * 0.44 - 0.05
            run.append((x, z, nx, nz, y_cat, 0.04, pr * 0.80))
        if len(run) >= 3:
            add_catwalk_band(run)

        for k in range(16):
            u = 0.365 + k * ((u_end - 0.01 - 0.365) / 15.0)
            x, z, nx, nz, yr, fh, pr = M.south_ribbon_sample(lvl, u)
            if yr_base > M.south_roof_y(x, z) - 0.45:
                continue
            add_diagonal_strut(x, z, nx, nz, yr - fh * 0.44, pr)

        if lvl < 8:
            u_end_m = 0.86 if lvl == 0 else 0.968
            arc = []
            for s in range(24):
                u = 0.362 + s * ((u_end_m - 0.362) / 23.0)
                if lvl >= 1:
                    ym_s = yr_base + 2.00
                    ym_n = M.NORTH_RIBBON_YS[lvl - 1] + 2.02
                    by = M.smoothstep(0.72, 0.975, u)
                    ym = ym_s * (1.0 - by) + ym_n * by
                else:
                    ym = yr_base + 2.00
                x, z = M.south_lobe_xy(u, ym, 0.0)
                if ym > M.south_roof_y(x, z) - 0.55:
                    if len(arc) >= 3:
                        add_catwalk_band(arc)
                    arc = []
                    continue
                nx, nz = M.south_lobe_normal(u, ym)
                west_b = M.smoothstep(0.34, 0.43, u) * (1.0 - M.smoothstep(0.50, 0.56, u))
                arc.append((x, z, nx, nz, ym, 0.04, 0.42 + 0.28 * west_b))
            if len(arc) >= 3:
                add_catwalk_band(arc)


build_catwalks_and_struts()

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("JCITLouverBrackets")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("JCITLouverBrackets", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

split = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
split.split_angle = math.radians(65.0)
bpy.ops.object.modifier_apply(modifier=split.name)

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "jcitLouverBrackets",
    out_path,
    "Original Blender 5.2.6 sculpted PolyU JCIT dark perforated under-louver maintenance catwalk grilles and angled steel outrigger struts.",
)
