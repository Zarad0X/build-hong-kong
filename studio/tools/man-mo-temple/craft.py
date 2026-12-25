"""Shared Blender 5.2 mesh-building helpers for Man Mo Temple Compound (文武廟組群).

Local architectural coordinates:
  u = horizontal along facade (+X in Three.js)
  y = vertical height (+Y in Three.js)
  d = outward projection from wall (+Z in Three.js)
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
        self.face_uvs = []
        self.uv_box = (0.02, 0.02, 0.23, 0.48)

    def set_uv_zone(self, col, row, cols=4, rows=2, pad=0.02):
        """Select a padded tile in a cols x rows UV atlas for subsequent faces."""
        u0 = (col + pad) / cols
        u1 = (col + 1 - pad) / cols
        v0 = (row + pad) / rows
        v1 = (row + 1 - pad) / rows
        self.uv_box = (u0, v0, u1, v1)

    def _add_face(self, indices):
        self.faces.append(indices)
        self.face_uvs.append(self.uv_box)

    def row(self, pts):
        start = len(self.verts)
        self.verts.extend((u, -d, y) for u, y, d in pts)
        return list(range(start, len(self.verts)))

    def loft(self, rows, closed=False, cap_ends=True):
        if not closed and cap_ends:
            self._add_face(rows[0][::-1])
            self._add_face(rows[-1])
        pairs = list(zip(rows, rows[1:])) + ([(rows[-1], rows[0])] if closed else [])
        for a, b in pairs:
            n = len(a)
            for i in range(n):
                self._add_face([a[i - 1], a[i], b[i], b[i - 1]])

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

    def prism_u(self, poly_dy, u0, u1):
        """Extrude 2D polygon [(d, y), ...] along u from u0 to u1."""
        r0 = self.row([(u0, y, d) for d, y in poly_dy])
        r1 = self.row([(u1, y, d) for d, y in poly_dy])
        self.loft([r0, r1], closed=False, cap_ends=True)

    def prism_y(self, poly_ud, y0, y1):
        """Extrude 2D polygon [(u, d), ...] vertically from y0 to y1."""
        r0 = self.row([(u, y0, d) for u, d in poly_ud])
        r1 = self.row([(u, y1, d) for u, d in poly_ud])
        self.loft([r0, r1], closed=False, cap_ends=True)

    def lathe(self, profile_yr, u0=0.0, d0=0.0, segs=20, phase=0.0):
        """Revolve [(y, radius), ...] around vertical axis at (u0, d0)."""
        rows = []
        for y, r in profile_yr:
            rr = max(r, 1e-4)
            rows.append(self.row([
                (u0 + rr * cos(phase + 2 * pi * i / segs), y, d0 + rr * sin(phase + 2 * pi * i / segs))
                for i in range(segs)
            ]))
        self.loft(rows, closed=False, cap_ends=True)

    def ellipsoid(self, u0, y0, d0, ru, ry, rd, segs=12, rings=8):
        """Smooth sculpted ellipsoid centered at (u0, y0, d0)."""
        rows = []
        for j in range(rings + 1):
            phi = -pi / 2 + pi * j / rings
            cp = max(cos(phi), 0.015)
            sp = sin(phi)
            rows.append(self.row([
                (
                    u0 + ru * cp * cos(2 * pi * i / segs),
                    y0 + ry * sp,
                    d0 + rd * cp * sin(2 * pi * i / segs),
                )
                for i in range(segs)
            ]))
        self.loft(rows, closed=False, cap_ends=True)

    def tube_path(self, pts_uyd, radii, segs=10, cap_ends=True, closed=False):
        """Sweep circular cross-section along 3D path using parallel-transport frames (twist-free)."""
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

        # Initial frame
        tu, ty, td = tangents[0]
        ru, ry, rd = (0.0, 1.0, 0.0) if abs(tu) > 0.85 else (1.0, 0.0, 0.0)
        n1u, n1y, n1d = ty * rd - td * ry, td * ru - tu * rd, tu * ry - ty * ru
        l1 = sqrt(n1u * n1u + n1y * n1y + n1d * n1d) or 1.0
        n1 = (n1u / l1, n1y / l1, n1d / l1)
        n2 = (
            ty * n1[2] - td * n1[1],
            td * n1[0] - tu * n1[2],
            tu * n1[1] - ty * n1[0],
        )

        rows = []
        for i, (u, y, d) in enumerate(pts_uyd):
            if i > 0:
                tu, ty, td = tangents[i]
                # Project previous n1 orthogonal to new tangent
                dot = n1[0] * tu + n1[1] * ty + n1[2] * td
                p1 = (n1[0] - dot * tu, n1[1] - dot * ty, n1[2] - dot * td)
                lp = sqrt(p1[0] ** 2 + p1[1] ** 2 + p1[2] ** 2)
                if lp > 1e-6:
                    n1 = (p1[0] / lp, p1[1] / lp, p1[2] / lp)
                n2 = (
                    ty * n1[2] - td * n1[1],
                    td * n1[0] - tu * n1[2],
                    tu * n1[1] - ty * n1[0],
                )
            rad = radii[i] if isinstance(radii, (list, tuple)) else radii
            ring = []
            for s in range(segs):
                a = 2 * pi * s / segs
                ca, sa = cos(a), sin(a)
                ring.append((
                    u + rad * (ca * n1[0] + sa * n2[0]),
                    y + rad * (ca * n1[1] + sa * n2[1]),
                    d + rad * (ca * n1[2] + sa * n2[2]),
                ))
            rows.append(self.row(ring))
        self.loft(rows, closed=closed, cap_ends=cap_ends and not closed)

    def sweep_elevation(self, path_uy, section_td, closed=False):
        """Sweep 2D section [(normal_offset, d_proj), ...] along elevation curve [(u, y), ...]."""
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

    def export(self, name, factory, bevel=0.0, split_angle=0.56, uv=False):
        bpy.ops.wm.read_factory_settings(use_empty=True)
        mesh = bpy.data.meshes.new(name)
        mesh.from_pydata(self.verts, [], self.faces)
        if uv:
            uv_layer = mesh.uv_layers.new(name="UVMap")
            for poly_idx, poly in enumerate(mesh.polygons):
                u0, v0, u1, v1 = self.face_uvs[poly_idx]
                du, dv = u1 - u0, v1 - v0
                for li in poly.loop_indices:
                    co = mesh.vertices[mesh.loops[li].vertex_index].co
                    fx = abs(((co.x * 1.4 + co.y * 1.4) % 2.0) - 1.0)
                    fy = abs(((co.z * 2.0) % 2.0) - 1.0)
                    uv_layer.data[li].uv = (u0 + du * (0.12 + 0.76 * fx), v0 + dv * (0.12 + 0.76 * fy))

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
            f"Man Mo Temple Compound. Generated from studio/tools/man-mo-temple/{script_name}",
            uv=uv,
        )
