"""Blender 5.2.6 LTS recipe: Larry Bell's ~12.8 m asymmetrical bronze sculpture 'Happy Man' (Sumer #26).

Usage:
  blender -b --factory-startup --python-exit-code 1 -P studio/tools/langham-place/happy_man.py -- src/landmarks/langham-place/close/happy-man.js

100% deterministic pure-math manifold quad-cage + exact Catmull-Clark subdivision + UV mapping
(zero Blender SKIN / voxel / subsurf modifiers -> byte-identical across builds).
Calibrated directly to 02.jpg (2017-04-15), 19.jpg (2021-03-10), 20.jpg (2021-09-02), and 21.jpg (2019-07):
  - Soaring ~12.8 m asymmetrical bronze form reaching past the top of the champagne-gold LP emblem.
  - Dramatic sprawling asymmetrical coiled ground limbs (~6.8 m wide across plaza bricks):
    * Left leg kicks out to an angular knee, drops to a heavy pinched ankle loop, and curls
      forward-left along the pavers as a massive organic bronze bar.
    * Right leg shoots straight out diagonally across 4.6 m to the plaza bricks, then executes
      a tight hairpin U-coil returning forward as a massive bulbous burnished bronze foot lobe.
  - Slender sinuous asymmetrically tilted torso with sculptural swellings.
  - Expressive multi-branched upper crown: soaring kinked left-upper limb with elbow bend &
    secondary curved mid-offshoot, central upright crest bud, and sweeping S-curved right arm.
Local origin: ground plaza center beneath the sculpture (Three.js: x=-41.0, y=0.0, z=78.4).
"""
import sys
sys.dont_write_bytecode = True
import bpy
import bmesh
import math
from pathlib import Path
from mathutils import Vector

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)


class QuadCage:
    def __init__(self):
        self.verts = []
        self.faces = []

    def add_vert(self, p):
        idx = len(self.verts)
        self.verts.append(Vector(p))
        return idx

    def add_quad(self, a, b, c, d):
        self.faces.append((a, b, c, d))

    def add_hub(self, center, hx, hy, hz, axis_x=(1, 0, 0), axis_y=(0, 1, 0), axis_z=(0, 0, 1), open_faces=()):
        c = Vector(center)
        ex = Vector(axis_x).normalized() * hx
        ey = Vector(axis_y).normalized() * hy
        ez = Vector(axis_z).normalized() * hz
        v = {}
        for sx in (-1, 1):
            for sy in (-1, 1):
                for sz in (-1, 1):
                    v[(sx, sy, sz)] = self.add_vert(c + ex * sx + ey * sy + ez * sz)
        hub_faces = {
            "+z": (v[(-1, -1,  1)], v[( 1, -1,  1)], v[( 1,  1,  1)], v[(-1,  1,  1)]),
            "-z": (v[(-1,  1, -1)], v[( 1,  1, -1)], v[( 1, -1, -1)], v[(-1, -1, -1)]),
            "+x": (v[( 1, -1, -1)], v[( 1,  1, -1)], v[( 1,  1,  1)], v[( 1, -1,  1)]),
            "-x": (v[(-1,  1, -1)], v[(-1, -1, -1)], v[(-1, -1,  1)], v[(-1,  1,  1)]),
            "+y": (v[( 1,  1, -1)], v[(-1,  1, -1)], v[(-1,  1,  1)], v[( 1,  1,  1)]),
            "-y": (v[(-1, -1, -1)], v[( 1, -1, -1)], v[( 1, -1,  1)], v[(-1, -1,  1)]),
        }
        for name, quad in hub_faces.items():
            if name not in open_faces:
                self.add_quad(*quad)
        return hub_faces

    def bridge(self, ring_a, ring_b):
        best_shift = 0
        best_cost = 1e18
        for s in range(4):
            cost = sum((self.verts[ring_a[i]] - self.verts[ring_b[(i + s) % 4]]).length_squared for i in range(4))
            if cost < best_cost:
                best_cost = cost
                best_shift = s
        rb = tuple(ring_b[(i + best_shift) % 4] for i in range(4))
        for i in range(4):
            j = (i + 1) % 4
            self.add_quad(ring_a[i], ring_a[j], rb[j], rb[i])
        return rb

    def make_ring(self, center, tangent, ref_up, rw, rh):
        c = Vector(center)
        t = Vector(tangent).normalized()
        u = Vector(ref_up)
        u = u - t * u.dot(t)
        if u.length < 1e-5:
            alt = Vector((0, 1, 0)) if abs(t.y) < 0.8 else Vector((1, 0, 0))
            u = alt - t * alt.dot(t)
        u.normalize()
        e1 = u.cross(t).normalized()
        e2 = u
        return (
            self.add_vert(c - e1 * rw - e2 * rh),
            self.add_vert(c + e1 * rw - e2 * rh),
            self.add_vert(c + e1 * rw + e2 * rh),
            self.add_vert(c - e1 * rw + e2 * rh),
        )

    def sweep_limb(self, start_ring, stations, cap_end=True, end_ring=None):
        prev_ring = start_ring
        prev_c = sum((self.verts[i] for i in start_ring), Vector()) * 0.25
        n = len(stations)
        for idx, (pos, rw, rh, up_hint) in enumerate(stations):
            p = Vector(pos)
            if idx + 1 < n:
                p_next = Vector(stations[idx + 1][0])
                t1 = (p - prev_c).normalized()
                t2 = (p_next - p).normalized()
                tang = t1 + t2
                tang = tang.normalized() if tang.length > 1e-4 else t1
            elif end_ring is not None:
                end_c = sum((self.verts[i] for i in end_ring), Vector()) * 0.25
                t1 = (p - prev_c).normalized()
                t2 = (end_c - p).normalized()
                tang = t1 + t2
                tang = tang.normalized() if tang.length > 1e-4 else t1
            else:
                tang = (p - prev_c).normalized()
            ring = self.make_ring(p, tang, up_hint, rw, rh)
            prev_ring = self.bridge(prev_ring, ring)
            prev_c = p
        if end_ring is not None:
            self.bridge(prev_ring, tuple(reversed(end_ring)))
        elif cap_end:
            self.add_quad(*prev_ring)
        return prev_ring


