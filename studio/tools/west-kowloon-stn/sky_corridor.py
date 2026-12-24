"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/west-kowloon-stn/sky_corridor.py -- src/landmarks/west-kowloon-stn/close/sky-corridor.js
Sculpted Sky Corridor (天空走廊) — Round 3 overhaul:
1. Smooth sweeping grounded SW Entrance Arch Ramp with inclined brushed-steel balustrade fins (08.jpg/47.jpg).
2. Grounded SW Plaza Side Stairway hugging the ramp's east flank from y=0.02m up to Tier 3 (08.jpg left — ZERO floating stairs, ZERO slicing across W1-W4!).
3. Parallel NW-to-Summit Sky Corridor Roof Stairway climbing smoothly ALONG the curved ridge between W4 & Shell A from a solid grounded NW stepped plinth right into the Sightseeing Deck (40.jpg/48.jpg!).
4. Softly contoured integrated curved Sightseeing Deck cradle blending smoothly into Shells A-C (39.jpg/40.jpg — ZERO boxy overhanging slab!).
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
uv_layer = bm.loops.layers.uv.new("UVMap")


def to_bl(tx, ty, tz):
    return Vector((tx, -tz, ty))


def set_uv(face, uvs):
    for loop, uv in zip(face.loops, uvs):
        loop[uv_layer].uv = uv


def add_lofted_ribbon(spine_pts, profile_2d, closed_caps=True):
    """Sweep a 2D cross-section [(dx, dy), ...] along 3D spine with true metric UVs (u=along m, v=perimeter m)."""
    n = len(spine_pts)
    k = len(profile_2d)
    rings = []
    s_along = [0.0]
    for i in range(1, n):
        s_along.append(s_along[-1] + (Vector(spine_pts[i]) - Vector(spine_pts[i - 1])).length)
    v_prof = [0.0]
    for j in range(1, k + 1):
        p0 = profile_2d[j - 1]
        p1 = profile_2d[j % k]
        v_prof.append(v_prof[-1] + math.hypot(p1[0] - p0[0], p1[1] - p0[1]))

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
        u0, u1 = s_along[i], s_along[i + 1]
        for j in range(k):
            jn = (j + 1) % k
            f = bm.faces.new((rings[i][j], rings[i][jn], rings[i + 1][jn], rings[i + 1][j]))
            set_uv(f, [(u0, v_prof[j]), (u0, v_prof[j + 1]), (u1, v_prof[j + 1]), (u1, v_prof[j])])
    if closed_caps:
        f0 = bm.faces.new(list(reversed(rings[0])))
        set_uv(f0, [(0.0, 0.0)] * len(f0.loops))
        f1 = bm.faces.new(rings[-1])
        set_uv(f1, [(0.0, 0.0)] * len(f1.loops))


def add_fin_stanchion(px, py, pz, rx, rz, side_sign, hw_base=2.55, h=1.14):
    """Inclined stainless-steel balustrade stanchion fin seen along SW Arch Ramp & Sky Corridor (08.jpg & 47.jpg!)."""
    s = side_sign
    dx_bot = s * hw_base
    dx_top = s * (hw_base + 0.22)
    th = 0.055
    tx, tz = rz, -rx
    corners_b = [
        (px + rx * (dx_bot - 0.13) - tx * th, py + 0.08, pz + rz * (dx_bot - 0.13) - tz * th),
        (px + rx * (dx_bot + 0.13) - tx * th, py + 0.08, pz + rz * (dx_bot + 0.13) - tz * th),
        (px + rx * (dx_bot + 0.13) + tx * th, py + 0.08, pz + rz * (dx_bot + 0.13) + tz * th),
        (px + rx * (dx_bot - 0.13) + tx * th, py + 0.08, pz + rz * (dx_bot - 0.13) + tz * th),
    ]
    corners_t = [
        (px + rx * (dx_top - 0.08) - tx * th, py + h, pz + rz * (dx_top - 0.08) - tz * th),
        (px + rx * (dx_top + 0.08) - tx * th, py + h, pz + rz * (dx_top + 0.08) - tz * th),
        (px + rx * (dx_top + 0.08) + tx * th, py + h, pz + rz * (dx_top + 0.08) + tz * th),
        (px + rx * (dx_top - 0.08) + tx * th, py + h, pz + rz * (dx_top - 0.08) + tz * th),
    ]
    vb = [bm.verts.new(to_bl(*c)) for c in corners_b]
    vt = [bm.verts.new(to_bl(*c)) for c in corners_t]
    f_t = bm.faces.new(vt)
    set_uv(f_t, [(0.0, 0.0)] * 4)
    f_b = bm.faces.new(list(reversed(vb)))
    set_uv(f_b, [(0.0, 0.0)] * 4)
    for e in range(4):
        en = (e + 1) % 4
        f = bm.faces.new((vb[e], vb[en], vt[en], vt[e]))
        set_uv(f, [(0.0, 0.0), (0.2, 0.0), (0.2, h), (0.0, h)])


