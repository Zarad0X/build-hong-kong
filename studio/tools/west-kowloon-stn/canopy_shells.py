"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/west-kowloon-stn/canopy_shells.py -- src/landmarks/west-kowloon-stn/close/canopy-shells.js
Sculpted double-curved sweeping aluminum roof shells & razor-sharp UPWARD-FOLDED origami V-prows
of Hong Kong West Kowloon Station (Andrew Bromberg at Aedas, 2018; Round 2 aligned to 51.jpg/04.jpg/06.jpg/02.jpg).
Deleted isolated oval rooftop grass rims; added sleek longitudinal aluminum standing-seam fascia ribs & north roof sweep.
Writes metric UVs (u = cumulative arc length along sweep in metres, v = transverse distance in metres).
Exports window.wksCanopyShells(T) in Three.js local metres (X=East+10deg, Y=Up, Z=South+10deg).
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
import wks_math as M

bpy.ops.wm.read_factory_settings(use_empty=True)
bm = bmesh.new()
uv_layer = bm.loops.layers.uv.new("UVMap")


def to_bl(tx, ty, tz):
    return Vector((tx, -tz, ty))


def set_face_uv(face, uvs):
    for loop, uv in zip(face.loops, uvs):
        loop[uv_layer].uv = uv


def add_thick_shell(rings_top, rings_bot, s_along, v_across_top, v_across_bot=None):
    """Create watertight solid lofted shell with real-metre UVs on top, soffit underside, fascia edges & end caps."""
    n_s = len(rings_top)
    k = len(rings_top[0])
    if v_across_bot is None:
        v_across_bot = v_across_top
    vt = [[bm.verts.new(to_bl(*p)) for p in ring] for ring in rings_top]
    vb = [[bm.verts.new(to_bl(*p)) for p in ring] for ring in rings_bot]

    for i in range(n_s - 1):
        u0, u1 = s_along[i], s_along[i + 1]
        for j in range(k - 1):
            va0, va1 = v_across_top[i][j], v_across_top[i][j + 1]
            vb0, vb1 = v_across_top[i + 1][j], v_across_top[i + 1][j + 1]
            f_top = bm.faces.new((vt[i][j], vt[i][j + 1], vt[i + 1][j + 1], vt[i + 1][j]))
            set_face_uv(f_top, [(u0, va0), (u0, va1), (u1, vb1), (u1, vb0)])

            ba0, ba1 = v_across_bot[i][j], v_across_bot[i][j + 1]
            bb0, bb1 = v_across_bot[i + 1][j], v_across_bot[i + 1][j + 1]
            f_bot = bm.faces.new((vb[i][j], vb[i + 1][j], vb[i + 1][j + 1], vb[i][j + 1]))
            set_face_uv(f_bot, [(u0, ba0), (u1, bb0), (u1, bb1), (u0, ba1)])

        th_l0 = abs(rings_top[i][0][1] - rings_bot[i][0][1])
        th_l1 = abs(rings_top[i + 1][0][1] - rings_bot[i + 1][0][1])
        f_l = bm.faces.new((vt[i][0], vt[i + 1][0], vb[i + 1][0], vb[i][0]))
        set_face_uv(f_l, [(u0, 0.0), (u1, 0.0), (u1, th_l1), (u0, th_l0)])

        th_r0 = abs(rings_top[i][k - 1][1] - rings_bot[i][k - 1][1])
        th_r1 = abs(rings_top[i + 1][k - 1][1] - rings_bot[i + 1][k - 1][1])
        f_r = bm.faces.new((vt[i][k - 1], vb[i][k - 1], vb[i + 1][k - 1], vt[i + 1][k - 1]))
        set_face_uv(f_r, [(u0, 0.0), (u0, th_r0), (u1, th_r1), (u1, 0.0)])

    for j in range(k - 1):
        va0, va1 = v_across_top[0][j], v_across_top[0][j + 1]
        th0 = abs(rings_top[0][j][1] - rings_bot[0][j][1])
        th1 = abs(rings_top[0][j + 1][1] - rings_bot[0][j + 1][1])
        f_s = bm.faces.new((vt[0][j], vb[0][j], vb[0][j + 1], vt[0][j + 1]))
        set_face_uv(f_s, [(va0, 0.0), (va0, th0), (va1, th1), (va1, 0.0)])

        en0, en1 = v_across_top[n_s - 1][j], v_across_top[n_s - 1][j + 1]
        tn0 = abs(rings_top[n_s - 1][j][1] - rings_bot[n_s - 1][j][1])
        tn1 = abs(rings_top[n_s - 1][j + 1][1] - rings_bot[n_s - 1][j + 1][1])
        f_n = bm.faces.new((vt[n_s - 1][j], vt[n_s - 1][j + 1], vb[n_s - 1][j + 1], vb[n_s - 1][j]))
        set_face_uv(f_n, [(en0, 0.0), (en1, 0.0), (en1, tn1), (en0, tn0)])


