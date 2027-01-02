"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ngong-ping-360/archway_drum_stone.py -- src/landmarks/ngong-ping-360/close/archway-drum-stone.js
Sculpt the carved bush-hammered granite drum bolster (抱鼓石) flanking the front and back
bases of all four piers of the Ngong Ping Village SE Entrance Archway (13.jpg, April 2023).
Metres, origin at plinth ground center (Blender z=0); extends outward along +Y (Three.js -Z),
symmetric across X, rises +Z (+Y Three.js) to 1.62m.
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


def add_chamfer_box(bm, cx, cy, cz, sx, sy, sz, ch=0.025):
    """Chamfered stepped rectangular granite block."""
    hx, hy, hz = sx * 0.5, sy * 0.5, sz * 0.5
    c = min(ch, hx * 0.3, hy * 0.3, hz * 0.3)
    zs = [cz - hz, cz - hz + c, cz + hz - c, cz + hz]
    scales = [(hx - c, hy - c), (hx, hy), (hx, hy), (hx - c, hy - c)]
    rings = []
    for z, (rx, ry) in zip(zs, scales):
        # 8-point chamfered rectangle
        pts = [
            (cx - rx + c, cy - ry), (cx + rx - c, cy - ry),
            (cx + rx, cy - ry + c), (cx + rx, cy + ry - c),
            (cx + rx - c, cy + ry), (cx - rx + c, cy + ry),
            (cx - rx, cy + ry - c), (cx - rx, cy - ry + c),
        ]
        rings.append([bm.verts.new((px, py, z)) for px, py in pts])
    m = 8
    for i in range(len(rings) - 1):
        r0, r1 = rings[i], rings[i + 1]
        for s in range(m):
            sn = (s + 1) % m
            bm.faces.new((r0[s], r0[sn], r1[sn], r1[s]))
    add_cap_fan(bm, rings[0], flip=True)
    add_cap_fan(bm, rings[-1], flip=False)


def add_drum_disc(bm, cx, cy, cz, radius, thickness, segs=22):
    """Carved circular stone drum with beveled rim & concentric relief ring (抱鼓石鼓面)."""
    # Axial profile along X: (x_offset, r_scale)
    prof = [
        (-thickness * 0.50, 0.72),
        (-thickness * 0.50, 0.88),
        (-thickness * 0.44, 0.96),
        (-thickness * 0.34, 1.00),
        (thickness * 0.34, 1.00),
        (thickness * 0.44, 0.96),
        (thickness * 0.50, 0.88),
        (thickness * 0.50, 0.72),
    ]
    rings = []
    for dx, rs in prof:
        r = radius * rs
        ring = [
            bm.verts.new((cx + dx, cy + r * math.cos(2.0 * math.pi * s / segs), cz + r * math.sin(2.0 * math.pi * s / segs)))
            for s in range(segs)
        ]
        rings.append(ring)
    for i in range(len(rings) - 1):
        r0, r1 = rings[i], rings[i + 1]
        for s in range(segs):
            sn = (s + 1) % segs
            bm.faces.new((r0[s], r1[s], r1[sn], r0[sn]))
    add_cap_fan(bm, rings[0], flip=False)
    add_cap_fan(bm, rings[-1], flip=True)

    # Raised central boss medallion on both left & right faces of drum
    for sx in (-1.0, 1.0):
        bx = cx + sx * (thickness * 0.50)
        b_out = bx + sx * 0.028
        r_in = [bm.verts.new((bx, cy + radius * 0.42 * math.cos(2.0 * math.pi * s / 14), cz + radius * 0.42 * math.sin(2.0 * math.pi * s / 14))) for s in range(14)]
        r_top = [bm.verts.new((b_out, cy + radius * 0.34 * math.cos(2.0 * math.pi * s / 14), cz + radius * 0.34 * math.sin(2.0 * math.pi * s / 14))) for s in range(14)]
        for s in range(14):
            sn = (s + 1) % 14
            if sx > 0:
                bm.faces.new((r_in[s], r_top[s], r_top[sn], r_in[sn]))
            else:
                bm.faces.new((r_in[s], r_in[sn], r_top[sn], r_top[s]))
        add_cap_fan(bm, r_top, flip=(sx > 0))


def main():
    out_path = sys.argv[sys.argv.index("--") + 1]
    bm = bmesh.new()

    # 1. Stepped carved granite base plinth (z = 0.0 .. 0.34)
    add_chamfer_box(bm, 0.0, 0.24, 0.10, 0.50, 0.56, 0.20, ch=0.025)
    add_chamfer_box(bm, 0.0, 0.23, 0.26, 0.44, 0.50, 0.14, ch=0.022)

    # 2. Waisted traditional Chinese sumeru pedestal (須彌座, z = 0.33 .. 0.94)
    add_chamfer_box(bm, 0.0, 0.21, 0.56, 0.36, 0.42, 0.48, ch=0.020)
    # Recessed cloud-scroll panel cheek strips on left/right sides
    add_chamfer_box(bm, 0.0, 0.22, 0.86, 0.44, 0.48, 0.14, ch=0.022)

    # 3. Sculpted circular stone drum seated atop the sumeru cradle (center z = 1.24, R = 0.36)
    add_drum_disc(bm, 0.0, 0.14, 1.24, radius=0.35, thickness=0.28, segs=22)

    # 4. Carved saddle neck tying drum back into the granite archway pier (y = 0.0)
    add_chamfer_box(bm, 0.0, -0.02, 1.18, 0.28, 0.24, 0.58, ch=0.018)

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new("NP360ArchwayDrumStone")
    bm.to_mesh(mesh)
    bm.free()

    write_mesh(
        mesh,
        "np360ArchwayDrumStone",
        out_path,
        "Ngong Ping Village SE Archway carved granite drum bolster (抱鼓石), Blender 5.2.6 LTS.",
        stable=True,
    )


if __name__ == "__main__":
    main()
