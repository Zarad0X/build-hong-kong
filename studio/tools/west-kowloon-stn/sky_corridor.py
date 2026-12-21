"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/west-kowloon-stn/sky_corridor.py -- src/landmarks/west-kowloon-stn/close/sky-corridor.js
Sculpted Sky Corridor (天空走廊) curved rooftop promenade, Sightseeing Deck platform, banked silver flank trims,
curved staircase spine, and Southwest Sweeping Arch Ramp grounded cleanly onto Tier 3 terrace (ref_02/05/06).
Exports window.wksSkyCorridor(T) in Three.js local metres.
"""
import sys
sys.dont_write_bytecode = True
import math
from pathlib import Path
import bpy
import bmesh
from mathutils import Vector

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))
sys.path.insert(0, str(HERE))
from export_mesh import write_mesh
import wks_math as M

bpy.ops.wm.read_factory_settings(use_empty=True)
bm = bmesh.new()


def to_bl(tx, ty, tz):
    return Vector((tx, -tz, ty))


def add_lofted_ribbon(spine_pts, profile_2d, closed_caps=True):
    """Sweep a 2D cross-section [(dx, dy), ...] along 3D spine [(x, y, z), ...] oriented horizontally perpendicular to path."""
    n = len(spine_pts)
    k = len(profile_2d)
    rings = []
    for i in range(n):
        p = Vector(spine_pts[i])
        if i == 0:
            tang = Vector(spine_pts[1]) - p
        elif i == n - 1:
            tang = p - Vector(spine_pts[n - 2])
        else:
            tang = Vector(spine_pts[i + 1]) - Vector(spine_pts[i - 1])
        tx, tz = tang.x, tang.z
        Lh = math.hypot(tx, tz) or 1.0
        rx, rz = -tz / Lh, tx / Lh
        ring = []
        for dx, dy in profile_2d:
            ring.append(bm.verts.new(to_bl(p.x + rx * dx, p.y + dy, p.z + rz * dx)))
        rings.append(ring)

    for i in range(n - 1):
        for j in range(k):
            jn = (j + 1) % k
            bm.faces.new((rings[i][j], rings[i][jn], rings[i + 1][jn], rings[i + 1][j]))
    if closed_caps:
        bm.faces.new(list(reversed(rings[0])))
        bm.faces.new(rings[-1])


# =============================================================================
# 1. SOUTHWEST SWEEPING ACCESS ARCH RAMP & SOLID GROUNDED SUPPORT SPANDREL (ref_02_sw_day.jpg!)
# Starts cleanly at South Plaza ground (y=0.05), rises over iconic sweeping silver arch hump,
# and lands FLUSH onto Tier 3 upper terrace (y=5.40 at x=-10, z=-22) — ZERO floating ends!
# =============================================================================
sw_arch_ctrl = [
    (-43.0,  0.05,  66.0),
    (-35.5,  3.80,  55.5),
    (-27.0,  7.60,  44.5),   # Iconic curved silver arch hump peak (ref_02_sw_day!)
    (-18.0,  8.60,  32.5),
    ( -7.5,  9.20,  18.0),
    (  2.5,  8.60,   2.0),
    (  5.5,  7.10, -13.0),
    ( -2.0,  5.60, -23.0),
    (-11.0,  5.38, -21.0),   # Lands smoothly flush into Tier 3 upper Green Plaza terrace (y=5.40m)!
]
sw_spine = [M.catmull_rom(sw_arch_ctrl, i / 36.0) for i in range(37)]

arch_profile = [
    (-2.35, -0.55),
    ( 2.35, -0.55),
    ( 2.95,  0.12),
    ( 2.75,  0.50),
    ( 2.15,  0.12),
    (-2.15,  0.12),
    (-2.75,  0.50),
    (-2.95,  0.12),
]
add_lofted_ribbon(sw_spine, arch_profile, closed_caps=True)

# Twin sleek silver balustrade shoe beams along SW arch ramp
for side in (-2.25, 2.25):
    add_lofted_ribbon(
        sw_spine,
        [(side - 0.13, 0.12), (side + 0.13, 0.12), (side + 0.13, 1.12), (side - 0.13, 1.12)],
        closed_caps=True,
    )

# Sculpted solid curved structural spandrel wall / pier supports grounding the SW arch ramp cleanly to y=0!
for idx_p in (6, 13, 21, 29):
    px, py, pz = sw_spine[idx_p]
    y_bot = 0.0
    # Tapered elliptical concrete/aluminum architectural arch pier under the ramp deck
    r0, r1 = [], []
    for s in range(10):
        a = (2.0 * math.pi * s) / 10.0
        ca, sa = math.cos(a), math.sin(a)
        r0.append(bm.verts.new(to_bl(px + 1.55 * ca, y_bot, pz + 1.15 * sa)))
        r1.append(bm.verts.new(to_bl(px + 1.95 * ca, max(0.5, py - 0.45), pz + 1.45 * sa)))
    for s in range(10):
        sn = (s + 1) % 10
        bm.faces.new((r0[s], r0[sn], r1[sn], r1[s]))
    bm.faces.new(list(reversed(r0)))
    bm.faces.new(r1)


# =============================================================================
# 2. UPPER SKY CORRIDOR CLIMBING STAIRWAY SPINE (ref_05_sky_corridor.jpg!)
# Climbs smoothly along the curved central spine and terminates flush at the NORTH edge of the Sightseeing Deck (z=-7.6)!
# =============================================================================
sky_climb_ctrl = [
    ( 15.0,  9.4, -74.0),
    ( 24.5, 16.4, -52.0),
    ( 32.0, 23.0, -30.0),
    ( 37.5, 27.9, -14.0),
    ( 40.2, 28.9,  -7.6),   # Terminates cleanly at north edge of Sightseeing Deck (ZERO pass-through!)
]
sky_spine = [M.catmull_rom(sky_climb_ctrl, i / 24.0) for i in range(25)]

sky_profile = [
    (-3.10, -0.60),
    ( 3.10, -0.60),
    ( 3.95,  0.25),
    ( 3.55,  0.62),
    ( 2.45,  0.05),
    (-2.45,  0.05),
    (-3.55,  0.62),
    (-3.95,  0.25),
]
add_lofted_ribbon(sky_spine, sky_profile, closed_caps=True)

# Sculpted stair risers climbing along the Sky Corridor (ref_05 & ref_13!)
n_steps = 28
for s in range(n_steps):
    t = 0.04 + 0.88 * (s / n_steps)
    p0 = Vector(M.catmull_rom(sky_climb_ctrl, t))
    p1 = Vector(M.catmull_rom(sky_climb_ctrl, min(1.0, t + 0.024)))
    tang = p1 - p0
    Lh = math.hypot(tang.x, tang.z) or 1.0
    rx, rz = -tang.z / Lh, tang.x / Lh
    hw = 2.10
    y_top = max(p0.y, p1.y) + 0.08
    y_bot = min(p0.y, p1.y) - 0.16
    vb = [bm.verts.new(to_bl(px, y_bot, pz)) for (px, pz) in [
        (p0.x - rx * hw, p0.z - rz * hw), (p0.x + rx * hw, p0.z + rz * hw),
        (p1.x + rx * hw, p1.z + rz * hw), (p1.x - rx * hw, p1.z - rz * hw),
    ]]
    vt = [bm.verts.new(to_bl(px, y_top, pz)) for (px, pz) in [
        (p0.x - rx * hw, p0.z - rz * hw), (p0.x + rx * hw, p0.z + rz * hw),
        (p1.x + rx * hw, p1.z + rz * hw), (p1.x - rx * hw, p1.z - rz * hw),
    ]]
    bm.faces.new((vt[0], vt[1], vt[2], vt[3]))
    bm.faces.new((vb[0], vb[3], vb[2], vb[1]))
    for e in range(4):
        en = (e + 1) % 4
        bm.faces.new((vb[e], vb[en], vt[en], vt[e]))


# =============================================================================
# 3. CURVED SIGHTSEEING DECK BRIDGE CRADLE (觀景台 — ref_06 & landsd_z19!)
# Sits cleanly ABOVE the central valley between Shell A & Shell C (y = 28.6..29.1m)
# following the natural crescent curvature with ZERO Z-fighting!
# =============================================================================
deck_z = [-8.0, -1.0, 6.0, 13.0, 20.0]
deck_u = [-1.0, -0.5, 0.0, 0.5, 1.0]
d_top, d_bot = [], []
for z in deck_z:
    # Hug the exact crescent curves between Shell A east shoulder and Shell C east deck / Elevator!
    x_west = 34.0 - 0.008 * ((z - 8.0) ** 2) - 0.10 * (z - 8.0)
    x_east = 52.8 - 0.006 * ((z - 8.0) ** 2) - 0.05 * (z - 8.0)
    y_arch = 29.18 - 0.0038 * ((z - 8.0) ** 2)
    rt, rb = [], []
    for u in deck_u:
        f = 0.5 * (u + 1.0)
        x = x_west + (x_east - x_west) * f
        y = y_arch - 0.35 * f
        th = 0.78 if abs(u) < 0.8 else 0.46
        rt.append((x, y, z))
        rb.append((x, y - th, z))
    d_top.append(rt)
    d_bot.append(rb)

n_ds, k_ds = len(d_top), len(d_top[0])
vt = [[bm.verts.new(to_bl(*p)) for p in ring] for ring in d_top]
vb = [[bm.verts.new(to_bl(*p)) for p in ring] for ring in d_bot]
for i in range(n_ds - 1):
    for j in range(k_ds - 1):
        bm.faces.new((vt[i][j], vt[i][j + 1], vt[i + 1][j + 1], vt[i + 1][j]))
        bm.faces.new((vb[i][j], vb[i + 1][j], vb[i + 1][j + 1], vb[i][j + 1]))
    bm.faces.new((vt[i][0], vt[i + 1][0], vb[i + 1][0], vb[i][0]))
    bm.faces.new((vt[i][k_ds - 1], vb[i][k_ds - 1], vb[i + 1][k_ds - 1], vt[i + 1][k_ds - 1]))
for j in range(k_ds - 1):
    bm.faces.new((vt[0][j], vb[0][j], vb[0][j + 1], vt[0][j + 1]))
    bm.faces.new((vt[n_ds - 1][j], vt[n_ds - 1][j + 1], vb[n_ds - 1][j + 1], vb[n_ds - 1][j]))

# Sculpted perimeter curb trim around Sightseeing Deck (curved timber benches sit flush in close/details.js!)
for side_x in (34.4, 51.8):
    curb_spine = [(side_x - 0.04 * (z - 6.0), 29.18 - 0.0038 * ((z - 8.0) ** 2), z) for z in (-7.5, -1.0, 6.0, 13.0, 19.5)]
    add_lofted_ribbon(curb_spine, [(-0.22, -0.05), (0.22, -0.05), (0.20, 0.24), (-0.20, 0.24)], closed_caps=True)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("WKSSkyCorridor")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("WKSSkyCorridor", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

split = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
split.split_angle = math.radians(34.0)
bpy.ops.object.modifier_apply(modifier=split.name)

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "wksSkyCorridor",
    out_path,
    "Original Blender 5.2.6 sculpted Sky Corridor rooftop promenade, Sightseeing Deck platform, and grounded SW curved arch ramp.",
)
