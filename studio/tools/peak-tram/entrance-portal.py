"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/peak-tram/entrance-portal.py -- src/landmarks/peak-tram/close/entrance-portal.js
Sculpt 2022 Peak Tram Central Terminus curved 3-tier cantilevered granite entrance portal
and smoothly, continuously UPWARD-sloping monumental split-granite right cheek wall (02.jpg, 07.jpg, 10.jpg, 11.jpg).
  - Tier 3 top edge sweeps smoothly & continuously UPWARD from 5.20 m on the left across the signage arc to 6.12 m at the right join
  - Monumental right cheek continues the exact same upward slope seamlessly (ZERO notch/dip at join!) up to 6.96 m extending past 02.jpg's right edge!
  - Tier 1 (bottom narrow curved rim): sleek smoothly dressed darker granite; Tier 2 & 3: crisp coursed rough-chiselled rectangular blocks
Coordinate system: portalRoot local metres (Blender Z = height Y_three, Blender Y = -Z_three, Blender X = X_three).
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


def h2(ix, iy, seed=0):
    n = math.sin(ix * 127.1 + iy * 311.7 + seed * 74.7) * 43758.5453123
    return n - math.floor(n)


def vnoise(x, y, seed=0):
    ix, iy = math.floor(x), math.floor(y)
    fx, fy = x - ix, y - iy
    ux = fx * fx * (3.0 - 2.0 * fx)
    uy = fy * fy * (3.0 - 2.0 * fy)
    a = h2(ix, iy, seed)
    b = h2(ix + 1, iy, seed)
    c = h2(ix, iy + 1, seed)
    d = h2(ix + 1, iy + 1, seed)
    return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy


def mega_slab(u, v, seed=77):
    """Crisp monumental split-granite courses with slight natural trapezoid joints matching 02.jpg & 11.jpg right cheek."""
    row_scale = 0.88
    rf = v / row_scale
    row = math.floor(rf)
    rv = rf - row

    row_shift = h2(row, 3, seed) * 1.15
    slant = (h2(row, 11, seed) - 0.5) * 0.16
    col_w = 0.96 + 0.28 * h2(row, 19, seed)
    cf = (u + row_shift + rv * slant) / col_w
    col = math.floor(cf)
    cu = cf - col

    du_edge = max(0.0, min(cu, 1.0 - cu) * col_w)
    dv_edge = max(0.0, min(rv, 1.0 - rv) * row_scale)
    edge_d = min(du_edge, dv_edge)

    cid = h2(col * 7 + row * 13, row * 5 + col, seed + 41)
    tilt_u = (h2(col, row, seed + 53) - 0.5) * 2.0
    tilt_v = (h2(col, row, seed + 67) - 0.5) * 2.0
    return edge_d, cid, tilt_u, tilt_v, cu - 0.5, rv - 0.5


