"""Blender -b --factory-startup -P studio/tools/hk-bus.py -- src/shared/props
Original rebuild of a Hong Kong Alexander Dennis Enviro500 MMC double-decker (12.8 m) as
reusable meshes for src/shared/props/bus.js: the body shell with its wheel arches, the
curved windscreens, lamps, mirrors, wipers, bumpers, engine grille, wheels, seats and
seated passengers. Shape constants live in studio/tools/hk_bus_shape.py. Metres, +X front,
+Y nearside (kerb), +Z up; the exporter turns this into three.js +X front, -Z nearside, +Y up.
Writes bus-shell.js, bus-parts.js and bus-gear.js (close model only) into the folder given
after "--", and a copy of src/shared/props/bus.js with the distant model's shell replaced
between its "<blender map shell>" markers, so the map tier needs no mesh file.
"""
import bpy, bmesh, sys
from math import pi, cos, sin, sqrt, atan2
from pathlib import Path
from mathutils import Vector, Matrix
sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
from export_mesh import write_meshes, mesh_js
import hk_bus_shape as S

bpy.ops.wm.read_factory_settings(use_empty=True)
OUT = Path(sys.argv[sys.argv.index("--") + 1])


def link(mesh, name):
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    return obj


def apply_all(obj):
    bpy.context.view_layer.objects.active = obj
    for o in bpy.context.selected_objects:
        o.select_set(False)
    obj.select_set(True)
    for m in list(obj.modifiers):
        bpy.ops.object.modifier_apply(modifier=m.name)


def edges_of(bm, verts):
    """The edges touching `verts`, in a fixed order (a set would make the rebuild vary)."""
    bm.edges.index_update()
    return sorted({e for v in verts for e in v.link_edges}, key=lambda e: e.index)


def sphere(bm, u_segments, v_segments, radius, matrix):
    """A UV sphere built vertex by vertex (bmesh's own merges its poles in a varying order)."""
    rings = []
    for j in range(1, v_segments):
        a = pi * j / v_segments
        rings.append([bm.verts.new(matrix @ Vector((radius * sin(a) * cos(2 * pi * i / u_segments),
                                                    radius * sin(a) * sin(2 * pi * i / u_segments),
                                                    radius * cos(a)))) for i in range(u_segments)])
    top = bm.verts.new(matrix @ Vector((0, 0, radius)))
    bottom = bm.verts.new(matrix @ Vector((0, 0, -radius)))
    n = u_segments
    faces = []
    for i in range(n):
        faces.append(bm.faces.new((top, rings[0][i], rings[0][(i + 1) % n])))
        faces.append(bm.faces.new((bottom, rings[-1][(i + 1) % n], rings[-1][i])))
    for ra, rb in zip(rings, rings[1:]):
        for i in range(n):
            faces.append(bm.faces.new((ra[i], rb[i], rb[(i + 1) % n], ra[(i + 1) % n])))
    bmesh.ops.recalc_face_normals(bm, faces=faces)


def from_bm(bm, name):
    # Triangulate here with a fixed rule: left to Blender, near-planar quads may split either way.
    bmesh.ops.triangulate(bm, faces=bm.faces, quad_method='FIXED', ngon_method='EAR_CLIP')
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    return mesh


def smooth(mesh, angle=40):
    """Smooth shading with hard edges above `angle` degrees."""
    for p in mesh.polygons:
        p.use_smooth = True
    mesh.set_sharp_from_angle(angle=angle * pi / 180)


# ---------------------------------------------------------------- body shell
def ring(z, n_side, n_corner_f, n_front, n_corner_r, n_rear):
    """The closed plan loop at height z: rear centre -> nearside -> front centre ->
    offside -> back to rear centre (not repeated)."""
    w = S.half_width(z)
    rcf, rcr = S.radii(z)
    xf, xr = S.front_x(z), S.rear_x(z)
    half = []
    for i in range(n_rear):
        half.append((xr, (w - rcr) * i / n_rear))
    for i in range(n_corner_r):
        a = pi / 2 * (1 - i / n_corner_r)            # pi/2 on the rear face, 0 on the side
        half.append((xr + rcr - rcr * sin(a), w - rcr + rcr * cos(a)))
    s0, s1 = xr + rcr, xf - rcf
    for i in range(n_side):
        half.append((s0 + (s1 - s0) * i / n_side, w))
    for i in range(n_corner_f):
        a = pi / 2 * i / n_corner_f
        half.append((s1 + rcf * sin(a), w - rcf + rcf * cos(a)))
    for i in range(n_front):
        half.append((xf, (w - rcf) * (1 - i / n_front)))
    # half runs rear centre .. just before front centre; add the front centre, then mirror.
    loop = half + [(xf, 0.0)]
    loop += [(x, -y) for x, y in reversed(half[1:])]
    return loop


