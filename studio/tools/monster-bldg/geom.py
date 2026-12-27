"""Shared Blender 5.2 mesh-building helpers for Monster Building (益昌大廈・怪獸大廈).

Local architectural coordinates:
  u = horizontal along facade (+X in Three.js)
  y = vertical height (+Y in Three.js)
  d = outward projection from wall (+Z in Three.js)
Convert to Blender Z-up right-handed coordinates via (u, -d, y) so export_mesh.write_mesh
maps (x, y, z)_Blender -> (x, z, -y)_Three = (u, y, d)_Three with no mirror reversal.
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

    def strut(self, p0, p1, r, segs=6):
        du, dy, dd = p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]
        L = (du * du + dy * dy + dd * dd) ** 0.5
        if L < 1e-6:
            return
        tu, ty, td = du / L, dy / L, dd / L
        if abs(ty) < 0.9:
            ax, ay, az = -td, 0.0, tu
        else:
            ax, ay, az = 1.0, 0.0, 0.0
        al = (ax * ax + ay * ay + az * az) ** 0.5
        ax, ay, az = ax / al, ay / al, az / al
        bx = ty * az - td * ay
        by = td * ax - tu * az
        bz = tu * ay - ty * ax
        rings = []
        for p in (p0, p1):
            pts = []
            for i in range(segs):
                ang = 2.0 * pi * i / segs
                ca, sa = cos(ang) * r, sin(ang) * r
                pts.append((p[0] + ax * ca + bx * sa, p[1] + ay * ca + by * sa, p[2] + az * ca + bz * sa))
            rings.append(self.row(pts))
        self.loft(rings, closed=False, cap_ends=True)

    def ring_tube(self, u0, y0, d0, r_outer, r_inner, depth, axis="d", segs=16):
        def pt(r, ang, zoff):
            c, s = r * cos(ang), r * sin(ang)
            if axis == "d":
                return (u0 + c, y0 + s, d0 + zoff)
            if axis == "y":
                return (u0 + c, y0 + zoff, d0 + s)
            return (u0 + zoff, y0 + c, d0 + s)

        hd = depth / 2.0
        rows = []
        for i in range(segs):
            ang = 2.0 * pi * i / segs
            rows.append(self.row([
                pt(r_outer, ang, -hd),
                pt(r_outer, ang, +hd),
                pt(r_inner, ang, +hd),
                pt(r_inner, ang, -hd),
            ]))
        self.loft(rows, closed=True, cap_ends=False)

    def corrugated_roof(self, u0, u1, y_back, d_back, y_front, d_front, waves=14, amp=0.022, thick=0.018):
        """Sloped corrugated sheet-metal roof extruded along slope from (y_back, d_back) to (y_front, d_front)."""
        steps = waves * 2
        # Build cross-section ribbon along u at back edge and front edge
        top_b, bot_b, top_f, bot_f = [], [], [], []
        for i in range(steps + 1):
            t = i / steps
            u = u0 + (u1 - u0) * t
            dy_wave = amp * (1.0 if i % 2 == 0 else -1.0)
            top_b.append((u, y_back + dy_wave + thick * 0.5, d_back))
            bot_b.append((u, y_back + dy_wave - thick * 0.5, d_back))
            top_f.append((u, y_front + dy_wave + thick * 0.5, d_front))
            bot_f.append((u, y_front + dy_wave - thick * 0.5, d_front))
        r_b = self.row(top_b + bot_b[::-1])
        r_f = self.row(top_f + bot_f[::-1])
        self.loft([r_b, r_f], closed=False, cap_ends=True)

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
            f"Monster Building. Generated from studio/tools/monster-bldg/{script_name}",
        )
