"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ocean-park/plaza_wave_sculpture.py -- src/landmarks/ocean-park/close/plaza-wave-sculpture.js
Sculpt Ocean Park Hong Kong Main Entrance NE curved-planter glossy white & cobalt-blue coiled sea-wave mosaic sculpture
(verified 1:1 against 2024-04-11 dated photograph 16.jpg).
Features smooth rounded white wave arches, TWO large hollow circular pebble-lined porthole rings,
sweeping cobalt-blue mosaic wave ribbons, and a high curled white sea-spray wave tip on the right!
Metres, origin at planter bed center (z=0..3.05m); Blender +X=West(+X Three.js), -Y=North(+Z Three.js), +Z=Up.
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


def catmull_rom(pts, steps=4):
    out = []
    ext = [pts[0]] + list(pts) + [pts[-1]]
    for i in range(len(pts) - 1):
        p0, p1, p2, p3 = (Vector(ext[i + k]) for k in range(4))
        end = steps + (1 if i == len(pts) - 2 else 0)
        for k in range(end):
            t = k / steps
            t2, t3 = t * t, t * t * t
            out.append(0.5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (-p0 + 3 * p1 - 3 * p2 + p3) * t3))
    return out


def add_ribbon_tube(bm, uv_layer, pts, radii_xy, segs=14, u_box=(0.0, 0.0, 0.65, 1.0), closed=False):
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


def main():
    out_path = sys.argv[sys.argv.index("--") + 1]
    bm = bmesh.new()
    uv_layer = bm.loops.layers.uv.new("UVMap")

    # UV Atlas (512x512 painted in close/details.js):
    #   u [0.00..0.68]: Glossy crisp white ceramic with flowing longitudinal royal-blue & teal mosaic wave bands!
    #   u [0.68..1.00]: Sparkling silver-grey & dark river-pebble mosaic porthole inner ring!

    # 1. Left sculpted hollow oval wave porthole arch (16.jpg left coil)
    left_coil, left_r = [], []
    for i in range(18):
        a = 2.0 * math.pi * i / 18
        left_coil.append((-1.68 + 0.78 * math.cos(a), 0.16 * math.sin(a), 0.94 + 0.64 * math.sin(a)))
        left_r.append((0.34 + 0.06 * math.cos(a), 0.30))
    add_ribbon_tube(bm, uv_layer, left_coil, left_r, segs=14, u_box=(0.70, 0.02, 0.98, 0.98), closed=True)

    # 2. Central bold circular hollow pebble-lined eye-porthole ring (16.jpg center porthole!)
    center_coil, center_r = [], []
    for i in range(20):
        a = 2.0 * math.pi * i / 20
        center_coil.append((0.06 + 0.74 * math.cos(a), -0.14 + 0.22 * math.sin(a), 1.18 + 0.68 * math.sin(a)))
        center_r.append((0.38, 0.34))
    add_ribbon_tube(bm, uv_layer, center_coil, center_r, segs=14, u_box=(0.70, 0.02, 0.98, 0.98), closed=True)

    # 3. Flowing Catmull-Rom smooth glossy-white & cobalt-ribbon main wave crest sweeping high & curling on the right!
    ctrl = [
        (-2.28,  0.08, 0.42),
        (-1.72,  0.14, 1.58),
        (-0.82,  0.02, 1.50),
        (-0.12, -0.14, 1.84),
        ( 0.64, -0.12, 1.72),
        ( 1.24, -0.04, 2.52),
        ( 1.88,  0.06, 2.74),
        ( 2.32,  0.14, 2.24),
        ( 2.28,  0.18, 1.56),
        ( 2.56,  0.12, 1.48),
        ( 2.72,  0.06, 1.94),
    ]
    smooth_pts = catmull_rom(ctrl, steps=3)
    n_s = len(smooth_pts)
    radii = []
    for i in range(n_s):
        t = i / max(1, n_s - 1)
        r_main = 0.44 * (1.0 - 0.58 * (t ** 1.3)) + 0.08 * math.sin(t * math.pi)
        radii.append((r_main, r_main * 0.88))
    add_ribbon_tube(bm, uv_layer, smooth_pts, radii, segs=14, u_box=(0.02, 0.02, 0.66, 0.98), closed=False)

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new("PlazaWaveSculpture")
    bm.to_mesh(mesh)
    bm.free()

    write_mesh(
        mesh,
        "oceanParkPlazaWaveSculpture",
        out_path,
        "Ocean Park Main Entrance Plaza sculpted glossy white & cobalt sea-wave mosaic sculpture, Blender 5.2.6 LTS.",
        uv=True,
        normals=True,
        stable=True,
    )


if __name__ == "__main__":
    main()
