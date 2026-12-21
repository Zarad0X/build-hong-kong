import sys
sys.dont_write_bytecode = True

"""Neo-Edwardian moulded sage-green stone column plinth base & Tuscan astragal capital ring
for Central Pier 7, Central Pier 8 (HKMM) and Central Terminal Building colonnades.
Normalized unit geometry at origin (Y=0 base -> Y=1.08 m top) for crisp InstancedMesh assembly.
"""
import math
from pathlib import Path
import bpy
import bmesh
from mathutils import Matrix

TOOLS_DIR = Path(__file__).resolve().parent.parent
if str(TOOLS_DIR) not in sys.path:
    sys.path.insert(0, str(TOOLS_DIR))
from export_mesh import write_mesh


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def add_lathe(bm, profile, segs=16):
    """Revolve [(r, z), ...] around Z axis."""
    rings = []
    for r, z in profile:
        verts = []
        for j in range(segs):
            a = 2.0 * math.pi * j / segs
            verts.append(bm.verts.new((r * math.cos(a), r * math.sin(a), z)))
        rings.append(verts)
    for i in range(len(rings) - 1):
        for j in range(segs):
            jn = (j + 1) % segs
            bm.faces.new((rings[i][j], rings[i][jn], rings[i + 1][jn], rings[i + 1][j]))
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])


def add_octagonal_plinth(bm, z0, z1, r0, r1):
    """Chamfered square-to-octagon plinth pedestal base seen on Pier 7 & Pier 8 columns."""
    angles = [
        math.radians(18), math.radians(72),
        math.radians(108), math.radians(162),
        math.radians(198), math.radians(252),
        math.radians(288), math.radians(342),
    ]
    v0 = [bm.verts.new((r0 * math.cos(a), r0 * math.sin(a), z0)) for a in angles]
    v1 = [bm.verts.new((r1 * math.cos(a), r1 * math.sin(a), z1)) for a in angles]
    for i in range(8):
        inext = (i + 1) % 8
        bm.faces.new((v0[i], v0[inext], v1[inext], v1[i]))
    bm.faces.new(list(reversed(v0)))
    bm.faces.new(v1)


def build_column_pedestal():
    clear_scene()
    bm = bmesh.new()

    # Chamfered square-octagon Neo-Edwardian lower stone plinth (z = 0.0 .. 0.42)
    add_octagonal_plinth(bm, 0.00, 0.34, 0.56, 0.56)
    add_octagonal_plinth(bm, 0.34, 0.44, 0.56, 0.48)

    # Turned classical Attic/Tuscan torus-scotia-cyma pedestal collar (z = 0.44 .. 1.06)
    profile = [
        (0.465, 0.44),
        (0.485, 0.50),  # lower torus bulge
        (0.455, 0.57),
        (0.405, 0.65),  # scotia cove
        (0.420, 0.72),  # fillet
        (0.435, 0.78),  # upper torus
        (0.395, 0.85),  # ogee taper into shaft
        (0.375, 0.96),
        (0.390, 1.01),  # astragal collar bead
        (0.355, 1.06),
    ]
    add_lathe(bm, profile, segs=16)

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    sharp = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0.0) > math.radians(35.0)]
    if sharp:
        bmesh.ops.split_edges(bm, edges=sharp)

    mesh = bpy.data.meshes.new("CentralFerryColumnCapital")
    bm.to_mesh(mesh)
    bm.free()
    mesh.update()
    return mesh


def main():
    argv = sys.argv
    out = argv[argv.index("--") + 1]
    mesh = build_column_pedestal()
    write_mesh(
        mesh,
        "makeCentralFerryColumnCapital",
        out,
        "Original Blender 5.2.6 LTS mesh: Neo-Edwardian chamfered plinth and Attic/Tuscan column collar.",
    )


if __name__ == "__main__":
    main()
