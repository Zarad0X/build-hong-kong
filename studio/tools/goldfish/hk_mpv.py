"""blender -b --factory-startup --python-exit-code 1 -P studio/tools/goldfish/hk_mpv.py -- src/landmarks/goldfish/close/hk-mpv.js
Sculpted curved Hong Kong 7-seater executive MPV / van (4.92 m x 1.85 m x 1.86 m, RHD, nose -Z, wheels on y = 0).
Inspired by Toyota Alphard / Hyundai H-1 vans ubiquitous along Tung Choi Street (01.jpg, 02.jpg, 08.jpg, 09.jpg, 17.jpg):
smooth rounded fenders & arched wheel-well cutouts, bold multi-slat chrome grille, curved recessed transparent tinted
greenhouse glass revealing 3D 3-row interior seats/dashboard/steering wheel, contoured wing mirrors & 5-spoke alloys.
"""
from math import cos, sin, pi, sqrt
from pathlib import Path
import sys
import bpy
import bmesh
from mathutils import Vector, Matrix

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from export_mesh import write_meshes


def pt(x, y, z):
    return (x, -z, y)


def clamp(v, lo, hi):
    return lo if v < lo else (hi if v > hi else v)


def mix(a, b, t):
    return a + (b - a) * t


def smoothstep(e0, e1, x):
    t = clamp((x - e0) / (e1 - e0), 0.0, 1.0)
    return t * t * (3.0 - 2.0 * t)


def eval_curve(pts, x):
    if x <= pts[0][0]:
        return pts[0][1]
    if x >= pts[-1][0]:
        return pts[-1][1]
    i = 0
    while i < len(pts) - 2 and x > pts[i + 1][0]:
        i += 1
    x0, y0 = pts[i]
    x1, y1 = pts[i + 1]
    t = (x - x0) / max(1e-6, x1 - x0)
    def slope(a, b):
        if a < 0 or b >= len(pts):
            return (y1 - y0) / max(1e-6, x1 - x0)
        return (pts[b][1] - pts[a][1]) / max(1e-6, pts[b][0] - pts[a][0])
    m0 = slope(i - 1, i + 1)
    m1 = slope(i, i + 2)
    h = x1 - x0
    t2 = t * t
    t3 = t2 * t
    return ((2 * t3 - 3 * t2 + 1) * y0 + (t3 - 2 * t2 + t) * h * m0 +
            (-2 * t3 + 3 * t2) * y1 + (t3 - t2) * h * m1)


# HK 7-seater MPV dimensions (nose -2.44, tail +2.44, wheelbase 3.00 m)
L_HALF = 2.44
W_HALF = 0.92
Z_FRONT_AXLE = -1.48
Z_REAR_AXLE = 1.52
WHEEL_R = 0.33
ARCH_R = 0.385
ARCH_Y = 0.335

BELT_Y = [
    (-2.44, 0.72), (-2.34, 0.86), (-2.12, 0.96), (-1.78, 1.03), (-1.38, 1.06),
    (-0.70, 1.06), (0.00, 1.07), (0.85, 1.08), (1.58, 1.09), (2.15, 1.07),
    (2.36, 1.01), (2.44, 0.90),
]
SILL_Y = [
    (-2.44, 0.25), (-2.24, 0.22), (-1.88, 0.21), (-1.00, 0.21),
    (1.05, 0.21), (1.92, 0.23), (2.28, 0.25), (2.44, 0.29),
]
PLAN_W = [
    (-2.44, 0.68), (-2.32, 0.82), (-2.06, 0.90), (-1.58, 0.92),
    (-0.80, 0.915), (0.00, 0.915), (1.00, 0.918), (1.58, 0.92),
    (2.08, 0.895), (2.32, 0.82), (2.44, 0.70),
]
CROWN_Y = [
    (-2.44, 0.018), (-2.16, 0.045), (-1.65, 0.064), (-1.38, 0.058),
    (2.10, 0.038), (2.44, 0.016),
]

CAB_Z_F0, CAB_Z_F1 = -1.42, -0.66
CAB_Z_R0, CAB_Z_R1 = 2.02, 2.34
ROOF_Y_CURVE = [
    (-0.68, 1.785), (-0.25, 1.832), (0.45, 1.842), (1.35, 1.835), (2.06, 1.798),
]


def new_mesh_from_bm(bm, name, smooth_angle=52.0, add_uv=False, uv_fn=None):
    bmesh.ops.remove_doubles(bm, verts=list(bm.verts), dist=1e-4)
    bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))
    if add_uv:
        uv_layer = bm.loops.layers.uv.verify()
        for f in bm.faces:
            for loop in f.loops:
                vx, vy, vz = loop.vert.co
                tx, ty, tz = vx, vz, -vy
                loop[uv_layer].uv = uv_fn(tx, ty, tz) if uv_fn else ((tz + L_HALF) / (2 * L_HALF), clamp(ty / 1.85, 0.0, 1.0))
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    for p in mesh.polygons:
        p.use_smooth = True
    if smooth_angle is not None:
        obj = bpy.data.objects.new(name, mesh)
        bpy.context.collection.objects.link(obj)
        es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
        es.use_edge_angle = True
        es.split_angle = smooth_angle * pi / 180.0
        deps = bpy.context.evaluated_depsgraph_get()
        ev = obj.evaluated_get(deps)
        out = bpy.data.meshes.new_from_object(ev)
        bpy.data.objects.remove(obj, do_unlink=True)
        bpy.data.meshes.remove(mesh)
        return out
    return mesh


