"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/hkust/sundial.py -- src/landmarks/hkust/close/sundial.js
Sculpt HKUST 'Circle of Time' (Red Bird Sundial) by Charles and Joan Walsh-Smith (1991).
Metres, origin at base center on pool plinth; Blender X=South(+X Three.js), Y=East(-Z Three.js), Z=Up(+Y Three.js).
"""
import sys
sys.dont_write_bytecode = True
import math
from pathlib import Path
import bpy
import bmesh
from mathutils import Matrix, Vector

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)


def cubic_bezier(p0, p1, p2, p3, t):
    u = 1.0 - t
    return (
        u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
        u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1],
    )


def sample_chain(segments, steps_per_seg):
    pts = []
    for si, seg in enumerate(segments):
        n = steps_per_seg[si]
        for k in range(n + (1 if si == len(segments) - 1 else 0)):
            t = k / n
            pts.append(cubic_bezier(*seg, t))
    return pts


def build_lofted_blade(outer_pts, inner_pts, half_widths, xform_fn, bevel_frac=0.14):
    """Build a closed, chamfered thick curved steel plate lofted between outer & inner profiles.
    Each station i has a 6-point hexagonal/beveled cross-section spanning from outer to inner edge,
    tapering cleanly to pointed tips at i=0 and i=N-1.
    """
    n = len(outer_pts)
    assert len(inner_pts) == n and len(half_widths) == n
    verts = []
    faces = []

    # 6-ring profile per station around the cross-section (CW/CCW consistent)
    # 0: outer-left, 1: outer-right, 2: mid-right, 3: inner-right, 4: inner-left, 5: mid-left
    ring_n = 6
    for i in range(n):
        ox, oz = outer_pts[i]
        ix, iz = inner_pts[i]
        hw = half_widths[i]
        # Sharp bevel taper at outer and inner rims
        w_edge = hw * (1.0 - bevel_frac * 2.2)
        dx = ix - ox
        dz = iz - oz
        # Small inset along chord for clean chamfered steel edges
        f = 0.08
        o1x, o1z = ox + dx * f, oz + dz * f
        i1x, i1z = ix - dx * f, iz - dz * f
        mx, mz = 0.5 * (ox + ix), 0.5 * (oz + iz)

        # At very tips (i == 0 or i == n - 1), collapse to a razor ridge
        if i == 0 or i == n - 1:
            t_w = max(0.014, hw)
            ring_2d = [
                (ox, -t_w * 0.5, oz),
                (ox, t_w * 0.5, oz),
                (mx, t_w, mz),
                (ix, t_w * 0.5, iz),
                (ix, -t_w * 0.5, iz),
                (mx, -t_w, mz),
            ]
        else:
            ring_2d = [
                (ox, -w_edge * 0.72, oz),
                (ox, w_edge * 0.72, oz),
                (o1x, hw, o1z),
                (i1x, hw, i1z),
                (ix, w_edge * 0.72, iz),
                (ix, -w_edge * 0.72, iz),
            ]
            # Use full 6-pt chamfered hex from outer rim -> outer shoulder -> inner shoulder -> inner rim
            ring_2d = [
                (ox, -w_edge * 0.65, oz),
                (ox, w_edge * 0.65, oz),
                (mx, hw, mz),
                (ix, w_edge * 0.65, iz),
                (ix, -w_edge * 0.65, iz),
                (mx, -hw, mz),
            ]
        base = len(verts)
        for px, py, pz in ring_2d:
            verts.append(xform_fn(px, py, pz))
        if i > 0:
            prev = base - ring_n
            for j in range(ring_n):
                jn = (j + 1) % ring_n
                faces.append([prev + j, prev + jn, base + jn, base + j])

    # Cap start and end tips
    faces.append([0, 5, 4, 3, 2, 1])
    last = (n - 1) * ring_n
    faces.append([last, last + 1, last + 2, last + 3, last + 4, last + 5])
    return verts, faces


def add_pydata(name, verts, faces):
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(verts, [], faces)
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    return obj


# ---------------------------------------------------------------------------
# 1. MAIN N-S MERIDIAN FLAME-CRESCENT BLADE (Blender X-Z plane; -X=North, +X=South)
#    Sweeps from South prow (+2.42, 2.95) down through circular keel (0, 0.0)
#    and soars up North (-X) in a reverse-S flame curve to apex (-1.78, 8.50).
# ---------------------------------------------------------------------------
meridian_outer = sample_chain([
    # South prow tip down to bottom keel
    ((2.42, 2.95), (2.40, 1.30), (1.35, 0.02), (0.00, 0.00)),
    # Keel sweeping back to North belly
    ((0.00, 0.00), (-1.45, -0.02), (-2.18, 1.25), (-2.05, 3.15)),
    # Lower North belly curving inward into tall slender flame neck
    ((-2.05, 3.15), (-1.92, 4.75), (-1.32, 6.20), (-1.35, 7.30)),
    # Flame tip sweeping gracefully North-ward to 8.50 m peak
    ((-1.35, 7.30), (-1.38, 7.88), (-1.58, 8.28), (-1.78, 8.50)),
], [14, 14, 12, 10])

meridian_inner = sample_chain([
    # South prow inner concave edge to central saddle
    ((2.42, 2.95), (1.92, 1.78), (1.10, 1.18), (0.28, 1.15)),
    # Central saddle sweeping up into North concave breast
    ((0.28, 1.15), (-0.42, 1.18), (-0.76, 2.25), (-1.04, 3.65)),
    # Upper concave flame throat (gnomon hits near x=-1.12, z=4.43)
    ((-1.04, 3.65), (-1.22, 4.90), (-0.98, 6.15), (-1.12, 7.22)),
    # Taper cleanly to 8.50 m razor peak
    ((-1.12, 7.22), (-1.24, 7.82), (-1.50, 8.24), (-1.78, 8.50)),
], [14, 14, 12, 10])

n_m = len(meridian_outer)
meridian_hw = []
for i in range(n_m):
    t = i / (n_m - 1)
    # Thickest (half-width ~0.26 m -> 0.52 m thick) at the lower keel (t ~ 0.30..0.42),
    # tapering crisply to South horn tip (t=0) and tall North flame apex (t=1)
    if t < 0.34:
        s = t / 0.34
        hw = 0.022 + 0.238 * math.sin(s * math.pi * 0.5) ** 0.85
    else:
        s = (t - 0.34) / 0.66
        hw = 0.018 + 0.242 * (1.0 - s) ** 1.35
    meridian_hw.append(hw)

v1, f1 = build_lofted_blade(
    meridian_outer, meridian_inner, meridian_hw,
    lambda x, y, z: (x, y, z),
)

# ---------------------------------------------------------------------------
# 2. TRANSVERSE E-W EQUATORIAL DIAL CRESCENT
#    Lies in the equatorial plane perpendicular to the 22.34° polar gnomon axis!
#    Inner concave arc (R_in = 2.08 m) is centered on the gnomon axis so its broad
#    concave trough (0.54 m wide at noon, tapering to pointed East & West horns
#    at y = ±2.52 m, height ≈ 4.28 m) receives true solar hour shadows 7 AM – 5 PM!
# ---------------------------------------------------------------------------
lat_rad = math.radians(22.34)
# Gnomon direction (South->North tilted UP at 22.34°): (-cos lat, 0, +sin lat)
gx, gz = -math.cos(lat_rad), math.sin(lat_rad)
# Equatorial radial-up direction (perpendicular to gnomon, tilted 22.34° South): (+sin lat, 0, +cos lat)
ux, uz = math.sin(lat_rad), math.cos(lat_rad)

# Center of the equatorial dial arc lies right on the gnomon line:
# South tip = (2.36, 0, 2.95); along gnomon by d = 2.08 m -> (0.44, 0, 3.74)
# Using center at (0.34, 0, 3.68) keeps the keel seated cleanly at z = 0.02 m!
cx0, cz0 = 0.34, 3.68
R_in = 2.04
R_out = 3.66
n_eq = 44  # symmetrical West (-78°) -> Noon (0°) -> East (+78°)
ang_max = math.radians(78.0)

eq_outer = []
eq_inner = []
eq_hw = []
for i in range(n_eq + 1):
    s = -1.0 + 2.0 * (i / n_eq)  # -1 (West) to +1 (East)
    a = s * ang_max
    ca, sa = math.cos(a), math.sin(a)
    # Taper chord depth from full crescent keel at s=0 to sharp horn tips at s=±1
    bell = math.cos(s * math.pi * 0.5)
    r_o = R_in + (R_out - R_in) * (bell ** 0.72)
    # Slight horn sweep outward near tips like Walsh-Smith's flared crescent
    r_tip_flare = 0.16 * (abs(s) ** 2.2)
    r_i = R_in + r_tip_flare
    r_o = max(r_i + 0.03, r_o + r_tip_flare * 0.6)
    # 2D coordinates in equatorial plane: (radial_Y = East-West, radial_U = down-up along u)
    # Angle a=0 points straight DOWN along -u (noon trough at bottom of crescent)
    eq_outer.append((r_o * sa, -r_o * ca))
    eq_inner.append((r_i * sa, -r_i * ca))
    # Broad dial band along gnomon axis (half-width 0.30 m -> 0.60 m dial surface at noon!)
    eq_hw.append(0.026 + 0.275 * (bell ** 0.68))

# Build custom thick curved equatorial dial crescent with flat/concave inner dial trough!
eq_verts = []
eq_faces = []
ring_n = 8
for i in range(n_eq + 1):
    oy, ou = eq_outer[i]
    iy, iu = eq_inner[i]
    hw = eq_hw[i]
    my, mu = 0.5 * (oy + iy), 0.5 * (ou + iu)
    # Cross-section in (gnomon_offset g_off, radial_y, radial_u):
    # Broad crisp flat inner dial face (spanning -hw*0.92..+hw*0.92 at inner radius)
    # curving to a sculpted tapered keel spine at the outer radius!
    if i == 0 or i == n_eq:
        tw = 0.022
        pts_local = [
            (0.0, oy, ou),
            (tw * 0.5, my, mu),
            (tw, iy, iu),
            (tw * 0.5, iy, iu),
            (0.0, iy, iu),
            (-tw * 0.5, iy, iu),
            (-tw, iy, iu),
            (-tw * 0.5, my, mu),
        ]
    else:
        # Chamfered U-trough hull: crisp keel underside, broad flat upper dial band
        dy, du = iy - oy, iu - ou
        ky1, ku1 = oy + dy * 0.14, ou + du * 0.14
        ky2, ku2 = oy + dy * 0.55, ou + du * 0.55
        pts_local = [
            (0.0, oy, ou),                # 0: outer bottom spine
            (hw * 0.62, ky1, ku1),        # 1: outer bevel +g
            (hw * 1.00, ky2, ku2),        # 2: widest cheek +g
            (hw * 0.94, iy, iu),          # 3: dial rim +g
            (0.0, iy, iu),                # 4: dial center (flat concave band)
            (-hw * 0.94, iy, iu),         # 5: dial rim -g
            (-hw * 1.00, ky2, ku2),       # 6: widest cheek -g
            (-hw * 0.62, ky1, ku1),       # 7: outer bevel -g
        ]
    base = len(eq_verts)
    for g_off, y_loc, u_loc in pts_local:
        px = cx0 + u_loc * ux + g_off * gx
        py = y_loc
        pz = max(0.0, cz0 + u_loc * uz + g_off * gz)
        eq_verts.append((px, py, pz))
    if i > 0:
        prev = base - ring_n
        for j in range(ring_n):
            jn = (j + 1) % ring_n
            eq_faces.append([prev + j, prev + jn, base + jn, base + j])

# Cap West and East tips
eq_faces.append([0, 7, 6, 5, 4, 3, 2, 1])
last = n_eq * ring_n
eq_faces.append([last, last + 1, last + 2, last + 3, last + 4, last + 5, last + 6, last + 7])

# ---------------------------------------------------------------------------
# 3. SCULPTED CRADLE FOOTING COLLAR (anchors both intersecting blades cleanly on pool plinth)
# ---------------------------------------------------------------------------
collar_verts = []
collar_faces = []
segs = 24
for r, z_h in [(0.86, 0.0), (0.82, 0.18), (0.68, 0.36)]:
    for k in range(segs):
        a = 2 * math.pi * k / segs
        collar_verts.append((r * math.cos(a), r * math.sin(a), z_h))
for ring in range(2):
    for k in range(segs):
        kn = (k + 1) % segs
        a = ring * segs + k
        b = ring * segs + kn
        c = (ring + 1) * segs + kn
        d = (ring + 1) * segs + k
        collar_faces.append([a, b, c, d])
collar_faces.append(list(range(2 * segs, 3 * segs)))
collar_faces.append(list(range(segs - 1, -1, -1)))

o1 = add_pydata("MeridianFlame", v1, f1)
o2 = add_pydata("EquatorialDial", eq_verts, eq_faces)
o3 = add_pydata("CradleCollar", collar_verts, collar_faces)

# Join all three red-lacquered steel parts into one clean mesh, fix normals, split sharp edges
bpy.ops.object.select_all(action="DESELECT")
for o in (o1, o2, o3):
    o.select_set(True)
bpy.context.view_layer.objects.active = o1
bpy.ops.object.join()

obj = bpy.context.active_object
bpy.ops.object.mode_set(mode="EDIT")
bpy.ops.mesh.select_all(action="SELECT")
bpy.ops.mesh.normals_make_consistent(inside=False)
bpy.ops.object.mode_set(mode="OBJECT")

# Split crisp architectural bevel edges (> 36 deg) while keeping crescent sweeps silky smooth
es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
es.split_angle = math.radians(36.0)
bpy.ops.object.modifier_apply(modifier=es.name)

# Verify exact bounds
xs = [v.co.x for v in obj.data.vertices]
ys = [v.co.y for v in obj.data.vertices]
zs = [v.co.z for v in obj.data.vertices]
print(f"Sundial bounds: X=[{min(xs):.2f},{max(xs):.2f}] Y=[{min(ys):.2f},{max(ys):.2f}] Z=[{min(zs):.2f},{max(zs):.2f}]")

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "hkustSundial",
    out_path,
    "HKUST Circle of Time (Red Bird Sundial, Charles & Joan Walsh-Smith 1991), Blender 5.2.6 LTS, 0.1 mm units.",
)
