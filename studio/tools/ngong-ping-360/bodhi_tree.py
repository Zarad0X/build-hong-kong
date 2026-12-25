"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ngong-ping-360/bodhi_tree.py -- src/landmarks/ngong-ping-360/close/bodhi-tree.js
Sculpt the iconic Ancient Bodhi Banyan Tree (菩提許願樹) of Ngong Ping Village:
natural fused organic multi-fluted gnarled trunk with interwoven twisting buttress cords,
flaring surface root toes gripping the planter bed, organic carved front alcove (for the
meditating Buddha), and sweeping sculptural boughs supporting a broadleaf canopy.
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
        bm.faces.new((cv, b, a) if flip else (cv, a, b))


def add_tapered_branch(bm, pts, radii, segs=10, flute=0.0, phase=0.0):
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
            mod = 1.0 + flute * (
                math.sin(a * 4.0 + i * 0.65 + phase)
                + 0.45 * math.cos(a * 3.0 - i * 0.42 + phase * 0.7)
            )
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

    # 1. Fused organic gnarled banyan trunk mass wrapping a shaded front alcove
    #    Front alcove opens toward -Y in Blender (+Z in Three.js, facing Main Street)
    left_trunk = [
        (-0.88, 0.16, -0.04),
        (-0.74, 0.08, 0.75),
        (-0.58, 0.04, 1.55),
        (-0.44, 0.06, 2.35),
        (-0.24, 0.08, 3.05),
        (-0.08, 0.04, 3.80),
    ]
    add_tapered_branch(bm, left_trunk, [0.70, 0.56, 0.48, 0.44, 0.48, 0.40], segs=12, flute=0.16, phase=0.2)

    right_trunk = [
        (0.86, 0.18, -0.04),
        (0.72, 0.10, 0.78),
        (0.56, 0.04, 1.58),
        (0.42, 0.06, 2.38),
        (0.22, 0.08, 3.08),
        (0.08, 0.04, 3.80),
    ]
    add_tapered_branch(bm, right_trunk, [0.68, 0.54, 0.46, 0.44, 0.48, 0.40], segs=12, flute=0.16, phase=1.4)

    # Thick organic rear trunk core uniting left/right buttresses into one natural ancient bole
    back_trunk = [
        (0.0, 0.68, -0.04),
        (0.05, 0.62, 0.90),
        (-0.04, 0.54, 1.90),
        (0.02, 0.36, 2.85),
        (0.0, 0.08, 3.95),
    ]
    add_tapered_branch(bm, back_trunk, [0.92, 0.78, 0.68, 0.64, 0.52], segs=12, flute=0.15, phase=2.5)

    # Organic twisting braided bark ribs fused directly along the trunk exterior (NOT a straight cage!)
    fused_cords = [
        (25, 1.18, 0.24),
        (78, 1.24, 0.26),
        (132, 1.22, 0.25),
        (188, 1.16, 0.22),
        (232, 1.05, 0.20),
        (312, 1.08, 0.21),
    ]
    for idx, (ang_deg, r_base, rad0) in enumerate(fused_cords):
        a0 = math.radians(ang_deg)
        twist = 0.42 if idx % 2 == 0 else -0.38
        pts = []
        rads = []
        for step in range(6):
            t = step / 5.0
            a = a0 + twist * math.sin(t * math.pi)
            r = r_base * (1.0 - 0.58 * t) + 0.10 * math.sin(t * math.pi * 2.0)
            z = -0.04 + t * 3.75
            pts.append((math.cos(a) * r, math.sin(a) * r + 0.16, z))
            rads.append(rad0 * (1.18 - 0.52 * t))
        add_tapered_branch(bm, pts, rads, segs=8, flute=0.10, phase=idx * 0.9)

    # Flaring gnarled surface root toes gripping the planter bed naturally
    for ang_deg, r_out in [(18, 1.85), (64, 1.95), (118, 1.90), (168, 1.80), (218, 1.65), (322, 1.70)]:
        a = math.radians(ang_deg)
        ca, sa = math.cos(a), math.sin(a)
        sway = 0.22 * (1 if ang_deg % 2 == 0 else -1)
        toe = [
            (ca * 0.58, sa * 0.58 + 0.10, 1.08),
            (ca * 0.98 - sa * sway * 0.5, sa * 0.98 + ca * sway * 0.5 + 0.08, 0.48),
            (ca * 1.42 + sa * sway * 0.4, sa * 1.42 - ca * sway * 0.4, 0.15),
            (ca * r_out, sa * r_out, -0.02),
        ]
        add_tapered_branch(bm, toe, [0.28, 0.22, 0.15, 0.06], segs=7, flute=0.09)

    # Natural organic gnarled arch brow & root sill framing the front hollow
    add_tapered_branch(
        bm,
        [(-0.62, -0.32, 0.26), (-0.28, -0.40, 0.44), (0.0, -0.42, 0.48), (0.28, -0.40, 0.44), (0.62, -0.32, 0.26)],
        [0.25, 0.22, 0.21, 0.22, 0.25],
        segs=8,
        flute=0.08,
    )
    add_tapered_branch(
        bm,
        [(-0.64, -0.18, 2.15), (-0.34, -0.34, 2.58), (0.0, -0.36, 2.74), (0.34, -0.34, 2.58), (0.64, -0.18, 2.15)],
        [0.28, 0.26, 0.28, 0.26, 0.28],
        segs=8,
        flute=0.09,
    )

    # 2. Spreading sculptural primary & forked secondary boughs forming a wide natural banyan crown
    boughs = [
        (12, 4.7, 5.2, 5.9, 0.34),
        (58, 5.2, 4.9, 5.5, 0.35),
        (110, 4.9, 5.3, 6.1, 0.33),
        (162, 5.3, 4.8, 5.4, 0.34),
        (214, 4.8, 5.1, 5.8, 0.32),
        (264, 4.6, 5.4, 6.2, 0.31),
        (316, 5.0, 5.0, 5.6, 0.33),
        (38, 3.4, 6.2, 7.1, 0.27),
        (182, 3.6, 6.3, 7.2, 0.28),
        (292, 3.3, 6.1, 7.0, 0.26),
    ]
    for idx, (az_deg, reach, pz, tz, br) in enumerate(boughs):
        a = math.radians(az_deg)
        ca, sa = math.cos(a), math.sin(a)
        twist = 0.36 * (1 if idx % 2 == 0 else -1)
        pts = [
            (ca * 0.20, sa * 0.20 + 0.06, 3.35),
            (ca * reach * 0.34 - sa * twist, sa * reach * 0.34 + ca * twist, 4.28 + (idx % 3) * 0.16),
            (ca * reach * 0.68 + sa * twist * 0.4, sa * reach * 0.68 - ca * twist * 0.4, pz),
            (ca * reach, sa * reach, tz),
        ]
        add_tapered_branch(bm, pts, [br, br * 0.72, br * 0.45, br * 0.16], segs=7, flute=0.08, phase=idx * 0.7)
        a2 = a + (0.38 if idx % 2 == 0 else -0.38)
        c2, s2 = math.cos(a2), math.sin(a2)
        sub_pts = [
            pts[1],
            (c2 * reach * 0.62, s2 * reach * 0.62, pz + 0.48),
            (c2 * reach * 0.90, s2 * reach * 0.90, tz + 0.72),
        ]
        add_tapered_branch(bm, sub_pts, [br * 0.50, br * 0.30, br * 0.10], segs=6)

    # 3. 5 subtle organic curving aerial root vines clinging close to the back/side boughs (not a picket cage!)
    for idx, (ang_deg, rad, top_z) in enumerate([
        (35, 1.38, 4.25), (105, 1.48, 4.45), (172, 1.42, 4.30), (225, 1.35, 4.10), (318, 1.36, 4.15)
    ]):
        a = math.radians(ang_deg)
        ca, sa = math.cos(a), math.sin(a)
        sw = 0.24 * (1 if idx % 2 == 0 else -1)
        r_pts = [
            (ca * rad * 1.12, sa * rad * 1.12, top_z),
            (ca * rad * 0.96 + sa * sw, sa * rad * 0.96 - ca * sw, top_z * 0.68),
            (ca * rad * 0.86 - sa * sw * 0.6, sa * rad * 0.86 + ca * sw * 0.6, top_z * 0.34),
            (ca * rad * 0.98, sa * rad * 0.98, -0.02),
        ]
        add_tapered_branch(bm, r_pts, [0.065, 0.058, 0.072, 0.11], segs=6)

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new("NP360BodhiTree")
    bm.to_mesh(mesh)
    bm.free()

    write_mesh(
        mesh,
        "np360BodhiTree",
        out_path,
        "Ngong Ping Village Ancient Bodhi Banyan Tree with organic fused gnarled trunk, buttress roots & shrine hollow, Blender 5.2.6 LTS.",
        stable=True,
    )


if __name__ == "__main__":
    main()
