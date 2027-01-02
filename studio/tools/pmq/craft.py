"""Shared Blender 5.2 mesh-building helpers for PMQ (元創方 · Former Police Married Quarters).

Local architectural coordinates:
  u = horizontal along facade (+X in Three.js)
  y = vertical height (+Y in Three.js)
  d = outward projection (+Z in Three.js)
Convert to Blender Z-up right-handed coordinates via (u, -d, y) so export_mesh.write_mesh
maps (x, y, z)_Blender -> (x, z, -y)_Three = (u, y, d)_Three without mirror reversal.
"""
import sys

sys.dont_write_bytecode = True

from math import cos, sin, pi, sqrt, hypot
from pathlib import Path
import bpy
import bmesh

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from export_mesh import write_mesh


class Craft:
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
        hw, hh, hd = w / 2, h / 2, dep / 2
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

    def prism_d(self, poly_uy, d0, d1):
        """Extrude 2D polygon [(u, y), ...] along d from d0 to d1."""
        r0 = self.row([(u, y, d0) for u, y in poly_uy])
        r1 = self.row([(u, y, d1) for u, y in poly_uy])
        self.loft([r0, r1], closed=False, cap_ends=True)

    def prism_y(self, poly_ud, y0, y1):
        """Extrude 2D polygon [(u, d), ...] vertically from y0 to y1."""
        r0 = self.row([(u, y0, d) for u, d in poly_ud])
        r1 = self.row([(u, y1, d) for u, d in poly_ud])
        self.loft([r0, r1], closed=False, cap_ends=True)

    def ring_d(self, u0, y0, r_in, r_out, d0, d1, segs=28, a0=0.0, a1=2 * pi):
        """Extrude an annular ring or arc sector in the (u, y) plane along d from d0 to d1."""
        closed = abs((a1 - a0) - 2 * pi) < 1e-4
        n = segs if closed else segs + 1
        angles = [a0 + (a1 - a0) * i / segs for i in range(n)]
        rows = [
            self.row([(u0 + r_in * cos(a), y0 + r_in * sin(a), d0) for a in angles]),
            self.row([(u0 + r_out * cos(a), y0 + r_out * sin(a), d0) for a in angles]),
            self.row([(u0 + r_out * cos(a), y0 + r_out * sin(a), d1) for a in angles]),
            self.row([(u0 + r_in * cos(a), y0 + r_in * sin(a), d1) for a in angles]),
        ]
        if closed:
            for k in range(4):
                rA, rB = rows[k], rows[(k + 1) % 4]
                for i in range(segs):
                    j = (i + 1) % segs
                    self.faces.append([rA[i], rA[j], rB[j], rB[i]])
        else:
            for k in range(4):
                rA, rB = rows[k], rows[(k + 1) % 4]
                for i in range(segs):
                    self.faces.append([rA[i], rA[i + 1], rB[i + 1], rB[i]])
            # Cap open arc ends
            self.faces.append([rows[0][0], rows[3][0], rows[2][0], rows[1][0]])
            self.faces.append([rows[0][-1], rows[1][-1], rows[2][-1], rows[3][-1]])

    def tube_path(self, pts_uyd, radii, segs=10, cap_ends=True, closed=False):
        """Sweep circular cross-section along 3D path using twist-free parallel-transport frames."""
        n = len(pts_uyd)
        if n < 2:
            return
        tangents = []
        for i in range(n):
            p0 = pts_uyd[(i - 1) % n] if closed else pts_uyd[max(i - 1, 0)]
            p1 = pts_uyd[(i + 1) % n] if closed else pts_uyd[min(i + 1, n - 1)]
            du, dy, dd = p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]
            tl = sqrt(du * du + dy * dy + dd * dd) or 1.0
            tangents.append((du / tl, dy / tl, dd / tl))

        tu, ty, td = tangents[0]
        ru, ry, rd = (0.0, 1.0, 0.0) if abs(tu) > 0.85 else (1.0, 0.0, 0.0)
        n1u, n1y, n1d = ty * rd - td * ry, td * ru - tu * rd, tu * ry - ty * ru
        l1 = sqrt(n1u * n1u + n1y * n1y + n1d * n1d) or 1.0
        n1 = (n1u / l1, n1y / l1, n1d / l1)
        n2 = (ty * n1[2] - td * n1[1], td * n1[0] - tu * n1[2], tu * n1[1] - ty * n1[0])

        rows = []
        for i, (u, y, d) in enumerate(pts_uyd):
            if i > 0:
                tu, ty, td = tangents[i]
                dot = n1[0] * tu + n1[1] * ty + n1[2] * td
                p1 = (n1[0] - dot * tu, n1[1] - dot * ty, n1[2] - dot * td)
                lp = sqrt(p1[0] ** 2 + p1[1] ** 2 + p1[2] ** 2)
                if lp > 1e-6:
                    n1 = (p1[0] / lp, p1[1] / lp, p1[2] / lp)
                n2 = (ty * n1[2] - td * n1[1], td * n1[0] - tu * n1[2], tu * n1[1] - ty * n1[0])
            rad = radii[i] if isinstance(radii, (list, tuple)) else radii
            ring = [
                (
                    u + rad * (cos(2 * pi * s / segs) * n1[0] + sin(2 * pi * s / segs) * n2[0]),
                    y + rad * (cos(2 * pi * s / segs) * n1[1] + sin(2 * pi * s / segs) * n2[1]),
                    d + rad * (cos(2 * pi * s / segs) * n1[2] + sin(2 * pi * s / segs) * n2[2]),
                )
                for s in range(segs)
            ]
            rows.append(self.row(ring))
        self.loft(rows, closed=closed, cap_ends=cap_ends and not closed)

    def chamfer_stack(self, levels_y_hw_hd, chamfer=0.0):
        """Loft a vertical stack of square/rectangular chamfered cross-sections [(y, hw, hd), ...]."""
        rows = []
        for y, hw, hd in levels_y_hw_hd:
            ch = min(chamfer, hw * 0.25, hd * 0.25)
            if ch > 1e-4:
                pts = [
                    (-hw + ch, y, -hd), (hw - ch, y, -hd),
                    (hw, y, -hd + ch), (hw, y, hd - ch),
                    (hw - ch, y, hd), (-hw + ch, y, hd),
                    (-hw, y, hd - ch), (-hw, y, -hd + ch),
                ]
            else:
                pts = [(-hw, y, -hd), (hw, y, -hd), (hw, y, hd), (-hw, y, hd)]
            rows.append(self.row(pts))
        self.loft(rows, closed=False, cap_ends=True)

    def export(self, name, factory, bevel=0.0, split_angle=0.56):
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
        if bevel > 0:
            mod = obj.modifiers.new("Bevel", "BEVEL")
            mod.width = bevel
            mod.segments = 2
            mod.angle_limit = 0.52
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
            f"PMQ Central Hong Kong. Generated from studio/tools/pmq/{script_name}",
            stable=True,
        )