def add_loft(bm, rings, closed_u=False, closed_v=False, cap_start=False, cap_end=False):
    b_rings = [[bm.verts.new(pt(*p)) for p in r] for r in rings]
    n_u = len(b_rings[0])
    pairs = list(zip(b_rings, b_rings[1:])) + ([(b_rings[-1], b_rings[0])] if closed_v else [])
    for a, b in pairs:
        limit = n_u if closed_u else n_u - 1
        for i in range(limit):
            j = (i + 1) % n_u
            try:
                bm.faces.new([a[i], a[j], b[j], b[i]])
            except ValueError:
                pass
    if cap_start:
        try:
            bm.faces.new(b_rings[0][::-1])
        except ValueError:
            pass
    if cap_end:
        try:
            bm.faces.new(b_rings[-1])
        except ValueError:
            pass
    return b_rings


def add_box_bm(bm, cx, cy, cz, sx, sy, sz, rx=0.0, ry=0.0, rz=0.0):
    m = (Matrix.Translation(pt(cx, cy, cz)) @
         Matrix.Rotation(ry, 4, 'Z') @
         Matrix.Rotation(rx, 4, 'X') @
         Matrix.Rotation(-rz, 4, 'Y') @
         Matrix.Diagonal((sx, sz, sy, 1.0)))
    bmesh.ops.create_cube(bm, size=1.0, matrix=m)


def add_cyl_bm(bm, cx, cy, cz, r1, r2, length, axis='y', segs=14, rx=0.0, ry=0.0, rz=0.0):
    rot = Matrix.Identity(4)
    if axis == 'x':
        rot = Matrix.Rotation(pi / 2, 4, 'Y')
    elif axis == 'z':
        rot = Matrix.Rotation(pi / 2, 4, 'X')
    m = (Matrix.Translation(pt(cx, cy, cz)) @
         Matrix.Rotation(ry, 4, 'Z') @
         Matrix.Rotation(rx, 4, 'X') @
         Matrix.Rotation(-rz, 4, 'Y') @
         rot)
    bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=segs,
                          radius1=r1, radius2=r2, depth=length, matrix=m)


def add_strut(bm, p0, p1, r_u, r_v=None, segs=8):
    if r_v is None:
        r_v = r_u
    v0 = Vector(p0)
    v1 = Vector(p1)
    d = v1 - v0
    L = d.length
    if L < 1e-5:
        return
    t = d / L
    up = Vector((0, 1, 0)) if abs(t.y) < 0.92 else Vector((1, 0, 0))
    n1 = t.cross(up).normalized()
    n2 = t.cross(n1).normalized()
    r0, r1 = [], []
    for i in range(segs):
        a = 2.0 * pi * i / segs
        off = n1 * (cos(a) * r_u) + n2 * (sin(a) * r_v)
        r0.append(tuple(v0 + off))
        r1.append(tuple(v1 + off))
    add_loft(bm, [r0, r1], closed_u=True, cap_start=True, cap_end=True)


