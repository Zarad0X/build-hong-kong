"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ngong-ping-360/bodhi_tree.py -- src/landmarks/ngong-ping-360/close/bodhi-tree.js
Sculpt the iconic Ancient Bodhi Banyan Tree (菩提許願樹) of Ngong Ping Village:
gnarled multi-fluted trunk, carved hollow shrine alcove (for the meditating Buddha),
curtain of hanging aerial prop roots, and spreading organic boughs.
Metres, origin at courtyard stone floor center (Blender z=0); Z-up -> Y-up in Three.js.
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


def add_tapered_branch(bm, pts, radii, segs=8, flute=0.0):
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
        r_base = radii[i]
        ring = []
        for s in range(segs):
            a = 2.0 * math.pi * s / segs
            mod = 1.0 + flute * math.sin(a * 5.0 + i * 0.45)
            r = r_base * mod
            ring.append(bm.verts.new(p + (side * math.cos(a) + nrm * math.sin(a)) * r))
        rings.append(ring)
    for i in range(n - 1):
        r0, r1 = rings[i], rings[i + 1]
        for s in range(segs):
            sn = (s + 1) % segs
            bm.faces.new((r0[s], r0[sn], r1[sn], r1[s]))
    add_cap_fan(bm, rings[0], flip=True)
    add_cap_fan(bm, rings[-1], flip=False)


