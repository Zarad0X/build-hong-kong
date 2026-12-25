"""Shared Blender 5.2 mesh-building helpers for Yau Ma Tei Theatre & Red Brick Building.

Local architectural coordinates:
  u = horizontal along facade (+X in Three.js)
  y = vertical height (+Y in Three.js)
  d = outward projection from wall (+Z in Three.js)
Convert to Blender Z-up right-handed coordinates via (u, -d, y) so export_mesh.write_mesh
maps (x, y, z)_Blender -> (x, z, -y)_Three = (u, y, d)_Three with no mirror reversal.
"""
import sys

sys.dont_write_bytecode = True

from math import cos, sin, pi, hypot
from pathlib import Path
import bpy
import bmesh

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from export_mesh import write_mesh


class Builder:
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
        """Axis-aligned box centered at (u0, y0, d0) with sizes (w, h, dep)."""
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

    def prism(self, poly_uy, d0, d1):
        """Extrude a 2D polygon [(u, y), ...] from d0 to d1."""
        r0 = self.row([(u, y, d0) for u, y in poly_uy])
        r1 = self.row([(u, y, d1) for u, y in poly_uy])
        self.loft([r0, r1], closed=False, cap_ends=True)

    def lathe(self, profile_yr, u0=0.0, d0=0.0, segs=24, phase=0.0):
        """Revolve [(y, radius), ...] around vertical axis at (u0, d0)."""
        rows = []
        for y, r in profile_yr:
            rows.append(self.row([
                (u0 + r * cos(phase + 2 * pi * i / segs), y, d0 + r * sin(phase + 2 * pi * i / segs))
                for i in range(segs)
            ]))
        self.loft(rows, closed=False, cap_ends=True)

    def tube_path(self, pts_uyd, radii, segs=12, cap_ends=True):
        """Sweep circular cross-section along 3D path [(u, y, d), ...]."""
        rows = []
        n = len(pts_uyd)
        for i, (u, y, d) in enumerate(pts_uyd):
            p0 = pts_uyd[max(i - 1, 0)]
            p1 = pts_uyd[min(i + 1, n - 1)]
            tu, ty, td = p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]
            tl = (tu * tu + ty * ty + td * td) ** 0.5 or 1.0
            tu, ty, td = tu / tl, ty / tl, td / tl
            # Reference vector (1, 0, 0) unless parallel to tangent
            ru, ry, rd = (0.0, 1.0, 0.0) if abs(tu) > 0.9 else (1.0, 0.0, 0.0)
            # n1 = cross(t, r)
            n1u = ty * rd - td * ry
            n1y = td * ru - tu * rd
            n1d = tu * ry - ty * ru
            n1l = (n1u * n1u + n1y * n1y + n1d * n1d) ** 0.5 or 1.0
            n1u, n1y, n1d = n1u / n1l, n1y / n1l, n1d / n1l
            # n2 = cross(t, n1)
            n2u = ty * n1d - td * n1y
            n2y = td * n1u - tu * n1d
            n2d = tu * n1y - ty * n1u
            rad = radii[i] if isinstance(radii, (list, tuple)) else radii
            ring = []
            for s in range(segs):
                a = 2 * pi * s / segs
                ca, sa = cos(a), sin(a)
                ring.append((
                    u + rad * (ca * n1u + sa * n2u),
                    y + rad * (ca * n1y + sa * n2y),
                    d + rad * (ca * n1d + sa * n2d),
                ))
            rows.append(self.row(ring))
        self.loft(rows, closed=False, cap_ends=cap_ends)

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

    def export(self, name, factory, bevel=0.0, split_angle=0.58, uv_fn=None, normals=False, stable=True):
        bpy.ops.wm.read_factory_settings(use_empty=True)
        mesh = bpy.data.meshes.new(name)
        mesh.from_pydata(self.verts, [], self.faces)
        bm = bmesh.new()
        bm.from_mesh(mesh)
        bmesh.ops.remove_doubles(bm, verts=list(bm.verts), dist=1e-5)
        bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))
        if uv_fn is not None:
            uv_layer = bm.loops.layers.uv.new("UVMap")
            for face in bm.faces:
                uv_fn(face, uv_layer)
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
        write_mesh(
            eval_obj.data,
            factory,
            out_path,
            f"Yau Ma Tei Theatre & Red Brick Building. Generated from studio/tools/ymt-theatre/{Path(sys.argv[sys.argv.index('-P')+1]).name}",
            uv=uv_fn is not None,
            normals=normals,
            stable=stable,
        )