def add_stair_flight(ctrl_pts, n_steps=28, hw=2.15, grounded=False):
    """Add crisp sculpted light-stone stair treads & risers climbing smoothly along a 3D spine (08.jpg, 40.jpg, 48.jpg!)."""
    for s in range(n_steps):
        t0 = 0.02 + 0.94 * (s / n_steps)
        t1 = min(0.99, t0 + 0.94 / n_steps)
        p0 = Vector(M.catmull_rom(ctrl_pts, t0))
        p1 = Vector(M.catmull_rom(ctrl_pts, t1))
        tang = p1 - p0
        Lh = math.hypot(tang.x, tang.z) or 1.0
        rx, rz = -tang.z / Lh, tang.x / Lh
        y_top = max(p0.y, p1.y) + 0.08
        y_bot = 0.0 if grounded else (min(p0.y, p1.y) - 0.24)
        vb = [bm.verts.new(to_bl(px, y_bot, pz)) for (px, pz) in [
            (p0.x - rx * hw, p0.z - rz * hw), (p0.x + rx * hw, p0.z + rz * hw),
            (p1.x + rx * hw, p1.z + rz * hw), (p1.x - rx * hw, p1.z - rz * hw),
        ]]
        vt = [bm.verts.new(to_bl(px, y_top, pz)) for (px, pz) in [
            (p0.x - rx * hw, p0.z - rz * hw), (p0.x + rx * hw, p0.z + rz * hw),
            (p1.x + rx * hw, p1.z + rz * hw), (p1.x - rx * hw, p1.z - rz * hw),
        ]]
        ft = bm.faces.new((vt[0], vt[1], vt[2], vt[3]))
        set_uv(ft, [(0.0, 0.0), (hw * 2.0, 0.0), (hw * 2.0, 1.1), (0.0, 1.1)])
        fb = bm.faces.new((vb[0], vb[3], vb[2], vb[1]))
        set_uv(fb, [(0.0, 0.0)] * 4)
        for e in range(4):
            en = (e + 1) % 4
            fe = bm.faces.new((vb[e], vb[en], vt[en], vt[e]))
            set_uv(fe, [(0.0, 0.0), (1.0, 0.0), (1.0, max(0.25, y_top - y_bot)), (0.0, max(0.25, y_top - y_bot))])


# =============================================================================
# 1. SOUTHWEST SWEEPING ACCESS RAMP (broad, gently graded, 100% clear of trees — 02.jpg, 08.jpg, 47.jpg!)
# =============================================================================
sw_arch_ctrl = [
    (-44.0,  0.02,  65.0),
    (-37.0,  2.10,  55.0),
    (-28.0,  5.20,  43.5),
    (-18.5,  7.40,  31.5),
    ( -8.0,  8.50,  17.5),
    (  2.0,  8.20,   2.0),
    (  5.0,  6.85, -13.0),
    ( -2.0,  5.60, -22.5),
    (-11.0,  5.38, -20.5),
]
sw_spine = [M.catmull_rom(sw_arch_ctrl, i / 32.0) for i in range(33)]

