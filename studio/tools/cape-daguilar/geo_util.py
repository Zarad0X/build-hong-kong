"""Shared Blender 5.2 mesh helper for Cape D'Aguilar Lighthouse (鶴咀燈塔).

Architectural coordinate convention (all units metres):
  u = local +X (North 7° in world when heading=277°)
  y = local +Y (Vertical up)
  d = local +Z (East 97° in world, facing the arched entrance doorway)
Converted to Blender right-handed Z-up via (u, -d, y) so studio/tools/export_mesh.py
maps (x, y, z)_Blender -> (x, z, -y)_Three = (u, y, d)_Three without mirroring.
"""
import sys

sys.dont_write_bytecode = True

from math import cos, hypot, pi, sin
from pathlib import Path
import bmesh
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from export_mesh import write_mesh


def shaft_radius(y):
    """Exact battered whitewashed masonry shaft outer radius r(y) above terrace (y=0)."""
    return 2.835 - (2.835 - 2.355) * (y - 1.48) / (8.45 - 1.48)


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

    def lathe(self, profile_yr, u0=0.0, d0=0.0, segs=48, phase=0.0, cap_bot=True, cap_top=True):
        """Revolve [(y, r), ...] around vertical axis (u0, d0)."""
        rows = []
        for y, r in profile_yr:
            rows.append(
                self.row(
                    [
                        (
                            u0 + r * cos(phase + 2.0 * pi * i / segs),
                            y,
                            d0 + r * sin(phase + 2.0 * pi * i / segs),
                        )
                        for i in range(segs)
                    ]
                )
            )
        if cap_bot:
            self.faces.append(rows[0][::-1])
        if cap_top:
            self.faces.append(rows[-1])
        for a, b in zip(rows, rows[1:]):
            n = len(a)
            for i in range(n):
                self.faces.append([a[i - 1], a[i], b[i], b[i - 1]])

    def cyl_block(self, a0, a1, y0, y1, r_in, r_out, chamfer=0.026, segs=3, bulge=0.0):
        """Curved chamfered granite block spanning azimuth [a0, a1] (radians from +Z toward +X),
        height [y0, y1], inner radius r_in, outer radius r_out.
        """
        c = min(chamfer, (y1 - y0) * 0.28, abs(a1 - a0) * r_out * 0.22)
        da = c / max(r_out, 0.5)
        r_mid = r_out - c * 0.85
        angs = [a0]
        for k in range(segs + 1):
            t = k / segs
            angs.append(a0 + da + (a1 - a0 - 2.0 * da) * t)
        angs.append(a1)

        rows = []
        for idx, a in enumerate(angs):
            is_end = idx == 0 or idx == len(angs) - 1
            u_frac = 0.0 if is_end else sin(pi * (idx - 1) / max(segs, 1))
            ro = r_mid if is_end else (r_out + bulge * u_frac)
            sa, ca = sin(a), cos(a)
            if is_end:
                pts = [
                    (r_in * sa, y0 + c * 0.25, r_in * ca),
                    (r_mid * sa, y0 + c * 0.25, r_mid * ca),
                    (r_mid * sa, y0 + c, r_mid * ca),
                    (r_mid * sa, y1 - c, r_mid * ca),
                    (r_mid * sa, y1 - c * 0.25, r_mid * ca),
                    (r_in * sa, y1 - c * 0.25, r_in * ca),
                ]
            else:
                pts = [
                    (r_in * sa, y0, r_in * ca),
                    (r_mid * sa, y0, r_mid * ca),
                    (ro * sa, y0 + c, ro * ca),
                    (ro * sa, y1 - c, ro * ca),
                    (r_mid * sa, y1, r_mid * ca),
                    (r_in * sa, y1, r_in * ca),
                ]
            rows.append(self.row(pts))
        self.loft(rows, closed=False, cap_ends=True)

    def sweep_2d_strap(self, pts_uy, half_w, d0, d1, closed=False):
        """Sweep a rectangular wrought-iron bar of width 2*half_w and depth [d0, d1]
        along a 2D polyline [(u, y), ...] in the doorway plane.
        """
        n = len(pts_uy)
        if n < 2:
            return
        rows = []
        for i, (u, y) in enumerate(pts_uy):
            if closed:
                a = pts_uy[(i - 1) % n]
                b = pts_uy[(i + 1) % n]
            else:
                a = pts_uy[max(i - 1, 0)]
                b = pts_uy[min(i + 1, n - 1)]
            du, dy = b[0] - a[0], b[1] - a[1]
            ln = hypot(du, dy) or 1.0
            nu, ny = -dy / ln, du / ln
            rows.append(
                self.row(
                    [
                        (u - nu * half_w, y - ny * half_w, d0),
                        (u + nu * half_w, y + ny * half_w, d0),
                        (u + nu * half_w, y + ny * half_w, d1),
                        (u - nu * half_w, y - ny * half_w, d1),
                    ]
                )
            )
        self.loft(rows, closed=closed, cap_ends=not closed)

    def box(self, u0, y0, d0, w, h, dep):
        hw, hh, hd = w / 2.0, h / 2.0, dep / 2.0
        r0 = self.row(
            [
                (u0 - hw, y0 - hh, d0 - hd),
                (u0 + hw, y0 - hh, d0 - hd),
                (u0 + hw, y0 + hh, d0 - hd),
                (u0 - hw, y0 + hh, d0 - hd),
            ]
        )
        r1 = self.row(
            [
                (u0 - hw, y0 - hh, d0 + hd),
                (u0 + hw, y0 - hh, d0 + hd),
                (u0 + hw, y0 + hh, d0 + hd),
                (u0 - hw, y0 + hh, d0 + hd),
            ]
        )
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
            f"Cape D'Aguilar Lighthouse. Generated from studio/tools/cape-daguilar/{script_name}",
        )