def build_mpv_body():
    """Smooth curved executive HK 7-seater MPV body shell with arched wheel cutouts, sculpted nose,
    swept A-pillars, D-pillars, rear roof spoiler & sleek side character lines."""
    bm = bmesh.new()

    z_list = [
        -2.44, -2.36, -2.24, -2.06, -1.90,
        -1.85, -1.78, -1.68, -1.56, -1.48, -1.40, -1.28, -1.18, -1.10,
        -0.88, -0.40, 0.10, 0.60, 1.04,
        1.14, 1.22, 1.32, 1.44, 1.52, 1.60, 1.72, 1.82, 1.90,
        2.06, 2.24, 2.36, 2.44,
    ]

    def arch_cut_y(z):
        for az in (Z_FRONT_AXLE, Z_REAR_AXLE):
            dz = abs(z - az)
            if dz < ARCH_R:
                return ARCH_Y + sqrt(max(0.0, ARCH_R * ARCH_R - dz * dz))
        return None

    V_T = [0.00, 0.10, 0.28, 0.50, 0.72, 0.88, 0.96, 1.00]
    V_OUT = [-0.080, -0.018, 0.010, 0.016, 0.005, -0.018, -0.040, -0.064]

    for side in (-1.0, 1.0):
        grid = []
        for z in z_list:
            y0 = eval_curve(SILL_Y, z)
            y1 = eval_curve(BELT_Y, z)
            w = eval_curve(PLAN_W, z)
            ac = arch_cut_y(z)
            flare = 0.0
            for az in (Z_FRONT_AXLE, Z_REAR_AXLE):
                d_arch = abs(z - az)
                if d_arch < ARCH_R + 0.17:
                    flare = max(flare, 0.020 * (1.0 - smoothstep(ARCH_R * 0.72, ARCH_R + 0.17, d_arch)))
            col = []
            for vf, vo in zip(V_T, V_OUT):
                base_y = mix(y0, y1, vf)
                if ac is not None and vf < 0.72:
                    t_rem = vf / 0.72
                    y = mix(ac, mix(y0, y1, 0.72), t_rem)
                    lip_in = -0.055 if vf == 0.0 else (0.008 if vf == 0.10 else 0.0)
                    x = side * (w + vo + flare * (1.0 - t_rem * 0.4) + lip_in)
                else:
                    y = base_y
                    x = side * (w + vo + flare * (1.0 - vf * 0.6))
                col.append(bm.verts.new(pt(x, y, z)))
            grid.append(col)
        for iz in range(len(grid) - 1):
            for iv in range(len(V_T) - 1):
                a, b = grid[iz][iv], grid[iz][iv + 1]
                c, d = grid[iz + 1][iv + 1], grid[iz + 1][iv]
                if side > 0:
                    bm.faces.new([a, d, c, b])
                else:
                    bm.faces.new([a, b, c, d])

        # Short aerodynamic sculpted hood (z <= -1.40)
        hood_zs = [z for z in z_list if z <= -1.40]
        h_grid = []
        for z in hood_zs:
            y1 = eval_curve(BELT_Y, z)
            cr = eval_curve(CROWN_Y, z)
            w_belt = eval_curve(PLAN_W, z) + V_OUT[-1]
            row = []
            for k in range(6):
                u = k / 5.0
                x = side * w_belt * u
                ridge = 0.008 * (1.0 - abs(u - 0.60) / 0.18) if (0.42 < u < 0.78 and -2.26 < z < -1.46) else 0.0
                y = y1 + cr * (1.0 - u ** 2.2) + ridge
                row.append(bm.verts.new(pt(x, y, z)))
            h_grid.append(row)
        for iz in range(len(h_grid) - 1):
            for iu in range(5):
                a, b = h_grid[iz][iu], h_grid[iz][iu + 1]
                c, d = h_grid[iz + 1][iu + 1], h_grid[iz + 1][iu]
                if side > 0:
                    bm.faces.new([a, d, c, b])
                else:
                    bm.faces.new([a, b, c, d])

        # Rear tailgate ledge under rear glass (z >= 2.24)
        tail_zs = [2.24, 2.36, 2.44]
        t_grid = []
        for z in tail_zs:
            y1 = eval_curve(BELT_Y, z)
            cr = eval_curve(CROWN_Y, z)
            w_belt = eval_curve(PLAN_W, z) + V_OUT[-1]
            row = []
            for k in range(6):
                u = k / 5.0
                row.append(bm.verts.new(pt(side * w_belt * u, y1 + cr * (1.0 - u ** 2.2), z)))
            t_grid.append(row)
        for iz in range(len(t_grid) - 1):
            for iu in range(5):
                a, b = t_grid[iz][iu], t_grid[iz][iu + 1]
                c, d = t_grid[iz + 1][iu + 1], t_grid[iz + 1][iu]
                if side > 0:
                    bm.faces.new([a, d, c, b])
                else:
                    bm.faces.new([a, b, c, d])

    # Curved front nose & rear tailgate lower body
    def build_end_cap(z_end, sign_z):
        y0 = eval_curve(SILL_Y, z_end)
        y1 = eval_curve(BELT_Y, z_end)
        w = eval_curve(PLAN_W, z_end)
        cr = eval_curve(CROWN_Y, z_end)
        cap_grid = []
        for vf, vo in zip(V_T, V_OUT):
            row = []
            y_side = mix(y0, y1, vf)
            w_row = w + vo
            for ix in range(9):
                u = -1.0 + 2.0 * ix / 8.0
                x = u * w_row
                bow = (0.078 if sign_z < 0 else 0.048) * (1.0 - u * u) * (0.45 + 0.55 * sin(vf * pi))
                tuck = -0.040 * (1.0 - smoothstep(0.0, 0.25, vf))
                y = y_side + cr * (1.0 - u * u) * (vf ** 2)
                z = z_end + sign_z * (bow + tuck)
                row.append(bm.verts.new(pt(x, y, z)))
            cap_grid.append(row)
        for iv in range(len(V_T) - 1):
            for ix in range(8):
                a, b = cap_grid[iv][ix], cap_grid[iv][ix + 1]
                c, d = cap_grid[iv + 1][ix + 1], cap_grid[iv + 1][ix]
                if sign_z < 0:
                    bm.faces.new([a, d, c, b])
                else:
                    bm.faces.new([a, b, c, d])

    build_end_cap(-2.44, -1.0)
    build_end_cap(2.44, 1.0)

    # Closed solid curved executive MPV roof + subtle rear roof spoiler lip (100% outward normals!)
    roof_zs = [-0.68, -0.35, 0.15, 0.75, 1.35, 1.85, 2.06, 2.22]
    r_top, r_bot = [], []
    for z in roof_zs:
        yc = eval_curve(ROOF_Y_CURVE, clamp(z, -0.68, 2.06)) - (0.015 if z > 2.06 else 0.0)
        rw = 0.745 - 0.040 * ((z - 0.65) / 1.55) ** 2
        row_t, row_b = [], []
        for ix in range(9):
            u = -1.0 + 2.0 * ix / 8.0
            x = u * rw
            y = yc + 0.050 * (1.0 - u * u)
            row_t.append(bm.verts.new(pt(x, y, z)))
            row_b.append(bm.verts.new(pt(x * 0.96, y - 0.044, z)))
        r_top.append(row_t)
        r_bot.append(row_b)
    for iz in range(len(r_top) - 1):
        for ix in range(8):
            bm.faces.new([r_top[iz][ix], r_top[iz + 1][ix], r_top[iz + 1][ix + 1], r_top[iz][ix + 1]])
            bm.faces.new([r_bot[iz][ix], r_bot[iz][ix + 1], r_bot[iz + 1][ix + 1], r_bot[iz + 1][ix]])
    for iz in range(len(r_top) - 1):
        bm.faces.new([r_top[iz][0], r_bot[iz][0], r_bot[iz + 1][0], r_top[iz + 1][0]])
        bm.faces.new([r_top[iz][8], r_top[iz + 1][8], r_bot[iz + 1][8], r_bot[iz][8]])
    for ix in range(8):
        bm.faces.new([r_top[0][ix], r_top[0][ix + 1], r_bot[0][ix + 1], r_bot[0][ix]])
        bm.faces.new([r_top[-1][ix], r_bot[-1][ix], r_bot[-1][ix + 1], r_top[-1][ix + 1]])

    for s in (-1.0, 1.0):
        # Sculpted swept A-pillar
        add_strut(bm, (s * 0.835, 1.055, CAB_Z_F0), (s * 0.72, 1.785, CAB_Z_F1), 0.042, 0.036, segs=8)
        # Rear corner D-pillars framing the tailgate glass
        d_rows = [
            [(s * 0.835, 1.04, 2.12), (s * 0.810, 1.02, 2.36), (s * 0.74, 1.02, 2.36), (s * 0.76, 1.04, 2.12)],
            [(s * 0.780, 1.42, 2.04), (s * 0.760, 1.42, 2.24), (s * 0.69, 1.42, 2.24), (s * 0.71, 1.42, 2.04)],
            [(s * 0.725, 1.80, 1.94), (s * 0.715, 1.795, 2.12), (s * 0.65, 1.795, 2.12), (s * 0.66, 1.80, 1.94)],
        ]
        add_loft(bm, d_rows, closed_u=True, cap_start=True, cap_end=True)
        # Aerodynamic rounded wing-mirror caps (body paint)
        m_cap = Matrix.Translation(pt(s * 0.99, 1.15, -0.96)) @ Matrix.Diagonal((0.105, 0.068, 0.072, 1.0))
        bmesh.ops.create_icosphere(bm, subdivisions=2, radius=1.0, matrix=m_cap)

    add_box_bm(bm, 0.0, 0.24, 0.0, 1.44, 0.06, 4.30)

    def body_uv(x, y, z):
        return (clamp((z + L_HALF) / (2.0 * L_HALF), 0.0, 1.0), clamp((y - 0.20) / 1.66, 0.0, 1.0))

    return new_mesh_from_bm(bm, "gfHkMpvBody", smooth_angle=48.0, add_uv=True, uv_fn=body_uv)


