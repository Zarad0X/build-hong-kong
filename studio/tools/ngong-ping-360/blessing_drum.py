"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ngong-ping-360/blessing_drum.py -- src/landmarks/ngong-ping-360/close/blessing-drum.js
Sculpt the iconic Ngong Ping Village Crimson Chinese Blessing Drum (祈福鼓)
and lacquered A-frame stand verified from hk2017_185.jpg, hk2017_329.jpg & bodhi_2023_02.jpg.
Metres, origin at plinth ground center (Blender z=0); drum faces along +/-Y (Three.js -/+Z).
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


def add_box(bm, cx, cy, cz, sx, sy, sz):
    hx, hy, hz = sx * 0.5, sy * 0.5, sz * 0.5
    vs = [
        bm.verts.new((cx + dx, cy + dy, cz + dz))
        for dz in (-hz, hz)
        for dy in (-hy, hy)
        for dx in (-hx, hx)
    ]
    for f in [(0, 2, 3, 1), (4, 5, 7, 6), (0, 1, 5, 4), (2, 6, 7, 3), (0, 4, 6, 2), (1, 3, 7, 5)]:
        bm.faces.new(tuple(vs[i] for i in f))


def add_beam(bm, p0, p1, r=0.042, segs=6):
    v0, v1 = Vector(p0), Vector(p1)
    tang = (v1 - v0).normalized()
    up = Vector((0.0, 0.0, 1.0)) if abs(tang.z) < 0.9 else Vector((1.0, 0.0, 0.0))
    u = tang.cross(up).normalized()
    v = tang.cross(u).normalized()
    r0 = [bm.verts.new(v0 + (u * math.cos(2.0 * math.pi * s / segs) + v * math.sin(2.0 * math.pi * s / segs)) * r) for s in range(segs)]
    r1 = [bm.verts.new(v1 + (u * math.cos(2.0 * math.pi * s / segs) + v * math.sin(2.0 * math.pi * s / segs)) * r) for s in range(segs)]
    for s in range(segs):
        sn = (s + 1) % segs
        bm.faces.new((r0[s], r0[sn], r1[sn], r1[s]))
    add_cap_fan(bm, r0, flip=True)
    add_cap_fan(bm, r1, flip=False)


def main():
    out_path = sys.argv[sys.argv.index("--") + 1]
    bm = bmesh.new()

    # 1. Stepped crimson lacquered plinth base (1.68m wide x 1.06m deep x 0.14m tall)
    add_box(bm, 0.0, 0.0, 0.07, 1.68, 1.06, 0.14)

    # 2. Twin inclined red timber A-frame trestle legs + cross-stretchers (z = 0.14 .. 1.08)
    for sx in (-0.54, 0.54):
        for sy in (-1.0, 1.0):
            add_beam(bm, (sx * 1.15, sy * 0.36, 0.13), (sx * 0.86, sy * 0.24, 1.06), r=0.042, segs=6)
        # Side horizontal tie rail
        add_beam(bm, (sx * 1.02, -0.31, 0.56), (sx * 1.02, 0.31, 0.56), r=0.036, segs=6)
    # Front/back longitudinal bars & upper saddle cradle
    for sy in (-0.31, 0.31):
        add_beam(bm, (-0.55, sy, 0.56), (0.55, sy, 0.56), r=0.036, segs=6)
    for sy in (-0.24, 0.24):
        add_beam(bm, (-0.48, sy, 1.04), (0.48, sy, 1.04), r=0.044, segs=6)

    # 3. Barrel-curved ceremonial Chinese drum shell (axis along Y, center z = 1.62m, max R = 0.72m, depth = 1.10m)
    segs = 22
    cz = 1.62
    # (y_coord, radius) pairs defining convex barrel belly + raised decorative rim beads
    profile = [
        (-0.56, 0.54),
        (-0.54, 0.60),
        (-0.50, 0.635),
        (-0.44, 0.625),
        (-0.34, 0.675),
        (-0.18, 0.715),
        (0.0, 0.730),
        (0.18, 0.715),
        (0.34, 0.675),
        (0.44, 0.625),
        (0.50, 0.635),
        (0.54, 0.60),
        (0.56, 0.54),
    ]
    rings = []
    for py, pr in profile:
        rings.append([
            bm.verts.new((pr * math.cos(2.0 * math.pi * s / segs), py, cz + pr * math.sin(2.0 * math.pi * s / segs)))
            for s in range(segs)
        ])
    for i in range(len(rings) - 1):
        r0, r1 = rings[i], rings[i + 1]
        for s in range(segs):
            sn = (s + 1) % segs
            bm.faces.new((r0[s], r1[s], r1[sn], r0[sn]))
    add_cap_fan(bm, rings[0], flip=False)
    add_cap_fan(bm, rings[-1], flip=True)

    # 4. Raised brass rim rivet bosses encircling both drumhead shoulders
    for sy in (-0.49, 0.49):
        for k in range(12):
            a = 2.0 * math.pi * k / 12.0
            bx = 0.642 * math.cos(a)
            bz = cz + 0.642 * math.sin(a)
            add_box(bm, bx, sy, bz, 0.045, 0.045, 0.045)

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new("NP360BlessingDrum")
    bm.to_mesh(mesh)
    bm.free()

    write_mesh(
        mesh,
        "np360BlessingDrum",
        out_path,
        "Ngong Ping Village crimson Chinese Blessing Drum and timber trestle stand, Blender 5.2.6 LTS.",
    )


if __name__ == "__main__":
    main()
