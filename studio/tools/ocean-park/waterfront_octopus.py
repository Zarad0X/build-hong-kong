"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ocean-park/waterfront_octopus.py -- src/landmarks/ocean-park/close/waterfront-octopus.js
Sculpt Ocean Park Hong Kong Waterfront Gifts iconic coral-pink cartoon Octopus capital figure
(verified 1:1 against 2025-06-22 photo 04.jpg & 2021-04-11 photo 25.jpg).
Perched atop the fish-scale entrance columns, raising 6 playful curving suction-cup tentacles to cradle
the scalloped wood-ribbed canopy and hold up the 3D gift-box Waterfront Gifts sign!
Metres, origin at column capital collar (z=0..1.75m); Blender -Y=front(+Z Three.js outward), +Z=Up.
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


def add_tube(bm, uv_layer, pts, radii, segs=9, u_box=(0.0, 0.0, 0.65, 1.0)):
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
            up = Vector((0.0, 1.0, 0.0))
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


def add_sphere(bm, uv_layer, center, rx, ry, rz, u_box, seg_u=12, seg_v=8):
    cx, cy, cz = center
    u0, v0, u1, v1 = u_box
    rings = []
    for iv in range(1, seg_v):
        phi = math.pi * iv / seg_v
        sp, cp = math.sin(phi), math.cos(phi)
        rings.append([
            bm.verts.new((cx + rx * sp * math.cos(2.0 * math.pi * iu / seg_u),
                          cy + ry * sp * math.sin(2.0 * math.pi * iu / seg_u),
                          cz + rz * cp))
            for iu in range(seg_u)
        ])
    top = bm.verts.new((cx, cy, cz + rz))
    bot = bm.verts.new((cx, cy, cz - rz))
    for iu in range(seg_u):
        iun = (iu + 1) % seg_u
        ua = u0 + (u1 - u0) * (iu / seg_u)
        ub = u0 + (u1 - u0) * ((iu + 1) / seg_u)
        f1 = bm.faces.new((top, rings[0][iu], rings[0][iun]))
        f2 = bm.faces.new((bot, rings[-1][iun], rings[-1][iu]))
        f1.smooth = f2.smooth = True
        for lp in f1.loops:
            lp[uv_layer].uv = (0.5 * (ua + ub), v1)
        for lp in f2.loops:
            lp[uv_layer].uv = (0.5 * (ua + ub), v0)
    for iv in range(len(rings) - 1):
        va = v1 - (v1 - v0) * ((iv + 1) / seg_v)
        vb = v1 - (v1 - v0) * ((iv + 2) / seg_v)
        for iu in range(seg_u):
            iun = (iu + 1) % seg_u
            ua = u0 + (u1 - u0) * (iu / seg_u)
            ub = u0 + (u1 - u0) * ((iu + 1) / seg_u)
            f = bm.faces.new((rings[iv][iu], rings[iv + 1][iu], rings[iv + 1][iun], rings[iv][iun]))
            f.smooth = True
            for lp, uv in zip(f.loops, ((ua, va), (ua, vb), (ub, vb), (ub, va))):
                lp[uv_layer].uv = uv


def main():
    out_path = sys.argv[sys.argv.index("--") + 1]
    bm = bmesh.new()
    uv_layer = bm.loops.layers.uv.new("UVMap")

    # UV Atlas (256x256 painted in close/details.js):
    #   [0.00..0.65, 0.00..1.00] : Soft coral-pink & salmon mottled octopus skin with pale peach underside suction-cup dots
    #   [0.65..1.00, 0.50..1.00] : Dark glossy cartoon eyes
    #   [0.65..1.00, 0.00..0.50] : Deep bronze-brown column capital collar beneath octopus

    # 1. Sculpted bronze collar cap atop scaled column
    add_sphere(bm, uv_layer, (0.0, 0.0, 0.08), 0.36, 0.36, 0.16, (0.68, 0.05, 0.96, 0.45), 12, 6)

    # 2. Plump comical pink octopus mantle head leaning forward over the column (04.jpg!)
    add_sphere(bm, uv_layer, (0.0, -0.08, 0.46), 0.42, 0.36, 0.44, (0.04, 0.04, 0.60, 0.96), 14, 9)
    # Cute dark eyes on the front face
    for sgn in (-1.0, 1.0):
        add_sphere(bm, uv_layer, (sgn * 0.18, -0.39, 0.44), 0.075, 0.06, 0.095, (0.70, 0.56, 0.94, 0.94), 8, 6)

    # 3. Six graceful curling coral-pink tentacles fanning outward & upward to hold up the canopy & gift-box sign (04.jpg, 25.jpg!)
    for sgn in (-1.0, 1.0):
        # Upper sweeping tentacle cradling the canopy beam
        add_tube(bm, uv_layer, [
            (sgn * 0.24, -0.10, 0.62),
            (sgn * 0.68, -0.22, 0.96),
            (sgn * 1.18, -0.24, 1.34),
            (sgn * 1.48, -0.16, 1.56),
            (sgn * 1.32, -0.10, 1.72),
        ], [0.14, 0.12, 0.10, 0.075, 0.05], segs=8, u_box=(0.04, 0.04, 0.60, 0.96))
        # Mid horizontal curving tentacle reaching wide left/right
        add_tube(bm, uv_layer, [
            (sgn * 0.28, -0.12, 0.48),
            (sgn * 0.82, -0.24, 0.68),
            (sgn * 1.34, -0.22, 0.98),
            (sgn * 1.56, -0.14, 1.24),
        ], [0.13, 0.11, 0.09, 0.055], segs=8, u_box=(0.04, 0.04, 0.60, 0.96))
        # Lower curling flourish tentacle framing doorway
        add_tube(bm, uv_layer, [
            (sgn * 0.26, -0.10, 0.34),
            (sgn * 0.66, -0.20, 0.36),
            (sgn * 1.02, -0.18, 0.56),
            (sgn * 1.12, -0.14, 0.80),
        ], [0.12, 0.10, 0.08, 0.05], segs=8, u_box=(0.04, 0.04, 0.60, 0.96))

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new("WaterfrontOctopus")
    bm.to_mesh(mesh)
    bm.free()

    write_mesh(
        mesh,
        "oceanParkWaterfrontOctopus",
        out_path,
        "Ocean Park Waterfront Gifts sculpted coral-pink cartoon Octopus capital figure, Blender 5.2.6 LTS.",
        uv=True,
        normals=True,
        stable=True,
    )


if __name__ == "__main__":
    main()
