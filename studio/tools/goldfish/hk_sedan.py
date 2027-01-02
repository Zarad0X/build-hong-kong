"""blender -b --factory-startup --python-exit-code 1 -P studio/tools/goldfish/hk_sedan.py -- src/landmarks/goldfish/close/hk-sedan.js
Sculpted curved modern Hong Kong 4-door executive sedan (4.68 m x 1.80 m x 1.44 m, RHD, nose -Z, wheels on y = 0).
Built with smooth arched wheel-well cutouts, true open window apertures with sculpted A/B/C pillars and domed roof,
curved recessed transparent glass, 3D RHD interior cabin (dashboard, steering wheel, seats & headrests), aerodynamic
wing mirrors, multi-bar chrome radiator grille, wraparound lights, and rounded tires with 5-spoke dished alloy rims.
"""
from math import cos, sin, pi, sqrt, hypot
from pathlib import Path
import sys
import bpy
import bmesh
from mathutils import Vector, Matrix

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from export_mesh import write_meshes


def pt(x, y, z):
    """Three.js (x, y, z) -> Blender Z-up (x, -z, y) matching export_mesh.py swap."""
    return (x, -z, y)


def clamp(v, lo, hi):
    return lo if v < lo else (hi if v > hi else v)


def mix(a, b, t):
    return a + (b - a) * t


def smoothstep(e0, e1, x):
    t = clamp((x - e0) / (e1 - e0), 0.0, 1.0)
    return t * t * (3.0 - 2.0 * t)


def eval_curve(pts, x):
    """Piecewise monotone-friendly Catmull/Hermite interpolation along ascending x."""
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


# Sedan longitudinal dimensions (nose at z = -2.34, tail at z = +2.34, front axle -1.42, rear axle +1.36)
L_HALF = 2.34
W_HALF = 0.895
Z_FRONT_AXLE = -1.42
Z_REAR_AXLE = 1.36
WHEEL_R = 0.315
ARCH_R = 0.365
ARCH_Y = 0.32

# Smooth sedan side-profile curves (ascending z from nose -2.34 to tail +2.34)
BELT_Y = [
    (-2.34, 0.56), (-2.24, 0.69), (-2.04, 0.77), (-1.70, 0.83), (-1.18, 0.88),
    (-0.65, 0.90), (0.00, 0.92), (0.82, 0.94), (1.42, 0.96), (1.92, 0.95),
    (2.22, 0.88), (2.34, 0.74),
]
SILL_Y = [
    (-2.34, 0.24), (-2.16, 0.21), (-1.82, 0.20), (-1.00, 0.20),
    (0.95, 0.20), (1.82, 0.22), (2.18, 0.24), (2.34, 0.28),
]
PLAN_W = [
    (-2.34, 0.62), (-2.22, 0.77), (-1.98, 0.86), (-1.52, 0.895),
    (-0.80, 0.888), (0.00, 0.888), (0.95, 0.892), (1.48, 0.895),
    (1.96, 0.86), (2.22, 0.76), (2.34, 0.62),
]
CROWN_Y = [
    (-2.34, 0.015), (-2.10, 0.045), (-1.50, 0.068), (-1.05, 0.065),
    (1.38, 0.055), (2.05, 0.042), (2.34, 0.016),
]

# Cabin greenhouse parameters (beltline y ~0.91 -> roof y ~1.43)
CAB_Z_F0, CAB_Z_F1 = -1.10, -0.44
CAB_Z_R0, CAB_Z_R1 = 0.78, 1.56
ROOF_Y_CURVE = [
    (-0.46, 1.375), (-0.15, 1.422), (0.25, 1.432), (0.60, 1.418), (0.82, 1.382),
]


def new_mesh_from_bm(bm, name, smooth_angle=52.0, add_uv=False, uv_fn=None):
    bmesh.ops.remove_doubles(bm, verts=list(bm.verts), dist=1e-4)
    bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))
    if add_uv:
        uv_layer = bm.loops.layers.uv.verify()
        for f in bm.faces:
            for loop in f.loops:
                vx, vy, vz = loop.vert.co
                # Convert Blender (x, -z, y) back to Three.js (x, y, z)
                tx, ty, tz = vx, vz, -vy
                loop[uv_layer].uv = uv_fn(tx, ty, tz) if uv_fn else ((tz + L_HALF) / (2 * L_HALF), clamp(ty / 1.5, 0.0, 1.0))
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
    n_v = len(b_rings)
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
    # Blender cone is along Blender Z (= Three.js +Y)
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


