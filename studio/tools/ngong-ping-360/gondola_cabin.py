"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ngong-ping-360/gondola_cabin.py -- src/landmarks/ngong-ping-360/close/gondola-cabin.js
Sculpt Ngong Ping 360 CWA/Leitner 10-seater bi-cable gondola exoskeleton frame,
curved-neck tubular hanger arm, and 4-wheel articulated track-rope bogie carriage.
Metres, origin at upper track-rope saddle axis (Blender z=0), cabin suspended below to z=-4.52m;
Blender +X=cross-cable, +Y=along-cable(-Z Three.js), +Z=Up(+Y Three.js).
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


def add_tube(bm, pts, radius, segs=8, closed=False):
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
        up = Vector((0.0, 0.0, 1.0))
        if abs(tang.dot(up)) > 0.92:
            up = Vector((1.0, 0.0, 0.0))
        side = tang.cross(up).normalized()
        nrm = side.cross(tang).normalized()
        r = radius[i] if isinstance(radius, (list, tuple)) else radius
        ring = [
            bm.verts.new(
                p + (side * math.cos(2.0 * math.pi * s / segs) + nrm * math.sin(2.0 * math.pi * s / segs)) * r
            )
            for s in range(segs)
        ]
        rings.append(ring)
    count = n if closed else n - 1
    for i in range(count):
        r0, r1 = rings[i], rings[(i + 1) % n]
        for s in range(segs):
            sn = (s + 1) % segs
            bm.faces.new((r0[s], r0[sn], r1[sn], r1[s]))
    if not closed:
        add_cap_fan(bm, rings[0], flip=True)
        add_cap_fan(bm, rings[-1], flip=False)


def add_rect_beam(bm, p0, p1, wx, wz):
    v0, v1 = Vector(p0), Vector(p1)
    tang = (v1 - v0).normalized()
    up = Vector((0.0, 0.0, 1.0))
    if abs(tang.dot(up)) > 0.92:
        up = Vector((0.0, 1.0, 0.0))
    side = tang.cross(up).normalized()
    nrm = side.cross(tang).normalized()
    offsets = [(-wx, -wz), (wx, -wz), (wx, wz), (-wx, wz)]
    r0 = [bm.verts.new(v0 + side * ox + nrm * oz) for ox, oz in offsets]
    r1 = [bm.verts.new(v1 + side * ox + nrm * oz) for ox, oz in offsets]
    for s in range(4):
        sn = (s + 1) % 4
        bm.faces.new((r0[s], r0[sn], r1[sn], r1[s]))
    add_cap_fan(bm, r0, flip=True)
    add_cap_fan(bm, r1, flip=False)


def add_cylinder_axis(bm, center, axis, radius, length, segs=10):
    c = Vector(center)
    ax = Vector(axis).normalized()
    ref = Vector((0.0, 0.0, 1.0)) if abs(ax.z) < 0.9 else Vector((1.0, 0.0, 0.0))
    u = ax.cross(ref).normalized()
    v = ax.cross(u).normalized()
    p0 = c - ax * (length * 0.5)
    p1 = c + ax * (length * 0.5)
    r0 = [bm.verts.new(p0 + (u * math.cos(2.0 * math.pi * s / segs) + v * math.sin(2.0 * math.pi * s / segs)) * radius) for s in range(segs)]
    r1 = [bm.verts.new(p1 + (u * math.cos(2.0 * math.pi * s / segs) + v * math.sin(2.0 * math.pi * s / segs)) * radius) for s in range(segs)]
    for s in range(segs):
        sn = (s + 1) % segs
        bm.faces.new((r0[s], r0[sn], r1[sn], r1[s]))
    add_cap_fan(bm, r0, flip=True)
    add_cap_fan(bm, r1, flip=False)


def add_box(bm, cx, cy, cz, sx, sy, sz):
    hx, hy, hz = sx * 0.5, sy * 0.5, sz * 0.5
    vs = [
        bm.verts.new((cx + dx, cy + dy, cz + dz))
        for dz in (-hz, hz)
        for dy in (-hy, hy)
        for dx in (-hx, hx)
    ]
    faces = [
        (0, 2, 3, 1),
        (4, 5, 7, 6),
        (0, 1, 5, 4),
        (2, 6, 7, 3),
        (0, 4, 6, 2),
        (1, 3, 7, 5),
    ]
    for f in faces:
        bm.faces.new(tuple(vs[i] for i in f))