def build_mpv_glass():
    """Large smooth double-curved windshield, long wraparound side windows & rear tailgate glass."""
    bm = bmesh.new()

    # 1. Curved raked windshield
    ws_grid = []
    for iv in range(6):
        v = iv / 5.0
        z_base = mix(CAB_Z_F0 + 0.02, CAB_Z_F1 + 0.02, v)
        y_base = mix(1.06, 1.785, v)
        hw = mix(0.815, 0.705, v)
        row = []
        for ix in range(9):
            u = -1.0 + 2.0 * ix / 8.0
            x = u * hw
            bow_z = -0.075 * (1.0 - u * u) * (0.4 + 0.6 * sin(v * pi))
            bow_y = 0.034 * (1.0 - u * u) * v
            row.append(bm.verts.new(pt(x, y_base + bow_y, z_base + bow_z)))
        ws_grid.append(row)
    for iv in range(5):
        for ix in range(8):
            a, b = ws_grid[iv][ix], ws_grid[iv][ix + 1]
            c, d = ws_grid[iv + 1][ix + 1], ws_grid[iv + 1][ix]
            bm.faces.new([a, d, c, b])

    # 2. Rear tailgate glass
    rw_grid = []
    for iv in range(6):
        v = iv / 5.0
        z_base = mix(CAB_Z_R1 - 0.02, CAB_Z_R0 + 0.04, v)
        y_base = mix(1.04, 1.785, v)
        hw = mix(0.775, 0.695, v)
        row = []
        for ix in range(9):
            u = -1.0 + 2.0 * ix / 8.0
            x = u * hw
            bow_z = 0.046 * (1.0 - u * u) * (0.4 + 0.6 * sin(v * pi))
            bow_y = 0.026 * (1.0 - u * u) * v
            row.append(bm.verts.new(pt(x, y_base + bow_y, z_base + bow_z)))
        rw_grid.append(row)
    for iv in range(5):
        for ix in range(8):
            a, b = rw_grid[iv][ix], rw_grid[iv][ix + 1]
            c, d = rw_grid[iv + 1][ix + 1], rw_grid[iv + 1][ix]
            bm.faces.new([a, b, c, d])

    # 3. Long smooth side greenhouse glass (left & right!)
    for s in (-1.0, 1.0):
        sg = []
        for iv in range(5):
            v = iv / 4.0
            z0 = mix(CAB_Z_F0 + 0.06, CAB_Z_F1 + 0.04, v)
            z1 = mix(2.14, 1.96, v)
            row = []
            for iu in range(11):
                u = iu / 10.0
                z = mix(z0, z1, u)
                yb = eval_curve(BELT_Y, z) + 0.01
                yt = eval_curve(ROOF_Y_CURVE, clamp(z, -0.68, 2.06)) - 0.018
                y = mix(yb, yt, v)
                x_bot = eval_curve(PLAN_W, z) - 0.075
                x_top = 0.720
                x = s * (mix(x_bot, x_top, v) + 0.022 * sin(v * pi))
                row.append(bm.verts.new(pt(x, y, z)))
            sg.append(row)
        for iv in range(4):
            for iu in range(10):
                a, b = sg[iv][iu], sg[iv][iu + 1]
                c, d = sg[iv + 1][iu + 1], sg[iv + 1][iu]
                if s > 0:
                    bm.faces.new([a, b, c, d])
                else:
                    bm.faces.new([a, d, c, b])

    return new_mesh_from_bm(bm, "gfHkMpvGlass", smooth_angle=70.0)