def build_sedan_body():
    """Silky-smooth curved executive sedan body shell with real arched wheel cutouts, hood/trunk deck,
    real sculpted A/B/C pillars & domed roof (open window apertures so tinted glass reveals 3D cabin!)."""
    bm = bmesh.new()

    # Longitudinal stations with dense sampling around both wheel arches, nose & tail
    z_list = [
        -2.34, -2.28, -2.18, -2.02, -1.84,
        -1.78, -1.72, -1.62, -1.50, -1.42, -1.34, -1.22, -1.12, -1.06,
        -0.96, -0.60, -0.15, 0.30, 0.72, 0.96,
        1.00, 1.06, 1.16, 1.28, 1.36, 1.44, 1.56, 1.66, 1.72,
        1.88, 2.08, 2.24, 2.34,
    ]

    # Build BOTH sides symmetrically: lower flank (sill -> shoulder -> beltline -> deck), skipping wheel arch triangles!
    def arch_cut_y(z):
        """Return height of circular wheel-arch opening at z, or None if outside arches."""
        for az in (Z_FRONT_AXLE, Z_REAR_AXLE):
            dz = abs(z - az)
            if dz < ARCH_R:
                return ARCH_Y + sqrt(max(0.0, ARCH_R * ARCH_R - dz * dz))
        return None

    # Cross-section profile from sill (v=0) to beltline (v=1):
    # v_fracs: 0.0=under-sill tuck, 0.14=sill, 0.38=lower door bulge, 0.68=waist crease, 0.88=upper shoulder, 1.0=beltline
    V_T = [0.00, 0.10, 0.28, 0.50, 0.72, 0.88, 0.96, 1.00]
    V_OUT = [-0.085, -0.022, 0.008, 0.015, 0.004, -0.026, -0.052, -0.082]

    for side in (-1.0, 1.0):
        grid = []
        for z in z_list:
            y0 = eval_curve(SILL_Y, z)
            y1 = eval_curve(BELT_Y, z)
            w = eval_curve(PLAN_W, z)
            ac = arch_cut_y(z)
            # Subtle flared fender lip right around wheel arches!
            flare = 0.0
            for az in (Z_FRONT_AXLE, Z_REAR_AXLE):
                d_arch = abs(z - az)
                if d_arch < ARCH_R + 0.16:
                    flare = max(flare, 0.018 * (1.0 - smoothstep(ARCH_R * 0.7, ARCH_R + 0.16, d_arch)))
            col = []
            for vf, vo in zip(V_T, V_OUT):
                # Lift lower vertices cleanly onto the circular wheel-arch rim!
                base_y = mix(y0, y1, vf)
                if ac is not None and vf < 0.74:
                    # Remap vf=0..0.74 cleanly from arch rim up to upper fender
                    t_rem = vf / 0.74
                    y = mix(ac, mix(y0, y1, 0.74), t_rem)
                    # Turn lowest vertex slightly inward to create crisp fender arch return lip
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

        # Hood, front deck, cabin belt rim & trunk top surface (from side beltline to x = 0 centerline)
        # Skip interior cabin opening (z between CAB_Z_F0 and CAB_Z_R1) where cabin sits!
        top_grid = []
        top_zs = [z for z in z_list if z <= -1.06]
        for z in top_zs:
            y1 = eval_curve(BELT_Y, z)
            cr = eval_curve(CROWN_Y, z)
            w_belt = eval_curve(PLAN_W, z) + V_OUT[-1]
            row = []
            for k in range(6):
                u = k / 5.0  # 0 at centerline -> 1 at beltline
                x = side * w_belt * u
                # Crisp subtle hood character line at u = 0.65
                ridge = 0.007 * (1.0 - abs(u - 0.62) / 0.18) if (0.44 < u < 0.80 and -2.18 < z < -1.16) else 0.0
                y = y1 + cr * (1.0 - u ** 2.2) + ridge
                row.append(bm.verts.new(pt(x, y, z)))
            top_grid.append(row)
        for iz in range(len(top_grid) - 1):
            for iu in range(5):
                a, b = top_grid[iz][iu], top_grid[iz][iu + 1]
                c, d = top_grid[iz + 1][iu + 1], top_grid[iz + 1][iu]
                if side > 0:
                    bm.faces.new([a, d, c, b])
                else:
                    bm.faces.new([a, b, c, d])

        # Rear trunk deck (z >= 1.56)
        trunk_zs = [1.56, 1.66, 1.72, 1.88, 2.08, 2.24, 2.34]
        tr_grid = []
        for z in trunk_zs:
            y1 = eval_curve(BELT_Y, z)
            cr = eval_curve(CROWN_Y, z)
            w_belt = eval_curve(PLAN_W, z) + V_OUT[-1]
            row = []
            for k in range(6):
                u = k / 5.0
                x = side * w_belt * u
                y = y1 + cr * (1.0 - u ** 2.2)
                row.append(bm.verts.new(pt(x, y, z)))
            tr_grid.append(row)
        for iz in range(len(tr_grid) - 1):
            for iu in range(5):
                a, b = tr_grid[iz][iu], tr_grid[iz][iu + 1]
                c, d = tr_grid[iz + 1][iu + 1], tr_grid[iz + 1][iu]
                if side > 0:
                    bm.faces.new([a, d, c, b])
                else:
                    bm.faces.new([a, b, c, d])

    # Curved front nose fascia (bowed bumper & upper grille surround at z = -2.34)
    def build_end_cap(z_end, sign_z):
        y0 = eval_curve(SILL_Y, z_end)
        y1 = eval_curve(BELT_Y, z_end)
        w = eval_curve(PLAN_W, z_end)
        cr = eval_curve(CROWN_Y, z_end)
        # 9 columns across X (-1..+1), 8 rows along V_T
        cap_grid = []
        for iv, (vf, vo) in enumerate(zip(V_T, V_OUT)):
            row = []
            y_side = mix(y0, y1, vf)
            w_row = w + vo
            for ix in range(9):
                u = -1.0 + 2.0 * ix / 8.0
                x = u * w_row
                # Bow center of bumper smoothly outward by 6.5 cm
                bow = 0.068 * (1.0 - u * u) * (0.45 + 0.55 * sin(vf * pi))
                # Lower bumper chin tucks slightly inward
                tuck = -0.045 * (1.0 - smoothstep(0.0, 0.28, vf))
                y = y_side + (cr * (1.0 - u * u) * (vf ** 2))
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

    build_end_cap(-2.34, -1.0)
    build_end_cap(2.34, 1.0)

    # Closed solid curved domed roof panel (top outer skin + underside headliner stitched all around -> 100% outward normals!)
    roof_zs = [-0.46, -0.30, -0.05, 0.22, 0.50, 0.68, 0.82]
    r_top, r_bot = [], []
    for z in roof_zs:
        yc = eval_curve(ROOF_Y_CURVE, z)
        rw = 0.655 - 0.042 * ((z - 0.16) / 0.68) ** 2
        row_t, row_b = [], []
        for ix in range(9):
            u = -1.0 + 2.0 * ix / 8.0
            x = u * rw
            y = yc + 0.056 * (1.0 - u * u)
            row_t.append(bm.verts.new(pt(x, y, z)))
            # Underside headliner recessed 3.8 cm down and tucked 1.8 cm inward
            row_b.append(bm.verts.new(pt(x * 0.96, y - 0.038, z)))
        r_top.append(row_t)
        r_bot.append(row_b)
    for iz in range(len(r_top) - 1):
        for ix in range(8):
            bm.faces.new([r_top[iz][ix], r_top[iz + 1][ix], r_top[iz + 1][ix + 1], r_top[iz][ix + 1]])
            bm.faces.new([r_bot[iz][ix], r_bot[iz][ix + 1], r_bot[iz + 1][ix + 1], r_bot[iz + 1][ix]])
    # Stitch all 4 perimeter edges of the roof shell cleanly
    for iz in range(len(r_top) - 1):
        bm.faces.new([r_top[iz][0], r_bot[iz][0], r_bot[iz + 1][0], r_top[iz + 1][0]])
        bm.faces.new([r_top[iz][8], r_top[iz + 1][8], r_bot[iz + 1][8], r_bot[iz][8]])
    for ix in range(8):
        bm.faces.new([r_top[0][ix], r_top[0][ix + 1], r_bot[0][ix + 1], r_bot[0][ix]])
        bm.faces.new([r_top[-1][ix], r_bot[-1][ix], r_bot[-1][ix + 1], r_top[-1][ix + 1]])

    # Real sculpted 3D A-pillars, C-pillars & lower beltline window sills (body-colored!)
    for s in (-1.0, 1.0):
        # Swept A-pillar (front windshield frame)
        add_strut(bm, (s * 0.785, 0.89, CAB_Z_F0), (s * 0.625, 1.375, CAB_Z_F1), 0.038, 0.034, segs=8)
        # Wide sculpted C-pillar (rear quarter sail panel)
        c_rows = [
            [(s * 0.785, 0.94, 1.18), (s * 0.765, 0.94, 1.56), (s * 0.70, 0.94, 1.56), (s * 0.72, 0.94, 1.18)],
            [(s * 0.715, 1.18, 0.96), (s * 0.700, 1.18, 1.24), (s * 0.64, 1.18, 1.24), (s * 0.65, 1.18, 0.96)],
            [(s * 0.630, 1.385, 0.66), (s * 0.618, 1.380, 0.84), (s * 0.56, 1.380, 0.84), (s * 0.57, 1.385, 0.66)],
        ]
        add_loft(bm, c_rows, closed_u=True, cap_start=True, cap_end=True)

        # Contoured aerodynamic wing-mirror outer caps (body-colored!)
        mx, my, mz = s * 0.945, 0.995, -0.78
        m_cap = Matrix.Translation(pt(mx, my, mz)) @ Matrix.Diagonal((0.095, 0.058, 0.062, 1.0))
        bmesh.ops.create_icosphere(bm, subdivisions=2, radius=1.0, matrix=m_cap)

    # Underbody dark-sealed belly pan (eliminates see-through gaps from low angles)
    add_box_bm(bm, 0.0, 0.23, 0.0, 1.34, 0.06, 4.10)

    def body_uv(x, y, z):
        # Clean side-projection U along Z (0..1) and V along Y (0..1) for crisp door shut-lines & grime!
        u = clamp((z + L_HALF) / (2.0 * L_HALF), 0.0, 1.0)
        v = clamp((y - 0.18) / 1.28, 0.0, 1.0)
        return (u, v)

    return new_mesh_from_bm(bm, "gfHkSedanBody", smooth_angle=48.0, add_uv=True, uv_fn=body_uv)


