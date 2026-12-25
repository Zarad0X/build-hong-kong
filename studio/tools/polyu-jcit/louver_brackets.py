"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/polyu-jcit/louver_brackets.py -- src/landmarks/polyu-jcit/close/louver-brackets.js
Dark perforated metal maintenance catwalk grilles & angled diagonal steel outrigger support struts
underneath every overhanging white aluminum louver ribbon of PolyU JCIT (11.jpg, 06.jpg, 08.jpg, 16.jpg!).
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
    """Dark perforated maintenance catwalk tray nestled directly beneath overhanging louvers (11.jpg, 06.jpg!)."""
    n = len(samples)
    if n < 3:
        return
    # Slim crisp 3-face catwalk tray (top + outer edge + bottom soffit = 3 verts per station -> compact & crisp!)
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
            bm.faces.new((rings[i][j], rings[i + 1][j], rings[i + 1][nj], rings[i][nj]))
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])


def add_diagonal_strut(x, z, nx, nz, y_top, proj):
    """Angled steel outrigger strut supporting cantilevered louvers & catwalks (11.jpg, 06.jpg!)."""
    tx, tz = -nz, nx
    w = 0.042
    p0 = (x + nx * 0.02, y_top - 0.56, z + nz * 0.02)
    p1 = (x + nx * (proj * 0.86), y_top - 0.03, z + nz * (proj * 0.86))
    dx, dy, dz = p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]
    ln = math.sqrt(dx * dx + dy * dy + dz * dz) or 1.0
    vx, vy, vz = -nx * (dy / ln), (nx * dx + nz * dz) / ln, -nz * (dy / ln)
    h = 0.042
    # Compact triangular-prism steel rod (6 verts total)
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
        yr = M.NORTH_RIBBON_YS[lvl]
        # Continuous perforated catwalk soffit running around exposed North, West nose, & East prow
        run = []
        n_s = 40
        for s in range(n_s + 1):
            u = (s % n_s) / n_s
            x, z = M.north_lobe_xy(u, yr, 0.0)
            in_cleft = (yr < 49.0 and 0.62 < u < 0.86)
            if yr > M.north_roof_y(x, z) - 0.35 or in_cleft:
                if len(run) >= 3:
                    add_catwalk_band(run)
                run = []
                continue
            nx, nz = M.north_lobe_normal(u, yr)
            fh, pr = M.louver_modulation("north", u, lvl)
            y_cat = yr - fh * 0.44 - 0.05
            run.append((x, z, nx, nz, y_cat, 0.04, pr * 0.86))
        if len(run) >= 3:
            add_catwalk_band(run)

        # Diagonal steel outrigger struts along exposed ribbons
        for k in range(18):
            u = k / 18.0
            if yr < 49.0 and 0.62 < u < 0.86:
                continue
            x, z = M.north_lobe_xy(u, yr, 0.0)
            if yr > M.north_roof_y(x, z) - 0.45:
                continue
            nx, nz = M.north_lobe_normal(u, yr)
            fh, pr = M.louver_modulation("north", u, lvl)
            add_diagonal_strut(x, z, nx, nz, yr - fh * 0.44, pr)

        # Secondary mid-floor slim sunshade catwalk blade around East prow & North-West nose
        if lvl < 10:
            ym = yr + 2.02
            arc = []
            for s in range(20):
                u = (0.84 + s * (0.44 / 19.0)) % 1.0
                x, z = M.north_lobe_xy(u, ym, 0.0)
                if ym > M.north_roof_y(x, z) - 0.55:
                    if len(arc) >= 3:
                        add_catwalk_band(arc)
                    arc = []
                    continue
                nx, nz = M.north_lobe_normal(u, ym)
                prow_b = max(1.0 - M.smoothstep(0.0, 0.08, u), M.smoothstep(0.92, 1.0, u))
                arc.append((x, z, nx, nz, ym, 0.04, 0.46 + 0.28 * prow_b))
            if len(arc) >= 3:
                add_catwalk_band(arc)

    # 2. SOUTH LOBE: continuous perforated maintenance catwalks & angled diagonal struts (lvls 0..9, 11.jpg, 06.jpg, 08.jpg!)
    # Stop cleanly at u=0.92 before sharp East prow merge so zero dark bar sticks out at South East corner!
    for lvl in range(10):
        yr = M.SOUTH_RIBBON_YS[lvl]
        run = []
        n_s = 36
        for s in range(n_s):
            u = 0.33 + s * (0.59 / (n_s - 1))
            x, z = M.south_lobe_xy(u, yr, 0.0)
            if yr > M.south_roof_y(x, z) - 0.35:
                if len(run) >= 3:
                    add_catwalk_band(run)
                run = []
                continue
            nx, nz = M.south_lobe_normal(u, yr)
            fh, pr = M.louver_modulation("south", u, lvl)
            y_cat = yr - fh * 0.44 - 0.05
            run.append((x, z, nx, nz, y_cat, 0.04, pr * 0.86))
        if len(run) >= 3:
            add_catwalk_band(run)

        for k in range(15):
            u = 0.34 + k * (0.56 / 14.0)
            x, z = M.south_lobe_xy(u, yr, 0.0)
            if yr > M.south_roof_y(x, z) - 0.45:
                continue
            nx, nz = M.south_lobe_normal(u, yr)
            fh, pr = M.louver_modulation("south", u, lvl)
            add_diagonal_strut(x, z, nx, nz, yr - fh * 0.44, pr)

        # Mid-floor slim sunshade grille wrapping West nose & South facade (06.jpg, 08.jpg, 11.jpg!)
        if lvl < 9:
            ym = yr + 2.00
            arc = []
            for s in range(22):
                u = 0.35 + s * (0.56 / 21.0)
                x, z = M.south_lobe_xy(u, ym, 0.0)
                if ym > M.south_roof_y(x, z) - 0.55:
                    if len(arc) >= 3:
                        add_catwalk_band(arc)
                    arc = []
                    continue
                nx, nz = M.south_lobe_normal(u, ym)
                west_b = M.smoothstep(0.36, 0.44, u) * (1.0 - M.smoothstep(0.50, 0.56, u))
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
