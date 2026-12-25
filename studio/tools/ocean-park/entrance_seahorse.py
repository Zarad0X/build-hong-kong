"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ocean-park/entrance_seahorse.py -- src/landmarks/ocean-park/close/entrance-seahorse.js
Sculpt Ocean Park Hong Kong Main Entrance Plaza slender ceramic mosaic Seahorse welcome pillar figure
(verified 1:1 against 2023-04-12 photo 20.jpg & 2024-04-11 photo 13.jpg).
Slender S-curved body, tightly coiled green-white spiral tail, arched hands-on-hips arms,
prominent forward tubular snout, ringed eyes & asymmetric coral crown crests!
Metres, origin at curled tail base resting atop entrance sandstone pedestal (z=0..4.25m);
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


def add_lofted_organic(bm, uv_layer, stations, segs=16, u_box=(0.0, 0.0, 0.65, 1.0)):
    rings = []
    for cx, cy, cz, rx, ry, pitch in stations:
        cp, sp = math.cos(pitch), math.sin(pitch)
        rings.append([
            bm.verts.new((cx + rx * math.cos(2.0 * math.pi * s / segs),
                          cy + ry * math.sin(2.0 * math.pi * s / segs) * cp,
                          cz + ry * math.sin(2.0 * math.pi * s / segs) * sp))
            for s in range(segs)
        ])
    u0, v0, u1, v1 = u_box
    n = len(rings)
    for i in range(n - 1):
        r0, r1 = rings[i], rings[i + 1]
        va = v0 + (v1 - v0) * (i / max(1, n - 1))
        vb = v0 + (v1 - v0) * ((i + 1) / max(1, n - 1))
        for s in range(segs):
            sn = (s + 1) % segs
            ua = u0 + (u1 - u0) * (s / segs)
            ub = u0 + (u1 - u0) * ((s + 1) / segs)
            f = bm.faces.new((r0[s], r0[sn], r1[sn], r1[s]))
            f.smooth = True
            for lp, uv in zip(f.loops, ((ua, va), (ub, va), (ub, vb), (ua, vb))):
                lp[uv_layer].uv = uv
    b0 = bm.verts.new((stations[0][0], stations[0][1], stations[0][2] - 0.04))
    t0 = bm.verts.new((stations[-1][0], stations[-1][1], stations[-1][2] + 0.06))
    for s in range(segs):
        sn = (s + 1) % segs
        f1 = bm.faces.new((b0, rings[0][sn], rings[0][s]))
        f2 = bm.faces.new((t0, rings[-1][s], rings[-1][sn]))
        f1.smooth = f2.smooth = True
        for lp in f1.loops:
            lp[uv_layer].uv = (0.5 * (u0 + u1), v0)
        for lp in f2.loops:
            lp[uv_layer].uv = (0.5 * (u0 + u1), v1)


def add_tube(bm, uv_layer, pts, radii, segs=10, u_box=(0.68, 0.0, 0.98, 0.5)):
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
    u0, v0, u1, v1 = u_box
    for i in range(n - 1):
        r0, r1 = rings[i], rings[i + 1]
        ua = u0 + (u1 - u0) * (i / max(1, n - 1))
        ub = u0 + (u1 - u0) * ((i + 1) / max(1, n - 1))
        for s in range(segs):
            sn = (s + 1) % segs
            va = v0 + (v1 - v0) * (s / segs)
            vb = v0 + (v1 - v0) * ((s + 1) / segs)
            f = bm.faces.new((r0[s], r0[sn], r1[sn], r1[s]))
            f.smooth = True
            for lp, uv in zip(f.loops, ((ua, va), (ua, vb), (ub, vb), (ub, va))):
                lp[uv_layer].uv = uv
    f0 = bm.faces.new(list(reversed(rings[0])))
    f1 = bm.faces.new(rings[-1])
    f0.smooth = f1.smooth = True
    for lp in f0.loops:
        lp[uv_layer].uv = (u0, 0.5 * (v0 + v1))
    for lp in f1.loops:
        lp[uv_layer].uv = (u1, 0.5 * (v0 + v1))