def build_sedan_glass():
    """Smooth double-curved windshield, side windows & rear window seated inside body pillars."""
    bm = bmesh.new()

    # 1. Curved raked front windshield (6x6 smooth grid bowed slightly forward!)
    ws_grid = []
    for iv in range(6):
        v = iv / 5.0
        z_base = mix(CAB_Z_F0 + 0.02, CAB_Z_F1 + 0.02, v)
        y_base = mix(0.91, 1.375, v)
        hw = mix(0.755, 0.605, v)
        row = []
        for ix in range(9):
            u = -1.0 + 2.0 * ix / 8.0
            x = u * hw
            bow_z = -0.068 * (1.0 - u * u) * (0.4 + 0.6 * sin(v * pi))
            bow_y = 0.032 * (1.0 - u * u) * v
            row.append(bm.verts.new(pt(x, y_base + bow_y, z_base + bow_z)))
        ws_grid.append(row)
    for iv in range(5):
        for ix in range(8):
            a, b = ws_grid[iv][ix], ws_grid[iv][ix + 1]
            c, d = ws_grid[iv + 1][ix + 1], ws_grid[iv + 1][ix]
            bm.faces.new([a, d, c, b])

    # 2. Curved raked rear window (6x6 smooth grid bowed slightly rearward!)
    rw_grid = []
    for iv in range(6):
        v = iv / 5.0
        z_base = mix(CAB_Z_R1 - 0.02, CAB_Z_R0 - 0.01, v)
        y_base = mix(0.96, 1.380, v)
        hw = mix(0.745, 0.600, v)
        row = []
        for ix in range(9):
            u = -1.0 + 2.0 * ix / 8.0
            x = u * hw
            bow_z = 0.055 * (1.0 - u * u) * (0.4 + 0.6 * sin(v * pi))
            bow_y = 0.030 * (1.0 - u * u) * v
            row.append(bm.verts.new(pt(x, y_base + bow_y, z_base + bow_z)))
        rw_grid.append(row)
    for iv in range(5):
        for ix in range(8):
            a, b = rw_grid[iv][ix], rw_grid[iv][ix + 1]
            c, d = rw_grid[iv + 1][ix + 1], rw_grid[iv + 1][ix]
            bm.faces.new([a, b, c, d])

    # 3. Smooth tumblehome side door & quarter glass (left & right!)
    for s in (-1.0, 1.0):
        sg = []
        for iv in range(5):
            v = iv / 4.0
            z0 = mix(CAB_Z_F0 + 0.05, CAB_Z_F1 + 0.04, v)
            z1 = mix(1.24, 0.72, v)
            row = []
            for iu in range(9):
                u = iu / 8.0
                z = mix(z0, z1, u)
                yb = eval_curve(BELT_Y, z) + 0.01
                yt = eval_curve(ROOF_Y_CURVE, clamp(z, -0.46, 0.82)) - 0.015
                y = mix(yb, yt, v)
                x_bot = eval_curve(PLAN_W, z) - 0.095
                x_top = 0.618
                # Curved outward tumblehome bow
                x = s * (mix(x_bot, x_top, v) + 0.024 * sin(v * pi))
                row.append(bm.verts.new(pt(x, y, z)))
            sg.append(row)
        for iv in range(4):
            for iu in range(8):
                a, b = sg[iv][iu], sg[iv][iu + 1]
                c, d = sg[iv + 1][iu + 1], sg[iv + 1][iu]
                if s > 0:
                    bm.faces.new([a, b, c, d])
                else:
                    bm.faces.new([a, d, c, b])

    return new_mesh_from_bm(bm, "gfHkSedanGlass", smooth_angle=70.0)