def main():
    out_path = sys.argv[sys.argv.index("--") + 1]
    bm = bmesh.new()

    # 1. Bi-cable 4-wheel track-rope bogie carriage riding at z = 0 along Y axis
    # Main steel bogie spine bar (1.72m long along Y)
    add_box(bm, 0.0, 0.0, -0.10, 0.20, 1.72, 0.14)
    # 4 grooved track-rope carriage wheels sitting on top of track rope (z = +0.06)
    for wy in (-0.68, -0.26, 0.26, 0.68):
        add_cylinder_axis(bm, (0.0, wy, 0.07), (1.0, 0.0, 0.0), 0.11, 0.12, segs=10)
        add_cylinder_axis(bm, (0.0, wy, 0.07), (1.0, 0.0, 0.0), 0.135, 0.03, segs=10)
    # Lower haul-rope detachable grip clamp + spring damper housing (at z = -0.44)
    add_box(bm, 0.0, 0.0, -0.42, 0.24, 0.44, 0.18)
    add_cylinder_axis(bm, (0.0, 0.0, -0.42), (0.0, 1.0, 0.0), 0.09, 0.58, segs=8)
    # Twin vertical yoke links connecting bogie spine to hanger pivot
    for dy in (-0.18, 0.18):
        add_rect_beam(bm, (0.0, dy, -0.14), (0.0, dy, -0.46), 0.035, 0.045)

    # 2. Iconic curved-neck Leitner/CWA hanger arm sweeping down to cabin crown (z = -2.18)
    # Slightly offset in +X to clear track-rope saddles on towers (real NP360 bi-cable geometry!)
    arm_pts = [
        (0.0, 0.0, -0.46),
        (0.0, 0.0, -0.95),
        (0.08, 0.0, -1.32),
        (0.28, 0.0, -1.62),
        (0.38, 0.0, -1.86),
        (0.24, 0.0, -2.06),
        (0.0, 0.0, -2.18),
    ]
    add_tube(bm, arm_pts, radius=0.068, segs=8)
    # Central shock damper collar & rooftop longitudinal spreader rail
    add_box(bm, 0.0, 0.0, -2.24, 0.26, 1.38, 0.14)
    # Four rubber-mounted cabin suspension brackets on top of exoskeleton frame
    for sy in (-0.58, 0.58):
        add_box(bm, 0.0, sy, -2.30, 0.36, 0.16, 0.16)

    # 3. Signature Ngong Ping 360 chamfered hexagonal aluminium exoskeleton frame
    # Verified from term_2023_05.jpg, cabin_crystal_plus.jpg & cabin_standard.jpg:
    # Cabin width X: ~2.12m max at waist (z = -3.38), tapering to 1.48m at roof (z=-2.36) and 1.54m at floor (z=-4.44)
    # Cabin length Y (along cable): ~2.26m max at waist, 1.72m at roof & floor
    def hex_profile_x(z):
        # Returns half-width X at height z in [-4.46, -2.34]
        if z >= -3.36:
            t = (z + 3.36) / 1.02  # 0 at waist -> 1 at roof
            return 1.06 - 0.32 * (t ** 1.35)
        else:
            t = (-3.36 - z) / 1.10  # 0 at waist -> 1 at floor
            return 1.06 - 0.29 * (t ** 1.30)

    def hex_profile_y(z):
        # Returns half-length Y at height z
        if z >= -3.36:
            t = (z + 3.36) / 1.02
            return 1.14 - 0.28 * (t ** 1.35)
        else:
            t = (-3.36 - z) / 1.10
            return 1.14 - 0.24 * (t ** 1.30)

    # Two bold wrap-around chamfered aluminium portal ribs at y = -0.84 and y = +0.84 (rising proud above roof corners!)
    z_samples = [-4.44, -4.18, -3.78, -3.36, -2.92, -2.56, -2.36]
    for side_y in (-1.0, 1.0):
        # Left leg (floor -> waist -> roof)
        left_pts = [(-hex_profile_x(z), side_y * hex_profile_y(z) * 0.80, z) for z in z_samples]
        left_pts.append((-hex_profile_x(-2.36) - 0.02, side_y * hex_profile_y(-2.36) * 0.80, -2.22))
        add_tube(bm, left_pts, radius=0.064, segs=6)
        # Right leg (floor -> waist -> roof)
        right_pts = [(hex_profile_x(z), side_y * hex_profile_y(z) * 0.80, z) for z in z_samples]
        right_pts.append((hex_profile_x(-2.36) + 0.02, side_y * hex_profile_y(-2.36) * 0.80, -2.22))
        add_tube(bm, right_pts, radius=0.064, segs=6)
        # Top roof cross-bar between horns
        add_rect_beam(
            bm,
            (-hex_profile_x(-2.36), side_y * hex_profile_y(-2.36) * 0.80, -2.35),
            (hex_profile_x(-2.36), side_y * hex_profile_y(-2.36) * 0.80, -2.35),
            0.055,
            0.062,
        )
        # Floor sill cross-bar
        add_rect_beam(
            bm,
            (-hex_profile_x(-4.44), side_y * hex_profile_y(-4.44) * 0.80, -4.44),
            (hex_profile_x(-4.44), side_y * hex_profile_y(-4.44) * 0.80, -4.44),
            0.060,
            0.055,
        )
        # Mid-waist horizontal bumper rail across end faces
        add_rect_beam(
            bm,
            (-hex_profile_x(-3.68), side_y * hex_profile_y(-3.68) * 0.96, -3.68),
            (hex_profile_x(-3.68), side_y * hex_profile_y(-3.68) * 0.96, -3.68),
            0.048,
            0.048,
        )

    # Four longitudinal perimeter rails (roof eaves, waist rails, and lower floor chassis)
    for sx in (-1.0, 1.0):
        # Upper roof eave rail
        rx = sx * hex_profile_x(-2.36)
        ry = hex_profile_y(-2.36) * 0.86
        add_rect_beam(bm, (rx, -ry, -2.35), (rx, ry, -2.35), 0.052, 0.056)
        # Mid-height waist rail & sliding-door surround posts
        wx = sx * hex_profile_x(-3.68)
        wy = hex_profile_y(-3.68) * 0.94
        add_rect_beam(bm, (wx, -wy, -3.68), (wx, wy, -3.68), 0.046, 0.048)
        # Lower floor chassis perimeter rail
        fx = sx * hex_profile_x(-4.44)
        fy = hex_profile_y(-4.44) * 0.86
        add_rect_beam(bm, (fx, -fy, -4.44), (fx, fy, -4.44), 0.062, 0.058)
        # Iconic twin dark rubber corner bumper pods at waist height (term_2023_05.jpg)
        for sy in (-1.0, 1.0):
            add_box(bm, sx * 1.04, sy * 0.91, -3.36, 0.14, 0.22, 0.28)
        # Central door mullions along +/-X sides
        for dy in (-0.36, 0.36):
            pts_m = [(sx * hex_profile_x(z) * 0.99, dy, z) for z in (-4.42, -3.68, -3.36, -2.92, -2.36)]
            add_tube(bm, pts_m, radius=0.032, segs=6)

    # Rooftop ventilation cowling & floor perimeter tray (hollow center for Crystal Cabin glass floor!)
    add_box(bm, 0.0, 0.0, -2.34, 1.38, 1.46, 0.08)
    # Hollow perimeter floor chassis frame (4 perimeter members so transparent glass floor shows clean through!)
    add_box(bm, 0.0, -0.74, -4.46, 1.54, 0.18, 0.08)
    add_box(bm, 0.0, 0.74, -4.46, 1.54, 0.18, 0.08)
    add_box(bm, -0.68, 0.0, -4.46, 0.18, 1.36, 0.08)
    add_box(bm, 0.68, 0.0, -4.46, 0.18, 1.36, 0.08)

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new("NP360GondolaCabin")
    bm.to_mesh(mesh)
    bm.free()

    write_mesh(
        mesh,
        "np360GondolaCabin",
        out_path,
        "Ngong Ping 360 CWA/Leitner bi-cable faceted gondola exoskeleton, hanger & bogie, Blender 5.2.6 LTS.",
    )


if __name__ == "__main__":
    main()