def main():
    out_path = sys.argv[sys.argv.index("--") + 1]
    bm = bmesh.new()
    uv_layer = bm.loops.layers.uv.new("UVMap")

    # UV Atlas (512x512 painted in close/details.js):
    #   [0.00..0.64, 0.00..1.00] : Vibrant polka-dot mosaic body (orange/green on left seahorse, magenta/teal on right!)
    #   [0.64..1.00, 0.50..1.00] : Swirled emerald-green & white mosaic curled tail
    #   [0.64..1.00, 0.00..0.50] : Glossy white & cobalt arms, snout, eyes & coral crown horns

    # 1. Tightly coiled green-and-white spiral tail base sitting proudly on pedestal (z = 0..1.05m, 20.jpg!)
    tail_pts = [
        ( 0.24, -0.34, 0.56),
        ( 0.42, -0.38, 0.26),
        ( 0.22, -0.22, 0.08),
        (-0.08,  0.04, 0.10),
        (-0.34,  0.24, 0.30),
        (-0.30,  0.26, 0.68),
        (-0.08,  0.12, 0.96),
        ( 0.00,  0.02, 1.18),
    ]
    add_tube(bm, uv_layer, tail_pts, [0.13, 0.17, 0.21, 0.24, 0.26, 0.27, 0.29, 0.30], segs=10, u_box=(0.66, 0.52, 0.98, 0.98))

    # 2. Slender, elegant S-curved ovoid seahorse torso, graceful neck & sculpted head (20.jpg!)
    torso = [
        (0.0,  0.02, 1.12, 0.26, 0.28,  0.00),
        (0.0, -0.06, 1.56, 0.44, 0.46,  0.08),
        (0.0, -0.10, 2.04, 0.48, 0.50,  0.04),
        (0.0, -0.06, 2.54, 0.42, 0.44, -0.04),
        (0.0,  0.02, 2.94, 0.28, 0.30, -0.08),
        (0.0,  0.04, 3.24, 0.24, 0.26, -0.04),
        (0.0, -0.04, 3.52, 0.36, 0.38,  0.04),
        (0.0, -0.06, 3.74, 0.24, 0.26,  0.06),
    ]
    add_lofted_organic(bm, uv_layer, torso, segs=16, u_box=(0.02, 0.02, 0.62, 0.98))

    # 3. Playful forward-projecting trumpet snout pointing -Y (North toward arriving guests, 20.jpg!)
    add_tube(bm, uv_layer, [(0.0, -0.28, 3.46), (0.0, -0.60, 3.40), (0.0, -0.88, 3.36), (0.0, -0.96, 3.36)],
             [0.19, 0.14, 0.16, 0.22], segs=10, u_box=(0.66, 0.02, 0.98, 0.48))

    # 4. Asymmetric whimsical coral-horn crown crests rising atop head to z = 4.28m (20.jpg!)
    for sgn, h_off in ((-1.0, 0.0), (1.0, 0.16)):
        add_tube(bm, uv_layer, [
            (sgn * 0.12, 0.02, 3.68),
            (sgn * 0.22, 0.08, 3.96 + h_off * 0.5),
            (sgn * 0.16, 0.14, 4.22 + h_off),
        ], [0.12, 0.09, 0.12], segs=8, u_box=(0.66, 0.02, 0.98, 0.48))

    # 5. Expressive curved "hands-on-hips" arms framing the slender waist (20.jpg!)
    for sgn in (-1.0, 1.0):
        add_tube(bm, uv_layer, [
            (sgn * 0.36, -0.02, 2.72),
            (sgn * 0.78, -0.06, 2.58),
            (sgn * 0.88, -0.10, 2.22),
            (sgn * 0.68, -0.08, 1.86),
            (sgn * 0.42, -0.04, 1.72),
        ], [0.14, 0.16, 0.15, 0.13, 0.12], segs=9, u_box=(0.66, 0.02, 0.98, 0.48))

    # 6. Sculpted dorsal fin ridge along back (+Y)
    add_tube(bm, uv_layer, [(0.0, 0.32, 2.86), (0.0, 0.64, 2.52), (0.0, 0.68, 2.04), (0.0, 0.48, 1.62)],
             [0.11, 0.14, 0.15, 0.11], segs=8, u_box=(0.66, 0.02, 0.98, 0.48))

    # 7. Prominent ringed eyes flanking brow
    for sgn in (-1.0, 1.0):
        add_tube(bm, uv_layer, [(sgn * 0.24, -0.26, 3.60), (sgn * 0.34, -0.34, 3.62)],
                 [0.14, 0.12], segs=10, u_box=(0.66, 0.02, 0.98, 0.48))

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new("EntranceSeahorse")
    bm.to_mesh(mesh)
    bm.free()

    write_mesh(
        mesh,
        "oceanParkEntranceSeahorse",
        out_path,
        "Ocean Park Main Entrance sculpted slender mosaic Seahorse welcome pillar figure, Blender 5.2.6 LTS.",
        uv=True,
        normals=True,
        stable=True,
    )


if __name__ == "__main__":
    main()