def build_mpv_cabin():
    """3D dark 3-row executive MPV cabin visible through transparent curved glass."""
    bm = bmesh.new()
    add_box_bm(bm, 0.0, 0.42, 0.30, 1.48, 0.08, 3.15)
    # Tall MPV dashboard + instrument hood (+X RHD) + center console
    add_box_bm(bm, 0.0, 1.00, -1.08, 1.48, 0.28, 0.46)
    add_box_bm(bm, 0.42, 1.18, -1.10, 0.38, 0.12, 0.26)
    add_box_bm(bm, 0.0, 0.74, -0.45, 0.28, 0.34, 1.12)
    # RHD steering wheel
    sw_c = Vector((0.42, 1.14, -0.82))
    sw_n = Vector((0.0, 0.36, 0.933)).normalized()
    sw_u = Vector((1.0, 0.0, 0.0))
    sw_v = sw_n.cross(sw_u).normalized()
    rings = []
    for i in range(14):
        a = 2.0 * pi * i / 14
        center = sw_c + (sw_u * cos(a) + sw_v * sin(a)) * 0.175
        rad_dir = sw_u * cos(a) + sw_v * sin(a)
        rings.append([tuple(center + (rad_dir * cos(2 * pi * j / 6) + sw_n * sin(2 * pi * j / 6)) * 0.019) for j in range(6)])
    add_loft(bm, rings, closed_u=True, closed_v=True)
    add_strut(bm, (0.42, 1.02, -1.06), (0.42, 1.14, -0.82), 0.036, 0.036, segs=6)

    # 3 rows of executive seats with high backrests & headrests
    for row_z in (-0.36, 0.56, 1.44):
        for sx in (-0.42, 0.42):
            add_box_bm(bm, sx, 0.62, row_z, 0.50, 0.16, 0.50)
            add_box_bm(bm, sx, 1.02, row_z + 0.22, 0.48, 0.64, 0.14, rx=0.18)
            add_box_bm(bm, sx, 1.42, row_z + 0.28, 0.25, 0.20, 0.11, rx=0.12)
    add_box_bm(bm, 0.0, 1.62, -0.76, 0.24, 0.06, 0.035)
    return new_mesh_from_bm(bm, "gfHkMpvCabin", smooth_angle=55.0)


