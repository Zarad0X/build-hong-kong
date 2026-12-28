"""blender -b --factory-startup --python-exit-code 1 -P studio/tools/cosco-bronzes.py -- src/landmarks/cosco-tower/close/lion.js
The name of the output picks the work: lion.js or dolphin.js.
The bronzes of COSCO Tower: seated lion (paw on a cub or a ball), spiral curl and lotus petal, dolphin fountain figure.
Local +X towards the muzzle, +Y to the left, +Z up; the origin lies under the figure. Lion in metres, dolphin one unit high.
"""
import bpy, bmesh, math, sys
from math import cos, exp, pi, sin
from pathlib import Path
from mathutils import Matrix, Vector
from mathutils.bvhtree import BVHTree
sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
from export_mesh import mesh_js, _write
bpy.ops.wm.read_factory_settings(use_empty=True)

class Clay:
    def __init__(self, seg=14):
        self.bm, self.seg = bmesh.new(), seg
    def ball(self, p, s, pitch=0, yaw=0, seg=None):
        n = seg or self.seg
        m = Matrix.Translation(p) @ Matrix.Rotation(yaw, 4, "Z") @ Matrix.Rotation(-pitch, 4, "Y") @ Matrix.Diagonal((*s, 1))
        bmesh.ops.create_uvsphere(self.bm, u_segments=n, v_segments=max(5, n * 2 // 3), radius=1, matrix=m)
    def rope(self, pts, r0, r1=None, seg=8, closed=False):
        """A round bar through the points, thinning from r0 to r1."""
        pts = [Vector(p) for p in pts]; r1 = r0 if r1 is None else r1; n = len(pts); rings = []
        for i, p in enumerate(pts):
            a = pts[i - 1] if i or closed else p; b = pts[(i + 1) % n] if i < n - 1 or closed else p
            t = (b - a).normalized(); u = t.cross(Vector((0, 0, 1)) if abs(t.z) < .9 else Vector((1, 0, 0))).normalized(); v = t.cross(u)
            r = r0 + (r1 - r0) * i / (n - 1)
            rings.append([self.bm.verts.new(p + r * (cos(2 * pi * k / seg) * u + sin(2 * pi * k / seg) * v)) for k in range(seg)])
        for i in range(n if closed else n - 1):
            A, B = rings[i], rings[(i + 1) % n]
            for k in range(seg): self.bm.faces.new((A[k], A[(k + 1) % seg], B[(k + 1) % seg], B[k]))
        if not closed:
            self.bm.faces.new(rings[0][::-1]); self.bm.faces.new(rings[-1])
    def cone(self, p, q, r, seg=6):
        self.rope([p, q], r, r * .12, seg)
    def sheet(self, rows, thick):
        """A slab from a grid of (point, normal) with the given thickness."""
        up = [[self.bm.verts.new(Vector(p) + Vector(n) * thick / 2) for p, n in row] for row in rows]
        dn = [[self.bm.verts.new(Vector(p) - Vector(n) * thick / 2) for p, n in row] for row in rows]
        J, I = len(rows), len(rows[0]); f = self.bm.faces.new
        for j in range(J - 1):
            for i in range(I - 1):
                f((up[j][i], up[j][i + 1], up[j + 1][i + 1], up[j + 1][i])); f((dn[j + 1][i], dn[j + 1][i + 1], dn[j][i + 1], dn[j][i]))
            for a, b in ((up, dn),): f((a[j + 1][0], b[j + 1][0], b[j][0], a[j][0])); f((a[j][-1], b[j][-1], b[j + 1][-1], a[j + 1][-1]))
        for i in range(I - 1):
            f((up[0][i + 1], up[0][i], dn[0][i], dn[0][i + 1])); f((up[-1][i], up[-1][i + 1], dn[-1][i + 1], dn[-1][i]))
    def mesh(self, name, recalc=True):
        if recalc: bmesh.ops.recalc_face_normals(self.bm, faces=self.bm.faces[:])
        m = bpy.data.meshes.new(name); self.bm.to_mesh(m); self.bm.free(); return m

def cast(mesh, voxel, faces, smooth=4):
    """One skin over overlapping volumes, softened, thinned to the wanted number of triangles."""
    ob = bpy.data.objects.new("cast", mesh); bpy.context.collection.objects.link(ob); bpy.context.view_layer.objects.active = ob
    mesh.remesh_voxel_size = voxel; bpy.ops.object.voxel_remesh()
    s = ob.modifiers.new("Wax", "SMOOTH"); s.iterations = smooth; s.factor = .5
    d = ob.modifiers.new("Thin", "DECIMATE"); d.ratio = min(1, faces / 2 / len(ob.data.polygons))
    ev = ob.evaluated_get(bpy.context.evaluated_depsgraph_get()); out = bpy.data.meshes.new_from_object(ev)
    bpy.data.objects.remove(ob); return out

def join(*meshes):
    bm = bmesh.new()
    for m in meshes: bm.from_mesh(m)
    out = bpy.data.meshes.new("joined"); bm.to_mesh(out); bm.free(); return out

# ---------------------------------------------------------------- lion
def lion():
    c = Clay(20); b = c.ball
    b((-.27, 0, .25), (.235, .245, .25)); b((-.09, 0, .41), (.29, .205, .22), .55); b((.12, 0, .48), (.19, .235, .27)); b((.13, 0, .66), (.22, .23, .2)); b((.06, 0, .84), (.255, .275, .27)); b((.03, 0, .6), (.24, .26, .24))
    for s in (-1, 1):
        lift = .15 if s == 1 else 0
        b((.13, s * .165, .47), (.115, .09, .2)); b((-.19, s * .225, .2), (.215, .1, .19), .25); b((-.02, s * .275, .055), (.19, .075, .055))
        c.rope([(.17, s * .165, .5), (.205 + lift * .5, s * .175, .3 + lift * .4), (.215 + lift * .5, s * .18, .09 + lift)], .1, .078, 14)
        b((.27 + lift * .4, s * .18, .055 + lift), (.13, .105, .066))
        for x, y, z in ((.365 + lift * .4, s * .18, .042 + lift), (.145, s * .275, .036)):
            for k in range(4): b((x - .008 * abs(k - 1.5) ** 2, y + .047 * (k - 1.5), z), (.05, .027, .036), 0, 0, 12)
        # skull side, cheek, brow, eye
        b((.27, s * .16, .8), (.12, .075, .1)); b((.3, s * .12, .7), (.13, .055, .05), .35)
        c.rope([(.395, s * .025, .985), (.4, s * .08, 1.015), (.365, s * .145, 1.03), (.3, s * .2, 1.02), (.24, s * .235, 1.05)], .046, .024, 10)
        b((.375, s * .085, .955), (.045, .045, .04)); b((.43, s * .09, .885), (.1, .075, .06), .1)
        c.rope([(.505, s * .06, .842), (.455, s * .145, .815), (.37, s * .18, .805), (.31, s * .185, .72)], .032, .024, 10)
        b((.5, s * .068, .918), (.045, .04, .036))
    b((.18, 0, .87), (.235, .225, .22)); b((.42, 0, .885), (.13, .12, .062)); b((.512, 0, .925), (.05, .088, .044)); b((.415, 0, .965), (.075, .035, .05), -.5)
    # lower jaw hanging open, chin tuft
    b((.36, 0, .672), (.16, .135, .04), .24); b((.478, 0, .655), (.05, .1, .036), .3); b((.37, 0, .61), (.09, .08, .075)); b((.2, 0, .7), (.18, .19, .12))
    # tail laid against the back, flame-shaped
    c.rope([(-.44, 0, .1), (-.49, 0, .24), (-.47, 0, .4), (-.4, 0, .56), (-.36, 0, .66)], .08, .03, 12)
    for s in (-1, 1): c.rope([(-.46, s * .03, .18), (-.45, s * .1, .32), (-.38, s * .13, .46), (-.33, s * .1, .56)], .055, .03, 10)
    skin = cast(c.mesh("lion"), .0105, 7600)
    tree = BVHTree.FromPolygons([v.co.copy() for v in skin.vertices], [tuple(p.vertices) for p in skin.polygons])
    # chasing that must stay sharp: teeth, tongue, claws, nostrils, band, bell, tassels
    d = Clay(8)
    d.ball((.36, 0, .728), (.11, .055, .018), .2)
    for x in (-.045, -.015, .015, .045): d.cone((.508, x, .85), (.512, x, .815), .015); d.cone((.505, x * 1.1, .672), (.508, x * 1.1, .705), .013)
    for s in (-1, 1):
        rows = [[(Vector((.2 - .13 * r + .05 * (1 - t * t), s * (.225 + .1 * r + .02 * t), .99 + .1 * r + .06 * t * (1 - r) ** .6 * (.3 + 1.6 * r))), (.75, s * .6, .1)) for t in (-1, -.5, 0, .5, 1)] for r in (0, .2, .45, .7, .88, 1)]
        d.sheet(rows, .022)
        d.cone((.49, s * .082, .85), (.502, s * .086, .77), .019); d.cone((.478, s * .092, .68), (.488, s * .094, .75), .016)
        for k in range(4): d.cone((.455 - .035 * k, s * (.112 + .012 * k), .836), (.457 - .035 * k, s * (.114 + .012 * k), .795), .015)
        for k in range(3): d.cone((.43 - .04 * k, s * (.108 + .006 * k), .69 - .008 * k), (.432 - .04 * k, s * (.109 + .006 * k), .73 - .008 * k), .013)
        d.ball((.538, s * .035, .915), (.024, .025, .02)); d.ball((.418, s * .085, .958), (.018, .022, .02))
        d.rope([(.408, s * .045, .94), (.428, s * .085, .932), (.4, s * .125, .938)], .009, .006, 6)
        lift = .15 if s == 1 else 0
        for x, y, z in ((.41 + lift * .4, s * .18, .04 + lift), (.19, s * .275, .034)):
            for k in range(4): d.cone((x - .008 * abs(k - 1.5) ** 2, y + .047 * (k - 1.5), z), (x + .04 - .008 * abs(k - 1.5) ** 2, y + .047 * (k - 1.5), z - .026), .013)
        for k in range(3): d.rope([(.52 - .02 * k, s * (.06 + .015 * k), .87 - .012 * k), (.49 - .03 * k, s * (.1 + .012 * k), .875 - .008 * k), (.44 - .03 * k, s * (.13 + .008 * k), .89)], .008, .003, 5)
    band = [[], []]
    for i in range(36):
        t = 2 * pi * i / 36; o = Vector((.1, 0, .555)); e = Vector((cos(t), sin(t), -.42 * cos(t))).normalized()
        for k, dz in enumerate((-.022, .022)):
            q = tree.ray_cast(o + Vector((0, 0, dz)), e); band[k].append((q[0] + e * .006) if q[0] else o + e * .25)
        if i % 2 == 0: m = (band[0][-1] + band[1][-1]) / 2; d.ball(m, (.017, .017, .017), 0, 0, 6)
    for k in (0, 1): d.rope(band[k], .012, .012, 6, True)
    f = tree.ray_cast(Vector((.1, 0, .44)), Vector((1, 0, -.15)))[0]
    d.ball(f + Vector((.03, 0, -.02)), (.045, .045, .045), 0, 0, 12); d.rope([f + Vector((.03, .047 * cos(2 * pi * i / 12), -.02 + .047 * sin(2 * pi * i / 12))) for i in range(12)], .007, .007, 5, True)
    for s in (-1, 1):
        q = tree.ray_cast(Vector((.1, 0, .5)), Vector((.35, s, -.05)))[0]
        d.ball(q, (.04, .03, .04), 0, 0, 10)
        for k in range(4): d.rope([q, q + Vector((.012 * (k - 1.5), s * .012, -.05)), q + Vector((.022 * (k - 1.5), s * .002, -.115))], .014, .004, 6)
    # curls: on the mane, a hand's breadth apart, placed on the skin itself
    curls = []
    def curl(o, e, r):
        q = tree.ray_cast(Vector(o), Vector(e).normalized())
        if q[0] is None: return
        p = q[0]
        if any((p - k[0]).length < .6 * (r + k[2]) for k in curls): return
        curls.append((p, (q[1] * .5 + Vector(e).normalized() * .5).normalized(), r))
    for i in range(330):
        z = 1 - 1.35 * (i + .5) / 330; a = i * 2.39996; h = math.sqrt(max(0, 1 - z * z)); e = (h * cos(a), h * sin(a), z)
        if e[0] > .42 - .25 * max(0, -z) or (e[0] > .15 and z > .93): continue
        curl((.12, 0, .85), e, .062 + .008 * abs(e[1]))
    for i in range(260):
        z = .75 - 1.0 * (i + .5) / 260; a = i * 2.39996; h = math.sqrt(1 - z * z); e = (h * cos(a), h * sin(a), z)
        if e[0] > .3 or z < -.25 + .35 * max(0, -e[0]): continue
        curl((.05, 0, .62), e, .062)
    chest = [(p[0], p[1], p[2]) for p, _, _ in curls]
    print("curls", len(chest))
    flat = [round(t * 1000) for p, n, r in curls for t in (p.x, p.z, -p.y, n.x, n.z, -n.y, r)]
    return join(skin, d.mesh("chasing")), flat

def spiral():
    """One snail curl of radius 1: a dome with a ridge winding out of its middle."""
    bm = bmesh.new(); R, N = 8, 14; rows = []
    for j in range(R + 1):
        r = j / R
        def h(t): return .62 * (1 - r * r) ** .62 + (.12 * cos(t - 2 * pi * 1.9 * r) * min(1, 4 * r) * (1 - r ** 6) if j else .05)
        rows.append([bm.verts.new((r * cos(2 * pi * i / N), r * sin(2 * pi * i / N), h(2 * pi * i / N))) for i in range(N)] if j else [bm.verts.new((0, 0, h(0)))])
    for i in range(N): bm.faces.new((rows[0][0], rows[1][i], rows[1][(i + 1) % N]))
    for j in range(1, R):
        for i in range(N): k = (i + 1) % N; bm.faces.new((rows[j][i], rows[j + 1][i], rows[j + 1][k], rows[j][k]))
    m = bpy.data.meshes.new("curl"); bm.to_mesh(m); bm.free(); return m

def petal():
    """Lotus petal, 1 wide, 1 high, standing in the YZ plane and bulging to +X, with a raised rim."""
    c = Clay(9); c.ball((0, 0, .5), (.34, .36, .4)); rim = []
    for i in range(10):
        t = -.25 * pi + 1.5 * pi * i / 9; rim.append((.03, .47 * cos(t), .5 + .47 * sin(t) + .03 * exp(-((t - pi / 2) / .25) ** 2)))
    c.rope(rim, .045, .045, 4); return c.mesh("petal")

def toy(kind):
    c = Clay(16); o = (.33, .18, .085)
    if kind == "ball":
        c.ball(o, (.092, .092, .085))
        for a in range(3):
            u = Matrix.Rotation(a * pi / 3, 3, "Z") @ Matrix.Rotation(pi / 2.6, 3, "X")
            c.rope([Vector(o) + u @ Vector((.094 * cos(2 * pi * i / 20), .094 * sin(2 * pi * i / 20), 0)) * 1 for i in range(20)], .008, .008, 5, True)
        return c.mesh("ball")
    b = c.ball; b((.3, .18, .06), (.12, .07, .055)); b((.42, .17, .09), (.052, .055, .055)); b((.465, .17, .08), (.03, .035, .025))
    for s in (-1, 1): b((.37, .18 + s * .06, .03), (.05, .02, .025)); b((.405, .17 + s * .045, .135), (.018, .015, .025)); b((.445, .17 + s * .025, .11), (.012, .012, .012))
    for i in range(9): a = 2 * pi * i / 9; b((.4, .17 + .05 * cos(a), .09 + .05 * sin(a)), (.02, .02, .02), 0, 0, 8)
    return cast(c.mesh("cub"), .006, 1300, 2)

# ---------------------------------------------------------------- dolphin fountain figure
def smooth(rows, k):
    """Catmull-Rom through rows of numbers, k steps between two rows."""
    out = []
    for i in range(len(rows) - 1):
        a, b, c, d = rows[max(0, i - 1)], rows[i], rows[i + 1], rows[min(len(rows) - 1, i + 2)]
        for j in range(k):
            t = j / k; out.append([.5 * (2 * q + (r - p) * t + (2 * p - 5 * q + 4 * r - s) * t * t + (3 * q - p - 3 * r + s) * t ** 3) for p, q, r, s in zip(a, b, c, d)])
    return out + [list(rows[-1])]

def loft(rows, n, uv=None):
    """rows: x, z, direction of the spine (radians, 0 = back, pi/2 = up), half width, half depth, droop of the corners."""
    bm = bmesh.new(); layer = bm.loops.layers.uv.new("uv") if uv else None; rings = []; run = [0]
    for i, (x, z, a, w, h, droop) in enumerate(rows):
        nx, nz = sin(a), cos(a); ring = []
        for k in range(n):
            t = 2 * pi * k / n; y, v = w * cos(t), h * sin(t) - droop * cos(t) ** 2; ring.append(bm.verts.new((x + nx * v, y, z + nz * v)))
        rings.append(ring)
        if i: run.append(run[-1] + math.hypot(x - rows[i - 1][0], z - rows[i - 1][1]))
    for i in range(len(rows) - 1):
        for k in range(n):
            q = (k + 1) % n; f = bm.faces.new((rings[i][k], rings[i + 1][k], rings[i + 1][q], rings[i][q]))
            if uv:
                for l, (u, v) in zip(f.loops, ((k, i), (k, i + 1), (k + 1, i + 1), (k + 1, i))): l[layer].uv = (u / n * uv[0], run[v] * uv[1])
    return bm, rings

def dolphin():
    up = pi / 2
    # a wide open mouth with thick lips under a high round brow; the gill cover flares over the first scales
    head = [(.26, .112, 0, .003, .002, 0), (.268, .112, 0, .045, .03, 0), (.305, .11, 0, .088, .056, 0), (.362, .11, 0, .112, .078, 0), (.38, .112, 0, .124, .09, 0), (.366, .116, 0, .126, .1, 0), (.335, .13, 0, .117, .104, 0),
            (.302, .158, 0, .12, .118, 0), (.262, .186, 0, .135, .152, 0), (.2, .206, 0, .15, .18, 0), (.11, .214, 0, .16, .188, 0), (.03, .218, 0, .163, .183, 0), (-.03, .225, 0, .158, .174, 0), (-.024, .23, 0, .13, .145, 0)]
    fine = smooth(head, 3); bm, rings = loft(fine, 30); bm.faces.new(rings[0])
    c = Clay(10); c.bm.free(); c.bm = bm; b = c.ball
    skin = sorted([q for q in fine[16:] if q[0] >= -.03], key=lambda q: q[0])
    def on(x, z, s, out=0):  # a point of the side of the head
        j = next((i for i in range(1, len(skin)) if skin[i][0] >= x), len(skin) - 1); u, v = skin[j - 1], skin[j]; f = max(0, min(1, (x - u[0]) / max(1e-6, v[0] - u[0])))
        zc, w, h = (u[i] + (v[i] - u[i]) * f for i in (1, 3, 4)); t = max(-.97, min(.97, (z - zc) / h)); return (x, s * (w * math.sqrt(1 - t * t) + out), z)
    for s in (-1, 1):
        span = lambda p, q, n: [math.radians(p + (q - p) * i / n) for i in range(n + 1)]
        # lips: the upper one drawn forward to a hooked tip, the lower one hanging back
        c.rope([(.372 + .05 * max(0, sin(t)) ** 3, s * .124 * cos(t), .114 + .096 * sin(t) - .008 * max(0, sin(t)) ** 8) for t in span(90, -14, 12)], .026, .015, 10)
        c.rope([(.372 - .016 * sin(t) ** 2, s * .118 * cos(t), .11 + .092 * sin(t)) for t in span(-90, 8, 10)], .021, .013, 10)
        # eye with three heavy lids folded over it from the brow to the temple, a bag below
        ex, ez = .235, .235; p = on(ex, ez, s); b((ex, p[1] - s * .006, ez), (.042, .034, .036)); b((ex + .014, p[1] + s * .022, ez), (.016, .012, .016), 0, 0, 8)
        for k in range(3): c.rope([on(ex - .02 * k + (.05 + .03 * k) * cos(t), ez + (.036 + .03 * k) * sin(t) - .012 * k, s, -.001) for t in span(18 + 10 * k, 188 + 6 * k, 11)], .021, .005, 8)
        c.rope([on(ex - .006 + .05 * cos(t), ez + .036 * sin(t), s, -.003) for t in span(-20, -165, 8)], .013, .004, 8)
        # cheek folds from the corner of the mouth back under the eye to the gill
        for k in range(3): c.rope(smooth([on(x, z, s, -.002) for x, z in ((.3, .14 - .026 * k), (.262, .168 - .036 * k), (.19, .15 - .04 * k), (.11, .175 - .046 * k), (.05, .235 - .056 * k))], 3), .02, .005, 8)
        # layered edge of the gill cover, just before the scales
        for k in range(3): c.rope([on(.062 - .04 * k - .028 * cos(t), .215 + .165 * sin(t), s, .003 + .002 * k) for t in span(80, -64, 11)], .017, .013, 8)
        rows = []
        for j in range(5):
            r = j / 4; row = []
            for i in range(13):
                t = i / 12; a = -.55 + 1.5 * t; rib = .008 * cos(i * pi) * r; L = (.115 + .015 * cos(i * pi)) * r
                p = Vector((.10 + L * sin(a) * .9 + .02, s * (.085 + L * cos(a) * .95), .075 - .03 * r + .035 * r * r + rib)); row.append((p, (0, 0, 1)))
            rows.append(row)
        c.sheet(rows, .012)
    # nostrils on the brow
    for y in (-.034, .034): b((.318, y, .238), (.014, .013, .012), 0, 0, 8)
    # tail: a pleated fan opening from the wrist of the body and bending forward at the rim
    rows = []
    for j in range(8):
        r = j / 7; row = []
        for i in range(23):
            t = 2 * i / 22 - 1; a = t * (.32 + .6 * r); rib = cos(i * pi); L = .235 * r * (1 - .16 * t * t + .035 * rib * r - .10 * exp(-(t / .12) ** 2) * r)
            p = Vector((.004 + .075 * r * r + .05 * t * t * r + .009 * rib * r, (.03 + .012 * r) * t + L * sin(a), .79 + L * cos(a) * .95 - .05 * r ** 4))
            row.append((p, Vector((1, 0, -.75 * r)).normalized()))
        rows.append(row)
    c.sheet(rows, .013)
    # the body: a thick belly thrown back behind the head, then forward and back again, like an S
    line = [(-.008, .235), (-.075, .29), (-.135, .38), (-.15, .475), (-.11, .565), (-.045, .645), (.008, .725), (.004, .81)]
    size = [(.136, .142), (.142, .15), (.136, .146), (.12, .126), (.096, .1), (.07, .072), (.05, .048), (.04, .03)]
    body = smooth([(x, z, 0, w, h, 0) for (x, z), (w, h) in zip(line, size)], 4)
    for i, q in enumerate(body):
        p, n = body[max(0, i - 1)], body[min(len(body) - 1, i + 1)]; q[2] = math.atan2(n[1] - p[1], p[0] - n[0])
    # crests: saw-toothed along the back, short on the belly
    for side, i0, i1, tall in ((-1, 1, 26, .075), (1, 12, 24, .036)):
        rows = [[], [], []]
        for i in range(i0, i1):
            x, z, a, w, h, _ = body[i]; n = Vector((sin(a), 0, cos(a))); f = (i - i0) / (i1 - i0 - 1); H = tall * (.55 + .45 * ((i - i0) % 3) / 2) * math.sqrt(max(.04, sin(pi * min(1, f + .12))))
            # the back lies on the side turned away from the mouth
            e = -n if side > 0 else n
            for k, t in enumerate((-.012, .5 * H, H)): rows[k].append((Vector((x, .012 * k * sin(2.1 * i), z)) + e * (h + t), (0, 1, 0)))
        c.sheet(rows, .012)
    for s in (-1, 1):
        x, z, a, w, h, _ = body[13]; rows = [[((x + .02 - .05 * t - .02 * r, s * (w - .01 + .055 * r), z + .05 * t - .06 * r + .006 * cos(i * pi) * r), (0, .4, .9)) for i in range(7) for t in (i / 6,)] for r in (0, .5, 1)]
        c.sheet(rows, .01)
    m = c.mesh("dolphin")
    bm2, _ = loft(body, 22, (8, 14)); bmesh.ops.recalc_face_normals(bm2, faces=bm2.faces[:]); scales = bpy.data.meshes.new("scales"); bm2.to_mesh(scales); bm2.free()
    return m, scales

out = Path(sys.argv[sys.argv.index("--") + 1]); curls = []
if "dolphin" in out.name:
    fish, scales = dolphin(); parts = [(fish, "makeCoscoDolphin", False), (scales, "makeCoscoScales", True)]
else:
    body, curls = lion(); parts = [(body, "makeCoscoLion", False), (toy("cub"), "makeCoscoCub", False), (toy("ball"), "makeCoscoBall", False), (spiral(), "makeCoscoCurl", False), (petal(), "makeCoscoPetal", False)]
text = "// Bronze lions and dolphins of COSCO Tower, made by studio/tools/cosco-bronzes.py; 0.1 mm units.\n"
text += "".join(mesh_js(m, f, "Factory " + f + ".", uv, False, True) for m, f, uv in parts)
if curls: text += "// Curls on the mane: position, direction, radius, in millimetres and thousandths.\nwindow.coscoLionCurls=[" + ",".join(map(str, curls)) + "];\n"
_write(text, out)
if len(sys.argv) > sys.argv.index("--") + 2:  # a look at the work: second argument, a picture
    m = bpy.data.materials.new("m"); L = parts; sc = bpy.context.scene
    place = {"makeCoscoLion": (0, 0, 0), "makeCoscoCub": (0, 0, 0), "makeCoscoDolphin": (0, -1.1, 0), "makeCoscoScales": (0, -1.1, 0)}
    for me, f, _ in parts:
        if f in place:
            for p in me.polygons: p.use_smooth = True
            o = bpy.data.objects.new(f, me); o.location = place[f]; sc.collection.objects.link(o)
            if f == "makeCoscoDolphin" or f == "makeCoscoScales":
                o2 = bpy.data.objects.new(f + "2", me); o2.location = (0, -2.0, 0); o2.rotation_euler.z = -1.3; sc.collection.objects.link(o2)
            if f == "makeCoscoLion" or f == "makeCoscoCub":
                o2 = bpy.data.objects.new(f + "2", me); o2.location = (0, 1.1, 0); o2.rotation_euler.z = 1.2; sc.collection.objects.link(o2)
    cm = parts[-2][0]
    for p in cm.polygons: p.use_smooth = True
    for i in range(0, len(curls), 7):
        x, y, z, a, b, c, r = [t / 1000 for t in curls[i:i + 7]]; q = Vector((a, -c, b)).to_track_quat("Z", "X").to_matrix().to_4x4()
        for loc, rot in (((0, 0, 0), 0), ((0, 1.1, 0), 1.2)):
            o = bpy.data.objects.new("c", cm); o.matrix_world = Matrix.Translation(loc) @ Matrix.Rotation(rot, 4, "Z") @ Matrix.Translation((x, -z, y)) @ q @ Matrix.Scale(r, 4); sc.collection.objects.link(o)
    cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam")); sc.collection.objects.link(cam); sc.camera = cam
    cam.data.type = "ORTHO"; cam.data.ortho_scale = 4.4; cam.location = (4, -2.2, 1.6); cam.rotation_euler = (Vector((0, -.45, .5)) - Vector((4, -2.2, 1.6))).to_track_quat("-Z", "Y").to_euler()
    sc.render.engine = "BLENDER_WORKBENCH"; sc.display.shading.light = "STUDIO"; sc.display.shading.show_cavity = True; sc.render.resolution_x = 1800; sc.render.resolution_y = 760; sc.render.filepath = sys.argv[-1]; bpy.ops.render.render(write_still=True)
