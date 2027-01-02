"""Shared Blender 5.2.6 LTS mesh-building helpers for The Repulse Bay (淺水灣影灣園).

Local architectural coordinates:
  u = horizontal (+X in Three.js)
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

    def lathe_y(self, profile_yr, u0=0.0, d0=0.0, segs=24, phase=0.0, cap_ends=True):
        rows = []
        for y, r in profile_yr:
            rr = max(r, 1e-4)
            rows.append(self.row([
                (u0 + rr * cos(phase + 2.0 * pi * i / segs), y, d0 + rr * sin(phase + 2.0 * pi * i / segs))
                for i in range(segs)
            ]))
        self.loft(rows, closed=False, cap_ends=cap_ends)

    def tube_3d(self, path_uyd, radius, segs=10, closed=False):
        """Sweep a circular cross-section along an arbitrary 3D path [(u, y, d), ...]."""
        rows = []
        n = len(path_uyd)
        for i, p in enumerate(path_uyd):
            p_prev = path_uyd[i - 1] if (i > 0 or closed) else path_uyd[0]
            p_next = path_uyd[(i + 1) % n] if closed else path_uyd[min(i + 1, n - 1)]
            tx, ty, tz = p_next[0] - p_prev[0], p_next[1] - p_prev[1], p_next[2] - p_prev[2]
            tl = (tx * tx + ty * ty + tz * tz) ** 0.5 or 1.0
            tx, ty, tz = tx / tl, ty / tl, tz / tl
            # Pick stable up reference
            ux, uy, uz = (0.0, 1.0, 0.0) if abs(ty) < 0.9 else (1.0, 0.0, 0.0)
            # n1 = t x up
            n1x = ty * uz - tz * uy
            n1y = tz * ux - tx * uz
            n1z = tx * uy - ty * ux
            n1l = (n1x * n1x + n1y * n1y + n1z * n1z) ** 0.5 or 1.0
            n1x, n1y, n1z = n1x / n1l, n1y / n1l, n1z / n1l
            # n2 = n1 x t
            n2x = n1y * tz - n1z * ty
            n2y = n1z * tx - n1x * tz
            n2z = n1x * ty - n1y * tx
            r = radius(i / max(n - 1, 1)) if callable(radius) else radius
            pts = []
            for k in range(segs):
                a = 2.0 * pi * k / segs
                ca, sa = cos(a) * r, sin(a) * r
                pts.append((p[0] + n1x * ca + n2x * sa, p[1] + n1y * ca + n2y * sa, p[2] + n1z * ca + n2z * sa))
            rows.append(self.row(pts))
        self.loft(rows, closed=closed, cap_ends=not closed)

    def prism_ud(self, poly_ud, y0, y1):
        """Vertical prism from y0 to y1 along horizontal polygon [(u, d), ...]."""
        r0 = self.row([(u, y0, d) for u, d in poly_ud])
        r1 = self.row([(u, y1, d) for u, d in poly_ud])
        self.loft([r0, r1], closed=False, cap_ends=True)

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
            f"The Repulse Bay (109 Repulse Bay Road). Generated from studio/tools/repulse-bay/{script_name}",
            stable=True,
        )