def build_mpv_trim_and_tires():
    """Blackout B/C pillars, mirror stalks, large Alphard-style dark grille recess, wipers,
    wheel-well liners, and 4 smooth rounded rubber tires."""
    bm = bmesh.new()
    for s in (-1.0, 1.0):
        # Iconic slanted Alphard B-pillar, C-pillar & sliding-door track recess
        add_strut(bm, (s * 0.855, 1.07, -0.10), (s * 0.745, 1.825, -0.18), 0.034, 0.056, segs=6)
        add_strut(bm, (s * 0.855, 1.08, 1.05), (s * 0.745, 1.825, 1.02), 0.028, 0.044, segs=6)
        add_strut(bm, (s * 0.84, 1.06, -0.96), (s * 0.965, 1.12, -0.96), 0.024, 0.028, segs=6)
        add_strut(bm, (s * 0.12 - 0.20, 1.07, -1.40), (s * 0.48 + 0.14, 1.11, -1.34), 0.012, 0.012, segs=5)
        # Sliding door side rail groove
        add_box_bm(bm, s * 0.916, 1.02, 1.56, 0.014, 0.026, 0.92)

    # Flush contoured curved Alphard-style front grille cavity + lower intakes + rear valence!
    V_T = [0.00, 0.10, 0.28, 0.50, 0.72, 0.88, 0.96, 1.00]
    V_OUT = [-0.080, -0.018, 0.010, 0.016, 0.005, -0.018, -0.040, -0.064]
    def add_curved_end_patch(bm_dst, z_end, sign_z, u0, u1, vf0, vf1, proud=0.012, thick=0.028, nu=7, nv=4):
        y0, y1 = eval_curve(SILL_Y, z_end), eval_curve(BELT_Y, z_end)
        w, cr = eval_curve(PLAN_W, z_end), eval_curve(CROWN_Y, z_end)
        def surf(u, vf, off):
            idx_v = 0
            while idx_v < len(V_T) - 2 and vf > V_T[idx_v + 1]:
                idx_v += 1
            tt = clamp((vf - V_T[idx_v]) / max(1e-6, V_T[idx_v + 1] - V_T[idx_v]), 0.0, 1.0)
            vo = mix(V_OUT[idx_v], V_OUT[idx_v + 1], tt)
            x = u * (w + vo)
            bow = (0.078 if sign_z < 0 else 0.048) * (1.0 - u * u) * (0.45 + 0.55 * sin(vf * pi))
            tuck = -0.040 * (1.0 - smoothstep(0.0, 0.25, vf))
            y = mix(y0, y1, vf) + cr * (1.0 - u * u) * (vf ** 2)
            z = z_end + sign_z * (bow + tuck + off)
            return (x, y, z)
        fg, bg = [], []
        for iv in range(nv):
            vf = mix(vf0, vf1, iv / (nv - 1))
            rf, rb = [], []
            for iu in range(nu):
                u = mix(u0, u1, iu / (nu - 1))
                rf.append(bm_dst.verts.new(pt(*surf(u, vf, proud))))
                rb.append(bm_dst.verts.new(pt(*surf(u, vf, proud - thick))))
            fg.append(rf)
            bg.append(rb)
        for iv in range(nv - 1):
            for iu in range(nu - 1):
                if sign_z < 0:
                    bm_dst.faces.new([fg[iv][iu], fg[iv + 1][iu], fg[iv + 1][iu + 1], fg[iv][iu + 1]])
                    bm_dst.faces.new([bg[iv][iu], bg[iv][iu + 1], bg[iv + 1][iu + 1], bg[iv + 1][iu]])
                else:
                    bm_dst.faces.new([fg[iv][iu], fg[iv][iu + 1], fg[iv + 1][iu + 1], fg[iv + 1][iu]])
                    bm_dst.faces.new([bg[iv][iu], bg[iv + 1][iu], bg[iv + 1][iu + 1], bg[iv][iu + 1]])
        for iv in range(nv - 1):
            bm_dst.faces.new([fg[iv][0], bg[iv][0], bg[iv + 1][0], fg[iv + 1][0]])
            bm_dst.faces.new([fg[iv][-1], fg[iv + 1][-1], bg[iv + 1][-1], bg[iv][-1]])
        for iu in range(nu - 1):
            bm_dst.faces.new([fg[0][iu], fg[0][iu + 1], bg[0][iu + 1], bg[0][iu]])
            bm_dst.faces.new([fg[-1][iu], bg[-1][iu], bg[-1][iu + 1], fg[-1][iu + 1]])

    add_curved_end_patch(bm, -2.44, -1.0, -0.54, 0.54, 0.14, 0.88, proud=0.012, thick=0.032)
    add_curved_end_patch(bm,  2.44,  1.0, -0.74, 0.74, 0.08, 0.26, proud=0.010, thick=0.028)

    # 4 Deep dark wheel wells + 4 sculpted rounded rubber tires
    for sx in (-1.0, 1.0):
        for az in (Z_FRONT_AXLE, Z_REAR_AXLE):
            add_cyl_bm(bm, sx * 0.68, ARCH_Y, az, ARCH_R - 0.01, ARCH_R - 0.01, 0.36, axis='x', segs=16)
            wx = sx * 0.785
            r_outer, r_rim, half_w = WHEEL_R, 0.215, 0.115
            prof = [
                (-half_w * 0.86, r_rim),
                (-half_w,        mix(r_rim, r_outer, 0.45)),
                (-half_w * 0.96, mix(r_rim, r_outer, 0.86)),
                (-half_w * 0.72, r_outer),
                ( 0.0,           r_outer + 0.004),
                ( half_w * 0.72, r_outer),
                ( half_w * 0.96, mix(r_rim, r_outer, 0.86)),
                ( half_w,        mix(r_rim, r_outer, 0.45)),
                ( half_w * 0.86, r_rim),
            ]
            t_rings = []
            for k in range(22):
                a = 2.0 * pi * k / 22
                ca, sa = cos(a), sin(a)
                t_rings.append([(wx + px, WHEEL_R + pr * sa, az + pr * ca) for px, pr in prof])
            add_loft(bm, t_rings, closed_u=True, closed_v=True)

    return new_mesh_from_bm(bm, "gfHkMpvTrim", smooth_angle=55.0)


