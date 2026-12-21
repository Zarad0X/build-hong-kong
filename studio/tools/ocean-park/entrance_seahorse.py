"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ocean-park/entrance_seahorse.py -- src/landmarks/ocean-park/close/entrance-seahorse.js
Sculpt Ocean Park Hong Kong Main Entrance Plaza ceramic mosaic Seahorse welcome pillar figure.
Metres, origin at curled tail base resting atop entrance sandstone pedestal (z=0..4.05m);
Blender +X=side, -Y=front(+Z North in Three.js), +Z=Up(+Y Three.js).
"""
import sys
sys.dont_write_bytecode = True
import math
from pathlib import Path
import bpy
import bmesh
from mathutils import Vector

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)


def add_lofted_organic(bm, stations, segs=12):
    """Loft closed smooth organic sculpture along stations of (cx, cy, cz, rx, ry, pitch)."""
    rings = []
    for cx, cy, cz, rx, ry, pitch in stations:
        cp, sp = math.cos(pitch), math.sin(pitch)
        ring = []
        for s in range(segs):
            a = 2.0 * math.pi * s / segs
            lx = rx * math.cos(a)
            ly = ry * math.sin(a)
            # Tilt ring around X by pitch
            y = cy + ly * cp
            z = cz + ly * sp
            ring.append(bm.verts.new((cx + lx, y, z)))
        rings.append(ring)

    for i in range(len(rings) - 1):
        r0, r1 = rings[i], rings[i + 1]
        for s in range(segs):
            sn = (s + 1) % segs
            bm.faces.new((r0[s], r0[sn], r1[sn], r1[s]))

    # Cap bottom & top with center pole
    b0 = bm.verts.new((stations[0][0], stations[0][1], stations[0][2] - 0.04))
    t0 = bm.verts.new((stations[-1][0], stations[-1][1], stations[-1][2] + 0.06))
    for s in range(segs):
        sn = (s + 1) % segs
        bm.faces.new((b0, rings[0][sn], rings[0][s]))
        bm.faces.new((t0, rings[-1][s], rings[-1][sn]))


def add_tube(bm, pts, radii, segs=8):
    n = len(pts)
    rings = []
    for i in range(n):
        p = Vector(pts[i])
        if i == 0:
            tang = (Vector(pts[1]) - p).normalized()
        elif i == n - 1:
            tang = (p - Vector(pts[-2])).normalized()
        else:
            tang = (Vector(pts[i + 1]) - Vector(pts[i - 1])).normalized()
        up = Vector((0.0, 0.0, 1.0))
        if abs(tang.dot(up)) > 0.92:
            up = Vector((1.0, 0.0, 0.0))
        side = tang.cross(up).normalized()
        nrm = side.cross(tang).normalized()
        r = radii[i]
        rings.append([
            bm.verts.new(p + (side * math.cos(2.0 * math.pi * s / segs) + nrm * math.sin(2.0 * math.pi * s / segs)) * r)
            for s in range(segs)
        ])
    for i in range(n - 1):
        r0, r1 = rings[i], rings[i + 1]
        for s in range(segs):
            sn = (s + 1) % segs
            bm.faces.new((r0[s], r0[sn], r1[sn], r1[s]))
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])


def main():
    out_path = sys.argv[sys.argv.index("--") + 1]
    bm = bmesh.new()

    # Verified directly from entrance_2024_main.jpg & entrance_2023_09.jpg:
    # Sculptural whimsical Seahorse welcome guardian standing ~4.0m tall on its cream pedestal.
    # 1. Curled spiral base tail resting firmly on z = 0..1.05m
    tail_pts = [
        (0.18, -0.34, 0.44),
        (0.28, -0.44, 0.24),
        (0.18, -0.30, 0.09),
        (0.00, 0.00, 0.08),
        (-0.22, 0.28, 0.22),
        (-0.20, 0.34, 0.56),
        (-0.04, 0.16, 0.88),
        (0.00, 0.02, 1.15),
    ]
    tail_r = [0.11, 0.15, 0.20, 0.25, 0.27, 0.29, 0.31, 0.34]
    add_tube(bm, tail_pts, tail_r, segs=10)

    # 2. Plump sculptural S-curved ovoid Seahorse torso, neck & crowned head (z = 1.05..3.52m)
    torso = [
        # (cx, cy, cz, rx, ry, pitch)
        (0.0, 0.02, 1.08, 0.32, 0.34, 0.0),
        (0.0, -0.08, 1.45, 0.52, 0.56, 0.08),
        (0.0, -0.14, 1.88, 0.62, 0.65, 0.04),
        (0.0, -0.10, 2.34, 0.54, 0.56, -0.05),
        (0.0, 0.02, 2.74, 0.36, 0.38, -0.10),
        (0.0, 0.05, 3.04, 0.30, 0.32, -0.06),
        (0.0, -0.04, 3.30, 0.44, 0.46, 0.05),
        (0.0, -0.06, 3.52, 0.30, 0.34, 0.08),
    ]
    add_lofted_organic(bm, torso, segs=14)

    # 3. Playful forward-projecting tubular seahorse snout (pointing -Y = North toward arriving guests!)
    snout_pts = [
        (0.0, -0.32, 3.24),
        (0.0, -0.62, 3.18),
        (0.0, -0.88, 3.14),
        (0.0, -0.98, 3.14),
    ]
    add_tube(bm, snout_pts, [0.22, 0.16, 0.17, 0.21], segs=10)

    # 4. Twin tall coral-horn crown crests rising atop head to z = 4.05m
    for sgn, h_off in ((-1.0, 0.0), (1.0, 0.10)):
        crest_pts = [
            (sgn * 0.14, 0.02, 3.45),
            (sgn * 0.22, 0.08, 3.74 + h_off * 0.5),
            (sgn * 0.18, 0.14, 3.98 + h_off),
        ]
        add_tube(bm, crest_pts, [0.13, 0.10, 0.07], segs=8)

    # 5. Twin expressive curved side fins/arms framing the belly (clearly visible in entrance_2024_main.jpg!)
    for sgn in (-1.0, 1.0):
        arm_pts = [
            (sgn * 0.42, -0.02, 2.52),
            (sgn * 0.84, -0.08, 2.42),
            (sgn * 0.96, -0.12, 2.08),
            (sgn * 0.78, -0.10, 1.76),
            (sgn * 0.50, -0.05, 1.66),
        ]
        add_tube(bm, arm_pts, [0.16, 0.18, 0.16, 0.14, 0.13], segs=8)

    # 6. Sculpted dorsal fin ridge sweeping along back (+Y)
    dorsal_pts = [
        (0.0, 0.36, 2.68),
        (0.0, 0.72, 2.38),
        (0.0, 0.78, 1.92),
        (0.0, 0.56, 1.54),
        (0.0, 0.32, 1.38),
    ]
    add_tube(bm, dorsal_pts, [0.12, 0.15, 0.16, 0.14, 0.11], segs=8)

    # 7. Pair of whimsical prominent round eyes flanking upper snout
    for sgn in (-1.0, 1.0):
        bmesh.ops.create_icosphere(
            bm, subdivisions=2, radius=0.14,
            matrix=bpy.data.objects.new("t", None).matrix_world.Translation((sgn * 0.30, -0.34, 3.38)),
        )

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new("EntranceSeahorse")
    bm.to_mesh(mesh)
    bm.free()

    write_mesh(
        mesh,
        "oceanParkEntranceSeahorse",
        out_path,
        "Ocean Park Main Entrance sculpted Seahorse welcome pillar figure, Blender 5.2.6 LTS.",
    )


if __name__ == "__main__":
    main()