def shell_levels(fine):
    if not fine:
        return [S.BOTTOM, 0.42, 0.62, 0.95, 1.00, 2.22, 2.95, 3.6, 3.98, 4.22, 4.36, 4.40]
    zs = [S.BOTTOM, 0.30, 0.33, 0.36, 0.40, 0.44, 0.48, 0.52, 0.56, 0.62, 0.80, 0.95, 0.975, 1.00]
    zs += [1.0 + 0.2 * i for i in range(1, 7)] + [2.22, 2.40, 2.55, 2.75, 2.95]
    zs += [3.15, 3.40, 3.65, 3.90, 3.98, 4.02]
    for i in range(1, 11):                          # the roof rounding
        a = pi / 2 * i / 10
        zs.append(4.02 + (S.H - 4.02) * sin(a))
    return sorted(set(round(z, 4) for z in zs))


def body_shell(fine=True):
    zs = shell_levels(fine)
    counts = (40, 9, 6, 9, 5) if fine else (6, 3, 2, 2, 2)
    bm = bmesh.new()
    rows = []
    for z in zs:
        rows.append([bm.verts.new((x, y, z)) for x, y in ring(z, *counts)])
    n = len(rows[0])
    for a, b in zip(rows, rows[1:]):
        for i in range(n):
            j = (i + 1) % n
            bm.faces.new((a[i], a[j], b[j], b[i]))
    # Flat roof and underside caps.
    bm.faces.new(list(reversed(rows[0])))
    bm.faces.new(rows[-1])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = from_bm(bm, "shell")
    obj = link(mesh, "shell")
    if fine:
        # Wheel arches: cylinders across the body, so the cut also gives the arch housing.
        for x in S.AXLES:
            bpy.ops.mesh.primitive_cylinder_add(vertices=40, radius=S.ARCH_R, depth=3.2,
                                                location=(x, 0, S.WHEEL_R), rotation=(pi / 2, 0, 0))
            cutter = bpy.context.active_object
            cutter.display_type = 'WIRE'
            mod = obj.modifiers.new("arch", 'BOOLEAN')
            mod.operation = 'DIFFERENCE'
            mod.solver = 'EXACT'
            mod.object = cutter
            apply_all(obj)
            bpy.data.objects.remove(cutter)
    bm = bmesh.new()
    bm.from_mesh(obj.data)
    bmesh.ops.triangulate(bm, faces=[f for f in bm.faces if len(f.verts) > 4])
    bm.to_mesh(obj.data)
    bm.free()
    shell_uv(obj.data)
    if fine:
        # Planar areas of the sides need no more than their outline. Faces only merge where
        # their texture is continuous, so the two halves stay apart at the centre line.
        bm = bmesh.new()
        bm.from_mesh(obj.data)
        bmesh.ops.dissolve_limit(bm, angle_limit=0.4 * pi / 180, verts=bm.verts, edges=bm.edges,
                                 delimit={'NORMAL', 'UV'})
        bmesh.ops.triangulate(bm, faces=bm.faces)
        bm.to_mesh(obj.data)
        bm.free()
    smooth(obj.data, 50)
    return obj.data


# The body atlas (src/shared/props/bus.js paints it): two unrolled strips, nearside on top,
# offside below, then the roof, then a dark corner for the underside and arch housings.
STRIP_M = 15.6            # SHARED metres of unrolled body across the atlas
V_NEAR, V_OFF, V_ROOF = (0.0, 0.39), (0.4, 0.79), (0.8, 0.98)   # SHARED atlas rows (from v=0), with gutters
DARK = (0.995, 0.99)


