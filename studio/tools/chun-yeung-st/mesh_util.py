"""Shared Blender 5.2.6 mesh-building helpers for Chun Yeung Street Market (North Point).

Local architectural coordinates:
  u = horizontal (+X in Three.js)
  y = vertical (+Y in Three.js)
  d = forward/outward (+Z in Three.js)
Converted to Blender Z-up via (u, -d, y) so studio/tools/export_mesh.py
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

    def tube(self, p0, p1, r0, r1=None, segs=8, cap=True):
        if r1 is None:
            r1 = r0
        dx, dy, dz = p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]
        length = hypot(dx, hypot(dy, dz))
        if length < 1e-6:
            return
        tx, ty, tz = dx / length, dy / length, dz / length
        ax, ay, az = (0.0, 1.0, 0.0) if abs(ty) < 0.9 else (1.0, 0.0, 0.0)
        nx = ty * az - tz * ay
        ny = tz * ax - tx * az
        nz = tx * ay - ty * ax
        nl = hypot(nx, hypot(ny, nz)) or 1.0
        nx, ny, nz = nx / nl, ny / nl, nz / nl
        bx = ty * nz - tz * ny
        by = tz * nx - tx * nz
        bz = tx * ny - ty * nx
        ring0, ring1 = [], []
        for i in range(segs):
            a = 2.0 * pi * i / segs
            ca, sa = cos(a), sin(a)
            ox, oy, oz = nx * ca + bx * sa, ny * ca + by * sa, nz * ca + bz * sa
            ring0.append((p0[0] + ox * r0, p0[1] + oy * r0, p0[2] + oz * r0))
            ring1.append((p1[0] + ox * r1, p1[1] + oy * r1, p1[2] + oz * r1))
        self.loft([self.row(ring0), self.row(ring1)], closed=False, cap_ends=cap)

    def poly_tube(self, pts, radius, segs=8, cap=True):
        if len(pts) < 2:
            return
        rows = []
        n = len(pts)
        prev_n = None
        for i, p in enumerate(pts):
            if i == 0:
                t = (pts[1][0] - p[0], pts[1][1] - p[1], pts[1][2] - p[2])
            elif i == n - 1:
                t = (p[0] - pts[-2][0], p[1] - pts[-2][1], p[2] - pts[-2][2])
            else:
                t = (pts[i + 1][0] - pts[i - 1][0], pts[i + 1][1] - pts[i - 1][1], pts[i + 1][2] - pts[i - 1][2])
            tl = hypot(t[0], hypot(t[1], t[2])) or 1.0
            tx, ty, tz = t[0] / tl, t[1] / tl, t[2] / tl
            if prev_n is None:
                ax, ay, az = (0.0, 1.0, 0.0) if abs(ty) < 0.9 else (1.0, 0.0, 0.0)
                nx = ty * az - tz * ay
                ny = tz * ax - tx * az
                nz = tx * ay - ty * ax
            else:
                dot = prev_n[0] * tx + prev_n[1] * ty + prev_n[2] * tz
                nx, ny, nz = prev_n[0] - dot * tx, prev_n[1] - dot * ty, prev_n[2] - dot * tz
            nl = hypot(nx, hypot(ny, nz)) or 1.0
            nx, ny, nz = nx / nl, ny / nl, nz / nl
            prev_n = (nx, ny, nz)
            bx = ty * nz - tz * ny
            by = tz * nx - tx * nz
            bz = tx * ny - ty * nx
            r_cur = radius[i] if isinstance(radius, (list, tuple)) else radius
            ring = []
            for j in range(segs):
                a = 2.0 * pi * j / segs
                ca, sa = cos(a), sin(a)
                ring.append((
                    p[0] + (nx * ca + bx * sa) * r_cur,
                    p[1] + (ny * ca + by * sa) * r_cur,
                    p[2] + (nz * ca + bz * sa) * r_cur,
                ))
            rows.append(self.row(ring))
        self.loft(rows, closed=False, cap_ends=cap)

    def ellipsoid(self, u0, y0, d0, ru, ry, rd, nu=10, nv=6):
        rows = []
        for iv in range(1, nv):
            phi = -pi / 2.0 + pi * iv / nv
            cp, sp = cos(phi), sin(phi)
            ring = []
            for iu in range(nu):
                th = 2.0 * pi * iu / nu
                ring.append((u0 + ru * cp * cos(th), y0 + ry * sp, d0 + rd * cp * sin(th)))
            rows.append(self.row(ring))
        self.loft(rows, closed=False, cap_ends=True)

    def revolve_y(self, profile, u0=0.0, d0=0.0, segs=18, cap_bot=True, cap_top=True):
        """Revolve (radius, y) profile around vertical axis (u0, *, d0)."""
        rows = []
        for rad, yy in profile:
            ring = []
            for i in range(segs):
                a = 2.0 * pi * i / segs
                ring.append((u0 + rad * cos(a), yy, d0 + rad * sin(a)))
            rows.append(self.row(ring))
        self.loft(rows, closed=False, cap_ends=False)
        if cap_bot:
            self.faces.append(rows[0][::-1])
        if cap_top:
            self.faces.append(rows[-1])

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
            f"Chun Yeung Street Market (North Point). Generated from studio/tools/chun-yeung-st/{script_name}",
            stable=True,
        )
