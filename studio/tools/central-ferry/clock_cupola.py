import sys
sys.dont_write_bytecode = True

"""Edwardian Clock Tower ribbed ogee cupola, bracketed eaves cornice, corner finials,
arched lucarne dormers, and weathervane spire for Central Star Ferry Pier (2006).
Local origin at base of eaves cornice (Y=0 in Three.js -> Z=0 in Blender).
"""
import math
from pathlib import Path
import bpy
import bmesh
from mathutils import Matrix, Vector

TOOLS_DIR = Path(__file__).resolve().parent.parent
if str(TOOLS_DIR) not in sys.path:
    sys.path.insert(0, str(TOOLS_DIR))
from export_mesh import write_mesh


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def add_box(bm, cx, cy, cz, sx, sy, sz, rot_z=0.0):
    m = Matrix.Translation((cx, cy, cz)) @ Matrix.Rotation(rot_z, 4, "Z") @ Matrix.Diagonal((sx, sy, sz, 1.0))
    bmesh.ops.create_cube(bm, size=1.0, matrix=m)


def add_cylinder(bm, cx, cy, cz, r1, r2, h, segs=16, rot_x=0.0, rot_y=0.0, rot_z=0.0):
    m = (
        Matrix.Translation((cx, cy, cz))
        @ Matrix.Rotation(rot_z, 4, "Z")
        @ Matrix.Rotation(rot_y, 4, "Y")
        @ Matrix.Rotation(rot_x, 4, "X")
    )
    bmesh.ops.create_cone(
        bm,
        cap_ends=True,
        cap_tris=False,
        segments=segs,
        radius1=r1,
        radius2=r2,
        depth=h,
        matrix=m,
    )


def add_dome_cupola(bm, z_base=0.92, dome_h=2.55, r_base=2.25, segs=24, rings=12):
    """Octagonal-to-round ribbed Edwardian ogee cupola dome."""
    ring_verts = []
    for i in range(rings + 1):
        t = i / rings
        # Classic Edwardian bell/ogee dome profile: swells gracefully then tapers cleanly into lantern base
        angle = t * (math.pi * 0.5)
        r = r_base * (math.cos(angle) ** 0.78) * (1.0 + 0.055 * math.sin(t * math.pi))
        if i == rings:
            r = 0.42
        z = z_base + dome_h * (math.sin(angle) ** 0.92)
        verts = []
        for j in range(segs):
            a = (j / segs) * 2.0 * math.pi + math.pi / segs
            # Subtle 8-lobe Edwardian rib modulation
            lobe = 1.0 + 0.032 * math.cos(8.0 * (a - math.pi / segs)) * (1.0 - 0.75 * t)
            # Slightly square-rounded transition near base matching 4-sided clock shaft
            sq = 1.0 + 0.055 * (1.0 - t) * (1.0 / max(abs(math.cos(a)), abs(math.sin(a)), 0.72) - 1.0)
            rr = r * lobe * sq
            verts.append(bm.verts.new((rr * math.cos(a), rr * math.sin(a), z)))
        ring_verts.append(verts)

    for i in range(rings):
        for j in range(segs):
            jn = (j + 1) % segs
            bm.faces.new((ring_verts[i][j], ring_verts[i][jn], ring_verts[i + 1][jn], ring_verts[i + 1][j]))
    bm.faces.new(ring_verts[-1])
    bm.faces.new(list(reversed(ring_verts[0])))

    # 8 raised sculpted cupola ribs running up the meridian seams
    for k in range(8):
        a = k * (math.pi / 4.0) + math.pi / 8.0
        for i in range(rings):
            t0, t1 = i / rings, (i + 1) / rings
            a0, a1 = t0 * math.pi * 0.5, t1 * math.pi * 0.5
            r0 = r_base * (math.cos(a0) ** 0.78) * (1.0 + 0.055 * math.sin(t0 * math.pi)) * 1.03 + 0.04
            r1 = (0.45 if i + 1 == rings else r_base * (math.cos(a1) ** 0.78) * (1.0 + 0.055 * math.sin(t1 * math.pi)) * 1.03 + 0.04)
            z0 = z_base + dome_h * (math.sin(a0) ** 0.92)
            z1 = z_base + dome_h * (math.sin(a1) ** 0.92)
            p0 = Vector((r0 * math.cos(a), r0 * math.sin(a), z0))
            p1 = Vector((r1 * math.cos(a), r1 * math.sin(a), z1))
            mid = (p0 + p1) * 0.5
            seg_vec = p1 - p0
            seg_len = seg_vec.length
            if seg_len < 1e-4:
                continue
            q = Vector((0, 0, 1)).rotation_difference(seg_vec.normalized())
            m = Matrix.Translation(mid) @ q.to_matrix().to_4x4() @ Matrix.Diagonal((0.11, 0.11, seg_len * 1.06, 1.0))
            bmesh.ops.create_cube(bm, size=1.0, matrix=m)