def build_mpv_chrome_and_rims():
    """Bold iconic Hong Kong executive MPV multi-bar chrome grille, window trim, door handles & 5-spoke alloys."""
    bm = bmesh.new()

    # Iconic bold Alphard/MPV curved multi-slat chrome front grille conforming strictly to curved nose!
    def add_curved_bar(z_end, sign_z, u0, u1, vf, r_bar=0.010, proud=0.019):
        y0, y1 = eval_curve(SILL_Y, z_end), eval_curve(BELT_Y, z_end)
        w, cr = eval_curve(PLAN_W, z_end), eval_curve(CROWN_Y, z_end)
        pts = []
        for iu in range(9):
            u = mix(u0, u1, iu / 8.0)
            x = u * w
            bow = (0.078 if sign_z < 0 else 0.048) * (1.0 - u * u) * (0.45 + 0.55 * sin(vf * pi))
            tuck = -0.040 * (1.0 - smoothstep(0.0, 0.25, vf))
            y = mix(y0, y1, vf) + cr * (1.0 - u * u) * (vf ** 2)
            z = z_end + sign_z * (bow + tuck + proud)
            pts.append((x, y, z))
        for k in range(len(pts) - 1):
            add_strut(bm, pts[k], pts[k + 1], r_bar, r_bar, segs=6)

    for vf in (0.24, 0.36, 0.48, 0.60, 0.72, 0.84):
        uh = 0.40 + 0.12 * smoothstep(0.24, 0.84, vf)
        add_curved_bar(-2.44, -1.0, -uh, uh, vf, r_bar=0.009, proud=0.020)
    for s in (-1.0, 1.0):
        # Side chrome beltline molding & front/sliding chrome door handles
        add_strut(bm, (s * 0.865, 1.06, -1.36), (s * 0.865, 1.075, 2.08), 0.012, 0.016, segs=6)
        for hz in (-0.28, 0.02):
            add_box_bm(bm, s * 0.922, 0.92, hz, 0.024, 0.032, 0.15)
    add_cyl_bm(bm, 0.0, 0.61, -2.532, 0.052, 0.052, 0.020, axis='z', segs=12)
    add_curved_bar(2.44, 1.0, -0.58, 0.58, 0.82, r_bar=0.015, proud=0.014)

    # 4 Dished 5-Spoke Alloy Wheels
    for sx in (-1.0, 1.0):
        for az in (Z_FRONT_AXLE, Z_REAR_AXLE):
            wx = sx * 0.785
            face_x = wx + sx * 0.102
            add_cyl_bm(bm, wx + sx * 0.02, WHEEL_R, az, 0.205, 0.205, 0.06, axis='x', segs=18)
            lip_rings = []
            for k in range(20):
                a = 2.0 * pi * k / 20
                ca, sa = cos(a), sin(a)
                lip_rings.append([
                    (face_x - sx * 0.03, WHEEL_R + 0.222 * sa, az + 0.222 * ca),
                    (face_x + sx * 0.01, WHEEL_R + 0.220 * sa, az + 0.220 * ca),
                    (face_x + sx * 0.01, WHEEL_R + 0.194 * sa, az + 0.194 * ca),
                    (face_x - sx * 0.03, WHEEL_R + 0.192 * sa, az + 0.192 * ca),
                ])
            add_loft(bm, lip_rings, closed_u=True, closed_v=True)
            add_cyl_bm(bm, face_x - sx * 0.015, WHEEL_R, az, 0.052, 0.045, 0.044, axis='x', segs=12)
            for sp in range(5):
                ang = sp * 2.0 * pi / 5.0 + 0.15
                p0 = (face_x - sx * 0.025, WHEEL_R + 0.040 * sin(ang), az + 0.040 * cos(ang))
                p1 = (face_x + sx * 0.002, WHEEL_R + 0.202 * sin(ang), az + 0.202 * cos(ang))
                add_strut(bm, p0, p1, 0.022, 0.015, segs=6)

    return new_mesh_from_bm(bm, "gfHkMpvChrome", smooth_angle=45.0)