def build_sedan_cabin():
    """3D dark interior cabin clearly visible through transparent tinted glass:
    dashboard, RHD steering wheel (+X), console, front bucket seats & headrests, rear bench & headrests."""
    bm = bmesh.new()
    # Floor pan & dark inner cabin lower tub
    add_box_bm(bm, 0.0, 0.34, 0.14, 1.38, 0.08, 2.25)
    # Dashboard & raised RHD instrument binnacle (+X = right side!)
    add_box_bm(bm, 0.0, 0.84, -0.84, 1.38, 0.24, 0.42)
    add_box_bm(bm, 0.38, 0.99, -0.86, 0.36, 0.10, 0.24)
    # Center console armrest
    add_box_bm(bm, 0.0, 0.64, -0.18, 0.24, 0.28, 1.10)
    # RHD steering wheel (tilted torus ring + column at x = +0.38)
    sw_c = Vector((0.38, 0.95, -0.58))
    sw_n = Vector((0.0, 0.32, 0.947)).normalized()
    sw_u = Vector((1.0, 0.0, 0.0))
    sw_v = sw_n.cross(sw_u).normalized()
    rings = []
    for i in range(14):
        a = 2.0 * pi * i / 14
        center = sw_c + (sw_u * cos(a) + sw_v * sin(a)) * 0.165
        rad_dir = sw_u * cos(a) + sw_v * sin(a)
        ring = []
        for j in range(6):
            b = 2.0 * pi * j / 6
            ring.append(tuple(center + (rad_dir * cos(b) + sw_n * sin(b)) * 0.018))
        rings.append(ring)
    add_loft(bm, rings, closed_u=True, closed_v=True)
    add_strut(bm, (0.38, 0.86, -0.80), (0.38, 0.95, -0.58), 0.035, 0.035, segs=6)

    # Front bucket seats + tilted backrests + headrests (visible through windshield & side windows!)
    for sx in (-0.38, 0.38):
        add_box_bm(bm, sx, 0.50, -0.18, 0.48, 0.14, 0.48)
        add_box_bm(bm, sx, 0.84, 0.04, 0.46, 0.56, 0.13, rx=0.22)
        add_box_bm(bm, sx, 1.19, 0.11, 0.24, 0.18, 0.11, rx=0.14)
    # Rear 3-across bench seat, backrest, 3 headrests & parcel shelf
    add_box_bm(bm, 0.0, 0.52, 0.66, 1.32, 0.16, 0.48)
    add_box_bm(bm, 0.0, 0.86, 0.92, 1.30, 0.54, 0.14, rx=0.24)
    for sx in (-0.42, 0.0, 0.42):
        add_box_bm(bm, sx, 1.18, 0.99, 0.22, 0.15, 0.10, rx=0.15)
    add_box_bm(bm, 0.0, 0.95, 1.24, 1.36, 0.06, 0.42)
    # Interior rear-view mirror hanging from top windshield center
    add_box_bm(bm, 0.0, 1.26, -0.52, 0.22, 0.055, 0.035)

    return new_mesh_from_bm(bm, "gfHkSedanCabin", smooth_angle=55.0)


