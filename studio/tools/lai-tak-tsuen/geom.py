"""Shared Blender 5.2 mesh-building helpers for Lai Tak Tsuen (勵德邨).

Local architectural coordinates (matching Three.js Y-up right-handed axes):
  x = +X in Three.js
  y = +Y upward in Three.js
  z = +Z outward/front in Three.js
Converted to Blender Z-up right-handed coordinates via (x, -z, y) so
studio/tools/export_mesh.py write_mesh maps (bx, by, bz) -> (bx, bz, -by) = (x, y, z)
with zero mirroring or winding reversal.
"""
import sys

sys.dont_write_bytecode = True

from math import cos, sin, pi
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
        self.verts.extend((x, -z, y) for x, y, z in pts)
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

    def box(self, x0, y0, z0, w, h, d):
        hw, hh, hd = w * 0.5, h * 0.5, d * 0.5
        r0 = self.row([
            (x0 - hw, y0 - hh, z0 - hd),
            (x0 + hw, y0 - hh, z0 - hd),
            (x0 + hw, y0 + hh, z0 - hd),
            (x0 - hw, y0 + hh, z0 - hd),
        ])
        r1 = self.row([
            (x0 - hw, y0 - hh, z0 + hd),
            (x0 + hw, y0 - hh, z0 + hd),
            (x0 + hw, y0 + hh, z0 + hd),
            (x0 - hw, y0 + hh, z0 + hd),
        ])
        self.loft([r0, r1], closed=False, cap_ends=True)

    def radial_box(self, ang, r0, r1, y0, y1, half_t):
        """A box oriented radially at azimuth ang (0 along +Z, +pi/2 along +X)."""
        s, c = sin(ang), cos(ang)
        tx, tz = c, -s  # tangent direction
        def pt(r, y, u):
            return (r * s + u * tx, y, r * c + u * tz)
        row0 = self.row([
            pt(r0, y0, -half_t), pt(r0, y0, half_t),
            pt(r0, y1, half_t),  pt(r0, y1, -half_t),
        ])
        row1 = self.row([
            pt(r1, y0, -half_t), pt(r1, y0, half_t),
            pt(r1, y1, half_t),  pt(r1, y1, -half_t),
        ])
        self.loft([row0, row1], closed=False, cap_ends=True)

    def radial_taper_fin(self, ang, r_in, r_out, y0, y1, ht_base, ht_top, r_top_in=None):
        """A radially aligned tapered vertical concrete fin (for cylinder roof crowns)."""
        if r_top_in is None:
            r_top_in = r_in
        s, c = sin(ang), cos(ang)
        tx, tz = c, -s
        def pt(r, y, u):
            return (r * s + u * tx, y, r * c + u * tz)
        row_bot = self.row([
            pt(r_in, y0, -ht_base), pt(r_out, y0, -ht_base * 0.85),
            pt(r_out, y0, ht_base * 0.85), pt(r_in, y0, ht_base),
        ])
        row_top = self.row([
            pt(r_top_in, y1, -ht_top), pt(r_out - 0.03, y1, -ht_top * 0.82),
            pt(r_out - 0.03, y1, ht_top * 0.82), pt(r_top_in, y1, ht_top),
        ])
        self.loft([row_bot, row_top], closed=False, cap_ends=True)

    def sweep_arc(self, profile_ry, a0, a1, segs, closed=False):
        """Sweep a closed 2D cross-section [(r, y), ...] around Y axis from angle a0 to a1.
        Angle a=0 is +Z, a=+pi/2 is +X (x = r*sin(a), z = r*cos(a)).
        """
        rows = []
        count = segs if closed else segs + 1
        for i in range(count):
            t = i / segs
            ang = a0 + (a1 - a0) * t
            s, c = sin(ang), cos(ang)
            rows.append(self.row([(r * s, y, r * c) for r, y in profile_ry]))
        self.loft(rows, closed=closed, cap_ends=not closed)

    def strut(self, p0, p1, r, segs=6):
        dx, dy, dz = p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]
        L = (dx * dx + dy * dy + dz * dz) ** 0.5
        if L < 1e-6:
            return
        tx, ty, tz = dx / L, dy / L, dz / L
        if abs(ty) < 0.9:
            ax, ay, az = -tz, 0.0, tx
        else:
            ax, ay, az = 1.0, 0.0, 0.0
        al = (ax * ax + ay * ay + az * az) ** 0.5
        ax, ay, az = ax / al, ay / al, az / al
        bx = ty * az - tz * ay
        by = tz * ax - tx * az
        bz = tx * ay - ty * ax
        rings = []
        for p in (p0, p1):
            pts = []
            for i in range(segs):
                ang = 2.0 * pi * i / segs
                ca, sa = cos(ang) * r, sin(ang) * r
                pts.append((p[0] + ax * ca + bx * sa, p[1] + ay * ca + by * sa, p[2] + az * ca + bz * sa))
            rings.append(self.row(pts))
        self.loft(rings, closed=False, cap_ends=True)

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
            f"Lai Tak Tsuen. Generated from studio/tools/lai-tak-tsuen/{script_name}",
        )
