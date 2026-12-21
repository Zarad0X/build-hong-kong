"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/the-center/bronze_bulls.py -- src/landmarks/the-center/close/bronze-bulls.js
Sculpted bronze pair of Oxen / Bulls public art installation by Samues Leung (2012) standing on the dark granite
plinth inside the Queen's Road Central plaza reflecting pool of The Center (中環中心).
Verified from File:HK Central The Center 中環中心 square pool n OX sculpture Sep-2014.JPG & File:The Center Plaza 201506.jpg:
- Two dynamic life-sized cast-bronze water-buffalo / oxen figures side-by-side (~2.5 m long, ~1.65 m tall):
  1. Left bull (z = -1.35 m): sturdy standing pose striding forward, head turned slightly toward plaza, broad curved horns.
  2. Right bull (z = +1.35 m): dynamic charging pose with lowered neck, forward-sweeping horns, and raised bent foreleg!
Three.js output coordinates: origin at top-center of granite plinth (0, 0, 0), bulls face +Z (toward Queen's Road Central)
and stand along Z [-2.7..+2.8 m], X [-1.0..+1.0 m], Y [0..1.75 m].
"""
import sys
sys.dont_write_bytecode = True
import math
from pathlib import Path
import bpy
import bmesh
from mathutils import Vector, Matrix

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)

def to_bl(tx, ty, tz):
    return Vector((tx, -tz, ty))

bm = bmesh.new()

def add_loft(sections, segs=12, cap_start=True, cap_end=True):
    """Loft a smooth organic tubular limb/torso through [(Vector_three, rx, ry, yaw_deg, pitch_deg), ...]."""
    rings = []
    n = len(sections)
    for idx, (pos, rx, ry) in enumerate(sections):
        if idx == 0:
            tang = (sections[1][0] - pos).normalized()
        elif idx == n - 1:
            tang = (pos - sections[-2][0]).normalized()
        else:
            tang = (sections[idx + 1][0] - sections[idx - 1][0]).normalized()
        up_ref = Vector((0.0, 1.0, 0.0)) if abs(tang.y) < 0.92 else Vector((0.0, 0.0, 1.0))
        right = tang.cross(up_ref).normalized()
        up = right.cross(tang).normalized()
        ring = []
        for s in range(segs):
            ang = 2.0 * math.pi * s / segs
            # Slight organic chest/back shaping
            ca, sa = math.cos(ang), math.sin(ang)
            p3 = pos + right * (ca * rx) + up * (sa * ry)
            ring.append(bm.verts.new(to_bl(p3.x, p3.y, p3.z)))
        rings.append(ring)
    for k in range(n - 1):
        for s in range(segs):
            sn = (s + 1) % segs
            bm.faces.new((rings[k][s], rings[k][sn], rings[k+1][sn], rings[k+1][s]))
    if cap_start:
        bm.faces.new(list(reversed(rings[0])))
    if cap_end:
        bm.faces.new(rings[-1])

def build_ox(ox_x, ox_z, yaw_deg=0.0, charging=False):
    yaw = math.radians(yaw_deg)
    cy, sy = math.cos(yaw), math.sin(yaw)

    def pt(lx, ly, lz):
        # Local bull coords: +lz forward (nose), +ly up, +lx right
        wx = ox_x + lx * cy + lz * sy
        wz = ox_z - lx * sy + lz * cy
        return Vector((wx, ly, wz))

    # 1. Muscular barrel torso from hindquarters (-1.05) through deep ribcage to heavy shoulder hump (+0.72)
    hump_drop = -0.06 if charging else 0.0
    torso = [
        (pt(0.0, 1.08, -1.08), 0.14, 0.16),
        (pt(0.0, 1.14, -0.88), 0.34, 0.36),
        (pt(0.0, 1.15, -0.52), 0.42, 0.44),
        (pt(0.0, 1.14, -0.10), 0.45, 0.49),
        (pt(0.0, 1.18 + hump_drop,  0.30), 0.47, 0.54),
        (pt(0.0, 1.24 + hump_drop,  0.62), 0.44, 0.52),
        (pt(0.0, 1.18 + hump_drop * 1.4,  0.86), 0.34, 0.40),
    ]
    add_loft(torso, segs=14)

    # 2. Thick muscular neck & sculpted head/snout
    head_turn = -0.26 if charging else 0.18
    head_y = 1.05 if charging else 1.24
    neck_head = [
        (pt(0.0, 1.16 + hump_drop, 0.72), 0.33, 0.38),
        (pt(head_turn * 0.45, head_y + 0.04, 1.02), 0.27, 0.31),
        (pt(head_turn * 0.85, head_y + 0.02, 1.24), 0.25, 0.27),
        (pt(head_turn * 1.15, head_y - 0.12, 1.46), 0.19, 0.21),
        (pt(head_turn * 1.35, head_y - 0.24, 1.66), 0.13, 0.14),
        (pt(head_turn * 1.42, head_y - 0.27, 1.74), 0.08, 0.08),
    ]
    add_loft(neck_head, segs=12)

    # 3. Iconic wide sweeping curved water-buffalo horns (both sides!)
    for side in (-1.0, 1.0):
        hx0 = head_turn * 0.90 + side * 0.16
        hy0 = head_y + 0.18
        hz0 = 1.24
        horn = [
            (pt(hx0, hy0, hz0), 0.075, 0.075),
            (pt(hx0 + side * 0.20, hy0 + 0.06, hz0 + 0.04), 0.062, 0.062),
            (pt(hx0 + side * 0.38, hy0 + 0.18, hz0 + 0.14), 0.048, 0.048),
            (pt(hx0 + side * 0.42, hy0 + 0.36, hz0 + 0.24), 0.032, 0.032),
            (pt(hx0 + side * 0.32, hy0 + 0.52, hz0 + 0.28), 0.015, 0.015),
        ]
        add_loft(horn, segs=8)
        # Sculpted ears just below horn base
        ear = [
            (pt(hx0 + side * 0.04, hy0 - 0.10, hz0 - 0.02), 0.05, 0.04),
            (pt(hx0 + side * 0.22, hy0 - 0.14, hz0 - 0.06), 0.06, 0.03),
            (pt(hx0 + side * 0.30, hy0 - 0.15, hz0 - 0.08), 0.02, 0.015),
        ]
        add_loft(ear, segs=6)

    # 4. Four articulated muscular legs with knees & hooves
    if not charging:
        legs = [
            # Front-left (stepping forward)
            [pt(-0.27, 0.96, 0.58), pt(-0.28, 0.62, 0.64), pt(-0.27, 0.32, 0.66), pt(-0.27, 0.0, 0.64)],
            # Front-right (planted slightly back)
            [pt( 0.27, 0.96, 0.52), pt( 0.28, 0.62, 0.48), pt( 0.27, 0.32, 0.46), pt( 0.27, 0.0, 0.46)],
            # Back-left (planted back)
            [pt(-0.26, 0.98,-0.74), pt(-0.28, 0.62,-0.88), pt(-0.27, 0.32,-0.82), pt(-0.27, 0.0,-0.80)],
            # Back-right (striding forward)
            [pt( 0.26, 0.98,-0.68), pt( 0.28, 0.62,-0.72), pt( 0.27, 0.32,-0.62), pt( 0.27, 0.0,-0.58)],
        ]
    else:
        legs = [
            # Front-left (planted strong forward brace)
            [pt(-0.27, 0.92, 0.60), pt(-0.28, 0.58, 0.72), pt(-0.27, 0.28, 0.80), pt(-0.27, 0.0, 0.82)],
            # Front-right (RAISED BENT CHARGING FORELEG — matches ref_10.jpg!)
            [pt( 0.27, 0.92, 0.58), pt( 0.30, 0.64, 0.92), pt( 0.28, 0.44, 0.78), pt( 0.26, 0.26, 0.68)],
            # Back-left (driving powerfully backward)
            [pt(-0.26, 0.96,-0.72), pt(-0.28, 0.60,-0.98), pt(-0.27, 0.30,-1.04), pt(-0.27, 0.0,-1.06)],
            # Back-right (driving push)
            [pt( 0.26, 0.96,-0.66), pt( 0.28, 0.60,-0.76), pt( 0.27, 0.30,-0.68), pt( 0.27, 0.0,-0.64)],
        ]
    radii = [(0.16, 0.18), (0.11, 0.12), (0.08, 0.085), (0.09, 0.095)]
    for leg in legs:
        add_loft([(leg[i], radii[i][0], radii[i][1]) for i in range(4)], segs=8)

    # 5. Sweeping curved tail with tuft
    tail_lift = 0.12 if charging else 0.0
    tail = [
        (pt(0.0, 1.12, -1.04), 0.06, 0.06),
        (pt(0.06, 0.98 + tail_lift, -1.24), 0.045, 0.045),
        (pt(0.14, 0.76 + tail_lift, -1.32), 0.035, 0.035),
        (pt(0.18, 0.54 + tail_lift, -1.28), 0.048, 0.048),
        (pt(0.16, 0.44 + tail_lift, -1.24), 0.020, 0.020),
    ]
    add_loft(tail, segs=6)

# Place the sculpted pair matching File:HK Central The Center 中環中心 square pool n OX sculpture Sep-2014.JPG
build_ox(-0.22, -1.28, yaw_deg=8.0,  charging=False)
build_ox( 0.28,  1.22, yaw_deg=-6.0, charging=True)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("TheCenterBronzeBulls")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("TheCenterBronzeBulls", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

write_mesh(
    obj.data,
    "theCenterBronzeBulls",
    sys.argv[sys.argv.index("--") + 1],
    "Samues Leung 2012 pair of cast-bronze oxen/bulls public sculpture at The Center plaza pool (Blender 5.2.6, 0.1 mm units).",
)
