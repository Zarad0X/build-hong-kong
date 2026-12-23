"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/the-henderson/podium_cradles.py -- src/landmarks/the-henderson/close/podium-cradles.js
Sculpted champagne-silver metallic podium cradle piers, forked buttress arches holding the bulbous
Tier 1 glass belly (y=0..18.5m), continuous curved lower belly chalice ring, sweeping South VIP drop-off
undulating aluminum canopy soffit (14.jpg), and NE rounded metallic portal arch (sign_01.jpg)
of The Henderson (Zaha Hadid Architects, 2024).
Exports window.hendersonPodiumCradles(T) in Three.js local metres.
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
import _henderson_math as M

bpy.ops.wm.read_factory_settings(use_empty=True)
bm = bmesh.new()


def to_bl(tx, ty, tz):
    return Vector((tx, -tz, ty))


def add_sculpted_cradle_pier(u_pos, w_base=2.2, w_top=1.55, d_thick=1.65, y_top=17.8):
    """Build one sculptural chamfered metallic cradle pier rising from ground (y=0) to y_top,
    curving inward underneath the bulbous Tier 1 glass belly and wrapping tightly up its face (04.jpg, garden_01.jpg!).
    """
    nx, nz = M.base_plan_normal(u_pos)
    tx, tz = nz, -nx  # unit tangent along facade

    # Profile stations from y=0 up to y=y_top following Tier 1's lower curve
    stations = [
        (0.0,  -0.25, 1.05),
        (3.5,  -0.15, 0.96),
        (7.5,  +0.15, 0.90),
        (10.5, +0.42, 0.86),
        (13.2, +0.48, 0.80),
        (15.6, +0.42, 0.68),
        (y_top, +0.28, 0.44),
    ]
    rings = []
    for y, out_bias, wf in stations:
        # Below y=9.0m, follow the y=9.0m footprint shifted outward along pier sweep; above, hug Tier 1!
        if y < 9.0:
            x0, z0 = M.tier_surface_xy(1, u_pos, 9.0, 0.0)
            # Splay outward gracefully toward ground so the pier forms a dramatic organic buttress!
            splay = (9.0 - y) * 0.24
            cx = x0 + nx * (splay + out_bias)
            cz = z0 + nz * (splay + out_bias)
        else:
            cx, cz = M.tier_surface_xy(1, u_pos, y, out_bias)

        hw = 0.5 * (w_base + (w_top - w_base) * (y / y_top)) * wf
        hd_out = d_thick * 0.46
        hd_in = d_thick * 0.72 if y < 10.5 else d_thick * 0.42
        # 6-point chamfered hexagonal-rounded architectural pier section (04.jpg!)
        sec = [
            (-hw,       -hd_in),
            (+hw,       -hd_in),
            (+hw,       +hd_out * 0.60),
            (+hw * 0.62, +hd_out),
            (-hw * 0.62, +hd_out),
            (-hw,       +hd_out * 0.60),
        ]
        ring = []
        for s_t, s_n in sec:
            px = cx + tx * s_t + nx * s_n
            pz = cz + tz * s_t + nz * s_n
            ring.append(bm.verts.new(to_bl(px, y, pz)))
        rings.append(ring)

    k = 6
    for s in range(len(rings) - 1):
        r0, r1 = rings[s], rings[s + 1]
        for j in range(k):
            nj = (j + 1) % k
            bm.faces.new((r0[j], r1[j], r1[nj], r0[nj]))
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])


# 1) Monumental Sculpted Podium Cradle Piers around all 5 Bauhinia lobes (04.jpg, garden_01.jpg!)
# Twin hero North portal cradle piers flanking the cantilevered "The Henderson" fascia sign:
#   u = 0.345 (~x=-12.5, z=+22.4, left pier in 04.jpg) and u = 0.435 (~x=+5.8, z=+22.8, right pier in 04.jpg)
pier_specs = [
    (0.345, 2.55, 1.75, 1.85, 18.2),  # North-East Hero Cradle Pier (left of sign in 04.jpg)
    (0.440, 2.55, 1.75, 1.85, 18.2),  # North-West Hero Cradle Pier (right of sign in 04.jpg)
    (0.585, 2.35, 1.65, 1.75, 17.5),  # West NW-MidW Valley Cradle Pier
    (0.795, 2.35, 1.65, 1.75, 17.5),  # West MidW-SW Valley Cradle Pier
    (0.955, 2.30, 1.60, 1.70, 17.0),  # South-West Portal Cradle Pier
    (0.055, 2.30, 1.60, 1.70, 17.0),  # South-East Portal Cradle Pier
    (0.200, 2.15, 1.50, 1.55, 16.2),  # East Mid-Spine Structural Pier
]
for spec in pier_specs:
    add_sculpted_cradle_pier(*spec)


# 2) Continuous Sculpted Metallic Belly Chalice Ring cradling the bottom of Tier 1 glass (y=8.2..10.6m)
N_CHALICE = 96
chalice_rings = []
for i in range(N_CHALICE):
    u = i / N_CHALICE
    esw = M.east_spine_weight(u)
    prof = [
        (8.15, -1.65),
        (8.15, +0.18),
        (8.85, +0.46),
        (10.05, +0.30),
        (10.55, -0.35),
        (9.35, -1.65),
    ]
    ring = []
    for yy, oo in prof:
        x, z = M.tier_surface_xy(1, u, max(8.8, yy), oo * (1.0 - 0.35 * esw))
        ring.append(bm.verts.new(to_bl(x, yy, z)))
    chalice_rings.append(ring)