def compute_metric_uvs(rings):
    """Compute true arc-length (s_along) along spine and transverse distance (v_across) from ring center in metres."""
    n_s = len(rings)
    k = len(rings[0])
    mid = k // 2
    s_along = [0.0]
    for i in range(1, n_s):
        p0 = Vector(rings[i - 1][mid])
        p1 = Vector(rings[i][mid])
        s_along.append(s_along[-1] + (p1 - p0).length)

    v_across = []
    for i in range(n_s):
        row = [0.0] * k
        for j in range(mid + 1, k):
            row[j] = row[j - 1] + (Vector(rings[i][j]) - Vector(rings[i][j - 1])).length
        for j in range(mid - 1, -1, -1):
            row[j] = row[j + 1] - (Vector(rings[i][j]) - Vector(rings[i][j + 1])).length
        v_across.append(row)
    return s_along, v_across


def prow_z_rake(shell_id, z, z_hi, u):
    """Crisp straight linear diagonal origami wingtip forward-rake seen vividly in 51.jpg & 04.jpg!"""
    if z <= z_hi - 18.0:
        return 0.0
    # Linear ramp (NOT smoothstep!) keeps origami wing edges razor-straight planar triangles!
    p = M.clamp((z - (z_hi - 18.0)) / 18.0, 0.0, 1.0)
    if shell_id == "A":
        return p * (5.0 * max(0.0, -u) + 2.4 * max(0.0, u))
    if shell_id == "C":
        return p * (3.6 * max(0.0, -u) + 5.8 * max(0.0, u))
    if shell_id == "B":
        return p * (2.2 * max(0.0, -u) + 1.4 * max(0.0, u))
    if shell_id == "E1":
        return p * (2.6 * max(0.0, u))
    return 0.0


def build_hero_shell(shell_id, ctrl_pts, n_slices, u_vals, thick_mid=1.10, thick_prow=0.46):
    z_hi = ctrl_pts[0][0]
    z_lo = ctrl_pts[-1][0]
    rings_top, rings_bot = [], []
    for i in range(n_slices + 1):
        t = i / n_slices
        t_warped = 0.72 * t + 0.28 * (t * t)
        z = z_hi + (z_lo - z_hi) * t_warped
        prow = M.smoothstep(46.0, z_hi, z)
        tip_taper = M.smoothstep(z_hi, z_hi - 10.0, z)
        thick_c = thick_mid * (1.0 - 0.52 * prow) * (0.48 + 0.52 * tip_taper)
        rt, rb = [], []
        for u in u_vals:
            x, y = M.shell_profile_y(shell_id, z, u)
            # Razor-sharp planar knife-edge wingtip bevel (51.jpg!)
            edge_fac = 0.34 + 0.66 * (1.0 - 0.78 * abs(u))
            th = max(0.24, thick_c * edge_fac)
            z_lip = z + prow_z_rake(shell_id, z, z_hi, u)
            rt.append((x, y, z_lip))
            rb.append((x, y - th, z_lip - 0.16 * prow))
        rings_top.append(rt)
        rings_bot.append(rb)
    s_along, v_top = compute_metric_uvs(rings_top)
    _, v_bot = compute_metric_uvs(rings_bot)
    add_thick_shell(rings_top, rings_bot, s_along, v_top, v_bot)

    # Crisp sculpted longitudinal standing-seam aluminum fascia ribs along outer edges & spine
    rib_us = (-0.96, 0.0, 0.96) if shell_id in ("A", "C") else (-0.95, 0.95)
    for u_rib in rib_us:
        fin_t, fin_b = [], []
        for i in range(n_slices + 1):
            t = i / n_slices
            t_warped = 0.72 * t + 0.28 * (t * t)
            z = z_hi + (z_lo - z_hi) * t_warped
            x, y = M.shell_profile_y(shell_id, z, u_rib)
            prow = M.smoothstep(46.0, z_hi, z)
            z_lip = z + prow_z_rake(shell_id, z, z_hi, u_rib)
            fin_h = 0.28 if abs(u_rib) > 0.5 else (0.16 * (1.0 - prow))
            fin_w = 0.14
            fin_t.append([(x - fin_w, y + fin_h, z_lip), (x + fin_w, y + fin_h, z_lip)])
            fin_b.append([(x - fin_w, y - 0.06, z_lip), (x + fin_w, y - 0.06, z_lip)])
        s_f, v_f = compute_metric_uvs(fin_t)
        add_thick_shell(fin_t, fin_b, s_f, v_f, v_f)


