import sys
sys.dont_write_bytecode = True

"""Monumental stockless maritime ship anchor display sculpted in Blender for Central Pier 8
(Hong Kong Maritime Museum waterfront anchor monument, inspired by the Seawise Giant anchor).
Stands ~4.4 m tall on local origin (Y=0 in Three.js -> Z=0 in Blender).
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


def add_loft(bm, sections):
    """Connect list of closed vertex-coordinate rings into a solid lofted mesh."""
    rings = [[bm.verts.new(pt) for pt in sec] for sec in sections]
    n = len(rings[0])
    for i in range(len(rings) - 1):
        for j in range(n):
            jn = (j + 1) % n
            bm.faces.new((rings[i][j], rings[i][jn], rings[i + 1][jn], rings[i + 1][j]))
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])


def rect_ring(cx, cy, cz, wx, wy, rot_y=0.0):
    """8-point chamfered rectangular cross-section in local frame tilted by rot_y around Y."""
    r = Matrix.Rotation(rot_y, 4, "Y")
    c = Vector((cx, cy, cz))
    pts = [
        (wx, wy * 0.72), (wx * 0.72, wy),
        (-wx * 0.72, wy), (-wx, wy * 0.72),
        (-wx, -wy * 0.72), (-wx * 0.72, -wy),
        (wx * 0.72, -wy), (wx, -wy * 0.72),
    ]
    return [c + (r @ Vector((px, py, 0.0))) for px, py in pts]


def add_torus(bm, cx, cy, cz, major_r, minor_r, maj_segs=20, min_segs=8, rot_x=0.0, rot_y=0.0, rot_z=0.0):
    rot = (
        Matrix.Translation((cx, cy, cz))
        @ Matrix.Rotation(rot_z, 4, "Z")
        @ Matrix.Rotation(rot_y, 4, "Y")
        @ Matrix.Rotation(rot_x, 4, "X")
    )
    rings = []
    for i in range(maj_segs):
        a = 2.0 * math.pi * i / maj_segs
        ca, sa = math.cos(a), math.sin(a)
        ring = []
        for j in range(min_segs):
            b = 2.0 * math.pi * j / min_segs
            r = major_r + minor_r * math.cos(b)
            p = Vector((r * ca, minor_r * math.sin(b), r * sa))
            ring.append(bm.verts.new(rot @ p))
        rings.append(ring)
    for i in range(maj_segs):
        inext = (i + 1) % maj_segs
        for j in range(min_segs):
            jnext = (j + 1) % min_segs
            bm.faces.new((rings[i][j], rings[inext][j], rings[inext][jnext], rings[i][jnext]))


def build_maritime_anchor():
    clear_scene()
    bm = bmesh.new()

    # 1. Heavy forged stockless anchor crown head & stabilizing tripping palms (z = 0.08 .. 1.05)
    crown_secs = []
    for i in range(9):
        t = -1.0 + 2.0 * (i / 8.0)
        x = t * 1.48
        # Sculpted double-curved lower crown beam
        z_bot = 0.08 + 0.24 * (t * t)
        wy = 0.42 - 0.10 * (t * t)
        wz = 0.34 - 0.08 * (t * t)
        sec = [
            Vector((x, wy, z_bot + wz * 0.25)),
            Vector((x, wy * 0.72, z_bot + wz)),
            Vector((x, -wy * 0.72, z_bot + wz)),
            Vector((x, -wy, z_bot + wz * 0.25)),
            Vector((x, -wy, z_bot - wz * 0.15)),
            Vector((x, -wy * 0.72, z_bot - wz * 0.42)),
            Vector((x, wy * 0.72, z_bot - wz * 0.42)),
            Vector((x, wy, z_bot - wz * 0.15)),
        ]
        crown_secs.append(sec)
    add_loft(bm, crown_secs)

    # Central hinge pin boss in the crown
    m_boss = Matrix.Translation((0.0, 0.0, 0.56)) @ Matrix.Rotation(math.pi * 0.5, 4, "X")
    bmesh.ops.create_cone(bm, cap_ends=True, segments=14, radius1=0.38, radius2=0.38, depth=0.98, matrix=m_boss)

    # 2. Twin sculpted curved sweeping flukes / arms with sharp bevelled bill tips
    for sgn in (-1.0, 1.0):
        fluke_secs = []
        steps = 11
        for i in range(steps):
            t = i / (steps - 1)
            # Curve outward from crown, sweep boldly upward, taper into pointed maritime fluke bills
            x = sgn * (0.96 + 0.88 * math.sin(t * math.pi * 0.62) + 0.18 * t)
            z = 0.30 + 2.05 * (t ** 1.15)
            # Broad spade-shaped palm widens near mid-fluke then tapers cleanly to point
            palm = 0.28 + 0.26 * math.sin(t * math.pi * 0.85)
            thick = 0.24 * (1.0 - 0.72 * t) + 0.03
            if i == steps - 1:
                palm = 0.04
                thick = 0.03
            tilt = sgn * (0.42 - 0.55 * t)
            fluke_secs.append(rect_ring(x, 0.0, z, thick, palm, rot_y=tilt))
        add_loft(bm, fluke_secs)

    # 3. Tapered forged octagonal shank rising vertically from crown to shackle eye (z = 0.52 .. 3.72)
    shank_secs = [
        rect_ring(0, 0, 0.52, 0.30, 0.30),
        rect_ring(0, 0, 1.15, 0.27, 0.27),
        rect_ring(0, 0, 2.05, 0.23, 0.23),
        rect_ring(0, 0, 3.05, 0.19, 0.19),
        rect_ring(0, 0, 3.58, 0.24, 0.20),  # eye flare
        rect_ring(0, 0, 3.84, 0.20, 0.18),
    ]
    add_loft(bm, shank_secs)

    # 4. Heavy forged shackle pin & monumental anchor ring (z = 3.75 .. 4.55)
    m_pin = Matrix.Translation((0.0, 0.0, 3.72)) @ Matrix.Rotation(math.pi * 0.5, 4, "X")
    bmesh.ops.create_cone(bm, cap_ends=True, segments=12, radius1=0.11, radius2=0.11, depth=0.58, matrix=m_pin)
    add_torus(bm, 0.0, 0.0, 4.12, major_r=0.38, minor_r=0.095, maj_segs=20, min_segs=8)

    # 5. Draped heavy stud-link anchor chain resting beside crown on plinth
    for k in range(5):
        cx = 0.55 + k * 0.28
        cz = 0.16 + 0.04 * (k % 2)
        add_torus(bm, cx, 0.54, cz, major_r=0.16, minor_r=0.052, maj_segs=14, min_segs=6,
                  rot_x=(math.pi * 0.42 if k % 2 else 0.12), rot_z=0.3 * k)

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    sharp = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0.0) > math.radians(38.0)]
    if sharp:
        bmesh.ops.split_edges(bm, edges=sharp)

    mesh = bpy.data.meshes.new("CentralFerryMaritimeAnchor")
    bm.to_mesh(mesh)
    bm.free()
    mesh.update()
    return mesh


def main():
    argv = sys.argv
    out = argv[argv.index("--") + 1]
    mesh = build_maritime_anchor()
    write_mesh(
        mesh,
        "makeCentralFerryMaritimeAnchor",
        out,
        "Original Blender 5.2.6 LTS mesh: Monumental sculpted stockless ship anchor & chain for Pier 8 HKMM forecourt.",
    )


if __name__ == "__main__":
    main()