def shell_uv(mesh):
    while mesh.uv_layers:                       # the boolean cutters bring their own
        mesh.uv_layers.remove(mesh.uv_layers[0])
    layer = mesh.uv_layers.new(name="atlas")
    mesh.uv_layers.active = layer
    uv = layer.data
    for p in mesh.polygons:
        c = p.center
        n = p.normal
        in_arch = any((Vector((c.x - x, 0, c.z - S.WHEEL_R)).length < S.ARCH_R + 0.01) for x in S.AXLES) and abs(c.y) < 1.27 - 0.001 and c.z < 1.2
        for li in p.loop_indices:
            v = mesh.vertices[mesh.loops[li].vertex_index].co
            if n.z < -0.9 or in_arch:
                uv[li].uv = DARK
            elif n.z > 0.97 and v.z > S.H - 0.001:
                u = (v.x + S.L / 2) / S.L
                t = (v.y + 1.3) / 2.6
                uv[li].uv = (u, V_ROOF[0] + t * (V_ROOF[1] - V_ROOF[0]))
            else:
                side = V_NEAR if c.y >= 0 else V_OFF
                # Points on the centre line belong to the half of their face.
                m = S.unrolled(v.x, v.y, v.z)
                uv[li].uv = (m / STRIP_M, side[0] + (side[1] - side[0]) * v.z / S.H)


# ---------------------------------------------------------------- front glass
def patch(points_fn, nu, nv, name, uv=True):
    """A grid surface from points_fn(u, v) -> (x, y, z), u, v in [0, 1]."""
    bm = bmesh.new()
    layer = bm.loops.layers.uv.new("uv")
    grid = [[bm.verts.new(points_fn(i / nu, j / nv)) for j in range(nv + 1)] for i in range(nu + 1)]
    for i in range(nu):
        for j in range(nv):
            f = bm.faces.new((grid[i][j], grid[i + 1][j], grid[i + 1][j + 1], grid[i][j + 1]))
            for loop, (a, b) in zip(f.loops, ((i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1))):
                loop[layer].uv = (a / nu, b / nv)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = from_bm(bm, name)
    return mesh


def outward(mesh, sign=1):
    """Make a patch face +X (front) or -X (rear)."""
    mesh.calc_loop_triangles()
    total = sum(t.normal.x * t.area for t in mesh.loop_triangles)
    if total * sign < 0:
        bm = bmesh.new()
        bm.from_mesh(mesh)
        bmesh.ops.reverse_faces(bm, faces=bm.faces, flip_multires=False)
        bm.to_mesh(mesh)
        bm.free()


# SHARED: glass panels on the front, in |y| and z; the atlas leaves holes behind them.
UPPER_SCREEN = (1.06, 2.98, 4.06)
BAND = (1.10, 2.24, 2.98)
LOWER_SCREEN = (1.12, 1.00, 2.24)
REAR_SCREEN = (0.94, 3.00, 4.06)


def front_glass(spec, name, nu=24, nv=10, out=0.006):
    half, z0, z1 = spec

    def at(u, v):
        z = z0 + (z1 - z0) * v
        return S.surface_front(-half + 2 * half * u, z, out)
    mesh = patch(at, nu, nv, name)
    outward(mesh, 1)
    smooth(mesh, 80)
    return mesh


def rear_glass(spec, name, nu=12, nv=6, out=0.006):
    half, z0, z1 = spec

    def at(u, v):
        z = z0 + (z1 - z0) * v
        return S.surface_rear(half - 2 * half * u, z, out)
    mesh = patch(at, nu, nv, name)
    outward(mesh, -1)
    smooth(mesh, 80)
    return mesh


# ---------------------------------------------------------------- front details
def corner_patch(y0, y1, z0, z1, out, nu, nv, name):
    """A patch on the nearside front corner from |y|=y0 round to the side (y1 > straight
    part means past the corner onto the side, measured as unrolled metres from the centre)."""
    def at(u, v):
        z = z0 + (z1 - z0) * v
        t = y0 + (y1 - y0) * u                       # metres from the centre line, unrolled
        w = S.half_width(z)
        rcf, _ = S.radii(z)
        straight = w - rcf
        if t <= straight:
            return S.surface_front(t, z, out)
        arc = t - straight
        a = min(arc / rcf, pi / 2)
        if arc <= rcf * pi / 2:
            dy, dx = rcf * sin(a), rcf * cos(a)
            cx = S.front_x(z) - rcf
            return (cx + dx + cos(a) * out, straight + dy + sin(a) * out, z)
        back = arc - rcf * pi / 2
        return (S.front_x(z) - rcf - back, w + out, z)
    mesh = patch(at, nu, nv, name)
    mesh.calc_loop_triangles()
    total = sum(t.normal.x * t.area + t.normal.y * t.area for t in mesh.loop_triangles)
    if total < 0:
        bm = bmesh.new()
        bm.from_mesh(mesh)
        bmesh.ops.reverse_faces(bm, faces=bm.faces)
        bm.to_mesh(mesh)
        bm.free()
    smooth(mesh, 80)
    return mesh