def build_west_ribbon(rib, n_slices=20):
    """Crisp straight-beveled stepped silver-white western cantilevered eaves (51.jpg left & 47.jpg!)."""
    pts = rib["pts"]
    z_hi = pts[0][0]
    z_lo = pts[-1][0]
    u_vals = (-1.0, -0.5, 0.0, 0.5, 1.0)
    rings_top, rings_bot = [], []
    for i in range(n_slices + 1):
        t = i / n_slices
        z = z_hi + (z_lo - z_hi) * t
        xc, yc, hw = M.interp_by_z(pts, z)
        prow = M.smoothstep(z_hi - 18.0, z_hi, z)
        hw_eff = hw * (1.0 + 0.28 * prow)
        lift = prow * rib["prow_lift"]
        tilt = rib["tilt"]
        rt, rb = [], []
        for u in u_vals:
            x = xc + u * hw_eff
            # Planar upward-tilted stepped straight eave (NO drooping!)
            dy_tilt = -math.tan(tilt) * (u * hw_eff) + prow * (1.55 * max(0.0, -u))
            y = yc + lift + dy_tilt
            th = (0.58 - 0.24 * prow) * (0.48 + 0.52 * (1.0 - abs(u)))
            z_lip = z + prow * (2.2 * max(0.0, -u))
            rt.append((x, y, z_lip))
            rb.append((x, y - th, z_lip - 0.12 * prow))
        rings_top.append(rt)
        rings_bot.append(rb)
    s_along, v_top = compute_metric_uvs(rings_top)
    _, v_bot = compute_metric_uvs(rings_bot)
    add_thick_shell(rings_top, rings_bot, s_along, v_top, v_bot)


# 1. Build 4 Cascading Western Stepped Planar Aluminum Eaves W1..W4
for rib in M.RIBBONS_WEST:
    build_west_ribbon(rib, n_slices=20)

# 2. Build Hero Shell A (West Giant Upward-Folded Origami Wing & Crest)
build_hero_shell(
    "A", M.SHELL_A_PTS, n_slices=26,
    u_vals=(-1.0, -0.66, -0.33, 0.0, 0.33, 0.66, 1.0),
    thick_mid=1.12, thick_prow=0.46,
)

# 3. Build Center Rib B (Recessed Stepped Origami Eave)
build_hero_shell(
    "B", M.SHELL_B_PTS, n_slices=20,
    u_vals=(-1.0, -0.35, 0.0, 0.35, 1.0),
    thick_mid=0.84, thick_prow=0.42,
)

# 4. Build Hero Shell C (East Giant Skyward Butterfly V-Prow & Crest)
build_hero_shell(
    "C", M.SHELL_C_PTS, n_slices=26,
    u_vals=(-1.0, -0.66, -0.33, 0.0, 0.33, 0.66, 1.0),
    thick_mid=1.08, thick_prow=0.44,
)

# 5. Build Outer East Sweeping Silver Shell E1
build_hero_shell(
    "E1", M.SHELL_E1_PTS, n_slices=20,
    u_vals=(-1.0, -0.40, 0.0, 0.40, 1.0),
    thick_mid=0.82, thick_prow=0.40,
)

# NOTE: Isolated oval rooftop grass rims REMOVED in Round 2 (matched 02.jpg/40.jpg/51.jpg: longitudinal ribs & Sky Corridor planting instead!)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("WKSCanopyShells")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("WKSCanopyShells", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

# Crisp 22-degree EdgeSplit preserves smooth longitudinal curves while keeping razor-sharp origami V-creases!
split = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
split.split_angle = math.radians(22.0)
bpy.ops.object.modifier_apply(modifier=split.name)

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "wksCanopyShells",
    out_path,
    "Original Blender 5.2.6 sculpted Hong Kong West Kowloon Station wave canopy shells with metric UVs and razor-sharp upward-folded origami V-prows.",
    uv=True,
)
