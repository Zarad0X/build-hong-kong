"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/hkust/sundial.py -- src/landmarks/hkust/close/sundial.js
Sculpt HKUST 'Circle of Time' (Red Bird Sundial) by Charles and Joan Walsh-Smith (1991).
Calibrated against Sundial.JPG (2008), 2889127648 (2008), 科大火鸡 (2011) & HKUST 廣場 (2022-11-05):
  - Fuller, bolder welded vermilion-red steel main reverse-S meridian flame blade (height 8.50 m)
  - Deeper, wider crescent equatorial dial blade perpendicular to the 22.34° polar gnomon
  - Zero protruding solid base disc: keel blades seat directly onto the low tiled circular pool island
Metres, origin at base center on pool island top; Blender X=South(+X Three.js), Y=East(-Z Three.js), Z=Up(+Y Three.js).
"""
import sys
sys.dont_write_bytecode = True
import math
from pathlib import Path
import bpy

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
            pts.append(cubic_bezier(*seg, k / n))
    return pts


def build_architectural_blade(outer_pts, inner_pts, half_widths, xform_fn):
    """Build a crisp welded-steel architectural crescent blade with 8-pt chamfered plate cross-section."""
    n = len(outer_pts)
    assert len(inner_pts) == n and len(half_widths) == n
    verts = []
    faces = []
    ring_n = 8
    for i in range(n):
        ox, oz = outer_pts[i]
        ix, iz = inner_pts[i]
        hw = half_widths[i]
        dx, dz = ix - ox, iz - oz
        chord = math.hypot(dx, dz)
        bf = min(0.14, 0.042 / max(chord, 0.12))
        o1x, o1z = ox + dx * bf, oz + dz * bf
        i1x, i1z = ix - dx * bf, iz - dz * bf

        if i == 0 or i == n - 1:
            tw = max(0.012, hw)
            ring_2d = [
                (ox, -tw * 0.45, oz),
                (ox, tw * 0.45, oz),
                (o1x, tw * 0.92, o1z),
                (i1x, tw * 0.92, i1z),
                (ix, tw * 0.45, iz),
                (ix, -tw * 0.45, iz),
                (i1x, -tw * 0.92, i1z),
                (o1x, -tw * 0.92, o1z),
            ]
        else:
            w_rim = hw * 0.78
            ring_2d = [
                (ox, -w_rim, oz),
                (ox, w_rim, oz),
                (o1x, hw, o1z),
                (i1x, hw, i1z),
                (ix, w_rim, iz),
                (ix, -w_rim, iz),
                (i1x, -hw, i1z),
                (o1x, -hw, o1z),
            ]
        base = len(verts)
        for px, py, pz in ring_2d:
            verts.append(xform_fn(px, py, pz))
        if i > 0:
            prev = base - ring_n
            for j in range(ring_n):
                jn = (j + 1) % ring_n
                faces.append([prev + j, prev + jn, base + jn, base + j])

    faces.append([0, 7, 6, 5, 4, 3, 2, 1])
    last = (n - 1) * ring_n
    faces.append([last, last + 1, last + 2, last + 3, last + 4, last + 5, last + 6, last + 7])
    return verts, faces


def add_pydata(name, verts, faces):
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(verts, [], faces)
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    return obj


# ---------------------------------------------------------------------------
# 1. MAIN N-S MERIDIAN FLAME-CRESCENT BLADE (Blender X-Z plane; -X=North, +X=South)
#    Sleeker, taller, crisply tapered silhouette verified against Sundial.JPG (2008) & 科大火鸡 (2011):
#    Graceful South crescent prow (+2.68, 3.24) through flat-seated keel (0, 0.0)
#    sweeping out to taut North belly (-2.34, 3.26) and soaring sharp reverse-S tip (-1.74, 8.72).
# ---------------------------------------------------------------------------
meridian_outer = sample_chain([
    ((2.68, 3.24), (2.68, 1.34), (1.48, 0.02), (0.00, 0.00)),
    ((0.00, 0.00), (-1.62, -0.02), (-2.44, 1.26), (-2.26, 3.44)),
    ((-2.26, 3.44), (-2.02, 5.18), (-1.34, 6.66), (-1.32, 7.64)),
    ((-1.32, 7.64), (-1.38, 8.18), (-1.56, 8.54), (-1.74, 8.72)),
], [16, 16, 14, 10])

meridian_inner = sample_chain([
    ((2.68, 3.24), (2.06, 1.96), (1.16, 1.38), (0.28, 1.40)),
    ((0.28, 1.40), (-0.42, 1.48), (-0.84, 2.58), (-1.06, 3.96)),
    ((-1.06, 3.96), (-1.20, 5.28), (-1.00, 6.46), (-1.12, 7.52)),
    ((-1.12, 7.52), (-1.26, 8.10), (-1.50, 8.50), (-1.74, 8.72)),
], [16, 16, 14, 10])

n_m = len(meridian_outer)
meridian_hw = []
for i in range(n_m):
    t = i / (n_m - 1)
    if t < 0.34:
        s = t / 0.34
        hw = 0.015 + 0.205 * math.sin(s * math.pi * 0.5) ** 0.85
    else:
        s = (t - 0.34) / 0.66
        hw = 0.012 + 0.208 * (1.0 - s) ** 1.38
    meridian_hw.append(hw)

v1, f1 = build_architectural_blade(meridian_outer, meridian_inner, meridian_hw, lambda x, y, z: (x, y, z))

# ---------------------------------------------------------------------------
# 2. TRANSVERSE E-W EQUATORIAL DIAL CRESCENT (deep wide crescent wings!)
#    Perpendicular to the 22.34° polar gnomon axis, with wide flat concave inner dial trough
#    for dense hour & sub-hour white markings (Sundial.JPG 2008, 2889127648.jpg 2008).
# ---------------------------------------------------------------------------
lat_rad = math.radians(22.34)
gx, gz = -math.cos(lat_rad), math.sin(lat_rad)
ux, uz = math.sin(lat_rad), math.cos(lat_rad)

cx0, cz0 = 0.38, 3.92
R_in = 1.98
R_out = 3.72
n_eq = 52
ang_max = math.radians(84.0)

eq_outer = []
eq_inner = []
eq_hw = []
for i in range(n_eq + 1):
    s = -1.0 + 2.0 * (i / n_eq)
    a = s * ang_max
    ca, sa = math.cos(a), math.sin(a)
    bell = math.cos(s * math.pi * 0.5)
    r_o = R_in + (R_out - R_in) * (bell ** 0.70)
    r_tip_flare = 0.22 * (abs(s) ** 2.0)
    r_i = R_in + r_tip_flare
    r_o = max(r_i + 0.03, r_o + r_tip_flare * 0.65)
    eq_outer.append((r_o * sa, -r_o * ca))
    eq_inner.append((r_i * sa, -r_i * ca))
    eq_hw.append(0.018 + 0.242 * (bell ** 0.66))

eq_verts = []
eq_faces = []
ring_n = 8
for i in range(n_eq + 1):
    oy, ou = eq_outer[i]
    iy, iu = eq_inner[i]
    hw = eq_hw[i]
    my, mu = 0.5 * (oy + iy), 0.5 * (ou + iu)
    if i == 0 or i == n_eq:
        tw = 0.018
        pts_local = [
            (0.0, oy, ou),
            (tw * 0.55, my, mu),
            (tw, iy, iu),
            (tw * 0.5, iy, iu),
            (0.0, iy, iu),
            (-tw * 0.5, iy, iu),
            (-tw, iy, iu),
            (-tw * 0.55, my, mu),
        ]
    else:
        dy, du = iy - oy, iu - ou
        ky1, ku1 = oy + dy * 0.08, ou + du * 0.08
        ky2, ku2 = oy + dy * 0.62, ou + du * 0.62
        pts_local = [
            (0.0, oy, ou),
            (hw * 0.78, ky1, ku1),
            (hw * 1.00, ky2, ku2),
            (hw * 0.96, iy, iu),
            (0.0, iy, iu),
            (-hw * 0.96, iy, iu),
            (-hw * 1.00, ky2, ku2),
            (-hw * 0.78, ky1, ku1),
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

eq_faces.append([0, 7, 6, 5, 4, 3, 2, 1])
last = n_eq * ring_n
eq_faces.append([last, last + 1, last + 2, last + 3, last + 4, last + 5, last + 6, last + 7])

# Join strictly the two welded crescent steel blades (ZERO protruding red base disc!)
o1 = add_pydata("MeridianFlame", v1, f1)
o2 = add_pydata("EquatorialDial", eq_verts, eq_faces)

bpy.ops.object.select_all(action="DESELECT")
for o in (o1, o2):
    o.select_set(True)
bpy.context.view_layer.objects.active = o1
bpy.ops.object.join()

obj = bpy.context.active_object
bpy.ops.object.mode_set(mode="EDIT")
bpy.ops.mesh.select_all(action="SELECT")
bpy.ops.mesh.normals_make_consistent(inside=False)
bpy.ops.object.mode_set(mode="OBJECT")

es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
es.split_angle = math.radians(28.0)
bpy.ops.object.modifier_apply(modifier=es.name)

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
    stable=True,
)
