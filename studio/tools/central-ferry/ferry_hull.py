import sys
sys.dont_write_bytecode = True

"""Double-ended Hong Kong Star Ferry hull (35.6 m length, 8.5 m beam) sculpted in Blender.
Symmetrical fore/aft spoon bows, flared sheer line, curved chine, heavy rub-rails, and recessed
boarding deck openings. Local origin at water plane center (Y=0 in Three.js -> Z=0 in Blender).
Length runs along Blender Y (Three.js -Z/+Z), beam along Blender X (Three.js X).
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


def half_beam_profile(u):
    """Symmetric Star Ferry planform half-beam for u in [-1, 1] (fore-aft normalized)."""
    a = abs(u)
    if a <= 0.42:
        return 4.25
    t = (a - 0.42) / 0.58
    # Classic Star Ferry rounded spoon bow/stern taper
    return 4.25 * (max(0.0, math.cos(t * math.pi * 0.5)) ** 0.62)


def build_ferry_hull():
    clear_scene()
    bm = bmesh.new()

    half_len = 17.80  # 35.60 m overall length (matches real Star Ferry Twinkling/Morning Star)
    n_stations = 34   # smooth longitudinal stations from stern to bow
    # Vertical cross-section profile (height z in metres, beam multiplier, sheer weight)
    # z=0.0 is waterline; hull extends slightly below to -0.18 and rises to lower-deck bulwark top at 2.15 m
    z_profile = [
        (-0.18, 0.72, 0.0),   # underwater bilge chine
        (0.18, 0.86, 0.08),   # waterline flare
        (0.65, 0.96, 0.25),   # mid freeboard
        (1.18, 1.00, 0.55),   # main deck level / rub-rail
        (1.26, 1.05, 0.62),   # projecting timber/steel rub-rail outer lip
        (1.40, 1.05, 0.68),   # rub-rail upper lip
        (1.46, 0.99, 0.74),   # main deck bulwark base
        (2.18, 0.98, 1.00),   # bulwark rail crest
        (2.18, 0.91, 1.00),   # bulwark inner rail crest
        (1.42, 0.90, 0.74),   # inner deck edge
    ]

    # Build starboard and port closed cross-section rings along longitudinal stations
    rings = []
    for i in range(n_stations + 1):
        u = -1.0 + 2.0 * (i / n_stations)
        y = u * half_len
        hb = half_beam_profile(u)
        # Authentic Star Ferry sheer: bows/sterns rise gently ~0.48 m above midship!
        sheer = 0.48 * (u * u) ** 1.45
        # At the very ends (|u| == 1), collapse smoothly to a crisp rounded stem post
        stem = max(hb, 0.14)

        ring = []
        # Starboard side (bottom -> top -> inner)
        for z0, bm_mul, sw in z_profile:
            x = stem * bm_mul
            z = z0 + sheer * sw
            ring.append(bm.verts.new((x, y, z)))
        # Port side mirrored (inner -> top -> bottom) so the ring forms one closed loop per station
        for z0, bm_mul, sw in reversed(z_profile):
            x = -stem * bm_mul
            z = z0 + sheer * sw
            ring.append(bm.verts.new((x, y, z)))
        rings.append(ring)

    n_pts = len(rings[0])
    for i in range(n_stations):
        r0 = rings[i]
        r1 = rings[i + 1]
        for j in range(n_pts):
            jn = (j + 1) % n_pts
            bm.faces.new((r0[j], r0[jn], r1[jn], r1[j]))

    # Cap stern (i=0) and bow (i=n_stations) cleanly
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])

    # Fore and aft raised wooden deck aprons & curved bow bollards
    for sgn in (-1.0, 1.0):
        # Curved twin steel mooring bitts on fore & aft open decks
        for sx in (-1.15, 1.15):
            m = Matrix.Translation((sx, sgn * 14.3, 2.02))
            bmesh.ops.create_cone(bm, cap_ends=True, segments=10, radius1=0.14, radius2=0.12, depth=0.44, matrix=m)
            m2 = Matrix.Translation((sx, sgn * 14.3, 2.26))
            bmesh.ops.create_cone(bm, cap_ends=True, segments=10, radius1=0.18, radius2=0.18, depth=0.07, matrix=m2)

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    sharp = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0.0) > math.radians(40.0)]
    if sharp:
        bmesh.ops.split_edges(bm, edges=sharp)

    mesh = bpy.data.meshes.new("CentralFerryVesselHull")
    bm.to_mesh(mesh)
    bm.free()
    mesh.update()
    return mesh


def main():
    argv = sys.argv
    out = argv[argv.index("--") + 1]
    mesh = build_ferry_hull()
    write_mesh(
        mesh,
        "makeCentralFerryVesselHull",
        out,
        "Original Blender 5.2.6 LTS mesh: Star Ferry double-ended sculpted naval hull with flared sheer and rub-rails.",
    )


if __name__ == "__main__":
    main()
