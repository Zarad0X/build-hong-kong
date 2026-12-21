"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/science-park/amphitheatre_truss.py -- src/landmarks/science-park/close/amphitheatre-truss.js

Sculpt the 3D triangular tubular steel space-frame arch truss, central transverse arch rib,
raked forward prow mast, and tension tie-rods of the Hong Kong Science Park Waterfront
Amphitheatre (露天劇場), matched 1:1 with amphitheatre_canopy.py and Hong_Kong_Science_Park_Forum_201504.jpg.
"""
import sys
sys.dont_write_bytecode = True
import bpy
import bmesh
import math
from mathutils import Vector
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)


def canopy_surface(u, v):
    r2 = max(0.0, 1.0 - u * u)
    r_max = math.sqrt(r2)
    x = v * r_max * 13.4
    y = u * 13.5 + 0.6 * (1.0 - v * v) * r2
    center_h = 9.4 + 2.8 * u + 3.6 * (u * u)
    side_drop = (v * v) * r2 * 4.8
    tension_sag = -0.35 * math.sin(math.pi * abs(v)) * r2
    z = center_h - side_drop + tension_sag
    return Vector((x, y, z))


def add_tube(bm, p0, p1, r0, r1=None, segs=6):
    if r1 is None:
        r1 = r0
    d = p1 - p0
    if d.length < 1e-4:
        return
    z_dir = d.normalized()
    ref = Vector((1, 0, 0)) if abs(z_dir.x) < 0.8 else Vector((0, 1, 0))
    x_dir = z_dir.cross(ref).normalized()
    y_dir = z_dir.cross(x_dir).normalized()
    ring0 = [bm.verts.new(p0 + (x_dir * math.cos(a) + y_dir * math.sin(a)) * r0)
             for a in (k * math.tau / segs for k in range(segs))]
    ring1 = [bm.verts.new(p1 + (x_dir * math.cos(a) + y_dir * math.sin(a)) * r1)
             for a in (k * math.tau / segs for k in range(segs))]
    for j in range(segs):
        jn = (j + 1) % segs
        bm.faces.new((ring0[j], ring0[jn], ring1[jn], ring1[j]))
    bm.faces.new(list(reversed(ring0)))
    bm.faces.new(ring1)


def add_space_truss(bm, centerline_pts, normal_offset_fn, width=0.55, depth=0.72, chord_r=0.075, web_r=0.042):
    """Build a 3-chord triangular tubular steel space-frame truss along a 3D curve."""
    n = len(centerline_pts)
    ch_a, ch_b, ch_c = [], [], []
    for i, p in enumerate(centerline_pts):
        if i == 0:
            tang = (centerline_pts[1] - p).normalized()
        elif i == n - 1:
            tang = (p - centerline_pts[i - 1]).normalized()
        else:
            tang = (centerline_pts[i + 1] - centerline_pts[i - 1]).normalized()
        up = normal_offset_fn(p, tang).normalized()
        side = tang.cross(up).normalized()
        # Triangular truss section: 2 outer/upper chords + 1 inner/lower spine chord
        ch_a.append(p + side * (width * 0.5) + up * (depth * 0.35))
        ch_b.append(p - side * (width * 0.5) + up * (depth * 0.35))
        ch_c.append(p - up * (depth * 0.65))

    for i in range(n - 1):
        # 3 longitudinal chords
        add_tube(bm, ch_a[i], ch_a[i + 1], chord_r, segs=6)
        add_tube(bm, ch_b[i], ch_b[i + 1], chord_r, segs=6)
        add_tube(bm, ch_c[i], ch_c[i + 1], chord_r, segs=6)
        # Triangular cross-frame ring + Warren diagonals
        add_tube(bm, ch_a[i], ch_b[i], web_r, segs=5)
        add_tube(bm, ch_b[i], ch_c[i], web_r, segs=5)
        add_tube(bm, ch_c[i], ch_a[i], web_r, segs=5)
        if i % 2 == 0:
            add_tube(bm, ch_a[i], ch_c[i + 1], web_r, segs=5)
            add_tube(bm, ch_b[i], ch_c[i + 1], web_r, segs=5)
        else:
            add_tube(bm, ch_c[i], ch_a[i + 1], web_r, segs=5)
            add_tube(bm, ch_c[i], ch_b[i + 1], web_r, segs=5)
    add_tube(bm, ch_a[-1], ch_b[-1], web_r, segs=5)
    add_tube(bm, ch_b[-1], ch_c[-1], web_r, segs=5)
    add_tube(bm, ch_c[-1], ch_a[-1], web_r, segs=5)


bm = bmesh.new()

# 1. Left & Right sweeping perimeter rim space-frame arches (v = -1 and v = +1, u from -0.96 to +0.98)
for side_v in (-1.0, 1.0):
    rim_pts = [canopy_surface(-0.95 + (k / 24.0) * 1.93, side_v) for k in range(25)]
    add_space_truss(bm, rim_pts, lambda p, t: Vector((0, 0, 1)), width=0.58, depth=0.76, chord_r=0.075, web_r=0.042)

# 2. Central transverse arch rib truss arching directly from left granite pier to right granite pier (u = 0.0)
arch_pts = [canopy_surface(0.0, -1.0 + (k / 18.0) * 2.0) + Vector((0, 0, -0.35)) for k in range(19)]
add_space_truss(bm, arch_pts, lambda p, t: Vector((0, 0, 1)), width=0.48, depth=0.68, chord_r=0.068, web_r=0.038)

# 3. Secondary front rib bow tie truss at u = +0.52 (visible under the translucent membrane in forum_2015.jpg)
front_rib = [canopy_surface(0.52, -0.96 + (k / 12.0) * 1.92) + Vector((0, 0, -0.25)) for k in range(13)]
for i in range(len(front_rib) - 1):
    add_tube(bm, front_rib[i], front_rib[i + 1], 0.06, segs=6)

# 4. Iconic tall forward-raked tapered white steel prow mast + stay cables (left side of forum_2015.jpg!)
prow_pt = canopy_surface(0.985, 0.0)
mast_base = Vector((0.0, 11.6, 0.0))          # Anchored on promenade plaza step forecourt
mast_top = prow_pt + Vector((0.0, 2.2, 2.6))  # Projects gracefully above the soaring front truss nose!
add_tube(bm, mast_base, mast_top, 0.26, 0.10, segs=10)
# Pin-joint saddle struts connecting mast to front prow truss
add_tube(bm, prow_pt + Vector((0, -0.4, -0.3)), mast_base.lerp(mast_top, 0.84), 0.095, segs=6)
# Twin forestay tension tie-down cables from mast tip to forecourt anchors
for sx in (-1.4, 1.4):
    add_tube(bm, mast_top - Vector((0, 0.2, 0.3)), Vector((sx, 15.6, 0.0)), 0.032, segs=5)
# Backstay spine cable from mast tip along ridge to central arch peak
add_tube(bm, mast_top - Vector((0, 0.2, 0.3)), canopy_surface(0.0, 0.0) + Vector((0, 0, 0.2)), 0.035, segs=5)
# Rear tie-down cable from upturned NW tail to ground anchor (keeps rear wing grounded & authentic)
tail_pt = canopy_surface(-0.985, 0.0)
add_tube(bm, tail_pt, Vector((0.0, -14.8, 0.0)), 0.04, segs=5)

# 5. Diagonal steel pin-support legs down into the two side granite pier blocks (v = +-1, u = 0)
for side_v in (-1.0, 1.0):
    pier_top = canopy_surface(0.0, side_v) + Vector((0, 0, -0.4))
    pier_anchor = Vector((side_v * 13.0, 0.0, 2.6))
    add_tube(bm, pier_anchor, pier_top, 0.18, 0.14, segs=8)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

mesh = bpy.data.meshes.new("AmphitheatreTruss")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("AmphitheatreTruss", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "makeScienceParkAmphitheatreTruss",
    out_path,
    "Hong Kong Science Park Waterfront Amphitheatre 3D space-frame steel arch truss and raked prow mast, Blender 5.2, 0.1 mm units.",
)