def add_curved_stone_tier(bm, z0, z1_fn, r_bot, r_out, r_in, a0, a1, n_arc, n_z, n_courses, z_center_three, seed, wave_frac=0.14, smooth_band=False):
    def profile_r(v_norm):
        if wave_frac <= 0.0 or v_norm >= wave_frac:
            return r_out
        t = max(0.0, min(1.0, v_norm / wave_frac))
        s = math.sin(t * math.pi * 0.5)
        return r_bot + (r_out - r_bot) * (s ** 0.80)

    def front_disp(a, z, v_norm, tier_h):
        if smooth_band:
            s_u = (a - a0) * r_out
            col_w = 0.86
            u_in_col = (s_u / col_w) - math.floor(s_u / col_w)
            d_u = min(u_in_col, 1.0 - u_in_col) * col_w
            v_groove = -0.004 * max(0.0, 1.0 - d_u / 0.025)
            face_w = 1.0 if v_norm >= wave_frac else max(0.0, v_norm / max(wave_frac, 1e-4))
            return v_groove * face_w

        s_u = (a - a0) * r_out
        course_h = 0.44 if n_courses > 1 else tier_h
        course_idx = max(0, math.floor((z - z0) / course_h))
        v_in_c = ((z - z0) / course_h) - course_idx
        col_w = 0.74
        col_f = s_u / col_w + (course_idx % 2) * 0.48
        col = math.floor(col_f)
        u_in_col = col_f - col

        # Authentic crisp rough-chiselled rectangular block relief (varied block step-outs + sharp bevelled joints, ZERO repetitive waves!)
        blk_h = h2(col, course_idx + seed * 7, 5)
        blk_tilt_u = (h2(col, course_idx + seed * 7, 11) - 0.5) * 0.018
        blk_tilt_v = (h2(col, course_idx + seed * 7, 17) - 0.5) * 0.014
        fine = (vnoise(s_u * 13.0 + blk_h * 5.0, z * 15.0, seed + 41) - 0.5) * 0.015

        d_u = min(u_in_col, 1.0 - u_in_col) * col_w
        v_groove = -0.018 * max(0.0, 1.0 - d_u / 0.034)
        h_groove = 0.0
        if n_courses > 1:
            d_v = min(v_in_c, 1.0 - v_in_c) * course_h
            if 0.06 < v_norm < 0.95:
                h_groove = -0.016 * max(0.0, 1.0 - d_v / 0.030)

        face_weight = 1.0 if v_norm >= wave_frac else max(0.0, (v_norm - 0.02) / max(wave_frac, 1e-4))
        raw = ((blk_h - 0.5) * 0.028 + blk_tilt_u * (u_in_col - 0.5) + blk_tilt_v * (v_in_c - 0.5) + fine + v_groove + h_groove) * face_weight
        return max(-0.032, min(0.028, raw))

    v_samples = []
    n_lip = 3 if wave_frac > 0.0 else 0
    for k in range(n_lip):
        v_samples.append(wave_frac * (k / n_lip))
    n_body = max(2, n_z - n_lip)
    for k in range(n_body + 1):
        v_samples.append(wave_frac + (1.0 - wave_frac) * (k / n_body))

    front_grid = []
    for vn in v_samples:
        base_r = profile_r(vn)
        row_v = []
        for i in range(n_arc + 1):
            a = a0 + (a1 - a0) * (i / n_arc)
            z1 = z1_fn(a)
            tier_h = max(z1 - z0, 1e-4)
            vz = z0 + tier_h * vn
            rr = base_r + front_disp(a, vz, vn, tier_h)
            x_t = rr * math.sin(a)
            z_t = rr * math.cos(a) + z_center_three
            row_v.append(bm.verts.new((x_t, -z_t, vz)))
        front_grid.append(row_v)

    back_bot = []
    back_top = []
    for i in range(n_arc + 1):
        a = a0 + (a1 - a0) * (i / n_arc)
        z1 = z1_fn(a)
        x_t = r_in * math.sin(a)
        z_t = r_in * math.cos(a) + z_center_three
        back_bot.append(bm.verts.new((x_t, -z_t, z0)))
        back_top.append(bm.verts.new((x_t, -z_t, z1)))

    n_rows = len(front_grid) - 1
    for j in range(n_rows):
        for i in range(n_arc):
            bm.faces.new([front_grid[j][i], front_grid[j][i + 1], front_grid[j + 1][i + 1], front_grid[j + 1][i]])

    for i in range(n_arc):
        bm.faces.new([back_bot[i + 1], back_bot[i], back_top[i], back_top[i + 1]])

    for i in range(n_arc):
        bm.faces.new([front_grid[n_rows][i], front_grid[n_rows][i + 1], back_top[i + 1], back_top[i]])

    for i in range(n_arc):
        bm.faces.new([back_bot[i], back_bot[i + 1], front_grid[0][i + 1], front_grid[0][i]])

    left_poly = [back_bot[0], back_top[0]] + [front_grid[j][0] for j in range(n_rows, -1, -1)]
    bm.faces.new(left_poly)
    right_poly = [front_grid[j][n_arc] for j in range(n_rows + 1)] + [back_top[n_arc], back_bot[n_arc]]
    bm.faces.new(right_poly)