def catmull_clark(verts, faces):
    n_v = len(verts)
    face_pts = [sum((verts[i] for i in f), Vector()) * 0.25 for f in faces]
    edge_faces = {}
    vert_faces = [[] for _ in range(n_v)]
    vert_edges = [set() for _ in range(n_v)]
    for fi, f in enumerate(faces):
        for k in range(4):
            a, b = f[k], f[(k + 1) % 4]
            vert_faces[a].append(fi)
            ek = (a, b) if a < b else (b, a)
            edge_faces.setdefault(ek, []).append(fi)
            vert_edges[a].add(ek)
            vert_edges[b].add(ek)
    edge_keys = sorted(edge_faces.keys())
    edge_idx = {}
    edge_pts = []
    for ek in edge_keys:
        a, b = ek
        adj = edge_faces[ek]
        assert len(adj) == 2
        ep = (verts[a] + verts[b] + face_pts[adj[0]] + face_pts[adj[1]]) * 0.25
        edge_idx[ek] = n_v + len(faces) + len(edge_pts)
        edge_pts.append(ep)
    new_verts = []
    for vi in range(n_v):
        n = len(vert_faces[vi])
        F = sum((face_pts[fi] for fi in vert_faces[vi]), Vector()) / n
        R = sum(((verts[a] + verts[b]) * 0.5 for (a, b) in vert_edges[vi]), Vector()) / n
        P = verts[vi]
        new_verts.append((F + 2.0 * R + (n - 3.0) * P) / n)
    new_verts.extend(face_pts)
    new_verts.extend(edge_pts)
    new_faces = []
    for fi, f in enumerate(faces):
        fp_i = n_v + fi
        e = []
        for k in range(4):
            a, b = f[k], f[(k + 1) % 4]
            ek = (a, b) if a < b else (b, a)
            e.append(edge_idx[ek])
        for k in range(4):
            new_faces.append((f[k], e[k], fp_i, e[(k - 1) % 4]))
    return new_verts, new_faces


def laplacian_smooth(verts, faces, factor=0.22, iterations=2):
    cur = [v.copy() for v in verts]
    nbrs = [set() for _ in range(len(verts))]
    for f in faces:
        for k in range(4):
            a, b = f[k], f[(k + 1) % 4]
            nbrs[a].add(b)
            nbrs[b].add(a)
    nbr_lists = [sorted(s) for s in nbrs]
    for _ in range(iterations):
        nxt = []
        for i, v in enumerate(cur):
            ns = nbr_lists[i]
            avg = sum((cur[j] for j in ns), Vector()) / len(ns)
            nxt.append(v.lerp(avg, factor))
        cur = nxt
    return cur


# ---------------------------------------------------------------------------
# Sculpt Larry Bell's iconic ~12.8 m asymmetrical bronze 'Happy Man'
# Direct silhouette match to 02.jpg, 19.jpg, 20.jpg & 21.jpg!
# ---------------------------------------------------------------------------
cage = QuadCage()

# Hub 1: Asymmetric hip/pelvis saddle leaning sharply left-up (z ≈ 5.55 m, offset left!)
pelvis = cage.add_hub(
    center=(-0.92, -0.08, 5.55),
    hx=0.38, hy=0.26, hz=0.38,
    axis_x=(0.91, -0.06, -0.41),
    axis_y=(0.06, 1.00, 0.00),
    axis_z=(0.41, 0.00, 0.91),
    open_faces=("-x", "+x", "+z"),
)

