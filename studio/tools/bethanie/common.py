"""Shared Blender 5.2.6 LTS mesh-building helpers for Béthanie (伯大尼修院).

Local architectural coordinates:
  u = horizontal along facade (+X in Three.js)
  y = vertical height (+Y in Three.js)
  d = outward projection from wall (+Z in Three.js)
Converted to Blender Z-up right-handed coords via (u, -d, y) so export_mesh.write_mesh
maps (x, y, z)_Blender -> (x, z, -y)_Three = (u, y, d)_Three without mirroring.
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin, pi, hypot, acos
from pathlib import Path
import bpy
import bmesh

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from export_mesh import write_mesh


def pointed_arch_pts(u_center, y_spring, half_w, rise, segs=10):
    """Return [(u, y), ...] from left spring -> apex -> right spring along a two-center Gothic arch."""
    # Two-center circular arc passing through (±half_w, 0) and (0, rise):
    # Radius R = (half_w^2 + rise^2) / (2 * half_w) when center lies on y_spring line at (half_w - R, y_spring)
    r = (half_w * half_w + rise * rise) / (2.0 * half_w)
    cx_l = u_center + (r - half_w)   # center for left half-arch (at u < u_center)
    cx_r = u_center - (r - half_w)   # center for right half-arch (at u > u_center)
    a_apex = acos(max(-1.0, min(1.0, (r - half_w) / r)))  # angle from horizontal to apex
    pts = []
    # Left half: angle pi -> pi - a_apex
    for i in range(segs):
        a = pi - a_apex * (i / segs)
        pts.append((cx_l + r * cos(a), y_spring + r * sin(a)))
    pts.append((u_center, y_spring + rise))
    # Right half: angle a_apex -> 0
    for i in range(1, segs + 1):
        a = a_apex * (1.0 - i / segs)
        pts.append((cx_r + r * cos(a), y_spring + r * sin(a)))
    return pts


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

    def prism_uy(self, poly_uy, d0, d1):
        r0 = self.row([(u, y, d0) for u, y in poly_uy])
        r1 = self.row([(u, y, d1) for u, y in poly_uy])
        self.loft([r0, r1], closed=False, cap_ends=True)

    def prism_dy(self, poly_dy, u0, u1):
        """Extrude 2D polygon [(d, y), ...] along u from u0 to u1."""
        r0 = self.row([(u0, y, d) for d, y in poly_dy])
        r1 = self.row([(u1, y, d) for d, y in poly_dy])
        self.loft([r0, r1], closed=False, cap_ends=True)

    def lathe_y(self, profile_yr, u0=0.0, d0=0.0, segs=8, phase=0.0):
        rows = []
        for y, r in profile_yr:
            rows.append(self.row([
                (u0 + r * cos(phase + 2.0 * pi * i / segs), y, d0 + r * sin(phase + 2.0 * pi * i / segs))
                for i in range(segs)
            ]))
        self.loft(rows, closed=False, cap_ends=True)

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

    def ring_uy(self, uc, yc, r_mid, rad_half_w, d0, d1, segs=16):
        """Hollow circular/polygonal stone tracery ring in the (u, y) plane."""
        path = [(uc + r_mid * cos(2.0 * pi * i / segs), yc + r_mid * sin(2.0 * pi * i / segs)) for i in range(segs)]
        sec = [
            (-rad_half_w, d0),
            (rad_half_w, d0),
            (rad_half_w, d1),
            (-rad_half_w, d1),
        ]
        self.sweep_uy(path, sec, closed=True)

    def quatrefoil(self, uc, yc, outer_r, bar_w, d0, d1, cusp_r_ratio=0.40):
        """Outer moulded stone ring with 4 carved inner Gothic cusps forming a quatrefoil."""
        self.ring_uy(uc, yc, outer_r - bar_w * 0.5, bar_w * 0.5, d0, d1, segs=20)
        # 4 diagonal cusps pointing inward at 45°, 135°, 225°, 315°
        for k in range(4):
            ang = pi * 0.25 + k * pi * 0.5
            ca, sa = cos(ang), sin(ang)
            tx, ty = -sa, ca
            r_base = outer_r - bar_w * 0.65
            r_tip = outer_r * (1.0 - cusp_r_ratio)
            hw = outer_r * 0.16
            poly = [
                (uc + r_base * ca - hw * tx, yc + r_base * sa - hw * ty),
                (uc + r_tip * ca, yc + r_tip * sa),
                (uc + r_base * ca + hw * tx, yc + r_base * sa + hw * ty),
            ]
            self.prism_uy(poly, d0 + 0.008, d1 - 0.008)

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
            mod.segments = 1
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
            f"Béthanie (Pok Fu Lam, 1875). Generated from studio/tools/bethanie/{script_name}",
            stable=True,
        )
