"""Shared Blender 5.2.6 LTS mesh-building helpers for Old Wan Chai Post Office (1912-1913).

Local architectural coordinates:
  u = horizontal along facade (+X in Three.js)
  y = vertical height (+Y in Three.js)
  d = outward projection (+Z in Three.js)
Converted to Blender Z-up right-handed coords via (u, -d, y) so export_mesh.write_mesh
maps (x, y, z)_Blender -> (x, z, -y)_Three = (u, y, d)_Three without mirroring.
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin, pi, hypot
from pathlib import Path
import bpy
import bmesh

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from export_mesh import write_mesh


def dutch_gable_profile(half_w=2.80, y_edge=0.62, y_shoulder=1.38, u_shoulder=1.22, r_crest=0.90, y_crest_c=1.42):
    """Return ordered (u, y) points from -half_w to +half_w along the curved Dutch gable top profile.

    Calibrated directly to Feb/Jun 2025 orthographic Queen's Road East front elevations (15.jpg, 56.jpg):
    - Outer vertical pier rises to y_edge (0.62 m above eaves cornice)
    - Concave-to-convex Baroque ogee shoulder rises to (-u_shoulder, y_shoulder)
    - Crisp sharp horizontal Dutch-gable shoulder step inward from -u_shoulder (-1.22) to -r_crest (-0.90)
    - Semicircular central arched crest of radius r_crest centered at y_crest_c (apex ~2.32 m)
    """
    left = []
    # 1. Left Baroque ogee slope from -half_w to -u_shoulder
    n_slope = 14
    for i in range(n_slope + 1):
        t = i / n_slope
        u = -half_w + t * (half_w - u_shoulder)
        s = t * t * (3.0 - 2.0 * t)
        y = y_edge + (y_shoulder - y_edge) * (0.24 * t + 0.76 * s) + 0.045 * sin(pi * t)
        left.append((u, y))
    # 2. Crisp flat horizontal shoulder shelf inward to the base of the semicircular crest (56.jpg!)
    left.append((-0.5 * (u_shoulder + r_crest), y_shoulder))
    left.append((-r_crest - 0.02, y_shoulder))
    left.append((-r_crest, y_crest_c))

    # 3. Semicircular central crest from pi down to 0
    crest = []
    n_arc = 24
    for i in range(1, n_arc):
        a = pi - pi * i / n_arc
        crest.append((r_crest * cos(a), y_crest_c + r_crest * sin(a)))

    # 4. Right side mirrors left side in reverse
    right = [(-u, y) for (u, y) in reversed(left)]
    return left + crest + right


class MeshBuilder:
    def __init__(self):
        self.verts = []
        self.faces = []

    def row(self, pts):
        start = len(self.verts)
        self.verts.extend((u, -d, y) for u, y, d in pts)
        return list(range(start, len(self.verts)))

    def loft(self, rows, closed=False, cap_ends=True):
        if not closed and cap_ends:
            self.faces.append(rows[0][::-1])
            self.faces.append(rows[-1])
        pairs = list(zip(rows, rows[1:])) + ([(rows[-1], rows[0])] if closed else [])
        for a, b in pairs:
            n = len(a)
            for i in range(n):
                self.faces.append([a[i - 1], a[i], b[i], b[i - 1]])

    def box(self, u0, y0, d0, w, h, dep):
        hw, hh, hd = w / 2.0, h / 2.0, dep / 2.0
        r0 = self.row([
            (u0 - hw, y0 - hh, d0 - hd),
            (u0 + hw, y0 - hh, d0 - hd),
            (u0 + hw, y0 + hh, d0 - hd),
            (u0 - hw, y0 + hh, d0 - hd),
        ])
        r1 = self.row([
            (u0 - hw, y0 - hh, d0 + hd),
            (u0 + hw, y0 - hh, d0 + hd),
            (u0 + hw, y0 + hh, d0 + hd),
            (u0 - hw, y0 + hh, d0 + hd),
        ])
        self.loft([r0, r1], closed=False, cap_ends=True)

    def tapered_box(self, u0, y0, d0, w0, dep0, y1, w1, dep1):
        hw0, hd0 = w0 / 2.0, dep0 / 2.0
        hw1, hd1 = w1 / 2.0, dep1 / 2.0
        r0 = self.row([
            (u0 - hw0, y0, d0 - hd0),
            (u0 + hw0, y0, d0 - hd0),
            (u0 + hw0, y0, d0 + hd0),
            (u0 - hw0, y0, d0 + hd0),
        ])
        r1 = self.row([
            (u0 - hw1, y1, d0 - hd1),
            (u0 + hw1, y1, d0 - hd1),
            (u0 + hw1, y1, d0 + hd1),
            (u0 - hw1, y1, d0 + hd1),
        ])
        self.loft([r0, r1], closed=False, cap_ends=True)

    def prism_uy(self, poly_uy, d0, d1):
        r0 = self.row([(u, y, d0) for u, y in poly_uy])
        r1 = self.row([(u, y, d1) for u, y in poly_uy])
        self.loft([r0, r1], closed=False, cap_ends=True)

    def lathe_y(self, profile_yr, u0=0.0, d0=0.0, segs=24, phase=0.0):
        rows = []
        for y, r in profile_yr:
            rows.append(self.row([
                (u0 + r * cos(phase + 2.0 * pi * i / segs), y, d0 + r * sin(phase + 2.0 * pi * i / segs))
                for i in range(segs)
            ]))
        self.loft(rows, closed=False, cap_ends=True)

    def lathe_u(self, profile_ur, y0=0.0, d0=0.0, segs=18):
        """Revolve [(u, radius), ...] around the horizontal u axis at (y0, d0)."""
        rows = []
        for u, r in profile_ur:
            rows.append(self.row([
                (u, y0 + r * cos(2.0 * pi * i / segs), d0 + r * sin(2.0 * pi * i / segs))
                for i in range(segs)
            ]))
        self.loft(rows, closed=False, cap_ends=True)

    def lathe_d(self, profile_dr, u0=0.0, y0=0.0, segs=18):
        """Revolve [(d, radius), ...] around the outward +d axis at (u0, y0)."""
        rows = []
        for d, r in profile_dr:
            rows.append(self.row([
                (u0 + r * cos(2.0 * pi * i / segs), y0 + r * sin(2.0 * pi * i / segs), d)
                for i in range(segs)
            ]))
        self.loft(rows, closed=False, cap_ends=True)

    def sweep_uy(self, path_uy, section_td, closed=False):
        """Sweep 2D section [(normal_offset, d_proj), ...] along [(u, y), ...].
        Normal points to the LEFT of path progression (+y when path moves +u).
        """
        rows = []
        n = len(path_uy)
        for i, (u, y) in enumerate(path_uy):
            a = path_uy[i - 1] if (i > 0 or closed) else path_uy[0]
            b = path_uy[(i + 1) % n] if closed else path_uy[min(i + 1, n - 1)]
            du, dy = b[0] - a[0], b[1] - a[1]
            length = hypot(du, dy) or 1.0
            nu, ny = -dy / length, du / length
            rows.append(self.row([(u + nu * t, y + ny * t, d) for t, d in section_td]))
        self.loft(rows, closed=closed, cap_ends=not closed)

    def export(self, name, factory, bevel=0.0, split_angle=0.58):
        bpy.ops.wm.read_factory_settings(use_empty=True)
        mesh = bpy.data.meshes.new(name)
        mesh.from_pydata(self.verts, [], self.faces)
        bm = bmesh.new()
        bm.from_mesh(mesh)
        bmesh.ops.remove_doubles(bm, verts=list(bm.verts), dist=1e-5)
        bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))
        bm.to_mesh(mesh)
        bm.free()

        obj = bpy.data.objects.new(name, mesh)
        bpy.context.collection.objects.link(obj)
        if bevel > 0.0:
            mod = obj.modifiers.new("Bevel", "BEVEL")
            mod.width = bevel
            mod.segments = 2
            mod.angle_limit = 0.55
            mod.limit_method = "ANGLE"
        if split_angle is not None:
            es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
            es.use_edge_angle = True
            es.split_angle = split_angle
        deps = bpy.context.evaluated_depsgraph_get()
        eval_obj = obj.evaluated_get(deps)
        out_path = sys.argv[sys.argv.index("--") + 1]
        script_name = Path(sys.argv[sys.argv.index("-P") + 1]).name
        write_mesh(
            eval_obj.data,
            factory,
            out_path,
            f"Old Wan Chai Post Office (1912-1913). Generated from studio/tools/old-wc-post/{script_name}",
            stable=True,
        )