def add_lucarne_dormer(bm, rot_z, z_base=0.92):
    """Arched Edwardian pediment lucarne dormer projecting on each of the 4 cardinal sides."""
    rot = Matrix.Rotation(rot_z, 4, "Z")
    # Hood frame cheeks + arched gable pediment around dormer opening
    w_half = 0.72
    depth = 0.62
    y_out = 2.08
    # Two cheek pilasters
    for sx in (-1.0, 1.0):
        p = rot @ Vector((sx * w_half, y_out, z_base + 0.52))
        add_box(bm, p.x, p.y, p.z, 0.18, depth, 1.04, rot_z)
    # Recessed back baffle
    p_back = rot @ Vector((0.0, y_out - 0.16, z_base + 0.56))
    add_box(bm, p_back.x, p_back.y, p_back.z, 1.28, 0.14, 1.12, rot_z)
    # Semicircular arched hood moulding over the dormer (7 segments)
    n_arc = 8
    r_in, r_out = 0.60, 0.84
    zc = z_base + 0.96
    for i in range(n_arc):
        t0 = math.pi * i / n_arc
        t1 = math.pi * (i + 1) / n_arc
        pts = [
            Vector((r_in * math.cos(t0), y_out - depth * 0.45, zc + r_in * math.sin(t0))),
            Vector((r_out * math.cos(t0), y_out - depth * 0.45, zc + r_out * math.sin(t0))),
            Vector((r_out * math.cos(t1), y_out - depth * 0.45, zc + r_out * math.sin(t1))),
            Vector((r_in * math.cos(t1), y_out - depth * 0.45, zc + r_in * math.sin(t1))),
            Vector((r_in * math.cos(t0), y_out + depth * 0.55, zc + r_in * math.sin(t0))),
            Vector((r_out * math.cos(t0), y_out + depth * 0.55, zc + r_out * math.sin(t0))),
            Vector((r_out * math.cos(t1), y_out + depth * 0.55, zc + r_out * math.sin(t1))),
            Vector((r_in * math.cos(t1), y_out + depth * 0.55, zc + r_in * math.sin(t1))),
        ]
        vs = [bm.verts.new(rot @ pt) for pt in pts]
        bm.faces.new((vs[0], vs[1], vs[2], vs[3]))
        bm.faces.new((vs[7], vs[6], vs[5], vs[4]))
        bm.faces.new((vs[1], vs[5], vs[6], vs[2]))
        bm.faces.new((vs[0], vs[3], vs[7], vs[4]))
        if i == 0:
            bm.faces.new((vs[0], vs[4], vs[5], vs[1]))
        if i == n_arc - 1:
            bm.faces.new((vs[3], vs[2], vs[6], vs[7]))
    # Keystone finial atop dormer arch
    pk = rot @ Vector((0.0, y_out + 0.08, zc + r_out + 0.08))
    add_box(bm, pk.x, pk.y, pk.z, 0.24, depth * 0.9, 0.24, rot_z)


def add_corner_finial(bm, sx, sy, z_top=0.92):
    """Iconic upturned Edwardian corner acroterion / scrolled pinnacle at the 4 eaves corners."""
    x0, y0 = sx * 2.72, sy * 2.72
    rot_z = math.atan2(sy, sx) - math.pi * 0.25
    # Stepped corner pedestal block
    add_box(bm, x0, y0, z_top + 0.14, 0.42, 0.42, 0.28, rot_z)
    # Upturned flaring horn/finial curving outward and upward like Central Pier clock tower corners
    dx, dy = sx * 0.14, sy * 0.14
    add_cylinder(bm, x0 + dx * 0.6, y0 + dy * 0.6, z_top + 0.44, 0.17, 0.08, 0.46, segs=8)
    add_cylinder(bm, x0 + dx * 1.1, y0 + dy * 1.1, z_top + 0.72, 0.11, 0.02, 0.22, segs=8)
    # Sculpted volute shoulder scroll sitting inside corner
    add_cylinder(bm, x0 - dx * 1.3, y0 - dy * 1.3, z_top + 0.34, 0.20, 0.16, 0.42, segs=10)


