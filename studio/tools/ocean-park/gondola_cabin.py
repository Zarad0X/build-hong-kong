"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ocean-park/gondola_cabin.py -- src/landmarks/ocean-park/close/gondola-cabin.js
Sculpt Ocean Park Hong Kong iconic ovoid 6-seater Cable Car Gondola cabin frame, twin-wheel cable grip,
curved C-hanger arm, exterior bumper ring with standoffs & interior bench seats (verified 11.jpg, 24.jpg, 30.jpg).
Metres, origin at cable haul-rope grip clamp (z=0), cabin suspended below to z=-3.68m;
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
        rings.append([
            bm.verts.new(p + (side * math.cos(2.0 * math.pi * s / segs) + nrm * math.sin(2.0 * math.pi * s / segs)) * radius)
            for s in range(segs)
        ])
    count = n if closed else n - 1
    for i in range(count):
        r0, r1 = rings[i], rings[(i + 1) % n]
        for s in range(segs):
            sn = (s + 1) % segs
            f = bm.faces.new((r0[s], r0[sn], r1[sn], r1[s]))
            f.smooth = True
    if not closed:
        bm.faces.new(list(reversed(rings[0])))
        bm.faces.new(rings[-1])


def add_lathe(bm, rz_pairs, segs=18, offset=(0.0, 0.0, 0.0), axis='Z'):
    ox, oy, oz = offset
    rings = []
    for r, h in rz_pairs:
        if r < 1e-4:
            p = (ox, oy, oz + h) if axis == 'Z' else (ox + h, oy, oz)
            rings.append([bm.verts.new(p)])
        else:
            ring = []
            for s in range(segs):
                a = 2.0 * math.pi * s / segs
                if axis == 'Z':
                    ring.append(bm.verts.new((ox + r * math.cos(a), oy + r * math.sin(a), oz + h)))
                else:
                    ring.append(bm.verts.new((ox + h, oy + r * math.cos(a), oz + r * math.sin(a))))
            rings.append(ring)
    for i in range(len(rings) - 1):
        a, b = rings[i], rings[i + 1]
        if len(a) == 1 and len(b) > 1:
            for s in range(segs):
                f = bm.faces.new((a[0], b[(s + 1) % segs], b[s]))
                f.smooth = True
        elif len(b) == 1 and len(a) > 1:
            for s in range(segs):
                f = bm.faces.new((a[s], a[(s + 1) % segs], b[0]))
                f.smooth = True
        else:
            for s in range(segs):
                sn = (s + 1) % segs
                f = bm.faces.new((a[s], a[sn], b[sn], b[s]))
                f.smooth = True


def ovoid_r(z):
    u = max(-1.0, min(1.0, (z + 2.55) / 1.12))
    return 0.96 * math.sqrt(max(0.05, 1.0 - 0.62 * u * u))


def main():
    out_path = sys.argv[sys.argv.index("--") + 1]
    bm = bmesh.new()

    # 1. Overhead twin-wheel cable grip carriage (verified 11.jpg & 30.jpg!)
    add_tube(bm, [(0.0, -0.44, 0.04), (0.0, 0.44, 0.04)], radius=0.068, segs=6)
    for wy in (-0.26, 0.26):
        add_lathe(bm, [(0.0, -0.06), (0.14, -0.06), (0.14, 0.06), (0.0, 0.06)], segs=10, offset=(0.0, wy, 0.08), axis='X')
    # Grip clamp fork below beam
    add_lathe(bm, [(0.0, -0.14), (0.11, -0.14), (0.11, 0.04), (0.0, 0.04)], segs=8)

    # 2. Pronounced curved C-shaped tubular steel hanger arm (clearly visible in 11.jpg & 30.jpg!)
    c_arm = [
        (0.00, 0.0,  0.00),
        (0.00, 0.0, -0.82),
        (0.14, 0.0, -1.06),
        (0.42, 0.0, -1.24),
        (0.56, 0.0, -1.36),
        (0.30, 0.0, -1.46),
        (0.00, 0.0, -1.50),
    ]
    add_tube(bm, c_arm, radius=0.056, segs=7)
    # Iconic horizontal circular guide/damper disc on the hanger stem (11.jpg, 30.jpg!)
    add_lathe(bm, [(0.0, -0.86), (0.19, -0.86), (0.19, -0.81), (0.0, -0.81)], segs=12)
    # Heavy damper pivot knuckle connecting C-arm to cabin roof
    add_lathe(bm, [(0.0, -1.62), (0.18, -1.62), (0.18, -1.44), (0.0, -1.44)], segs=10)

    # 3. Rounded white lower ovoid cabin hull bowl + interior twin bench seats visible through clear glass!
    bowl = [
        (0.00, -3.68),
        (0.44, -3.66),
        (0.66, -3.56),
        (0.80, -3.40),
        (0.86, -3.20),
        (0.80, -3.20),
        (0.70, -3.44),
        (0.00, -3.52),
    ]
    add_lathe(bm, bowl, segs=18)
    # Interior bench seat ring inside cabin (visible through clear teal glass in 11.jpg & 30.jpg!)
    for sgn in (-1.0, 1.0):
        add_tube(bm, [(-0.56, sgn * 0.42, -3.02), (0.56, sgn * 0.42, -3.02)], radius=0.14, segs=6)

    # 4. Six curved meridian bird-cage structural ribs curving from lower bowl up to roof collar
    for k in range(6):
        ang = 2.0 * math.pi * k / 6.0 + math.pi / 6.0
        pts = [( (ovoid_r(-3.26 + 1.56 * (s / 8.0)) + 0.025) * math.cos(ang),
                 (ovoid_r(-3.26 + 1.56 * (s / 8.0)) + 0.025) * math.sin(ang),
                 -3.26 + 1.56 * (s / 8.0)) for s in range(9)]
        add_tube(bm, pts, radius=0.044, segs=6)

    # 5. Prominent wraparound exterior steel bumper handrail ring standing proud (+0.12m) with 6 standoff struts! (11.jpg, 30.jpg)
    n_b = 18
    rb = ovoid_r(-2.62) + 0.125
    rb_in = ovoid_r(-2.62) + 0.01
    bumper_pts = [(rb * math.cos(2.0 * math.pi * s / n_b), rb * math.sin(2.0 * math.pi * s / n_b), -2.62) for s in range(n_b)]
    add_tube(bm, bumper_pts, radius=0.042, segs=6, closed=True)
    for k in range(6):
        ang = 2.0 * math.pi * k / 6.0 + math.pi / 6.0
        add_tube(bm, [(rb_in * math.cos(ang), rb_in * math.sin(ang), -2.62),
                      (rb * math.cos(ang), rb * math.sin(ang), -2.62)], radius=0.028, segs=5)

    # 6. Roof collar rim ring at z = -1.72m
    rc = ovoid_r(-1.72) + 0.025
    collar_pts = [(rc * math.cos(2.0 * math.pi * s / n_b), rc * math.sin(2.0 * math.pi * s / n_b), -1.72) for s in range(n_b)]
    add_tube(bm, collar_pts, radius=0.046, segs=6, closed=True)

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new("GondolaCabin")
    bm.to_mesh(mesh)
    bm.free()

    write_mesh(
        mesh,
        "oceanParkGondolaCabin",
        out_path,
        "Ocean Park iconic ovoid Cable Car gondola with twin-wheel grip, C-hanger arm, standoff bumper & seats, Blender 5.2.6 LTS.",
        normals=True,
        stable=True,
    )


if __name__ == "__main__":
    main()
