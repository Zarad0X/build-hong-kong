"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ngong-ping-360/archway_finial.py -- src/landmarks/ngong-ping-360/close/archway-finial.js
Sculpt the iconic Lingnan/Cantonese curled ceramic scroll ridge finial (捲尾吻獸)
crowning the Ngong Ping Village SE Entrance Archway (13.jpg, April 2023) and
traditional Chinese pavilions (06.jpg, 22.jpg, 23.jpg).
Metres, origin at ridge-end seat base (Blender z=0); scroll sweeps toward +X and curls upward +Z.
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
        bm.faces.new((cv, b, a) if flip else (cv, a, b))


def add_loft(bm, spine_pts, radii_x, radii_y, segs=10):
    n = len(spine_pts)
    rings = []
    for i in range(n):
        p = Vector(spine_pts[i])
        if i == 0:
            tang = (Vector(spine_pts[1]) - p).normalized()
        elif i == n - 1:
            tang = (p - Vector(spine_pts[-2])).normalized()
        else:
            tang = (Vector(spine_pts[i + 1]) - Vector(spine_pts[i - 1])).normalized()
        side = Vector((0.0, 1.0, 0.0))
        nrm = side.cross(tang).normalized()
        rx, ry = radii_x[i], radii_y[i]
        ring = [
            bm.verts.new(p + nrm * (rx * math.cos(2.0 * math.pi * s / segs)) + side * (ry * math.sin(2.0 * math.pi * s / segs)))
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


def add_pearl(bm, cx, cy, cz, rx, ry, rz, segs=6):
    """Low-poly sculpted ceramic pearl bead along dorsal curve (keeps <48 tris!)."""
    top = bm.verts.new((cx, cy, cz + rz))
    bot = bm.verts.new((cx, cy, cz - rz))
    mid = [
        bm.verts.new((cx + rx * math.cos(2.0 * math.pi * s / segs), cy + ry * math.sin(2.0 * math.pi * s / segs), cz))
        for s in range(segs)
    ]
    for s in range(segs):
        sn = (s + 1) % segs
        bm.faces.new((mid[s], mid[sn], top))
        bm.faces.new((mid[sn], mid[s], bot))


def main():
    out_path = sys.argv[sys.argv.index("--") + 1]
    bm = bmesh.new()

    # 1. Stepped ceramic ridge base saddle
    add_box(bm, -0.04, 0.0, 0.055, 0.46, 0.24, 0.11)
    add_box(bm, 0.02, 0.0, 0.145, 0.36, 0.20, 0.08)

    # 2. Primary sweeping S-curved Lingnan ceramic scroll tail (12 smooth cross-sections)
    main_spine = [
        (-0.20, 0.0, 0.12),
        (-0.02, 0.0, 0.15),
        (0.16, 0.0, 0.21),
        (0.32, 0.0, 0.31),
        (0.44, 0.0, 0.45),
        (0.48, 0.0, 0.62),
        (0.45, 0.0, 0.78),
        (0.35, 0.0, 0.89),
        (0.22, 0.0, 0.88),
        (0.14, 0.0, 0.78),
        (0.17, 0.0, 0.67),
        (0.26, 0.0, 0.63),
    ]
    rx_main = [0.115, 0.122, 0.120, 0.112, 0.100, 0.088, 0.076, 0.064, 0.054, 0.046, 0.038, 0.030]
    ry_main = [0.095, 0.096, 0.093, 0.086, 0.076, 0.067, 0.058, 0.050, 0.044, 0.038, 0.032, 0.026]
    add_loft(bm, main_spine, rx_main, ry_main, segs=10)

    # 3. Secondary inner counter-scroll flourish (13.jpg)
    sub_spine = [
        (0.06, 0.0, 0.21),
        (0.18, 0.0, 0.34),
        (0.16, 0.0, 0.47),
        (0.04, 0.0, 0.54),
        (-0.07, 0.0, 0.48),
        (-0.06, 0.0, 0.38),
    ]
    add_loft(bm, sub_spine, [0.066, 0.062, 0.054, 0.045, 0.036, 0.028], [0.058, 0.054, 0.047, 0.040, 0.032, 0.025], segs=8)

    # 4. Rounded sculpted ceramic dorsal crest pearls along outer sweep
    for cx, cz, sr in [(0.47, 0.42, 0.046), (0.52, 0.60, 0.044), (0.48, 0.77, 0.040), (0.36, 0.92, 0.036)]:
        add_pearl(bm, cx, 0.0, cz, sr, sr * 0.78, sr, segs=6)

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new("NP360ArchwayFinial")
    bm.to_mesh(mesh)
    bm.free()

    write_mesh(
        mesh,
        "np360ArchwayFinial",
        out_path,
        "Ngong Ping Village Lingnan curled ceramic scroll ridge finial, Blender 5.2.6 LTS.",
        stable=True,
    )


if __name__ == "__main__":
    main()