def corner_frame(t, z, out):
    """Point and outward normal on the front-corner surface at unrolled t, height z."""
    w = S.half_width(z)
    rcf, _ = S.radii(z)
    straight = w - rcf
    if t <= straight:
        p = Vector(S.surface_front(t, z, out))
        return p, Vector((1, 0, 0))
    arc = t - straight
    a = min(arc / rcf, pi / 2)
    if arc <= rcf * pi / 2:
        cx = S.front_x(z) - rcf
        nrm = Vector((cos(a), sin(a), 0))
        return Vector((cx + rcf * cos(a), straight + rcf * sin(a), z)) + nrm * out, nrm
    back = arc - rcf * pi / 2
    return Vector((S.front_x(z) - rcf - back, w + out, z)), Vector((0, 1, 0))


def headlamp_parts():
    """Nearside headlamp cluster of the MMC front: a smoked lens wrapping the corner, three
    chromed reflector cups with lamps, an LED daytime strip below. Mirrored for the offside."""
    lens = corner_patch(0.62, 1.42, 0.66, 1.10, 0.026, 16, 8, "lamp lens")
    cups = bmesh.new()
    lamps = bmesh.new()
    for t, z, r in ((0.90, 0.84, 0.050), (1.07, 0.885, 0.056), (1.24, 0.93, 0.046)):
        p, nrm = corner_frame(t, z, 0.0)
        rot = nrm.to_track_quat('Z', 'Y').to_matrix().to_4x4()
        # A shallow reflector bowl: a cone opening outward.
        bmesh.ops.create_cone(cups, cap_ends=False, segments=18, radius1=r * 0.35, radius2=r,
                              depth=0.026, matrix=Matrix.Translation(p + nrm * 0.008) @ rot)
        sphere(lamps, 10, 6, r * 0.42,
               Matrix.Translation(p + nrm * 0.004) @ rot @ Matrix.Diagonal((1, 1, .6, 1)))
    # DRL: a strip of light along the lower edge of the cluster.
    drl = bmesh.new()
    pts = []
    for i in range(13):
        t = 0.72 + 0.66 * i / 12
        z = 0.735 + 0.13 * (i / 12) ** 1.4
        p, nrm = corner_frame(t, z, 0.020)
        pts.append((p, nrm))
    rows = []
    for p, nrm in pts:
        up = Vector((0, 0, 1))
        rows.append((drl.verts.new(p - up * 0.012), drl.verts.new(p + up * 0.012)))
    for (a, b), (c, d) in zip(rows, rows[1:]):
        drl.faces.new((a, c, d, b))
    bmesh.ops.recalc_face_normals(drl, faces=drl.faces)
    cups_m, lamps_m, drl_m = from_bm(cups, "cups"), from_bm(lamps, "lamps"), from_bm(drl, "drl")
    for m in (cups_m, lamps_m):
        smooth(m, 60)
    # make DRL face outward
    drl_m.calc_loop_triangles()
    if sum(t.normal.x + t.normal.y for t in drl_m.loop_triangles) < 0:
        bm = bmesh.new(); bm.from_mesh(drl_m); bmesh.ops.reverse_faces(bm, faces=bm.faces); bm.to_mesh(drl_m); bm.free()
    return lens, cups_m, lamps_m, drl_m


def tube(bm, points, radius, sides=8, caps=True):
    """A tube along `points` (Vector list) with radius (float or list)."""
    rings = []
    for i, p in enumerate(points):
        a = points[max(i - 1, 0)]
        b = points[min(i + 1, len(points) - 1)]
        t = (b - a).normalized()
        q = t.to_track_quat('Z', 'Y').to_matrix()
        r = radius[i] if isinstance(radius, (list, tuple)) else radius
        rings.append([bm.verts.new(p + q @ Vector((cos(2 * pi * k / sides) * r, sin(2 * pi * k / sides) * r, 0)))
                      for k in range(sides)])
    for ra, rb in zip(rings, rings[1:]):
        for k in range(sides):
            bm.faces.new((ra[k], ra[(k + 1) % sides], rb[(k + 1) % sides], rb[k]))
    if caps:
        bm.faces.new(list(reversed(rings[0])))
        bm.faces.new(rings[-1])