def add_megalithic_right_cheek(bm, join_top_y=6.90):
    """Build the monumental, continuously UPWARD-rising, strongly back-sloping right granite cheek wall (02.jpg, 07.jpg, 11.jpg!).
    - Joins Tier 3's rising top edge at exact identical height (join_top_y = 6.90 m, ZERO downward dip or kink even under 02.jpg perspective!).
    - Extends smoothly UPWARD all the way to x_right = 10.60 m (height 7.85 m) so far-right step-down sits cleanly past 02.jpg behind sculpture!
    """
    n_u = 32
    n_v = 20
    ang = -0.18
    ca, sa = math.cos(ang), math.sin(ang)

    def to_portal_blender(lx, lz_t, ly_t):
        rx = lx * ca + lz_t * sa
        rz = -lx * sa + lz_t * ca
        return (rx, -rz, ly_t)

    def cheek_xy(u, v):
        # Smooth continuous UPWARD sweep from join_top_y (6.90 m) continuously rising to 7.85 m at x_right = 10.60 m!
        z_top = join_top_y + 0.95 * u
        y = v * z_top
        if y <= 3.04:
            x_left = 4.64 - (4.64 - 3.86) * (y / 3.04)
        else:
            x_left = 3.86 + (4.24 - 3.86) * ((y - 3.04) / max(join_top_y - 3.04, 1e-4))
        x_right = 10.60
        x = x_left + (x_right - x_left) * u
        return x, y

    # Align front top edge cleanly with Tier 3's right end (r=7.94, a=0.56 -> rx=4.22, rz=1.52 -> lx=4.42, lz=0.73)!
    z_front_base = 0.72
    z_back_base = -2.65

    front_grid = []
    for j in range(n_v + 1):
        v = j / n_v
        row = []
        for i in range(n_u + 1):
            u = i / n_u
            lx, ly = cheek_xy(u, v)
            edge_d, cid, tu, tv, du, dv = mega_slab(lx, ly, seed=77)
            slab_protrude = (cid - 0.48) * 0.090
            slab_plane = (tu * du + tv * dv) * 0.044
            fissure = -0.038 * max(0.0, 1.0 - edge_d / 0.070)
            fine_chisel = (vnoise(lx * 11.0 + cid * 5.0, ly * 12.0, seed=103) - 0.5) * 0.018
            corner_calm = min(1.0, u / 0.08)
            floor_taper = min(1.0, ly / 0.25)
            dz = (slab_protrude + slab_plane + fissure + fine_chisel) * corner_calm * (0.35 + 0.65 * floor_taper)
            batter = (1.0 - v) * 0.62
            lz = z_front_base + batter + max(-0.050, min(0.075, dz))
            row.append(bm.verts.new(to_portal_blender(lx, lz, ly)))
        front_grid.append(row)

    back_left = []
    back_right = []
    for j in range(n_v + 1):
        v = j / n_v
        lx0, ly0 = cheek_xy(0.0, v)
        lx1, ly1 = cheek_xy(1.0, v)
        back_left.append(bm.verts.new(to_portal_blender(lx0, z_back_base, ly0)))
        back_right.append(bm.verts.new(to_portal_blender(lx1, z_back_base, ly1)))

    n_jamb = 4
    jamb_grid = []
    for j in range(n_v + 1):
        v = j / n_v
        lx0, ly0 = cheek_xy(0.0, v)
        jrow = [front_grid[j][0]]
        for k in range(1, n_jamb):
            t = k / n_jamb
            lz = (z_front_base + (1.0 - v) * 0.62) * (1.0 - t) + z_back_base * t
            jrow.append(bm.verts.new(to_portal_blender(lx0, lz, ly0)))
        jrow.append(back_left[j])
        jamb_grid.append(jrow)

    for j in range(n_v):
        for i in range(n_u):
            bm.faces.new([front_grid[j][i], front_grid[j][i + 1], front_grid[j + 1][i + 1], front_grid[j + 1][i]])

    for j in range(n_v):
        for k in range(n_jamb):
            bm.faces.new([jamb_grid[j][k + 1], jamb_grid[j][k], jamb_grid[j + 1][k], jamb_grid[j + 1][k + 1]])

    for j in range(n_v):
        bm.faces.new([front_grid[j][n_u], back_right[j], back_right[j + 1], front_grid[j + 1][n_u]])

    for j in range(n_v):
        bm.faces.new([back_right[j], back_left[j], back_left[j + 1], back_right[j + 1]])

    top_poly = [front_grid[n_v][i] for i in range(n_u + 1)] + [back_right[n_v]] + [jamb_grid[n_v][k] for k in range(n_jamb, 0, -1)]
    bm.faces.new(top_poly)
    bot_poly = [jamb_grid[0][k] for k in range(n_jamb + 1)] + [back_right[0]] + [front_grid[0][i] for i in range(n_u, 0, -1)]
    bm.faces.new(bot_poly)