def build_sedan_trim_and_tires():
    """Dark rubber/matte-black trim: B-pillars, mirror stalks, front grille recess, lower air dam,
    rear diffuser, wipers, recessed arched wheel-well tubs, AND 4 sculpted rounded rubber tires!"""
    bm = bmesh.new()

    # Blackout B-pillars & rear quarter vertical divider bars + wing mirror stalks
    for s in (-1.0, 1.0):
        add_strut(bm, (s * 0.78, 0.92, 0.10), (s * 0.635, 1.41, 0.10), 0.032, 0.048, segs=6)
        add_strut(bm, (s * 0.77, 0.94, 0.94), (s * 0.635, 1.39, 0.70), 0.020, 0.022, segs=6)
        # Wing mirror stalk & black lower housing
        add_strut(bm, (s * 0.79, 0.925, -0.78), (s * 0.92, 0.975, -0.78), 0.022, 0.026, segs=6)
        # Windshield wipers resting at base of front glass
        add_strut(bm, (s * 0.10 - 0.18, 0.915, -1.08), (s * 0.44 + 0.12, 0.955, -1.03), 0.011, 0.011, segs=5)

    # Flush contoured curved front grille cavity + lower air dam + rear valence (conforms strictly to curved nose!)
    def add_curved_end_patch(bm_dst, z_end, sign_z, u0, u1, vf0, vf1, proud=0.012, thick=0.022, nu=7, nv=3):
        y0, y1 = eval_curve(SILL_Y, z_end), eval_curve(BELT_Y, z_end)
        w = eval_curve(PLAN_W, z_end)
        cr = eval_curve(CROWN_Y, z_end)
        def surf(u, vf, off):
            # Interpolate V_OUT linearly for vf
            idx_v = 0
            V_T = [0.00, 0.10, 0.28, 0.50, 0.72, 0.88, 0.96, 1.00]
            V_OUT = [-0.085, -0.022, 0.008, 0.015, 0.004, -0.026, -0.052, -0.082]
            while idx_v < len(V_T) - 2 and vf > V_T[idx_v + 1]:
                idx_v += 1
            tt = clamp((vf - V_T[idx_v]) / max(1e-6, V_T[idx_v + 1] - V_T[idx_v]), 0.0, 1.0)
            vo = mix(V_OUT[idx_v], V_OUT[idx_v + 1], tt)
            x = u * (w + vo)
            bow = 0.068 * (1.0 - u * u) * (0.45 + 0.55 * sin(vf * pi))
            tuck = -0.045 * (1.0 - smoothstep(0.0, 0.28, vf))
            y = mix(y0, y1, vf) + cr * (1.0 - u * u) * (vf ** 2)
            z = z_end + sign_z * (bow + tuck + off)
            return (x, y, z)
        front_g, back_g = [], []
        for iv in range(nv):
            vf = mix(vf0, vf1, iv / max(1, nv - 1))
            rf, rb = [], []
            for iu in range(nu):
                u = mix(u0, u1, iu / max(1, nu - 1))
                rf.append(bm_dst.verts.new(pt(*surf(u, vf, proud))))
                rb.append(bm_dst.verts.new(pt(*surf(u, vf, proud - thick))))
            front_g.append(rf)
            back_g.append(rb)
        for iv in range(nv - 1):
            for iu in range(nu - 1):
                if sign_z < 0:
                    bm_dst.faces.new([front_g[iv][iu], front_g[iv + 1][iu], front_g[iv + 1][iu + 1], front_g[iv][iu + 1]])
                    bm_dst.faces.new([back_g[iv][iu], back_g[iv][iu + 1], back_g[iv + 1][iu + 1], back_g[iv + 1][iu]])
                else:
                    bm_dst.faces.new([front_g[iv][iu], front_g[iv][iu + 1], front_g[iv + 1][iu + 1], front_g[iv + 1][iu]])
                    bm_dst.faces.new([back_g[iv][iu], back_g[iv + 1][iu], back_g[iv + 1][iu + 1], back_g[iv][iu + 1]])
        for iv in range(nv - 1):
            bm_dst.faces.new([front_g[iv][0], back_g[iv][0], back_g[iv + 1][0], front_g[iv + 1][0]])
            bm_dst.faces.new([front_g[iv][-1], front_g[iv + 1][-1], back_g[iv + 1][-1], back_g[iv][-1]])
        for iu in range(nu - 1):
            bm_dst.faces.new([front_g[0][iu], front_g[0][iu + 1], back_g[0][iu + 1], back_g[0][iu]])
            bm_dst.faces.new([front_g[-1][iu], back_g[-1][iu], back_g[-1][iu + 1], front_g[-1][iu + 1]])

    add_curved_end_patch(bm, -2.34, -1.0, -0.48, 0.48, 0.42, 0.84, proud=0.012, thick=0.032)
    add_curved_end_patch(bm, -2.34, -1.0, -0.68, 0.68, 0.14, 0.34, proud=0.010, thick=0.030)
    add_curved_end_patch(bm,  2.34,  1.0, -0.70, 0.70, 0.08, 0.28, proud=0.010, thick=0.030)

    # 4 Deep dark cylindrical wheel-well tubs + 4 smooth rounded rubber tires (torus profile!)
    for sx in (-1.0, 1.0):
        for az in (Z_FRONT_AXLE, Z_REAR_AXLE):
            # Dark recessed wheel-arch liner tub behind wheel
            add_cyl_bm(bm, sx * 0.66, ARCH_Y, az, ARCH_R - 0.01, ARCH_R - 0.01, 0.34, axis='x', segs=16)
            # Sculpted rounded rubber tire at x = sx * 0.765, y = WHEEL_R (touching road y = 0!)
            wx = sx * 0.765
            r_outer = WHEEL_R
            r_rim = 0.205
            half_w = 0.108
            # 10-point cross-section profile around tire (tread + rounded shoulders + sidewalls!)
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

    return new_mesh_from_bm(bm, "gfHkSedanTrim", smooth_angle=55.0)