def mirrors():
    """Both door mirrors: the nearside on a long arm from the top of the front band
    corner, hanging ahead of the entrance door; the offside on a short arm from the cab
    pillar. Arms in black tube, heads as rounded housings with a glass face."""
    arms = bmesh.new()
    heads = bmesh.new()
    glass = bmesh.new()
    # nearside (+y)
    base = Vector(S.surface_front(1.18, 2.70, -0.01))
    pts = [base, base + Vector((0.10, 0.14, 0.04)), base + Vector((0.22, 0.30, 0.02)),
           base + Vector((0.30, 0.42, -0.06)), base + Vector((0.32, 0.46, -0.20))]
    tube(arms, pts, 0.016, 8)
    for side, hc, size in ((1, base + Vector((0.32, 0.47, -0.42)), (0.09, 0.22, 0.34)),
                           (-1, None, (0.08, 0.20, 0.30))):
        if side < 0:
            root = Vector((S.front_x(2.30) - 0.55, -S.half_width(2.30), 2.30))
            p2 = [root, root + Vector((0.06, -0.12, 0.02)), root + Vector((0.18, -0.22, 0.0)),
                  root + Vector((0.24, -0.26, -0.06))]
            tube(arms, p2, 0.015, 8)
            hc = root + Vector((0.26, -0.28, -0.24))
        before = set(heads.verts)
        geom = bmesh.ops.create_cube(heads, size=1.0)
        vs = geom["verts"]
        for v in vs:
            v.co = Vector((v.co.x * size[0], v.co.y * size[1], v.co.z * size[2]))
        edges = edges_of(heads, vs)
        bmesh.ops.bevel(heads, geom=edges, offset=0.03, segments=3, affect='EDGES', profile=0.5)
        new = [v for v in heads.verts if v not in before]
        # Face the mirror glass backwards (towards the driver), slightly turned in.
        rot = Matrix.Rotation(side * 0.18, 4, 'Z')
        bmesh.ops.transform(heads, matrix=Matrix.Translation(hc) @ rot, verts=new)
        g = bmesh.ops.create_grid(glass, x_segments=1, y_segments=1, size=0.5)
        gv = g["verts"]
        for v in gv:
            v.co = Vector((0, v.co.x * (size[1] - 0.04) * 2, v.co.y * (size[2] - 0.04) * 2))
        bmesh.ops.transform(glass, matrix=Matrix.Translation(hc + rot @ Vector((-size[0] / 2 - 0.004, 0, 0))) @ rot, verts=gv)
    bmesh.ops.recalc_face_normals(heads, faces=heads.faces)
    bmesh.ops.recalc_face_normals(arms, faces=arms.faces)
    for f in glass.faces:
        if f.normal.x > 0:
            f.normal_flip()
    am, hm, gm = from_bm(arms, "arms"), from_bm(heads, "heads"), from_bm(glass, "mirror glass")
    smooth(am, 70)
    smooth(hm, 50)
    return am, hm, gm


def wipers():
    """Two wipers parked along the top of the lower windscreen (pantograph arms hang from
    the top on the MMC)."""
    bm = bmesh.new()
    for py, length, ang in ((0.62, 0.98, -0.035), (-0.36, 0.98, -0.03)):
        z = 2.16
        pivot = Vector(S.surface_front(py, z, 0.022))
        tip = Vector(S.surface_front(py - length * cos(ang), z + length * sin(ang), 0.022))
        tube(bm, [pivot, pivot.lerp(tip, 0.5), tip], [0.012, 0.010, 0.008], 6)
        # blade
        a = Vector(S.surface_front(py - 0.05, z - 0.035, 0.014))
        b = Vector(S.surface_front(py - length, z - 0.035 + length * sin(ang), 0.014))
        tube(bm, [a, a.lerp(b, 0.5), b], 0.009, 5)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    m = from_bm(bm, "wipers")
    smooth(m, 70)
    return m


def front_bumper():
    """The lower valance: a dark band wrapping the front corners at the bottom, standing
    2 cm proud, with the number plate recess."""
    def at(u, v):
        z = 0.30 + 0.17 * v
        t = -1.40 + 2.80 * u
        s = 1 if t >= 0 else -1
        p, nrm = corner_frame(abs(t), z, 0.018 * sin(pi * min(v * 1.4, 1)) + 0.004)
        return (p.x, s * p.y, p.z)
    m = patch(at, 36, 3, "bumper")
    outward(m, 1)
    smooth(m, 60)
    return m