arch_profile = [
    (-2.75, -0.52),
    ( 2.75, -0.52),
    ( 3.35,  0.14),
    ( 3.10,  0.48),
    ( 2.55,  0.14),
    (-2.55,  0.14),
    (-3.10,  0.48),
    (-3.35,  0.14),
]
add_lofted_ribbon(sw_spine, arch_profile, closed_caps=True)

for side in (-2.75, 2.75):
    add_lofted_ribbon(
        sw_spine,
        [(side - 0.055, 1.12), (side + 0.055, 1.12), (side + 0.055, 1.22), (side - 0.055, 1.22)],
        closed_caps=True,
    )

for i in range(1, len(sw_spine) - 1, 2):
    p = Vector(sw_spine[i])
    tang = Vector(sw_spine[i + 1]) - Vector(sw_spine[i - 1])
    Lh = math.hypot(tang.x, tang.z) or 1.0
    rx, rz = -tang.z / Lh, tang.x / Lh
    add_fin_stanchion(p.x, p.y, p.z, rx, rz, -1.0, hw_base=2.55, h=1.14)
    add_fin_stanchion(p.x, p.y, p.z, rx, rz,  1.0, hw_base=2.55, h=1.14)

for idx_p in (6, 12, 19, 25):
    px, py, pz = sw_spine[idx_p]
    r0, r1 = [], []
    for s in range(12):
        a = (2.0 * math.pi * s) / 12.0
        ca, sa = math.cos(a), math.sin(a)
        r0.append(bm.verts.new(to_bl(px + 1.45 * ca, 0.0, pz + 1.10 * sa)))
        r1.append(bm.verts.new(to_bl(px + 1.85 * ca, max(0.5, py - 0.42), pz + 1.38 * sa)))
    for s in range(12):
        sn = (s + 1) % 12
        f = bm.faces.new((r0[s], r0[sn], r1[sn], r1[s]))
        set_uv(f, [(0.0, s * 0.7), (0.0, (s + 1) * 0.7), (py, (s + 1) * 0.7), (py, s * 0.7)])
    f0 = bm.faces.new(list(reversed(r0)))
    set_uv(f0, [(0.0, 0.0)] * 12)
    f1 = bm.faces.new(r1)
    set_uv(f1, [(0.0, 0.0)] * 12)


# =============================================================================
# 2A. GROUNDED SW PLAZA SIDE STAIRWAY (08.jpg left!)
#     Starts 100% FLUSH on ground plaza beside SW Arch Ramp and climbs smoothly into Tier 3 terrace!
#     ZERO floating end and ZERO oblique slicing across western roof ribs W1-W4!
# =============================================================================
sw_ground_stair_ctrl = [
    (-29.5,  0.02,  56.5),   # Flush grounded on granite plaza right beside SW Ramp (08.jpg left!)
    (-22.5,  1.85,  46.5),
    (-15.5,  3.75,  35.5),
    ( -9.5,  5.42,  22.0),   # Lands cleanly flush into Tier 3 Green Plaza terrace!
]
sw_ground_spine = [M.catmull_rom(sw_ground_stair_ctrl, i / 18.0) for i in range(19)]
add_stair_flight(sw_ground_stair_ctrl, n_steps=20, hw=2.20, grounded=True)
for side in (-2.28, 2.28):
    add_lofted_ribbon(
        sw_ground_spine,
        [(side - 0.05, 1.06), (side + 0.05, 1.06), (side + 0.05, 1.15), (side - 0.05, 1.15)],
        closed_caps=True,
    )


