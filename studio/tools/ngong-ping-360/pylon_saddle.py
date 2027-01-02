"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ngong-ping-360/pylon_saddle.py -- src/landmarks/ngong-ping-360/close/pylon-saddle.js
Sculpt Ngong Ping 360 Leitner bi-cable pylon curved track-rope saddle beam,
articulated haul-rope roller battery sheaves, and overhead maintenance hoop gantry.
Metres, origin at saddle center on tower cross-arm top (Blender z=0);
Blender +Y=along-cable (-Z Three.js), +X=cross-cable, +Z=Up (+Y Three.js).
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


def add_cap_fan(bm, ring, flip=False):
    center = sum((v.co for v in ring), Vector((0.0, 0.0, 0.0))) / len(ring)
    cv = bm.verts.new(center)
    n = len(ring)
    for i in range(n):
        a, b = ring[i], ring[(i + 1) % n]
        if flip:
            bm.faces.new((cv, b, a))
        else:
            bm.faces.new((cv, a, b))


def add_tube(bm, pts, radius, segs=7):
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
        ring = [
            bm.verts.new(p + (side * math.cos(2.0 * math.pi * s / segs) + nrm * math.sin(2.0 * math.pi * s / segs)) * radius)
            for s in range(segs)
        ]
        rings.append(ring)
    for i in range(n - 1):
        r0, r1 = rings[i], rings[i + 1]
        for s in range(segs):
            sn = (s + 1) % segs
            bm.faces.new((r0[s], r0[sn], r1[sn], r1[s]))
    add_cap_fan(bm, rings[0], flip=True)
    add_cap_fan(bm, rings[-1], flip=False)


def add_cylinder_x(bm, x, y, z, radius, width, segs=10):
    r0 = [bm.verts.new((x - width * 0.5, y + radius * math.cos(2.0 * math.pi * s / segs), z + radius * math.sin(2.0 * math.pi * s / segs))) for s in range(segs)]
    r1 = [bm.verts.new((x + width * 0.5, y + radius * math.cos(2.0 * math.pi * s / segs), z + radius * math.sin(2.0 * math.pi * s / segs))) for s in range(segs)]
    for s in range(segs):
        sn = (s + 1) % segs
        bm.faces.new((r0[s], r1[s], r1[sn], r0[sn]))
    add_cap_fan(bm, r0, flip=False)
    add_cap_fan(bm, r1, flip=True)


def add_profile_sweep(bm, profile_xz, yz_curve):
    """Sweep a closed 2D (x, dz) cross-section along a (y, z) spine curve."""
    rings = []
    m = len(profile_xz)
    for y, z in yz_curve:
        rings.append([bm.verts.new((px, y, z + pz)) for px, pz in profile_xz])
    for i in range(len(rings) - 1):
        r0, r1 = rings[i], rings[i + 1]
        for s in range(m):
            sn = (s + 1) % m
            bm.faces.new((r0[s], r0[sn], r1[sn], r1[s]))
    add_cap_fan(bm, rings[0], flip=True)
    add_cap_fan(bm, rings[-1], flip=False)


def main():
    out_path = sys.argv[sys.argv.index("--") + 1]
    bm = bmesh.new()

    # Parabolic curved track-rope saddle profile along Y in [-5.8, +5.8]m
    # Matches Leitner heavy bi-cable saddle curvature seen in pylon_3.jpg & cabin_standard.jpg
    def saddle_z(y):
        u = y / 5.8
        return 0.72 - 1.12 * (u * u)

    n_seg = 16
    ys = [-5.8 + 11.6 * i / n_seg for i in range(n_seg + 1)]
    spine = [(y, saddle_z(y)) for y in ys]

    # 1. Deep I-web curved saddle girder with upper U-grooved track-rope bronze shoe
    saddle_profile = [
        (-0.34, -0.58),
        (0.34, -0.58),
        (0.34, -0.44),
        (0.14, -0.40),
        (0.14, 0.24),
        (0.28, 0.30),
        (0.28, 0.48),
        (0.11, 0.48),
        (0.08, 0.34),
        (-0.08, 0.34),
        (-0.11, 0.48),
        (-0.28, 0.48),
        (-0.28, 0.30),
        (-0.14, 0.24),
        (-0.14, -0.40),
        (-0.34, -0.44),
    ]
    add_profile_sweep(bm, saddle_profile, spine)

    # 2. Twin central mounting pedestal cheek plates anchoring onto tower cross-arm
    for sx in (-0.36, 0.36):
        add_tube(bm, [(sx, -2.4, -0.68), (sx, -1.6, 0.12), (sx, 1.6, 0.12), (sx, 2.4, -0.68)], radius=0.095, segs=6)
        add_tube(bm, [(sx, -2.4, -0.68), (sx, 2.4, -0.68)], radius=0.10, segs=6)

    # 3. 14 sculpted lower haul-rope guide sheaves (roller battery hanging under the curved saddle)
    for k in range(14):
        y = -5.2 + 10.4 * (k / 13.0)
        z = saddle_z(y) - 0.66
        add_cylinder_x(bm, 0.0, y, z, radius=0.22, width=0.14, segs=10)
        # Sheave axle cheek guard
        add_cylinder_x(bm, 0.0, y, z, radius=0.075, width=0.30, segs=6)

    # 4. Iconic Leitner triangular steel maintenance gantry hoops rising over the saddle (pylon_3.jpg)
    for gy in (-3.2, 0.0, 3.2):
        gz = saddle_z(gy)
        arch = [
            (-0.92, gy, gz - 0.50),
            (-0.68, gy, gz + 1.55),
            (0.0, gy, gz + 1.92),
            (0.68, gy, gz + 1.55),
            (0.92, gy, gz - 0.50),
        ]
        add_tube(bm, arch, radius=0.068, segs=6)
        # Diagonal brace down to saddle
        add_tube(bm, [(-0.92, gy, gz - 0.50), (-0.32, gy, gz - 0.48)], radius=0.055, segs=6)
        add_tube(bm, [(0.92, gy, gz - 0.50), (0.32, gy, gz - 0.48)], radius=0.055, segs=6)

    # Longitudinal top tie-beam & side catwalk handrails connecting the 3 gantry hoops
    add_tube(bm, [(0.0, -3.2, saddle_z(-3.2) + 1.92), (0.0, 0.0, saddle_z(0.0) + 1.92), (0.0, 3.2, saddle_z(3.2) + 1.92)], radius=0.058, segs=6)
    for sx in (-0.90, 0.90):
        add_tube(bm, [(sx, -4.4, saddle_z(-4.4) - 0.45), (sx, 0.0, saddle_z(0.0) - 0.45), (sx, 4.4, saddle_z(4.4) - 0.45)], radius=0.052, segs=6)
        add_tube(bm, [(sx, -4.4, saddle_z(-4.4) + 0.50), (sx, 0.0, saddle_z(0.0) + 0.50), (sx, 4.4, saddle_z(4.4) + 0.50)], radius=0.036, segs=6)

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new("NP360PylonSaddle")
    bm.to_mesh(mesh)
    bm.free()

    write_mesh(
        mesh,
        "np360PylonSaddle",
        out_path,
        "Ngong Ping 360 Leitner bi-cable curved track-rope saddle, roller battery & gantry, Blender 5.2.6 LTS.",
    )


if __name__ == "__main__":
    main()