def build_sedan_chrome_and_rims():
    """Chrome radiator grille slats & surround, window beltline molding, 4 sculpted door handles,
    rear trunk chrome bar, and 4 sculpted 3D dished 5-spoke metallic alloy rims."""
    bm = bmesh.new()

    # Flush curved multi-bar chrome front radiator grille (conforms cleanly to curved nose!)
    def add_curved_bar(z_end, sign_z, u0, u1, vf, half_v=0.018, proud=0.020):
        y0, y1 = eval_curve(SILL_Y, z_end), eval_curve(BELT_Y, z_end)
        w, cr = eval_curve(PLAN_W, z_end), eval_curve(CROWN_Y, z_end)
        pts = []
        for iu in range(9):
            u = mix(u0, u1, iu / 8.0)
            x = u * w
            bow = 0.068 * (1.0 - u * u) * (0.45 + 0.55 * sin(vf * pi))
            tuck = -0.045 * (1.0 - smoothstep(0.0, 0.28, vf))
            y = mix(y0, y1, vf) + cr * (1.0 - u * u) * (vf ** 2)
            z = z_end + sign_z * (bow + tuck + proud)
            pts.append((x, y, z))
        for k in range(len(pts) - 1):
            add_strut(bm, pts[k], pts[k + 1], half_v * 0.55, half_v * 0.55, segs=6)

    for vf in (0.45, 0.54, 0.63, 0.72, 0.81):
        add_curved_bar(-2.34, -1.0, -0.45, 0.45, vf, half_v=0.014, proud=0.018)
    add_cyl_bm(bm, 0.0, 0.46, -2.420, 0.048, 0.048, 0.018, axis='z', segs=12)

    # Chrome beltline strip & 4 door handles + flush rear trunk chrome trim bar
    for s in (-1.0, 1.0):
        add_strut(bm, (s * 0.825, 0.905, -1.04), (s * 0.835, 0.955, 1.44), 0.010, 0.014, segs=6)
        for hz in (-0.18, 0.64):
            add_box_bm(bm, s * 0.896, 0.805, hz, 0.024, 0.030, 0.145)
    add_curved_bar(2.34, 1.0, -0.52, 0.52, 0.72, half_v=0.018, proud=0.014)

    # 4 3D Dished 5-Spoke Alloy Wheels (outer rim lip + deep hub + 5 sculpted tapered spokes + brake disc!)
    for sx in (-1.0, 1.0):
        for az in (Z_FRONT_AXLE, Z_REAR_AXLE):
            wx = sx * 0.765
            face_x = wx + sx * 0.095
            # Inner brake disc & recessed barrel
            add_cyl_bm(bm, wx + sx * 0.02, WHEEL_R, az, 0.195, 0.195, 0.06, axis='x', segs=18)
            # Outer machined alloy rim lip ring
            lip_rings = []
            for k in range(20):
                a = 2.0 * pi * k / 20
                ca, sa = cos(a), sin(a)
                lip_rings.append([
                    (face_x - sx * 0.03, WHEEL_R + 0.212 * sa, az + 0.212 * ca),
                    (face_x + sx * 0.01, WHEEL_R + 0.210 * sa, az + 0.210 * ca),
                    (face_x + sx * 0.01, WHEEL_R + 0.186 * sa, az + 0.186 * ca),
                    (face_x - sx * 0.03, WHEEL_R + 0.184 * sa, az + 0.184 * ca),
                ])
            add_loft(bm, lip_rings, closed_u=True, closed_v=True)
            # Center lug hub cap
            add_cyl_bm(bm, face_x - sx * 0.015, WHEEL_R, az, 0.048, 0.042, 0.042, axis='x', segs=12)
            # 5 sculpted dished alloy spokes fanning from recessed hub to outer rim!
            for sp in range(5):
                ang = sp * 2.0 * pi / 5.0 + 0.18
                p0 = (face_x - sx * 0.025, WHEEL_R + 0.038 * sin(ang), az + 0.038 * cos(ang))
                p1 = (face_x + sx * 0.002, WHEEL_R + 0.194 * sin(ang), az + 0.194 * cos(ang))
                add_strut(bm, p0, p1, 0.020, 0.014, segs=6)

    return new_mesh_from_bm(bm, "gfHkSedanChrome", smooth_angle=45.0)