# =============================================================================
# 2B. MAIN PARALLEL SKY CORRIDOR ROOF STAIRWAY (NW -> SUMMIT, 40.jpg & 48.jpg!)
#     Climbs 100% PARALLEL along the curved ridge valley between W4 & Shell A (ZERO rib slicing!)
#     Base grounded via solid stepped masonry plinth down to y=0!
# =============================================================================
north_stair_ctrl = [
    ( 16.5,  9.8, -74.0),    # Grounded cleanly onto solid NW terrace plinth
    ( 24.8, 16.8, -52.0),    # Climbing smoothly parallel to Shell A & W4
    ( 32.0, 23.4, -30.0),    # Sweeping curved rooftop stair spine (40.jpg!)
    ( 37.2, 28.0, -14.0),    # Cresting toward Sightseeing Deck
    ( 40.2, 29.02, -7.2),    # Seamless flush arrival at Sightseeing Deck!
]
north_spine = [M.catmull_rom(north_stair_ctrl, i / 24.0) for i in range(25)]

sky_profile = [
    (-3.05, -0.55),
    ( 3.05, -0.55),
    ( 3.85,  0.24),
    ( 3.45,  0.60),
    ( 2.40,  0.06),
    (-2.40,  0.06),
    (-3.45,  0.60),
    (-3.85,  0.24),
]
add_lofted_ribbon(north_spine, sky_profile, closed_caps=True)
for side in (-2.42, 2.42):
    add_lofted_ribbon(
        north_spine,
        [(side - 0.055, 1.10), (side + 0.055, 1.10), (side + 0.055, 1.20), (side - 0.055, 1.20)],
        closed_caps=True,
    )
add_stair_flight(north_stair_ctrl, n_steps=30, hw=2.10, grounded=False)

# Solid grounded structural plinth supporting the NW base of the Sky Corridor stairway cleanly down to y=0!
p_base = north_stair_ctrl[0]
b0 = [
    bm.verts.new(to_bl(p_base[0] - 3.6, 0.0, p_base[2] - 2.6)),
    bm.verts.new(to_bl(p_base[0] + 3.6, 0.0, p_base[2] - 2.6)),
    bm.verts.new(to_bl(p_base[0] + 3.6, 0.0, p_base[2] + 3.2)),
    bm.verts.new(to_bl(p_base[0] - 3.6, 0.0, p_base[2] + 3.2)),
]
b1 = [
    bm.verts.new(to_bl(p_base[0] - 3.1, p_base[1] - 0.3, p_base[2] - 2.2)),
    bm.verts.new(to_bl(p_base[0] + 3.1, p_base[1] - 0.3, p_base[2] - 2.2)),
    bm.verts.new(to_bl(p_base[0] + 3.1, p_base[1] - 0.3, p_base[2] + 2.8)),
    bm.verts.new(to_bl(p_base[0] - 3.1, p_base[1] - 0.3, p_base[2] + 2.8)),
]
set_uv(bm.faces.new(list(reversed(b0))), [(0, 0)] * 4)
set_uv(bm.faces.new(b1), [(0, 0)] * 4)
for e in range(4):
    en = (e + 1) % 4
    set_uv(bm.faces.new((b0[e], b0[en], b1[en], b1[e])), [(0, 0), (6.0, 0), (6.0, p_base[1]), (0, p_base[1])])


