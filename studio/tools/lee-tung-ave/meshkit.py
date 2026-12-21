"""Shared Blender 5.2.6 LTS mesh-building helpers for Lee Tung Avenue (利東街).

Local architectural coordinates:
  u = horizontal along facade (+X in Three.js)
  y = vertical height (+Y in Three.js)
  d = outward projection (+Z in Three.js)
Converted to Blender Z-up right-handed coordinates via (u, -d, y) so
studio/tools/export_mesh.write_mesh maps (x, y, z)_Blender -> (x, z, -y)_Three = (u, y, d)_Three
with no mirror reversal.
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy
import bmesh

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from export_mesh import write_mesh


class MeshKit:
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

    def lathe(self, profile_yr, u0=0.0, d0=0.0, segs=18, phase=0.0,
              flute_amp=0.0, flute_n=0, sx=1.0, sz=1.0):
        rows = []
        for y, r in profile_yr:
            pts = []
            for i in range(segs):
                a = phase + 2 * pi * i / segs
                rr = r * (1.0 + flute_amp * cos(flute_n * a)) if flute_n > 0 else r
                pts.append((u0 + rr * sx * cos(a), y, d0 + rr * sz * sin(a)))
            rows.append(self.row(pts))
        self.loft(rows, closed=False, cap_ends=True)

    def tube_path(self, pts_uyd, rads, segs=10, cap_ends=True):
        """Sweep a circular cross-section along 3D polyline pts_uyd."""
        n = len(pts_uyd)
        rows = []
        for i, (u, y, d) in enumerate(pts_uyd):
            p0 = pts_uyd[max(0, i - 1)]
            p1 = pts_uyd[min(n - 1, i + 1)]
            tu, ty, td = p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]
            tl = (tu * tu + ty * ty + td * td) ** 0.5 or 1.0
            tu, ty, td = tu / tl, ty / tl, td / tl
            ref = (1.0, 0.0, 0.0) if abs(tu) < 0.85 else (0.0, 1.0, 0.0)
            b1u = ty * ref[2] - td * ref[1]
            b1y = td * ref[0] - tu * ref[2]
            b1d = tu * ref[1] - ty * ref[0]
            b1l = (b1u * b1u + b1y * b1y + b1d * b1d) ** 0.5 or 1.0
            b1u, b1y, b1d = b1u / b1l, b1y / b1l, b1d / b1l
            b2u = ty * b1d - td * b1y
            b2y = td * b1u - tu * b1d
            b2d = tu * b1y - ty * b1u
            r = rads[i] if isinstance(rads, (list, tuple)) else rads
            ring = []
            for k in range(segs):
                a = 2 * pi * k / segs
                ca, sa = cos(a), sin(a)
                ring.append((
                    u + r * (ca * b1u + sa * b2u),
                    y + r * (ca * b1y + sa * b2y),
                    d + r * (ca * b1d + sa * b2d),
                ))
            rows.append(self.row(ring))
        self.loft(rows, closed=False, cap_ends=cap_ends)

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
            f"Lee Tung Avenue. Generated from studio/tools/lee-tung-ave/{script_name}",
        )