# Hub 2: Upper torso shoulder junction leaning back right (z ≈ 9.15 m)
sh_main = cage.add_hub(
    center=(-0.18, -0.14, 9.15),
    hx=0.32, hy=0.23, hz=0.30,
    axis_x=(0.90, -0.05, 0.43),
    axis_y=(0.05, 1.00, 0.00),
    axis_z=(-0.43, 0.00, 0.90),
    open_faces=("-z", "-x", "+x"),
)

# Hub 3: Left-upper branch fork (splits soaring high kinked arm & secondary mid-branch! 02.jpg, 21.jpg!)
arm_fork = cage.add_hub(
    center=(-1.02, -0.18, 10.12),
    hx=0.25, hy=0.20, hz=0.26,
    axis_x=(0.86, -0.05, -0.50),
    axis_y=(0.05, 1.00, 0.00),
    axis_z=(0.50, 0.00, 0.86),
    open_faces=("-z", "-x", "+z"),
)

# Hub 4: Right shoulder fork (splits upright crest bud & long sweeping right arm! 21.jpg!)
sh_right = cage.add_hub(
    center=(0.64, -0.18, 9.65),
    hx=0.27, hy=0.21, hz=0.27,
    axis_x=(0.94, -0.04, 0.34),
    axis_y=(0.04, 1.00, 0.00),
    axis_z=(-0.34, 0.00, 0.94),
    open_faces=("-x", "+z", "+x"),
)

# 1. Slender twisting sinuous tilted torso (Pelvis -> Main Shoulder Hub, 21.jpg!)
cage.sweep_limb(
    pelvis["+z"],
    [
        ((-0.78, -0.06, 6.45), 0.22, 0.27, (0, 1, 0)),  # pinched sculptural waist
        ((-0.58, -0.10, 7.45), 0.19, 0.24, (0, 1, 0)),  # slender tilted mid-trunk
        ((-0.40, -0.13, 8.38), 0.24, 0.28, (0, 1, 0)),  # widening under shoulder saddle
    ],
    cap_end=False,
    end_ring=sh_main["-z"],
)

# 2. Shoulder saddle bridge to right shoulder fork
cage.sweep_limb(
    sh_main["+x"],
    [
        ((0.24, -0.16, 9.42), 0.21, 0.25, (0, 1, 0)),
    ],
    cap_end=False,
    end_ring=sh_right["-x"],
)

# 3. Left upper shoulder neck into left branch fork
cage.sweep_limb(
    sh_main["-x"],
    [
        ((-0.68, -0.16, 9.58), 0.23, 0.27, (0, 1, 0)),
    ],
    cap_end=False,
    end_ring=arm_fork["-z"],
)

# 4. RIGHT SWEEPING LONG DIAGONAL LEG + MASSIVE HAIRPIN U-FOLDED GROUND COIL (20.jpg foreground & 21.jpg right!)
cage.sweep_limb(
    pelvis["+x"],
    [
        ((-0.26, -0.12, 4.78), 0.25, 0.30, (0, 1, 0)),
        ((-0.05, -0.22, 3.72), 0.24, 0.29, (0, 1, 0)),
        ((-0.36, -0.34, 2.52), 0.34, 0.40, (0, 1, 0)),  # sharp iconic projecting lower knee crook!
        (( 0.65, -0.46, 1.98), 0.24, 0.30, (0, 1, 0)),  # long bold straight diagonal bronze strut!
        (( 1.78, -0.58, 1.32), 0.25, 0.31, (0, 1, 0)),
        (( 2.95, -0.72, 0.66), 0.32, 0.38, (0, 1, 0)),
        (( 3.82, -0.92, 0.32), 0.38, 0.42, (0, 0, 1)),  # far-right ground sweep touching pavers!
        (( 3.92, -1.32, 0.30), 0.36, 0.40, (0, 0, 1)),  # hairpin outer heel coil on bricks!
        (( 3.02, -1.48, 0.31), 0.35, 0.42, (0, 0, 1)),  # long folded horizontal return foot!
        (( 2.02, -1.42, 0.36), 0.44, 0.54, (0, 0, 1)),  # massive bulbous burnished bronze foot lobe (20.jpg)!
        (( 1.36, -1.22, 0.32), 0.30, 0.36, (0, 0, 1)),  # curled toe tip resting on bricks
    ],
    cap_end=True,
)