def build_mpv_lights():
    """Flush contoured curved wraparound front headlights, ruby LED taillights & amber indicators."""
    bm_h, bm_t, bm_a = bmesh.new(), bmesh.new(), bmesh.new()
    V_T = [0.00, 0.10, 0.28, 0.50, 0.72, 0.88, 0.96, 1.00]
    V_OUT = [-0.080, -0.018, 0.010, 0.016, 0.005, -0.018, -0.040, -0.064]

    def add_flush_lamp(bm_dst, z_end, sign_z, u0, u1, vf0, vf1, proud=0.014, thick=0.024):
        y0, y1 = eval_curve(SILL_Y, z_end), eval_curve(BELT_Y, z_end)
        w, cr = eval_curve(PLAN_W, z_end), eval_curve(CROWN_Y, z_end)
        def surf(u, vf, off):
            idx_v = 0
            while idx_v < len(V_T) - 2 and vf > V_T[idx_v + 1]:
                idx_v += 1
            tt = clamp((vf - V_T[idx_v]) / max(1e-6, V_T[idx_v + 1] - V_T[idx_v]), 0.0, 1.0)
            vo = mix(V_OUT[idx_v], V_OUT[idx_v + 1], tt)
            x = u * (w + vo)
            bow = (0.078 if sign_z < 0 else 0.048) * (1.0 - u * u) * (0.45 + 0.55 * sin(vf * pi))
            tuck = -0.040 * (1.0 - smoothstep(0.0, 0.25, vf))
            y = mix(y0, y1, vf) + cr * (1.0 - u * u) * (vf ** 2)
            z = z_end + sign_z * (bow + tuck + off)
            return (x, y, z)
        nu, nv = 6, 3
        fg, bg = [], []
        for iv in range(nv):
            vf = mix(vf0, vf1, iv / (nv - 1))
            rf, rb = [], []
            for iu in range(nu):
                u = mix(u0, u1, iu / (nu - 1))
                rf.append(bm_dst.verts.new(pt(*surf(u, vf, proud))))
                rb.append(bm_dst.verts.new(pt(*surf(u, vf, proud - thick))))
            fg.append(rf)
            bg.append(rb)
        for iv in range(nv - 1):
            for iu in range(nu - 1):
                if sign_z < 0:
                    bm_dst.faces.new([fg[iv][iu], fg[iv + 1][iu], fg[iv + 1][iu + 1], fg[iv][iu + 1]])
                    bm_dst.faces.new([bg[iv][iu], bg[iv][iu + 1], bg[iv + 1][iu + 1], bg[iv + 1][iu]])
                else:
                    bm_dst.faces.new([fg[iv][iu], fg[iv][iu + 1], fg[iv + 1][iu + 1], fg[iv + 1][iu]])
                    bm_dst.faces.new([bg[iv][iu], bg[iv + 1][iu], bg[iv + 1][iu + 1], bg[iv][iu + 1]])
        for iv in range(nv - 1):
            bm_dst.faces.new([fg[iv][0], bg[iv][0], bg[iv + 1][0], fg[iv + 1][0]])
            bm_dst.faces.new([fg[iv][-1], fg[iv + 1][-1], bg[iv + 1][-1], bg[iv][-1]])
        for iu in range(nu - 1):
            bm_dst.faces.new([fg[0][iu], fg[0][iu + 1], bg[0][iu + 1], bg[0][iu]])
            bm_dst.faces.new([fg[-1][iu], bg[-1][iu], bg[-1][iu + 1], fg[-1][iu + 1]])

    add_flush_lamp(bm_h, -2.44, -1.0,  0.56,  0.88, 0.62, 0.90, proud=0.014, thick=0.022)
    add_flush_lamp(bm_h, -2.44, -1.0, -0.88, -0.56, 0.62, 0.90, proud=0.014, thick=0.022)
    add_flush_lamp(bm_a, -2.44, -1.0,  0.89,  0.98, 0.64, 0.86, proud=0.012, thick=0.020)
    add_flush_lamp(bm_a, -2.44, -1.0, -0.98, -0.89, 0.64, 0.86, proud=0.012, thick=0.020)
    add_flush_lamp(bm_t,  2.44,  1.0,  0.58,  0.96, 0.60, 0.92, proud=0.014, thick=0.022)
    add_flush_lamp(bm_t,  2.44,  1.0, -0.96, -0.58, 0.60, 0.92, proud=0.014, thick=0.022)
    add_flush_lamp(bm_a,  2.44,  1.0,  0.82,  0.96, 0.54, 0.60, proud=0.013, thick=0.020)
    add_flush_lamp(bm_a,  2.44,  1.0, -0.96, -0.82, 0.54, 0.60, proud=0.013, thick=0.020)
    add_box_bm(bm_t, 0.0, 1.755, 2.20, 0.34, 0.030, 0.04)
    return (
        new_mesh_from_bm(bm_h, "gfHkMpvHead", smooth_angle=55.0),
        new_mesh_from_bm(bm_t, "gfHkMpvTail", smooth_angle=55.0),
        new_mesh_from_bm(bm_a, "gfHkMpvAmber", smooth_angle=55.0),
    )


bpy.ops.wm.read_factory_settings(use_empty=True)
body = build_mpv_body()
glass = build_mpv_glass()
cabin = build_mpv_cabin()
trim = build_mpv_trim_and_tires()
chrome = build_mpv_chrome_and_rims()
head, tail, amber = build_mpv_lights()

out_path = sys.argv[sys.argv.index("--") + 1]
write_meshes([
    (body,   "gfHkMpvBody",   True,  True),
    (glass,  "gfHkMpvGlass",  False, True),
    (cabin,  "gfHkMpvCabin",  False, True),
    (trim,   "gfHkMpvTrim",   False, True),
    (chrome, "gfHkMpvChrome", False, True),
    (head,   "gfHkMpvHead",   False, True),
    (tail,   "gfHkMpvTail",   False, True),
    (amber,  "gfHkMpvAmber",  False, True),
], out_path, "Goldfish Market sculpted Hong Kong 7-seater executive MPV. Generated from studio/tools/goldfish/hk_mpv.py", stable=True)