def build_portal():
    bm = bmesh.new()
    z_center_three = -5.20
    # Tier 1 (bottom narrow sleek honed dark-grey curved rim): y = 3.04 .. 3.40 m, smooth dressed finish (07.jpg!)
    add_curved_stone_tier(bm, 3.04, lambda a: 3.40, 7.22, 7.40, 5.10, -1.34, 0.54, 48, 4, 1, z_center_three, seed=11, wave_frac=0.18, smooth_band=True)
    # Tier 2 (middle wide rough-chiselled rectangular block band): y = 3.40 .. 4.18 m
    add_curved_stone_tier(bm, 3.40, lambda a: 4.18, 7.40, 7.66, 5.20, -1.36, 0.55, 50, 7, 1, z_center_three, seed=29, wave_frac=0.14, smooth_band=False)
    # Tier 3 (top signage band): top edge sweeps STRICTLY MONOTONICALLY UPWARD in perspective across 02.jpg, 07.jpg & 10.jpg!
    # At a=-1.38 -> 4.68 m; a=-0.50 -> 4.96 m; a=0 -> 5.59 m; a=+0.56 (right join) -> 6.90 m (exact cheek join height -> ZERO dip/notch!)
    def tier3_top(a):
        t = max(0.0, min(1.0, (a - (-1.38)) / (0.56 - (-1.38))))
        return 4.68 + 2.22 * (t ** 2.6)

    add_curved_stone_tier(bm, 4.18, tier3_top, 7.66, 7.94, 5.30, -1.38, 0.56, 56, 12, 3, z_center_three, seed=47, wave_frac=0.12, smooth_band=False)
    # Monumental continuously UPWARD-rising, strongly back-sloping split-granite right cheek wall (02.jpg, 07.jpg, 11.jpg!)
    add_megalithic_right_cheek(bm, join_top_y=6.90)

    mesh = bpy.data.meshes.new("PeakTramPortalStone")
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new("PeakTramPortalStone", mesh)
    bpy.context.collection.objects.link(obj)
    return obj


obj = build_portal()
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

bpy.ops.object.mode_set(mode="EDIT")
bpy.ops.mesh.select_all(action="SELECT")
bpy.ops.mesh.remove_doubles(threshold=0.0005)
bpy.ops.mesh.normals_make_consistent(inside=False)
bpy.ops.object.mode_set(mode="OBJECT")

es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
es.split_angle = math.radians(24.0)
bpy.ops.object.modifier_apply(modifier=es.name)

xs = [v.co.x for v in obj.data.vertices]
ys = [v.co.y for v in obj.data.vertices]
zs = [v.co.z for v in obj.data.vertices]
print(f"PeakTramPortalStone bounds: X=[{min(xs):.2f},{max(xs):.2f}] Y=[{min(ys):.2f},{max(ys):.2f}] Z=[{min(zs):.2f},{max(zs):.2f}]")

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "peakTramPortalStone",
    out_path,
    "2022 Peak Tram Central Terminus sculpted 3-tier coursed granite portal with continuous upward wedge roofline, smooth honed lower rim & back-sloping monumental right cheek, Blender 5.2.6 LTS, 0.1 mm units.",
    stable=True,
)