def build_sedan_lights():
    """Flush contoured curved wraparound front headlights, ruby LED taillights & sleek corner amber lamps
    conforming tightly to the curved nose & tail skin (ZERO protruding brick blocks!)."""
    bm_h, bm_t, bm_a = bmesh.new(), bmesh.new(), bmesh.new()
    V_T = [0.00, 0.10, 0.28, 0.50, 0.72, 0.88, 0.96, 1.00]
    V_OUT = [-0.085, -0.022, 0.008, 0.015, 0.004, -0.026, -0.052, -0.082]

    def add_flush_lamp(bm_dst, z_end, sign_z, u0, u1, vf0, vf1, proud=0.013, thick=0.022):
        y0, y1 = eval_curve(SILL_Y, z_end), eval_curve(BELT_Y, z_end)
        w, cr = eval_curve(PLAN_W, z_end), eval_curve(CROWN_Y, z_end)
        def surf(u, vf, off):
            idx_v = 0
            while idx_v < len(V_T) - 2 and vf > V_T[idx_v + 1]:
                idx_v += 1
            tt = clamp((vf - V_T[idx_v]) / max(1e-6, V_T[idx_v + 1] - V_T[idx_v]), 0.0, 1.0)
            vo = mix(V_OUT[idx_v], V_OUT[idx_v + 1], tt)
            x = u * (w + vo)
            bow = 0.068 * (1.0 - u * u) * (0.45 + 0.55 * sin(vf * pi))
            tuck = -0.045 * (1.0 - smoothstep(0.0, 0.28, vf))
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

    for s in (-1.0, 1.0):
        # Sleek flush contoured front headlight lenses + subtle amber corner indicator strip
        u_in, u_mid, u_out = sorted([s * 0.50, s * 0.86, s * 0.96])
        if s > 0:
            add_flush_lamp(bm_h, -2.34, -1.0, 0.50, 0.86, 0.54, 0.86, proud=0.014, thick=0.022)
            add_flush_lamp(bm_a, -2.34, -1.0, 0.87, 0.97, 0.56, 0.82, proud=0.012, thick=0.020)
            add_flush_lamp(bm_t,  2.34,  1.0, 0.52, 0.95, 0.58, 0.86, proud=0.014, thick=0.022)
            add_flush_lamp(bm_a,  2.34,  1.0, 0.82, 0.95, 0.52, 0.58, proud=0.013, thick=0.020)
        else:
            add_flush_lamp(bm_h, -2.34, -1.0, -0.86, -0.50, 0.54, 0.86, proud=0.014, thick=0.022)
            add_flush_lamp(bm_a, -2.34, -1.0, -0.97, -0.87, 0.56, 0.82, proud=0.012, thick=0.020)
            add_flush_lamp(bm_t,  2.34,  1.0, -0.95, -0.52, 0.58, 0.86, proud=0.014, thick=0.022)
            add_flush_lamp(bm_a,  2.34,  1.0, -0.95, -0.82, 0.52, 0.58, proud=0.013, thick=0.020)
    # High-mount 3rd brake light inside rear window base
    add_box_bm(bm_t, 0.0, 1.00, 1.48, 0.28, 0.028, 0.036)
    return (
        new_mesh_from_bm(bm_h, "gfHkSedanHead", smooth_angle=55.0),
        new_mesh_from_bm(bm_t, "gfHkSedanTail", smooth_angle=55.0),
        new_mesh_from_bm(bm_a, "gfHkSedanAmber", smooth_angle=55.0),
    )


bpy.ops.wm.read_factory_settings(use_empty=True)
body = build_sedan_body()
glass = build_sedan_glass()
cabin = build_sedan_cabin()
trim = build_sedan_trim_and_tires()
chrome = build_sedan_chrome_and_rims()
head, tail, amber = build_sedan_lights()

out_path = sys.argv[sys.argv.index("--") + 1]
write_meshes([
    (body,   "gfHkSedanBody",   True,  True),
    (glass,  "gfHkSedanGlass",  False, True),
    (cabin,  "gfHkSedanCabin",  False, True),
    (trim,   "gfHkSedanTrim",   False, True),
    (chrome, "gfHkSedanChrome", False, True),
    (head,   "gfHkSedanHead",   False, True),
    (tail,   "gfHkSedanTail",   False, True),
    (amber,  "gfHkSedanAmber",  False, True),
], out_path, "Goldfish Market sculpted Hong Kong executive sedan. Generated from studio/tools/goldfish/hk_sedan.py", stable=True)
