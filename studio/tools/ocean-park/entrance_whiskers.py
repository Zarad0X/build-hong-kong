"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ocean-park/entrance_whiskers.py -- src/landmarks/ocean-park/close/entrance-whiskers.js
Sculpt Ocean Park Hong Kong Main Entrance crown logo centerpiece: Whiskers the Sea Lion waving
from a thick champagne-gold porthole with sailor cap, red neckerchief, striped jersey & curling water splash
(verified directly from 2023-2025 dated photographs 01.jpg, 12.jpg, 13.jpg, 20.jpg).
Metres, origin at porthole center facing -Y (Three.js +Z North); +X=West(viewer right), +Z=Up.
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


def add_loft(bm, uv_layer, pts, radii_xy, segs=12, u_box=(0.0, 0.0, 1.0, 1.0), closed=False):
    n = len(pts)
    rings = []
    for i in range(n):
        p = Vector(pts[i])
        if closed:
            tang = (Vector(pts[(i + 1) % n]) - Vector(pts[(i - 1) % n])).normalized()
        elif i == 0:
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
    u0, v0, u1, v1 = u_box
    count = n if closed else n - 1
    for i in range(count):
        r0, r1 = rings[i], rings[(i + 1) % n]
        ua = u0 + (u1 - u0) * (i / max(1, count))
        ub = u0 + (u1 - u0) * ((i + 1) / max(1, count))
        for s in range(segs):
            sn = (s + 1) % segs
            va = v0 + (v1 - v0) * (s / segs)
            vb = v0 + (v1 - v0) * ((s + 1) / segs)
            f = bm.faces.new((r0[s], r0[sn], r1[sn], r1[s]))
            f.smooth = True
            for lp, uv in zip(f.loops, ((ua, va), (ua, vb), (ub, vb), (ub, va))):
                lp[uv_layer].uv = uv
    if not closed:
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

    # UV Atlas Layout (512x512 painted in close/details.js):
    #   [0.00..0.33, 0.50..1.00] : Champagne-gold porthole ring (with dark bronze interior recess)
    #   [0.33..0.67, 0.50..1.00] : Blue-and-white horizontal striped sailor jersey torso
    #   [0.67..1.00, 0.50..1.00] : Red knotted sailor neckerchief & scarf tails
    #   [0.00..0.33, 0.00..0.50] : Sleek silvery-slate sea lion head, smiling snout, dark nose & flippers
    #   [0.33..0.67, 0.00..0.50] : Crisp white sailor cap with navy band
    #   [0.67..1.00, 0.00..0.50] : Sparkling ice-white & pale-blue sea-spray splash

    # 1. Thick circular champagne-gold porthole ring (R = 1.62m) facing -Y (North)
    ring_pts = []
    for k in range(22):
        a = 2.0 * math.pi * k / 22
        ring_pts.append((1.62 * math.cos(a), 0.0, 1.62 * math.sin(a) - 0.15))
    add_loft(bm, uv_layer, ring_pts, [(0.30, 0.24)] * 22, segs=10, u_box=(0.02, 0.52, 0.31, 0.98), closed=True)

    # Dark inner recess disc inside porthole so Whiskers pops out in 3D relief
    add_sphere(bm, uv_layer, (0.0, 0.18, -0.15), 1.48, 0.14, 1.48, (0.02, 0.52, 0.12, 0.62), 14, 6)

    # 2. Plump sea-lion torso in blue-and-white striped sailor shirt leaning forward out of porthole!
    torso_pts = [
        (-0.18,  0.08, -1.25),
        (-0.14, -0.22, -0.55),
        (-0.12, -0.36,  0.22),
        (-0.16, -0.28,  0.88),
        (-0.22, -0.16,  1.38),
    ]
    torso_r = [(0.62, 0.58), (0.98, 0.88), (1.08, 0.92), (0.86, 0.74), (0.58, 0.54)]
    add_loft(bm, uv_layer, torso_pts, torso_r, segs=14, u_box=(0.35, 0.52, 0.65, 0.98))

    # 3. Red knotted sailor neckerchief around Whiskers' neck + trailing scarf knot
    scarf_pts = [
        (-0.88, -0.18, 1.24),
        (-0.56, -0.78, 1.02),
        (-0.14, -0.92, 0.94),
        ( 0.34, -0.74, 1.06),
        ( 0.56, -0.22, 1.28),
    ]
    add_loft(bm, uv_layer, scarf_pts, [(0.22, 0.22), (0.30, 0.26), (0.36, 0.30), (0.28, 0.26), (0.22, 0.22)],
             segs=8, u_box=(0.69, 0.52, 0.98, 0.98))
    add_loft(bm, uv_layer, [(-0.14, -0.92, 0.92), (-0.42, -1.04, 0.42), (-0.56, -0.96, 0.08)],
             [(0.22, 0.16), (0.20, 0.12), (0.14, 0.08)], segs=8, u_box=(0.69, 0.52, 0.98, 0.98))

    # 4. Sleek lifted sea-lion neck, head, cheerful smiling snout & nose (turning playfully toward viewer!)
    head_pts = [
        (-0.22, -0.16, 1.32),
        (-0.26, -0.22, 1.88),
        (-0.30, -0.34, 2.48),
        (-0.34, -0.44, 2.86),
    ]
    add_loft(bm, uv_layer, head_pts, [(0.56, 0.54), (0.52, 0.50), (0.50, 0.52), (0.34, 0.34)],
             segs=12, u_box=(0.02, 0.02, 0.31, 0.48))
    # Smiling upturned snout projecting forward-right (+X / -Y) with dark button nose
    snout_pts = [
        (-0.30, -0.50, 2.44),
        (-0.10, -0.82, 2.48),
        ( 0.16, -0.98, 2.54),
    ]
    add_loft(bm, uv_layer, snout_pts, [(0.34, 0.30), (0.28, 0.24), (0.16, 0.15)],
             segs=10, u_box=(0.02, 0.02, 0.31, 0.48))

    # 5. Crisp white sailor cap perched tilted atop Whiskers' head (20.jpg!)
    cap_pts = [
        (-0.42, -0.28, 2.86),
        (-0.48, -0.26, 3.16),
        (-0.56, -0.22, 3.42),
    ]
    add_loft(bm, uv_layer, cap_pts, [(0.44, 0.44), (0.56, 0.52), (0.32, 0.30)],
             segs=12, u_box=(0.35, 0.02, 0.65, 0.48))

    # 6. Enthusiastically raised waving flipper sweeping high to viewer right (+X in Three.js = +X in Blender!)
    wave_pts = [
        (0.58, -0.32, 0.96),
        (1.18, -0.48, 1.62),
        (1.68, -0.54, 2.28),
        (2.38, -0.46, 2.56),
        (2.86, -0.36, 2.38),
    ]
    add_loft(bm, uv_layer, wave_pts, [(0.42, 0.28), (0.38, 0.24), (0.44, 0.20), (0.42, 0.16), (0.18, 0.10)],
             segs=10, u_box=(0.02, 0.02, 0.31, 0.48))

    # Left flipper bracing cheerfully on the lower-left porthole rim
    lflip_pts = [
        (-0.92, -0.32, 0.12),
        (-1.38, -0.58, -0.32),
        (-1.44, -0.68, -0.96),
        (-0.98, -0.62, -1.24),
    ]
    add_loft(bm, uv_layer, lflip_pts, [(0.36, 0.24), (0.38, 0.22), (0.34, 0.18), (0.20, 0.12)],
             segs=8, u_box=(0.02, 0.02, 0.31, 0.48))

    # 7. Dynamic splashing wave fan curling along the right side of the porthole (20.jpg!)
    for idx, (z0, z1, x1, rad) in enumerate(((-0.55, 0.95, 2.35, 0.26), (-0.95, 0.38, 2.48, 0.22), (-1.28, -0.25, 2.22, 0.18))):
        spts = [
            (0.82, -0.44, z0),
            (1.55, -0.54, 0.5 * (z0 + z1) + 0.18),
            (x1,   -0.46, z1),
        ]
        add_loft(bm, uv_layer, spts, [(rad, rad * 0.7), (rad * 0.85, rad * 0.55), (0.08, 0.06)],
                 segs=7, u_box=(0.69, 0.02, 0.98, 0.48))

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new("EntranceWhiskers")
    bm.to_mesh(mesh)
    bm.free()

    write_mesh(
        mesh,
        "oceanParkEntranceWhiskers",
        out_path,
        "Ocean Park Main Entrance sculpted 3D Whiskers Sea Lion waving in gold porthole with sailor cap & splash, Blender 5.2.6 LTS.",
        uv=True,
        normals=True,
        stable=True,
    )


if __name__ == "__main__":
    main()
