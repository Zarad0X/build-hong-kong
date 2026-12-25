"""Shared Blender 5.2.6 LTS mesh-building helpers for Jao Tsung-I Academy (饒宗頤文化館).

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

    def lathe_y(self, profile_yr, u0=0.0, d0=0.0, segs=22, phase=0.0):
        rows = []
        for y, r in profile_yr:
            rows.append(self.row([
                (u0 + r * cos(phase + 2.0 * pi * i / segs), y, d0 + r * sin(phase + 2.0 * pi * i / segs))
                for i in range(segs)
            ]))
        self.loft(rows, closed=False, cap_ends=True)

    def tube_path(self, pts_uyd, radii, segs=10, cap_ends=True):
        """Sweep circular cross-section along 3D path [(u, y, d), ...] with radii."""
        rows = []
        n = len(pts_uyd)
        for i, (p, r) in enumerate(zip(pts_uyd, radii)):
            a = pts_uyd[max(0, i - 1)]
            b = pts_uyd[min(n - 1, i + 1)]
            tu, ty, td = b[0] - a[0], b[1] - a[1], b[2] - a[2]
            tl = (tu * tu + ty * ty + td * td) ** 0.5 or 1.0
            tu, ty, td = tu / tl, ty / tl, td / tl
            # Pick stable up vector not parallel to tangent
            ref = (0.0, 1.0, 0.0) if abs(ty) < 0.85 else (1.0, 0.0, 0.0)
            # n1 = normalize(t x ref)
            nx = ty * ref[2] - td * ref[1]
            ny = td * ref[0] - tu * ref[2]
            nz = tu * ref[1] - ty * ref[0]
            nl = (nx * nx + ny * ny + nz * nz) ** 0.5 or 1.0
            nx, ny, nz = nx / nl, ny / nl, nz / nl
            # n2 = t x n1
            bx = ty * nz - td * ny
            by = td * nx - tu * nz
            bz = tu * ny - ty * nx
            rows.append(self.row([
                (
                    p[0] + r * (cos(2.0 * pi * k / segs) * nx + sin(2.0 * pi * k / segs) * bx),
                    p[1] + r * (cos(2.0 * pi * k / segs) * ny + sin(2.0 * pi * k / segs) * by),
                    p[2] + r * (cos(2.0 * pi * k / segs) * nz + sin(2.0 * pi * k / segs) * bz),
                )
                for k in range(segs)
            ]))
        self.loft(rows, closed=False, cap_ends=cap_ends)

    def sweep_uy(self, path_uy, section_td, closed=False):
        """Sweep 2D section [(normal_offset, d_proj), ...] along [(u, y), ...]."""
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
            f"Jao Tsung-I Academy. Generated from studio/tools/jao-tsung-i/{script_name}",
        )