def rear_lamps():
    """Nearside rear lamp cluster: a tall lens on the rear corner (stop/tail, indicator,
    reversing). UV v runs up, u round the corner, for the painted lamp layout."""
    def at(u, v):
        z = 0.48 + 0.62 * v
        t = 0.98 + 0.38 * u                           # unrolled metres from the rear centre
        w = S.half_width(z)
        _, rcr = S.radii(z)
        straight = w - rcr
        out = 0.012
        if t <= straight:
            return S.surface_rear(t, z, out)
        arc = t - straight
        if arc <= rcr * pi / 2:
            a = arc / rcr
            cx = S.rear_x(z) + rcr
            return (cx - rcr * cos(a) - cos(a) * out, straight + rcr * sin(a) + sin(a) * out, z)
        back = arc - rcr * pi / 2
        return (S.rear_x(z) + rcr + back, w + out, z)
    m = patch(at, 10, 6, "rear lamp")
    outward(m, -1)
    smooth(m, 80)
    return m


def front_bar():
    """The trim bar across the front between the headlamps, standing 1 cm proud."""
    def at(u, v):
        z = 0.785 + 0.055 * v
        return S.surface_front(-0.60 + 1.20 * u, z, 0.006 + 0.008 * sin(pi * v))
    m = patch(at, 12, 2, "front bar")
    outward(m, 1)
    smooth(m, 60)
    return m


def rear_bumper():
    def at(u, v):
        z = 0.30 + 0.16 * v
        t = 1.32 - 2.64 * u
        s = 1 if t >= 0 else -1
        t = abs(t)
        w = S.half_width(z)
        _, rcr = S.radii(z)
        straight = w - rcr
        out = 0.02 * sin(pi * min(v * 1.4, 1)) + 0.004
        if t <= straight:
            p = S.surface_rear(t, z, out)
            return (p[0], s * p[1], p[2])
        arc = t - straight
        a = min(arc / rcr, pi / 2)
        cx = S.rear_x(z) + rcr
        return (cx - rcr * cos(a) - cos(a) * out, s * (straight + rcr * sin(a) + sin(a) * out), z)
    m = patch(at, 24, 3, "rear bumper")
    outward(m, -1)
    smooth(m, 60)
    return m


