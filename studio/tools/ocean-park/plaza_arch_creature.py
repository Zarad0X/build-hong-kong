"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ocean-park/plaza_arch_creature.py -- src/landmarks/ocean-park/close/plaza-arch-creature.js
Sculpt Ocean Park Hong Kong Main Entrance Plaza iconic yellow-and-white quadrupedal mosaic marine arch sculpture
(verified 1:1 against 2024-04-11 dated photographs 12.jpg, 13.jpg & 16.jpg).
Features 4 tall tapered mosaic legs with hollow arch cutouts, streamlined horizontal body pointing right (+X),
vivid red-starburst sculpted eyes on both cheeks, smiling turquoise snout + floating white bubble pearl,
and 4 curving royal-blue coral antennae topped with fat crimson-red spheres!
Metres, origin at planter bed center (z=0..5.15m); Blender +X=headward(+X Three.js), -Y=front(+Z North), +Z=Up.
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


def add_lofted(bm, uv_layer, pts, radii_xy, segs=14, u_range=(0.0, 1.0), v_range=(0.0, 1.0)):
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
        up_ref = Vector((0.0, 0.0, 1.0))
        if abs(tang.dot(up_ref)) > 0.92:
            up_ref = Vector((0.0, 1.0, 0.0))
        side = tang.cross(up_ref).normalized()
        up = side.cross(tang).normalized()
        rx, rz = radii_xy[i]
        rings.append([
            bm.verts.new(p + side * (math.cos(2.0 * math.pi * s / segs) * rx) + up * (math.sin(2.0 * math.pi * s / segs) * rz))
            for s in range(segs)
        ])
    u0, u1 = u_range
    v0, v1 = v_range
    for i in range(n - 1):
        r0, r1 = rings[i], rings[i + 1]
        ua = u0 + (u1 - u0) * (i / (n - 1))
        ub = u0 + (u1 - u0) * ((i + 1) / (n - 1))
        for s in range(segs):
            sn = (s + 1) % segs
            va = v0 + (v1 - v0) * (s / segs)
            vb = v0 + (v1 - v0) * ((s + 1) / segs)
            f = bm.faces.new((r0[s], r0[sn], r1[sn], r1[s]))
            f.smooth = True
            for lp, uv in zip(f.loops, ((ua, va), (ua, vb), (ub, vb), (ub, va))):
                lp[uv_layer].uv = uv
    c0, c1 = bm.verts.new(Vector(pts[0])), bm.verts.new(Vector(pts[-1]))
    for s in range(segs):
        sn = (s + 1) % segs
        f0 = bm.faces.new((c0, rings[0][sn], rings[0][s]))
        f1 = bm.faces.new((c1, rings[-1][s], rings[-1][sn]))
        f0.smooth = f1.smooth = True
        for lp in f0.loops:
            lp[uv_layer].uv = (u0, 0.5 * (v0 + v1))
        for lp in f1.loops:
            lp[uv_layer].uv = (u1, 0.5 * (v0 + v1))