def main():
    out_path = sys.argv[sys.argv.index("--") + 1]
    bm = bmesh.new()

    # 1. Gnarled central twin-buttress Bodhi banyan trunk with carved hollow front niche
    # Front faces -Y in Blender (+Z in Three.js, facing Main Street!)
    # Left & right thick braided trunk pillars framing the hollow Buddha shrine alcove (bodhi_2023_05.jpg)
    left_trunk = [
        (-0.88, 0.12, 0.0),
        (-0.76, 0.06, 0.85),
        (-0.62, 0.02, 1.75),
        (-0.46, 0.04, 2.55),
        (-0.22, 0.06, 3.25),
        (-0.08, 0.04, 3.85),
    ]
    add_tapered_branch(bm, left_trunk, [0.58, 0.46, 0.42, 0.40, 0.44, 0.36], segs=9, flute=0.14)

    right_trunk = [
        (0.86, 0.14, 0.0),
        (0.74, 0.08, 0.88),
        (0.60, 0.02, 1.78),
        (0.44, 0.04, 2.58),
        (0.20, 0.06, 3.25),
        (0.08, 0.04, 3.85),
    ]
    add_tapered_branch(bm, right_trunk, [0.56, 0.45, 0.41, 0.39, 0.43, 0.36], segs=9, flute=0.14)

    # Rear backing trunk spine enclosing the back of the carved Buddha alcove
    back_trunk = [
        (0.0, 0.72, 0.0),
        (0.04, 0.64, 1.05),
        (-0.04, 0.56, 2.15),
        (0.0, 0.32, 3.15),
        (0.0, 0.06, 4.10),
    ]
    add_tapered_branch(bm, back_trunk, [0.76, 0.64, 0.58, 0.56, 0.46], segs=9, flute=0.12)

    # Sculpted curved arch brow & lower root sill framing the front Buddha niche
    add_tapered_branch(
        bm,
        [(-0.62, -0.34, 0.28), (-0.28, -0.44, 0.46), (0.0, -0.46, 0.50), (0.28, -0.44, 0.46), (0.62, -0.34, 0.28)],
        [0.24, 0.22, 0.21, 0.22, 0.24],
        segs=7,
    )
    add_tapered_branch(
        bm,
        [(-0.64, -0.22, 2.18), (-0.34, -0.36, 2.58), (0.0, -0.38, 2.74), (0.34, -0.36, 2.58), (0.64, -0.22, 2.18)],
        [0.26, 0.24, 0.26, 0.24, 0.26],
        segs=7,
    )

    # 2. Spreading sculptural primary & secondary banyan boughs fanning out 4.5-5.6m wide
    boughs = [
        # (azimuth_deg, reach, peak_z, tip_z, base_r)
        (15, 4.6, 5.4, 6.2, 0.30),
        (62, 5.1, 5.0, 5.7, 0.32),
        (115, 4.8, 5.5, 6.4, 0.30),
        (165, 5.2, 4.9, 5.6, 0.31),
        (215, 4.7, 5.2, 6.1, 0.29),
        (265, 4.5, 5.6, 6.5, 0.28),
        (318, 4.9, 5.1, 5.8, 0.30),
        (40, 3.2, 6.4, 7.5, 0.24),
        (185, 3.4, 6.5, 7.6, 0.25),
        (295, 3.1, 6.3, 7.4, 0.23),
    ]
    for idx, (az_deg, reach, pz, tz, br) in enumerate(boughs):
        a = math.radians(az_deg)
        ca, sa = math.cos(a), math.sin(a)
        twist = 0.28 * (1 if idx % 2 == 0 else -1)
        pts = [
            (ca * 0.22, sa * 0.22, 3.45),
            (ca * reach * 0.34 - sa * twist, sa * reach * 0.34 + ca * twist, 4.35 + (idx % 3) * 0.18),
            (ca * reach * 0.68, sa * reach * 0.68, pz),
            (ca * reach, sa * reach, tz),
        ]
        add_tapered_branch(bm, pts, [br, br * 0.72, br * 0.46, br * 0.22], segs=7, flute=0.06)
        # Forked secondary twig off each primary bough
        a2 = a + (0.34 if idx % 2 == 0 else -0.34)
        c2, s2 = math.cos(a2), math.sin(a2)
        sub_pts = [
            pts[1],
            (c2 * reach * 0.62, s2 * reach * 0.62, pz + 0.55),
            (c2 * reach * 0.90, s2 * reach * 0.90, tz + 0.85),
        ]
        add_tapered_branch(bm, sub_pts, [br * 0.52, br * 0.32, br * 0.14], segs=6)

    # 3. Curtain of 22 iconic hanging banyan aerial prop roots descending from boughs to stone courtyard
    # Matches bodhi_2023_02.jpg dense vertical-gnarled aerial root veil around the entire tree!
    for k in range(22):
        # Leave a clear ~50-degree window directly in front (-Y, angle ~270 deg) so the Buddha shrine niche stays visible!
        ang = math.radians(296.0 + (308.0 * k / 21.0))
        rad = 1.25 + 1.65 * ((k * 7) % 11) / 10.0
        top_z = 3.85 + 1.15 * ((k * 5) % 7) / 6.0
        wiggle = 0.14 * math.sin(k * 1.9)
        ca, sa = math.cos(ang), math.sin(ang)
        r_pts = [
            (ca * rad * 0.82, sa * rad * 0.82, top_z),
            (ca * rad * 0.96 + sa * wiggle, sa * rad * 0.96 - ca * wiggle, top_z * 0.66),
            (ca * rad * 1.02 - sa * wiggle * 0.7, sa * rad * 1.02 + ca * wiggle * 0.7, top_z * 0.33),
            (ca * (rad + 0.14), sa * (rad + 0.14), 0.0),
        ]
        rr = 0.075 + 0.055 * (k % 3) / 2.0
        add_tapered_branch(bm, r_pts, [rr * 0.9, rr * 0.85, rr * 1.05, rr * 1.45], segs=6)

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new("NP360BodhiTree")
    bm.to_mesh(mesh)
    bm.free()

    write_mesh(
        mesh,
        "np360BodhiTree",
        out_path,
        "Ngong Ping Village Ancient Bodhi Banyan Tree with aerial prop roots & shrine niche, Blender 5.2.6 LTS.",
    )


if __name__ == "__main__":
    main()