# ---------------------------------------------------------------- running gear
def lathe(profile, segments, name, axis_y=True):
    """Revolve (radius, y) points around the Y axis (the axle)."""
    bm = bmesh.new()
    rings = []
    for r, y in profile:
        rings.append([bm.verts.new((r * cos(2 * pi * k / segments), y, r * sin(2 * pi * k / segments)))
                      if r > 1e-6 else None for k in range(segments)])
    for ra, rb in zip(rings, rings[1:]):
        for k in range(segments):
            k2 = (k + 1) % segments
            if ra[0] is None:
                continue
            if rb[0] is None:
                continue
            bm.faces.new((ra[k], ra[k2], rb[k2], rb[k]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return bm


def tyre():
    """295/80 R22.5: a rounded shoulder, bulging sidewall, flat tread. The axle is Y; the
    outer sidewall faces +Y. Tread grooves are painted (bus.js)."""
    R, rim = S.WHEEL_R, 0.286
    half = 0.148
    prof = [(rim, half - 0.012), (rim + 0.02, half + 0.004), (0.36, half + 0.012), (0.44, half + 0.006),
            (0.49, half - 0.012), (0.512, half - 0.04), (R, half - 0.07), (R, -half + 0.07), (0.512, -half + 0.04),
            (0.49, -half + 0.012), (0.44, -half - 0.006), (0.36, -half - 0.012), (rim + 0.02, -half - 0.004), (rim, -half + 0.012)]
    bm = lathe(prof, 30, "tyre")
    uv = bm.loops.layers.uv.new("uv")
    for f in bm.faces:
        for loop in f.loops:
            co = loop.vert.co
            ang = (atan2(co.z, co.x) / (2 * pi)) % 1
            rr = sqrt(co.x ** 2 + co.z ** 2)
            on_tread = rr > 0.505
            loop[uv].uv = (ang, 0.5 + co.y * 1.6 if on_tread else (rr - rim) / (R - rim) * 0.3)
    m = from_bm(bm, "tyre")
    smooth(m, 35)
    return m


def rim(kind):
    """Front and tag wheels: a flat steel disc with ten stud nuts and a polished domed
    hub cap; the drive wheel: a deep dish with the hub set back. Outer face +Y."""
    bm = bmesh.new()
    if kind == "front":
        prof = [(0.286, 0.10), (0.276, 0.108), (0.25, 0.104), (0.22, 0.082), (0.17, 0.078), (0.12, 0.084),
                (0.10, 0.112), (0.085, 0.140), (0.05, 0.160), (0.0, 0.166)]
    else:
        prof = [(0.286, 0.10), (0.276, 0.108), (0.255, 0.098), (0.235, 0.02), (0.20, -0.02), (0.15, -0.02),
                (0.12, -0.004), (0.10, 0.03), (0.075, 0.05), (0.0, 0.056)]
    segments = 32
    rings = []
    for r, y in prof:
        if r < 1e-6:
            rings.append([bm.verts.new((0, y, 0))])
        else:
            rings.append([bm.verts.new((r * cos(2 * pi * k / segments), y, r * sin(2 * pi * k / segments))) for k in range(segments)])
    for ra, rb in zip(rings, rings[1:]):
        if len(rb) == 1:
            for k in range(segments):
                bm.faces.new((ra[k], ra[(k + 1) % segments], rb[0]))
        else:
            for k in range(segments):
                bm.faces.new((ra[k], ra[(k + 1) % segments], rb[(k + 1) % segments], rb[k]))
    # Ten wheel nuts on a 335 mm circle (with chrome covers on the front wheels).
    nuts_y = 0.086 if kind == "front" else -0.012
    for k in range(10):
        a = 2 * pi * (k + 0.5) / 10
        c = Vector((0.1675 * cos(a), nuts_y, 0.1675 * sin(a)))
        bmesh.ops.create_cone(bm, cap_ends=True, segments=5, radius1=0.016, radius2=0.012, depth=0.03,
                              matrix=Matrix.Translation(c + Vector((0, 0.015, 0))) @ Matrix.Rotation(-pi / 2, 4, 'X'))
    # Hand holes in the disc between the nuts.
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    m = from_bm(bm, "rim " + kind)
    smooth(m, 30)
    return m


def arch_trim():
    """Black rubber arch edging: a half-round strip around each arch on both sides."""
    bm = bmesh.new()
    for x in S.AXLES:
        for side in (1, -1):
            pts = []
            for i in range(17):
                a = pi * (0.02 + 0.96 * i / 16)
                z = S.WHEEL_R + (S.ARCH_R + 0.01) * sin(a)
                xx = x + (S.ARCH_R + 0.01) * cos(a)
                if z < S.BOTTOM + 0.02:
                    continue
                pts.append(Vector((xx, side * (S.half_width(z) + 0.004), z)))
            tube(bm, pts, 0.014, 4, caps=False)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    m = from_bm(bm, "arch trim")
    smooth(m, 70)
    return m


# ---------------------------------------------------------------- interior
def seat_pair():
    """A double seat as fitted on both decks: moulded shell back with a grab rail on top,
    upholstered back and cushion, on a pedestal. 0.90 m wide, origin on the floor at the
    aisle end, facing +X."""
    bm = bmesh.new()
    parts = []

    def box(c, s, bev=0.02):
        g = bmesh.ops.create_cube(bm, size=1.0)
        vs = g["verts"]
        for v in vs:
            v.co = Vector((c[0] + v.co.x * s[0], c[1] + v.co.y * s[1], c[2] + v.co.z * s[2]))
        if bev:
            edges = edges_of(bm, vs)
            bmesh.ops.bevel(bm, geom=edges, offset=bev, segments=1, affect='EDGES', profile=0.5)
    box((0.0, 0.45, 0.43), (0.44, 0.86, 0.08), 0.025)          # cushion
    box((-0.21, 0.45, 0.78), (0.10, 0.86, 0.66), 0.03)         # back
    box((-0.05, 0.45, 0.20), (0.08, 0.60, 0.36), 0)            # pedestal
    m = from_bm(bm, "seat")
    # Back raked 12 degrees.
    smooth(m, 40)
    rail = bmesh.new()
    tube(rail, [Vector((-0.24, 0.04, 1.06)), Vector((-0.22, 0.04, 1.16)), Vector((-0.22, 0.30, 1.16)), Vector((-0.24, 0.30, 1.06))], 0.014, 6)
    r = from_bm(rail, "seat rail")
    smooth(r, 70)
    return m, r


def passenger():
    """A seated passenger seen through the glass: head and shoulders, origin on the seat."""
    bm = bmesh.new()
    sphere(bm, 8, 5, 0.105,
           Matrix.Translation((0.02, 0, 0.78)) @ Matrix.Diagonal((0.95, 0.85, 1.12, 1)))
    # Torso and shoulders as a squashed ellipsoid (a bevelled box does not rebuild identically).
    sphere(bm, 8, 5, 1.0,
           Matrix.Translation((0.0, 0, 0.44)) @ Matrix.Diagonal((0.13, 0.215, 0.27, 1)))
    bmesh.ops.create_cone(bm, cap_ends=False, segments=6, radius1=0.055, radius2=0.05, depth=0.08,
                          matrix=Matrix.Translation((0.0, 0, 0.66)))
    m = from_bm(bm, "passenger")
    smooth(m, 50)
    return m


# ---------------------------------------------------------------- export
OUT.mkdir(parents=True, exist_ok=True)
shell = body_shell(True)
low = body_shell(False)
write_meshes([(shell, "makeHKBusShell", True, True)], OUT / "bus-shell.js",
             "Enviro500 MMC 12.8 m body shell (close model). Original Blender rebuild: studio/tools/hk-bus.py, 0.1 mm units.")
# The distant shell lives in bus.js itself: the map tier loads no mesh file.
RUNTIME = Path(__file__).resolve().parents[2] / "src" / "shared" / "props" / "bus.js"
START, END = "  // <blender map shell>\n", "  // </blender map shell>\n"
text = RUNTIME.read_text(encoding="utf8")
head, rest = text.split(START, 1)
_, tail = rest.split(END, 1)
block = mesh_js(low, "MAP_SHELL", "Distant body shell, written by studio/tools/hk-bus.py; do not edit.", True, True)
block = "".join("  " + line + "\n" for line in block.replace("window.MAP_SHELL=", "const MAP_SHELL=").splitlines())
(OUT / "bus.js").write_text(head + START + block + END + tail, encoding="utf8", newline="\n")
lens, cups, lamps, drl = headlamp_parts()
arms, heads, mglass = mirrors()
write_meshes([
    (front_glass(UPPER_SCREEN, "upper screen"), "makeHKBusUpperScreen", True, True),
    (front_glass(BAND, "band", 24, 4), "makeHKBusBand", True, True),
    (front_glass(LOWER_SCREEN, "lower screen", 24, 10), "makeHKBusLowerScreen", True, True),
    (rear_glass(REAR_SCREEN, "rear screen"), "makeHKBusRearScreen", True, True),
    (lens, "makeHKBusLampLens", True, True), (cups, "makeHKBusLampCups", False, True),
    (lamps, "makeHKBusLampBulbs", False, True), (drl, "makeHKBusLampStrip", False, True),
    (arms, "makeHKBusMirrorArms", False, True), (heads, "makeHKBusMirrorHeads", False, True),
    (mglass, "makeHKBusMirrorGlass", False, True), (wipers(), "makeHKBusWipers", False, True),
    (front_bumper(), "makeHKBusFrontBumper", True, True), (rear_bumper(), "makeHKBusRearBumper", True, True),
    (rear_lamps(), "makeHKBusRearLamp", True, True), (front_bar(), "makeHKBusFrontBar", False, True),
    (arch_trim(), "makeHKBusArchTrim", False, True),
], OUT / "bus-parts.js", "Enviro500 MMC glazing, lamps, mirrors, wipers, bumpers. Original Blender rebuild: studio/tools/hk-bus.py, 0.1 mm units.")
seat, rail = seat_pair()
write_meshes([
    (tyre(), "makeHKBusTyre", True, True), (rim("front"), "makeHKBusRimFront", False, True),
    (rim("rear"), "makeHKBusRimRear", False, True), (seat, "makeHKBusSeat", False, True),
    (rail, "makeHKBusSeatRail", False, True), (passenger(), "makeHKBusPassenger", False, True),
], OUT / "bus-gear.js", "Enviro500 MMC wheels, seats and passengers. Original Blender rebuild: studio/tools/hk-bus.py, 0.1 mm units.")
