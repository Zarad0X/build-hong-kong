"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/times-square/piazza_sculpture.py -- src/landmarks/times-square/close/piazza-sculpture.js
Times Square (時代廣場) permanent 3D interlocking navy-blue metallic armillary-sphere sculpture mounted atop
the NE Open Piazza corner LED Clock Monolith (installed Aug 2021, verified in dated photos from Sept 2021,
Feb 2022, June 2025, May 2026 & Aug 2026: refs/01.jpg, 03.jpg, 09.jpg, 12.jpg).
Features a slim stepped cylindrical pedestal collar, vertical axial spindle, four interlocking bevelled
metallic rings tilted across distinct 3D axes (pitch, yaw & roll) for true armillary-sphere depth from every
street angle, and a compact central core orb.
Local Three.js coords: origin (0, 0, 0) at top center of the corner LED monolith; +Z faces Russell/Matheson corner.
"""
import sys

sys.dont_write_bytecode = True

from math import cos, sin, pi, sqrt
from pathlib import Path
import bpy
import bmesh

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)

bm = bmesh.new()


def pt(x, y, z):
    """Map Three.js (x, y_up, z_out) -> Blender (x, -z_out, y_up)."""
    return (x, -z, y)


def rot_xyz(x, y, z, rx_deg, ry_deg, rz_deg):
    """Apply XYZ Euler rotation in Three.js coordinates."""
    rx, ry, rz = rx_deg * pi / 180.0, ry_deg * pi / 180.0, rz_deg * pi / 180.0
    cx, sx = cos(rx), sin(rx)
    cy, sy = cos(ry), sin(ry)
    cz, sz = cos(rz), sin(rz)
    # Rotate around X
    y1 = y * cx - z * sx
    z1 = y * sx + z * cx
    x1 = x
    # Rotate around Y
    x2 = x1 * cy + z1 * sy
    z2 = -x1 * sy + z1 * cy
    y2 = y1
    # Rotate around Z
    x3 = x2 * cz - y2 * sz
    y3 = x2 * sz + y2 * cz
    return x3, y3, z2


def add_lathe(cx, cz, profile_ry, segs=20):
    rings = []
    for r, y in profile_ry:
        if r < 1e-5:
            rings.append([bm.verts.new(pt(cx, y, cz))])
        else:
            ring = []
            for i in range(segs):
                a = 2.0 * pi * i / segs
                ring.append(bm.verts.new(pt(cx + r * cos(a), y, cz + r * sin(a))))
            rings.append(ring)
    for k in range(len(rings) - 1):
        r0, r1 = rings[k], rings[k + 1]
        if len(r0) == 1 and len(r1) > 1:
            for i in range(segs):
                bm.faces.new([r0[0], r1[(i + 1) % segs], r1[i]])
        elif len(r1) == 1 and len(r0) > 1:
            for i in range(segs):
                bm.faces.new([r0[i], r0[(i + 1) % segs], r1[0]])
        elif len(r0) == segs and len(r1) == segs:
            for i in range(segs):
                j = (i + 1) % segs
                bm.faces.new([r0[i], r0[j], r1[j], r1[i]])


def add_3d_armillary_ring(cy, rx, ry, band_w, depth, rot_xyz_deg=(0.0, 0.0, 0.0), segs=44):
    """Build a crisp 8-point chamfered elliptical metallic ring oriented in full 3D space."""
    hw = band_w * 0.5
    hd = depth * 0.5
    bev = min(hw, hd) * 0.28

    sec = [
        (hw - bev,  hd),
        (hw,        hd - bev),
        (hw,       -hd + bev),
        (hw - bev, -hd),
        (-hw + bev, -hd),
        (-hw,      -hd + bev),
        (-hw,       hd - bev),
        (-hw + bev, hd),
    ]
    nsec = len(sec)
    rxd, ryd, rzd = rot_xyz_deg

    rings = []
    for i in range(segs):
        a = 2.0 * pi * i / segs
        ca, sa = cos(a), sin(a)
        px0 = rx * ca
        py0 = ry * sa
        nx0 = ca / max(rx, 1e-4)
        ny0 = sa / max(ry, 1e-4)
        nl = sqrt(nx0 * nx0 + ny0 * ny0) or 1.0
        nx0, ny0 = nx0 / nl, ny0 / nl

        ring = []
        for dr, dz in sec:
            lx = px0 + nx0 * dr
            ly = py0 + ny0 * dr
            lz = dz
            wx, wy, wz = rot_xyz(lx, ly, lz, rxd, ryd, rzd)
            ring.append(bm.verts.new(pt(wx, cy + wy, wz)))
        rings.append(ring)

    for i in range(segs):
        inext = (i + 1) % segs
        r0, r1 = rings[i], rings[inext]
        for k in range(nsec):
            kn = (k + 1) % nsec
            bm.faces.new([r0[k], r0[kn], r1[kn], r1[k]])


# 1. Slim cylindrical mounting pedestal sitting cleanly on top of the LED monolith cap
CY = 1.46
pedestal_prof = [
    (0.0,  -0.06),
    (0.24, -0.06),
    (0.24,  0.07),
    (0.16,  0.12),
    (0.085, 0.16),
    (0.075, 0.42),
    (0.0,   0.42),
]
add_lathe(0.0, 0.0, pedestal_prof, segs=20)

# 2. Vertical central axial spindle tying the armillary rings together
spindle_prof = [
    (0.0,   0.36),
    (0.036, 0.36),
    (0.036, CY + 1.04),
    (0.0,   CY + 1.04),
]
add_lathe(0.0, 0.0, spindle_prof, segs=12)

# 3. Four 3D interlocking armillary-sphere navy-blue rings (true 3D pitch/yaw/roll depth, 03.jpg & 12.jpg!)
# Outer primary meridian ring (compact ~2.06 m diameter, slight yaw/pitch)
add_3d_armillary_ring(CY, rx=1.02, ry=1.05, band_w=0.115, depth=0.095, rot_xyz_deg=(6.0, -14.0, 0.0), segs=44)
# Second oblique interlocking ring (strong 3D yaw + pitch so side/front views show crisp intersecting arcs!)
add_3d_armillary_ring(CY, rx=0.88, ry=0.96, band_w=0.105, depth=0.088, rot_xyz_deg=(28.0, 54.0, 18.0), segs=40)
# Third counter-oblique interlocking ring
add_3d_armillary_ring(CY, rx=0.72, ry=0.84, band_w=0.095, depth=0.080, rot_xyz_deg=(-26.0, -60.0, -20.0), segs=36)
# Innermost tilted orbital ring
add_3d_armillary_ring(CY, rx=0.44, ry=0.56, band_w=0.080, depth=0.072, rot_xyz_deg=(18.0, 28.0, -14.0), segs=30)

# 4. Compact central biconvex hub orb
hub_prof = [
    (0.0,  CY - 0.13),
    (0.09, CY - 0.11),
    (0.14, CY - 0.04),
    (0.15, CY),
    (0.14, CY + 0.04),
    (0.09, CY + 0.11),
    (0.0,  CY + 0.13),
]
add_lathe(0.0, 0.0, hub_prof, segs=18)

bmesh.ops.remove_doubles(bm, verts=list(bm.verts), dist=1e-4)
bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))

mesh = bpy.data.meshes.new("TimesSquarePiazzaSculpture")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("TimesSquarePiazzaSculpture", mesh)
bpy.context.collection.objects.link(obj)
es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
es.use_edge_angle = True
es.split_angle = 0.55

deps = bpy.context.evaluated_depsgraph_get()
eval_obj = obj.evaluated_get(deps)
out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    eval_obj.data,
    "tsPiazzaSculpture",
    out_path,
    "Times Square NE Piazza 3D interlocking navy-blue armillary sculpture (2021-2026). Generated from studio/tools/times-square/piazza_sculpture.py",
)
