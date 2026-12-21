"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ocean-park/gondola_cabin.py -- src/landmarks/ocean-park/close/gondola-cabin.js
Sculpt Ocean Park Hong Kong iconic ovoid 6-seater Cable Car Gondola cabin frame & J-hanger arm.
Metres, origin at cable haul-rope grip clamp (z=0), cabin suspended below to z=-3.65m;
Blender +X=cross-cable, +Y=along-cable, +Z=Up(+Y Three.js).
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


def add_tube(bm, pts, radius, segs=7, closed=False):
    n = len(pts)
    rings = []
    for i in range(n):
        p = Vector(pts[i])
        if closed:
            tang = (Vector(pts[(i + 1) % n]) - Vector(pts[(i - 1) % n])).normalized()
        else:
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
        ring = [
            bm.verts.new(p + (side * math.cos(2.0 * math.pi * s / segs) + nrm * math.sin(2.0 * math.pi * s / segs)) * radius)
            for s in range(segs)
        ]
        rings.append(ring)
    count = n if closed else n - 1
    for i in range(count):
        r0, r1 = rings[i], rings[(i + 1) % n]
        for s in range(segs):
            sn = (s + 1) % segs
            bm.faces.new((r0[s], r0[sn], r1[sn], r1[s]))
    if not closed:
        bm.faces.new(list(reversed(rings[0])))
        bm.faces.new(rings[-1])


def add_lathe(bm, rz_pairs, segs=18):
    """Revolve (radius, z) profile around Z axis to form smooth bowl/cap/collar."""
    rings = []
    for r, z in rz_pairs:
        if r < 1e-4:
            rings.append([bm.verts.new((0.0, 0.0, z))])
        else:
            rings.append([
                bm.verts.new((r * math.cos(2.0 * math.pi * s / segs), r * math.sin(2.0 * math.pi * s / segs), z))
                for s in range(segs)
            ])
    for i in range(len(rings) - 1):
        a, b = rings[i], rings[i + 1]
        if len(a) == 1 and len(b) > 1:
            for s in range(segs):
                bm.faces.new((a[0], b[(s + 1) % segs], b[s]))
        elif len(b) == 1 and len(a) > 1:
            for s in range(segs):
                bm.faces.new((a[s], a[(s + 1) % segs], b[0]))
        else:
            for s in range(segs):
                sn = (s + 1) % segs
                bm.faces.new((a[s], a[sn], b[sn], b[s]))


def ovoid_r(z):
    """Authentic Ocean Park circular/ovoid bird-cage cabin radius profile (z in [-3.65, -1.45])."""
    # Mid-height z = -2.55m, half-height = 1.10m, max R = 0.96m (diameter ~1.92m)
    u = max(-1.0, min(1.0, (z + 2.55) / 1.12))
    return 0.96 * math.sqrt(max(0.05, 1.0 - 0.62 * u * u))


def main():
    out_path = sys.argv[sys.argv.index("--") + 1]
    bm = bmesh.new()

    # 1. Overhead cable grip carriage & twin sheave rollers at z = 0
    add_tube(bm, [(0.0, -0.34, 0.02), (0.0, 0.34, 0.02)], radius=0.075, segs=6)
    add_lathe(bm, [(0.0, -0.08), (0.12, -0.08), (0.12, 0.08), (0.0, 0.08)], segs=10)

    # 2. Iconic curved J-shaped tubular steel hanger arm (verified from Cable_Car_Ocean_Park.jpg & terminus_04.jpg)
    j_arm = [
        (0.0, 0.0, 0.0),
        (0.0, 0.0, -0.78),
        (0.06, 0.0, -1.04),
        (0.28, 0.0, -1.24),
        (0.46, 0.0, -1.36),
        (0.22, 0.0, -1.45),
        (0.0, 0.0, -1.48),
    ]
    add_tube(bm, j_arm, radius=0.052, segs=7)
    # Characteristic circular damper/guide disc on vertical shaft (z = -0.72m)
    add_lathe(bm, [(0.0, -0.74), (0.16, -0.74), (0.16, -0.70), (0.0, -0.70)], segs=12)
    # Top pivot turret mounting to gondola roof
    add_lathe(bm, [(0.0, -1.56), (0.15, -1.56), (0.15, -1.42), (0.0, -1.42)], segs=10)

    # 3. Rounded white lower ovoid cabin hull bowl (z = -3.65 .. -3.22)
    bowl = [
        (0.0, -3.66),
        (0.42, -3.65),
        (0.62, -3.56),
        (0.76, -3.40),
        (0.84, -3.22),
        (0.78, -3.22),
        (0.68, -3.44),
        (0.0, -3.50),
    ]
    add_lathe(bm, bowl, segs=18)

    # 4. Six curved meridian "bird-cage" structural ribs curving from lower bowl up to roof rim
    for k in range(6):
        ang = 2.0 * math.pi * k / 6.0 + math.pi / 6.0
        pts = []
        for s in range(9):
            z = -3.26 + 1.56 * (s / 8.0)
            r = ovoid_r(z) + 0.02
            pts.append((r * math.cos(ang), r * math.sin(ang), z))
        add_tube(bm, pts, radius=0.042, segs=6)

    # 5. Iconic horizontal wraparound steel bumper/handrail ring standing proud at waist (z = -2.62m)
    bumper_pts = []
    n_b = 18
    rb = ovoid_r(-2.62) + 0.085
    for s in range(n_b):
        a = 2.0 * math.pi * s / n_b
        bumper_pts.append((rb * math.cos(a), rb * math.sin(a), -2.62))
    add_tube(bm, bumper_pts, radius=0.036, segs=6, closed=True)

    # 6. Roof collar rim ring at z = -1.72m (colored dome cap seats right onto this!)
    collar_pts = []
    rc = ovoid_r(-1.72) + 0.02
    for s in range(n_b):
        a = 2.0 * math.pi * s / n_b
        collar_pts.append((rc * math.cos(a), rc * math.sin(a), -1.72))
    add_tube(bm, collar_pts, radius=0.045, segs=6, closed=True)

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new("GondolaCabin")
    bm.to_mesh(mesh)
    bm.free()

    write_mesh(
        mesh,
        "oceanParkGondolaCabin",
        out_path,
        "Ocean Park iconic ovoid Cable Car gondola frame, bowl, bumper & J-hanger, Blender 5.2.6 LTS.",
    )


if __name__ == "__main__":
    main()