for i in range(N_CHALICE):
    ni = (i + 1) % N_CHALICE
    ra, rb = chalice_rings[i], chalice_rings[ni]
    for j in range(6):
        nj = (j + 1) % 6
        bm.faces.new((ra[j], rb[j], rb[nj], ra[nj]))


# 3) Sweeping South VIP Drop-Off Undulating Metallic Porte-Cochere Canopy (14.jpg!)
# Curves gracefully around z in [-19.5, -28.5], x in [-16.5, +15.5], soffit at y=4.7..5.4m
def add_swept_canopy(center_pts, half_widths, y_bots, y_tops):
    rings = []
    n = len(center_pts)
    for i in range(n):
        cx, cz = center_pts[i]
        p0 = center_pts[max(0, i - 1)]
        p1 = center_pts[min(n - 1, i + 1)]
        tx, tz = p1[0] - p0[0], p1[1] - p0[1]
        ln = math.hypot(tx, tz) or 1.0
        nx, nz = -tz / ln, tx / ln
        hw = half_widths[i]
        yb, yt = y_bots[i], y_tops[i]
        ym = 0.5 * (yb + yt)
        # Sculpted aerodynamic wing cross-section (sleek tapered rounded leading edge, 14.jpg!)
        sec = [
            (-hw,        ym),
            (-hw * 0.72, yb),
            (+hw * 0.72, yb),
            (+hw,        ym),
            (+hw * 0.72, yt),
            (-hw * 0.72, yt),
        ]
        rings.append([bm.verts.new(to_bl(cx + nx * s, yy, cz + nz * s)) for s, yy in sec])
    for i in range(n - 1):
        r0, r1 = rings[i], rings[i + 1]
        for j in range(6):
            nj = (j + 1) % 6
            bm.faces.new((r0[j], r1[j], r1[nj], r0[nj]))
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])


# South VIP drop-off sweeping canopy (14.jpg)
south_pts = [(-17.5, -20.5), (-11.0, -25.2), (-3.0, -27.2), (5.5, -27.0), (13.0, -24.5), (18.0, -19.5)]
add_swept_canopy(
    south_pts,
    [3.8, 5.2, 5.8, 5.6, 4.8, 3.6],
    [4.8, 4.7, 4.65, 4.7, 4.85, 5.0],
    [5.85, 5.75, 5.75, 5.75, 5.85, 6.0],
)

# 4) NE Brushed-Aluminum Rounded L-Portal Arch Soffit Casing & Grounded Pier above Granite Sign (sign_01.jpg!)
# Runs strictly AT & BELOW the NE footbridge deck (y = 4.40..5.42 m) so the y=5.45..8.40 m bridge walkway above is 100% clear!
# Curves down cleanly as a rounded brushed-aluminum structural pier at x = -30.4 grounding to y = -0.05 m beside the granite sign.
ne_path = [
    (-17.0, 4.92, 22.4, 0.92),
    (-22.5, 4.92, 22.4, 0.92),
    (-27.4, 4.92, 22.4, 0.92),
    (-29.2, 4.60, 22.4, 0.92),
    (-30.1, 3.65, 22.4, 0.92),
    (-30.4, 2.00, 22.4, 0.92),
    (-30.4, -0.05, 22.4, 0.92),
]
ne_rings = []
for idx, (px, py, pz, r) in enumerate(ne_path):
    p0 = ne_path[max(0, idx - 1)]
    p1 = ne_path[min(len(ne_path) - 1, idx + 1)]
    tv = Vector((p1[0] - p0[0], p1[1] - p0[1], 0.0))
    if tv.length < 1e-5:
        tv = Vector((0.0, -1.0, 0.0))
    tv.normalize()
    nv = Vector((-tv.y, tv.x, 0.0))  # perpendicular in X-Y plane
    # Rounded rectangular brushed-metal soffit casing (3.4m wide in Z matching bridge width, 1.02m thick in XY normal)
    hw_n = r * 0.55
    hw_z = 1.72
    sec = [
        (-hw_n, -hw_z * 0.72), (-hw_n * 0.72, -hw_z), (+hw_n * 0.72, -hw_z), (+hw_n, -hw_z * 0.72),
        (+hw_n, +hw_z * 0.72), (+hw_n * 0.72, +hw_z), (-hw_n * 0.72, +hw_z), (-hw_n, +hw_z * 0.72),
    ]
    ring = []
    for sn, sz in sec:
        qx = px + nv.x * sn
        qy = py + nv.y * sn
        qz = pz + sz
        ring.append(bm.verts.new(to_bl(qx, qy, qz)))
    ne_rings.append(ring)

for i in range(len(ne_rings) - 1):
    r0, r1 = ne_rings[i], ne_rings[i + 1]
    for j in range(8):
        nj = (j + 1) % 8
        bm.faces.new((r0[j], r1[j], r1[nj], r0[nj]))
bm.faces.new(list(reversed(ne_rings[0])))
bm.faces.new(ne_rings[-1])

bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=0.002)
bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
sharp_edges = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0.0) > math.radians(44)]
if sharp_edges:
    bmesh.ops.split_edges(bm, edges=sharp_edges)

mesh = bpy.data.meshes.new("HendersonPodiumCradles")
bm.to_mesh(mesh)
bm.free()

out = sys.argv[sys.argv.index("--") + 1]
write_mesh(mesh, "hendersonPodiumCradles", out,
           "The Henderson sculpted metallic podium cradle piers, belly chalice & canopies (Blender 5.2.6 LTS, 0.1 mm units).")