def add_sphere(bm, uv_layer, center, rx, ry, rz, u_box, seg_u=12, seg_v=8, side_pole=0):
    """Smooth ellipsoid; side_pole=-1 points pole toward -Y (viewer), +1 toward +Y."""
    cx, cy, cz = center
    u0, v0, u1, v1 = u_box
    rings = []
    for iv in range(1, seg_v):
        phi = math.pi * iv / seg_v
        sp, cp = math.sin(phi), math.cos(phi)
        ring = []
        for iu in range(seg_u):
            th = 2.0 * math.pi * iu / seg_u
            if side_pole != 0:
                x = cx + rx * sp * math.cos(th)
                y = cy + side_pole * ry * cp
                z = cz + rz * sp * math.sin(th)
            else:
                x = cx + rx * sp * math.cos(th)
                y = cy + ry * sp * math.sin(th)
                z = cz + rz * cp
            ring.append(bm.verts.new((x, y, z)))
        rings.append(ring)
    top = bm.verts.new((cx, cy + side_pole * ry, cz) if side_pole else (cx, cy, cz + rz))
    bot = bm.verts.new((cx, cy - side_pole * ry, cz) if side_pole else (cx, cy, cz - rz))
    for iu in range(seg_u):
        iun = (iu + 1) % seg_u
        ua = u0 + (u1 - u0) * (iu / seg_u)
        ub = u0 + (u1 - u0) * ((iu + 1) / seg_u)
        vm = v1 - (v1 - v0) * (1 / seg_v)
        vb = v0 + (v1 - v0) * (1 / seg_v)
        f1 = bm.faces.new((top, rings[0][iu], rings[0][iun]))
        f2 = bm.faces.new((bot, rings[-1][iun], rings[-1][iu]))
        f1.smooth = f2.smooth = True
        for lp, uv in zip(f1.loops, ((0.5 * (ua + ub), v1), (ua, vm), (ub, vm))):
            lp[uv_layer].uv = uv
        for lp, uv in zip(f2.loops, ((0.5 * (ua + ub), v0), (ub, vb), (ua, vb))):
            lp[uv_layer].uv = uv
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

    # UV Atlas regions (512x512 painted in close/details.js):
    #   u [0.00..0.60], v [0.00..1.00] : Glossy white ground with rich golden-yellow/ochre/cobalt pebble mosaic ovals
    #   u [0.60..0.76], v [0.50..1.00] : Smiling turquoise marine lips
    #   u [0.60..0.76], v [0.00..0.50] : Vivid red-starburst + white + teal marine eye bullseye (pole = v=0.5!)
    #   u [0.76..0.88], v [0.00..1.00] : Royal-blue coral antenna stalks
    #   u [0.88..1.00], v [0.00..1.00] : White-rimmed crimson-red antenna tip spheres

    # 1. Sleek gracefully-arched horizontal body curving from tail (-X) to tapered bird-fish head (+X)
    torso_pts = [
        (-2.55, 0.06, 2.72),
        (-1.65, 0.04, 3.12),
        (-0.55, 0.00, 3.38),
        ( 0.55, 0.00, 3.44),
        ( 1.55, 0.00, 3.30),
        ( 2.38, 0.00, 3.08),
        ( 2.86, 0.00, 2.94),
    ]
    torso_r = [(0.34, 0.28), (0.64, 0.56), (0.82, 0.72), (0.86, 0.76), (0.76, 0.66), (0.50, 0.46), (0.28, 0.26)]
    add_lofted(bm, uv_layer, torso_pts, torso_r, segs=16, u_range=(0.02, 0.58), v_range=(0.0, 1.0))

    # 2. Four sturdy tall organic arch-legs forming clean arched portal tunnels underneath (13.jpg, 16.jpg!)
    legs = [
        [( 1.25, -0.58, -0.15), ( 1.38, -0.56, 1.05), ( 1.32, -0.44, 2.25), ( 1.08, -0.24, 3.20)],
        [( 1.22,  0.58, -0.15), ( 1.34,  0.56, 1.05), ( 1.28,  0.44, 2.25), ( 1.04,  0.24, 3.20)],
        [(-1.42, -0.60, -0.15), (-1.50, -0.56, 1.05), (-1.38, -0.42, 2.25), (-1.08, -0.22, 3.14)],
        [(-1.46,  0.60, -0.15), (-1.54,  0.56, 1.05), (-1.42,  0.42, 2.25), (-1.12,  0.22, 3.14)],
    ]
    for lpts in legs:
        add_lofted(bm, uv_layer, lpts, [(0.52, 0.44), (0.44, 0.40), (0.52, 0.46), (0.56, 0.48)],
                   segs=12, u_range=(0.04, 0.56), v_range=(0.0, 1.0))
    # Connecting sculpted bottom sill arch between rear legs
    add_lofted(bm, uv_layer, [(-1.44, -0.54, 0.26), (-1.48, 0.0, 0.36), (-1.50, 0.54, 0.26)],
               [(0.34, 0.32), (0.36, 0.36), (0.34, 0.32)], segs=10, u_range=(0.05, 0.55), v_range=(0.1, 0.9))

    # 3. Expressive turquoise smiling lips at head tip (+X) + whimsical white ceramic snout bubble! (13.jpg!)
    add_lofted(bm, uv_layer, [(2.58, -0.12, 3.10), (2.94, 0.0, 3.04), (2.58, 0.12, 3.10)],
               [(0.18, 0.16), (0.28, 0.20), (0.18, 0.16)], segs=10, u_range=(0.62, 0.74), v_range=(0.54, 0.96))
    add_lofted(bm, uv_layer, [(2.56, -0.12, 2.84), (2.92, 0.0, 2.82), (2.56, 0.12, 2.84)],
               [(0.18, 0.16), (0.26, 0.18), (0.18, 0.16)], segs=10, u_range=(0.62, 0.74), v_range=(0.54, 0.96))
    # Cute glossy white pearl floating right at the smiling mouth tip (13.jpg!)
    add_sphere(bm, uv_layer, (3.20, 0.0, 2.74), 0.22, 0.22, 0.22, (0.02, 0.02, 0.12, 0.12), 10, 7)

    # 4. HUGE sculpted starburst red-framed teal-and-white marine eyes on BOTH cheeks (-Y and +Y, 13.jpg!)
    add_sphere(bm, uv_layer, (1.68, -0.60, 3.30), 0.52, 0.28, 0.46, (0.61, 0.02, 0.75, 0.48), 14, 8, side_pole=-1)
    add_sphere(bm, uv_layer, (1.68,  0.60, 3.30), 0.52, 0.28, 0.46, (0.61, 0.02, 0.75, 0.48), 14, 8, side_pole=+1)

    # 5. Four tall curving royal-blue coral antennae topped with fat white-rimmed crimson-red spheres! (13.jpg, 16.jpg!)
    antennae = [
        [(-0.68, -0.16, 3.74), (-0.78, -0.18, 4.32), (-0.52, -0.16, 4.68)],
        [(-0.08,  0.16, 3.84), ( 0.02,  0.18, 4.50), ( 0.30,  0.16, 4.88)],
        [( 0.52, -0.16, 3.86), ( 0.68, -0.18, 4.58), ( 0.98, -0.16, 5.04)],
        [( 1.06,  0.14, 3.78), ( 1.24,  0.16, 4.44), ( 1.50,  0.14, 4.82)],
    ]
    for hpts in antennae:
        add_lofted(bm, uv_layer, hpts, [(0.24, 0.24), (0.14, 0.14), (0.15, 0.15)],
                   segs=10, u_range=(0.78, 0.87), v_range=(0.05, 0.95))
        tx, ty, tz = hpts[-1]
        add_sphere(bm, uv_layer, (tx + 0.08, ty, tz + 0.10), 0.30, 0.28, 0.28, (0.89, 0.05, 0.99, 0.95), 12, 8)

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new("PlazaArchCreature")
    bm.to_mesh(mesh)
    bm.free()

    write_mesh(
        mesh,
        "oceanParkPlazaArchCreature",
        out_path,
        "Ocean Park Main Entrance Plaza sculpted yellow-white quadrupedal mosaic marine arch with eyes & coral antennae, Blender 5.2.6 LTS.",
        uv=True,
        normals=True,
        stable=True,
    )


if __name__ == "__main__":
    main()