# 5. LEFT ANGULAR KNEE LEG + HEAVY SWOLLEN ANKLE + LONG HORIZONTAL COIL BAR (21.jpg left & 20.jpg rear!)
cage.sweep_limb(
    pelvis["-x"],
    [
        ((-1.58, -0.10, 4.92), 0.26, 0.31, (0, 1, 0)),
        ((-2.28, -0.20, 4.10), 0.34, 0.40, (0, 1, 0)),  # bold angular left knee jutting far left!
        ((-1.78, -0.06, 2.92), 0.28, 0.34, (0, 1, 0)),
        ((-1.42,  0.18, 1.88), 0.38, 0.45, (0, 1, 0)),  # sculptural bulging calf/ankle mass (21.jpg!)
        ((-1.46,  0.48, 0.88), 0.31, 0.37, (0, 1, 0)),
        ((-1.82,  0.82, 0.34), 0.36, 0.42, (0, 0, 1)),  # grounding firmly on bricks
        ((-2.68,  1.06, 0.32), 0.40, 0.46, (0, 0, 1)),  # heavy elongated horizontal bronze foot!
        ((-3.32,  1.12, 0.34), 0.36, 0.44, (0, 0, 1)),  # rounded coiled toe lobe
    ],
    cap_end=True,
)

# 6. SOARING HIGH KINKED LEFT-UPPER LIMB reaching ~12.8 m (matches 02.jpg & 21.jpg soaring apex!)
cage.sweep_limb(
    arm_fork["+z"],
    [
        ((-1.48, -0.22, 11.05), 0.22, 0.26, (0, 1, 0)),
        ((-1.98, -0.18, 11.98), 0.24, 0.29, (0, 1, 0)),  # dramatic kinked upper elbow bend (02.jpg top!)
        ((-1.62, -0.10, 12.68), 0.19, 0.23, (0, 1, 0)),  # angled soaring tip reaching ~12.8 m!
        ((-1.40, -0.06, 12.92), 0.16, 0.20, (0, 1, 0)),
    ],
    cap_end=True,
)

# 7. Secondary expressive left mid-branch offshoot shooting left-up (02.jpg left branch!)
cage.sweep_limb(
    arm_fork["-x"],
    [
        ((-1.75, -0.22, 10.42), 0.19, 0.23, (0, 1, 0)),
        ((-2.52, -0.26, 10.95), 0.18, 0.22, (0, 1, 0)),
        ((-3.08, -0.28, 11.38), 0.21, 0.25, (0, 1, 0)),
    ],
    cap_end=True,
)

# 8. Central upward short organic shoulder crest / thumb bud (21.jpg center-top!)
cage.sweep_limb(
    sh_right["+z"],
    [
        ((0.72, -0.16, 10.42), 0.20, 0.24, (0, 1, 0)),
        ((0.64, -0.12, 11.12), 0.24, 0.28, (0, 1, 0)),
    ],
    cap_end=True,
)

# 9. Long undulating outstretched right waving arm sweeping up to LP sign (21.jpg right arm!)
cage.sweep_limb(
    sh_right["+x"],
    [
        ((1.38, -0.20, 9.95), 0.21, 0.25, (0, 1, 0)),
        ((2.24, -0.24, 10.42), 0.20, 0.24, (0, 1, 0)),
        ((3.04, -0.26, 10.82), 0.28, 0.34, (0, 1, 0)),  # bulbous organic fist/hand end
    ],
    cap_end=True,
)

# 2 levels of exact deterministic Catmull-Clark subdivision + gentle organic smoothing
verts, faces = cage.verts, cage.faces
for _ in range(2):
    verts, faces = catmull_clark(verts, faces)
verts = laplacian_smooth(verts, faces, factor=0.22, iterations=2)

# Ground lowest vertex cleanly to z = 0.0
min_z = min(v.z for v in verts)
verts = [Vector((v.x, v.y, v.z - min_z)) for v in verts]

bm = bmesh.new()
bm_verts = [bm.verts.new(v) for v in verts]
for f in faces:
    bm.faces.new((bm_verts[f[0]], bm_verts[f[1]], bm_verts[f[2]], bm_verts[f[3]]))
bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
assert all(len(e.link_faces) == 2 for e in bm.edges), "Happy Man mesh must be strictly watertight manifold"

# Deterministic cylindrical UV coordinates (v = 0..1 from ground coils to 13 m upper tips!)
uv_layer = bm.loops.layers.uv.new("UVMap")
for face in bm.faces:
    for loop in face.loops:
        co = loop.vert.co
        ang = math.atan2(co.y, co.x) / (2.0 * math.pi) + 0.5
        u = (ang + co.x * 0.12) % 1.0
        v = max(0.0, min(1.0, co.z / 13.0))
        loop[uv_layer].uv = (u, v)

mesh = bpy.data.meshes.new("HappyMan")
bm.to_mesh(mesh)
bm.free()

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    mesh,
    "lpHappyMan",
    out_path,
    "Larry Bell ~12.8 m asymmetrical bronze sculpture 'Happy Man' at Langham Place corner plaza (Blender 5.2.6 LTS, 0.1 mm units).",
    uv=True,
)