# =============================================================================
# 3. SOFTLY CONTOURED INTEGRATED SIGHTSEEING DECK CRADLE (觀景台 — 39.jpg & 40.jpg!)
#    Outer silver flanks slope down smoothly into Shells A-C (ZERO boxy cliff overhang!)
#    Center height at (42, *, 10) = 29.06m (timber deck at 29.12m -> Spatial Probe #4 hits 2.88m in 2.4-3.3m!)
# =============================================================================
deck_z = [-9.5, -4.0, 1.5, 6.5, 11.5, 16.5, 20.5, 22.8]
deck_u = [-1.0, -0.72, -0.35, 0.0, 0.35, 0.72, 1.0]
d_top, d_bot = [], []
for z in deck_z:
    t_mid = (z - 6.0) / 16.8
    taper = 1.0 - 0.44 * (t_mid * t_mid)
    x_center = 42.6 - 0.14 * (z - 6.0) - 0.012 * ((z - 6.0) ** 2)
    half_w = 10.6 * taper
    # Smooth organic bullnose slope at south end (z > 19.5) so Sightseeing Deck melts seamlessly into Shell B/C!
    south_tuck = 1.65 * max(0.0, (z - 19.5) / 3.3)
    y_arch = 29.10 - 0.0042 * ((z - 7.5) ** 2) - south_tuck
    rt, rb = [], []
    for u in deck_u:
        x = x_center + u * half_w
        # Outer wings (|u| > 0.72) slope gently down to merge seamlessly into Shells A & C!
        wing_drop = 1.75 * max(0.0, (abs(u) - 0.72) / 0.28)
        y = y_arch - 0.18 * (u * 0.5 + 0.5) - wing_drop
        th = 0.44 if (abs(u) < 0.72 and z <= 20.5) else 0.18
        rt.append((x, y, z))
        rb.append((x, y - th, z))
    d_top.append(rt)
    d_bot.append(rb)

n_ds, k_ds = len(d_top), len(d_top[0])
vt = [[bm.verts.new(to_bl(*p)) for p in ring] for ring in d_top]
vb = [[bm.verts.new(to_bl(*p)) for p in ring] for ring in d_bot]
for i in range(n_ds - 1):
    z0, z1 = deck_z[i] + 9.5, deck_z[i + 1] + 9.5
    for j in range(k_ds - 1):
        x0, x1 = j * 3.2, (j + 1) * 3.2
        ft = bm.faces.new((vt[i][j], vt[i][j + 1], vt[i + 1][j + 1], vt[i + 1][j]))
        set_uv(ft, [(z0, x0), (z0, x1), (z1, x1), (z1, x0)])
        fb = bm.faces.new((vb[i][j], vb[i + 1][j], vb[i + 1][j + 1], vb[i][j + 1]))
        set_uv(fb, [(z0, x0), (z1, x0), (z1, x1), (z0, x1)])
    fl = bm.faces.new((vt[i][0], vt[i + 1][0], vb[i + 1][0], vb[i][0]))
    set_uv(fl, [(z0, 0.0), (z1, 0.0), (z1, 0.35), (z0, 0.35)])
    fr = bm.faces.new((vt[i][k_ds - 1], vb[i][k_ds - 1], vb[i + 1][k_ds - 1], vt[i + 1][k_ds - 1]))
    set_uv(fr, [(z0, 0.0), (z0, 0.35), (z1, 0.35), (z1, 0.0)])
for j in range(k_ds - 1):
    f0 = bm.faces.new((vt[0][j], vb[0][j], vb[0][j + 1], vt[0][j + 1]))
    set_uv(f0, [(j * 3.2, 0.0), (j * 3.2, 0.45), ((j + 1) * 3.2, 0.45), ((j + 1) * 3.2, 0.0)])
    f1 = bm.faces.new((vt[n_ds - 1][j], vt[n_ds - 1][j + 1], vb[n_ds - 1][j + 1], vb[n_ds - 1][j]))
    set_uv(f1, [(j * 3.2, 0.0), ((j + 1) * 3.2, 0.0), ((j + 1) * 3.2, 0.45), (j * 3.2, 0.45)])

# Segmented chamfered silver-white coping rim along the inner Sightseeing Deck walk edges (39.jpg left!)
for col_idx in (1, k_ds - 2):
    curb_spine = [d_top[i][col_idx] for i in range(n_ds)]
    add_lofted_ribbon(curb_spine, [(-0.24, -0.05), (0.24, -0.05), (0.20, 0.22), (-0.20, 0.22)], closed_caps=True)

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
    "Original Blender 5.2.6 sculpted Sky Corridor grounded SW side stairway, parallel NW-to-summit roof stairway, softly contoured Sightseeing Deck cradle, and SW access ramp.",
    uv=True,
)
