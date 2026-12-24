"""Shared Blender 5.2 mesh-building helpers for Lui Seng Chun (雷生春).

Local architectural coordinates:
  u = horizontal along facade (+X in Three.js)
  y = vertical height (+Y in Three.js)
  d = outward projection from wall (+Z in Three.js)
Convert to Blender Z-up right-handed coordinates via (u, -d, y) so export_mesh.write_mesh
maps (x, y, z)_Blender -> (x, z, -y)_Three = (u, y, d)_Three with no mirror reversal.
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin, pi, hypot, sqrt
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

    def prism_d(self, poly_uy, d0, d1):
        """Extrude 2D CCW polygon [(u, y), ...] along outward d from d0 to d1."""
        r0 = self.row([(u, y, d0) for u, y in poly_uy])
        r1 = self.row([(u, y, d1) for u, y in poly_uy])
        self.loft([r0, r1], closed=False, cap_ends=True)

    def prism_u(self, poly_yd, u0, u1):
        """Extrude 2D polygon [(y, d), ...] along width u from u0 to u1."""
        r0 = self.row([(u0, y, d) for y, d in poly_yd])
        r1 = self.row([(u1, y, d) for y, d in poly_yd])
        self.loft([r0, r1], closed=False, cap_ends=True)

    def lathe(self, profile_yr, u0=0.0, d0=0.0, segs=18, phase=0.0):
        """Revolve [(y, radius), ...] around vertical axis at (u0, d0)."""
        rows = []
        for y, r in profile_yr:
            rows.append(self.row([
                (u0 + r * cos(phase + 2 * pi * i / segs), y, d0 + r * sin(phase + 2 * pi * i / segs))
                for i in range(segs)
            ]))
        self.loft(rows, closed=False, cap_ends=True)

    def blob(self, u, y, d, ru, ry, rd, segs=10, rings=6):
        """Ellipsoid, upright axis."""
        rows = []
        for i in range(rings + 1):
            a = pi * (0.04 + 0.92 * i / rings)
            rows.append(self.row([(u + ru * sin(a) * cos(2 * pi * k / segs), y - ry * cos(a), d + rd * sin(a) * sin(2 * pi * k / segs)) for k in range(segs)]))
        self.loft(rows)

    def cylinder_d(self, u0, y0, d0, d1, radius, segs=18):
        """Horizontal cylinder projecting along d from d0 to d1."""
        r0 = self.row([
            (u0 + radius * cos(2 * pi * i / segs), y0 + radius * sin(2 * pi * i / segs), d0)
            for i in range(segs)
        ])
        r1 = self.row([
            (u0 + radius * cos(2 * pi * i / segs), y0 + radius * sin(2 * pi * i / segs), d1)
            for i in range(segs)
        ])
        self.loft([r0, r1], closed=False, cap_ends=True)

    def tube_path(self, pts_uyd, radius, segs=8, closed=False):
        """Sweep circular cross-section along 3D polyline [(u, y, d), ...]."""
        n = len(pts_uyd)
        if n < 2:
            return
        rows = []
        for i, p in enumerate(pts_uyd):
            p_prev = pts_uyd[(i - 1) % n] if (closed or i > 0) else pts_uyd[0]
            p_next = pts_uyd[(i + 1) % n] if (closed or i < n - 1) else pts_uyd[-1]
            tx, ty, tz = p_next[0] - p_prev[0], p_next[1] - p_prev[1], p_next[2] - p_prev[2]
            tl = sqrt(tx * tx + ty * ty + tz * tz) or 1.0
            tx, ty, tz = tx / tl, ty / tl, tz / tl
            ref = (0.0, 0.0, 1.0) if abs(tz) < 0.88 else (0.0, 1.0, 0.0)
            bx = ty * ref[2] - tz * ref[1]
            by = tz * ref[0] - tx * ref[2]
            bz = tx * ref[1] - ty * ref[0]
            bl = sqrt(bx * bx + by * by + bz * bz) or 1.0
            bx, by, bz = bx / bl, by / bl, bz / bl
            nx = by * tz - bz * ty
            ny = bz * tx - bx * tz
            nz = bx * ty - by * tx
            r = radius[i] if isinstance(radius, (list, tuple)) else radius
            ring = []
            for j in range(segs):
                a = 2 * pi * j / segs
                ca, sa = cos(a), sin(a)
                ring.append((
                    p[0] + r * (ca * bx + sa * nx),
                    p[1] + r * (ca * by + sa * ny),
                    p[2] + r * (ca * bz + sa * nz),
                ))
            rows.append(self.row(ring))
        self.loft(rows, closed=closed, cap_ends=not closed)

    def arch_mould(self, cx, cy, r_in, r_out, a0, a1, d0, d1, segs=24):
        """Swept arched moulding ring in (u, y) plane centered at (cx, cy), angle measured from +Y."""
        rows = []
        for i in range(segs + 1):
            a = a0 + (a1 - a0) * i / segs
            sa, ca = sin(a), cos(a)
            pts = [
                (cx + r_in * sa,  cy + r_in * ca,  d0),
                (cx + r_out * sa, cy + r_out * ca, d0),
                (cx + r_out * sa, cy + r_out * ca, d1),
                (cx + r_in * sa,  cy + r_in * ca,  d1),
            ]
            rows.append(self.row(pts))
        self.loft(rows, closed=False, cap_ends=True)

    def export(self, name, factory, bevel=0.0, split_angle=0.58, sculpt=None):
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
        if sculpt:
            # Closed parts fused into one skin: (voxel size, smoothing passes, share of the faces that is kept).
            voxel, passes, share = sculpt
            mod = obj.modifiers.new("Fuse", "REMESH")
            mod.mode = "VOXEL"
            mod.voxel_size = voxel
            mod = obj.modifiers.new("Soften", "SMOOTH")
            mod.factor, mod.iterations = 0.5, passes
            mod = obj.modifiers.new("Thin", "DECIMATE")
            mod.ratio = share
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
            f"Lui Seng Chun. Generated from studio/tools/lui-seng-chun/{script_name}",
        )