def build_cupola():
    clear_scene()
    bm = bmesh.new()

    # 1. Stepped Edwardian overhanging cornice & frieze with bracketed modillions (z = 0.0 .. 0.92)
    add_box(bm, 0, 0, 0.12, 4.96, 4.96, 0.24)
    add_box(bm, 0, 0, 0.36, 5.26, 5.26, 0.24)
    add_box(bm, 0, 0, 0.64, 5.66, 5.66, 0.32)
    add_box(bm, 0, 0, 0.86, 5.96, 5.96, 0.14)
    # Modillion / scroll brackets around all 4 sides under the overhanging cornice
    for side in range(4):
        rot_z = side * math.pi * 0.5
        rot = Matrix.Rotation(rot_z, 4, "Z")
        for u in (-2.05, -1.55, -1.05, -0.55, 0.0, 0.55, 1.05, 1.55, 2.05):
            p = rot @ Vector((u, 2.66, 0.42))
            add_box(bm, p.x, p.y, p.z, 0.14, 0.34, 0.28, rot_z)
            p2 = rot @ Vector((u, 2.54, 0.22))
            add_box(bm, p2.x, p2.y, p2.z, 0.12, 0.22, 0.20, rot_z)

    # 2. Plinth drum & ribbed Edwardian dome cupola (z = 0.92 .. 3.47)
    add_box(bm, 0, 0, 1.06, 4.64, 4.64, 0.28)
    add_dome_cupola(bm, z_base=1.08, dome_h=2.36, r_base=2.24, segs=24, rings=10)

    # 3. Four arched pediment lucarne dormers on cardinal faces
    for side in range(4):
        add_lucarne_dormer(bm, side * math.pi * 0.5, z_base=0.96)

    # 4. Four corner upturned Edwardian finials/acroteria
    for sx in (-1.0, 1.0):
        for sy in (-1.0, 1.0):
            add_corner_finial(bm, sx, sy, z_top=0.92)

    # 5. Apex collar, spherical orb finial, slender copper spire mast, and directional weathervane (z = 3.44 .. 8.35)
    add_cylinder(bm, 0, 0, 3.54, 0.56, 0.42, 0.26, segs=12)
    add_cylinder(bm, 0, 0, 3.82, 0.38, 0.24, 0.34, segs=12)
    # Sculpted orb
    bmesh.ops.create_icosphere(bm, subdivisions=2, radius=0.28, matrix=Matrix.Translation((0, 0, 4.18)))
    # Tapered mast spire
    add_cylinder(bm, 0, 0, 6.25, 0.085, 0.025, 3.95, segs=10)
    # Decorative collars along spire
    add_cylinder(bm, 0, 0, 4.62, 0.14, 0.10, 0.14, segs=10)
    add_cylinder(bm, 0, 0, 6.90, 0.09, 0.09, 0.10, segs=10)
    # Cardinal cross-arms (N/S/E/W) and weathervane arrow
    add_cylinder(bm, 0, 0, 6.90, 0.022, 0.022, 1.15, segs=6, rot_x=math.pi * 0.5)
    add_cylinder(bm, 0, 0, 6.90, 0.022, 0.022, 1.15, segs=6, rot_y=math.pi * 0.5)
    # Arrow shaft & fin at z = 7.42
    add_cylinder(bm, 0, 0, 7.42, 0.022, 0.022, 1.25, segs=6, rot_y=math.pi * 0.5)
    add_box(bm, -0.52, 0, 7.42, 0.34, 0.03, 0.22)
    add_cylinder(bm, 0.64, 0, 7.42, 0.11, 0.01, 0.28, segs=4, rot_y=math.pi * 0.5)
    # Apex finial tip
    bmesh.ops.create_icosphere(bm, subdivisions=1, radius=0.07, matrix=Matrix.Translation((0, 0, 8.26)))

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    sharp = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0.0) > math.radians(38.0)]
    if sharp:
        bmesh.ops.split_edges(bm, edges=sharp)

    mesh = bpy.data.meshes.new("CentralFerryClockCupola")
    bm.to_mesh(mesh)
    bm.free()
    mesh.update()
    return mesh


def main():
    argv = sys.argv
    out = argv[argv.index("--") + 1]
    mesh = build_cupola()
    write_mesh(
        mesh,
        "makeCentralFerryClockCupola",
        out,
        "Original Blender 5.2.6 LTS mesh: Central Star Ferry Edwardian Clock Tower cupola, bracketed cornice, dormers & weathervane.",
    )


if __name__ == "__main__":
    main()
