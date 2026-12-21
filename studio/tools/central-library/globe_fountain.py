"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/central-library/globe_fountain.py -- src/landmarks/central-library/close/globe-fountain.js
Iconic tiered circular polished brown-granite Kugel Globe Fountain basin, bullnose coping ring,
inner stepped pedestal, hydro-bearing cup, and perimeter fountain nozzle manifolds on the 1/F front
forecourt plaza of Hong Kong Central Library.
Verified against File:Hong_Kong_Central_Library_13-04-2023.jpg, File:Hong_Kong_Central_Library2.jpg, and File:HK_CWB_Causeway_Road_HKCL_front_terrace_fountain_ball_n_flagpoles_September_2025_N13P_01.jpg.
Local coords (Three.js metres): origin (0,0,0) at center of fountain base on 1/F plaza deck (world x=-1.8, y=5.2, z=28.2).
"""
import sys

sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy
import bmesh

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)

bm = bmesh.new()


def add_lathe(profile_ry, segs=48, cap_bot=False, cap_top=False):
    """Revolve closed or open profile [(r, y_three), ...] around vertical Z_blender axis."""
    rings = []
    for r, y_th in profile_ry:
        ring = []
        for i in range(segs):
            a = 2.0 * pi * i / segs
            ring.append(bm.verts.new((r * cos(a), -r * sin(a), y_th)))
        rings.append(ring)
    for k in range(len(rings) - 1):
        r0, r1 = rings[k], rings[k + 1]
        for i in range(segs):
            j = (i + 1) % segs
            bm.faces.new([r0[i], r0[j], r1[j], r1[i]])
    if cap_bot:
        bm.faces.new(list(reversed(rings[0])))
    if cap_top:
        bm.faces.new(rings[-1])


# 1. Outer stepped granite plinth & rounded bullnose fountain rim (profile from outer base -> bullnose -> inner pool floor)
# Matches 04.jpg & 02.jpg: lower stepped outer curb R=3.55 m (h=0.45 m), recessed dark water overflow channel,
# then rising glossy brown-granite bullnose rim (R=3.26 m, h=1.02 m) sloping smoothly into inner basin (R=2.66 m, floor y=0.68 m)
bullnose = []
# Start at outer ground base
bullnose.append((3.56, 0.00))
bullnose.append((3.56, 0.44))
bullnose.append((3.52, 0.48))
bullnose.append((3.34, 0.48))
# Recessed overflow gutter slot
bullnose.append((3.32, 0.34))
bullnose.append((3.24, 0.34))
# Rising outer curve of glossy bullnose coping wall (center of bullnose curve at r=2.96, y=0.76, rad=0.28)
bullnose.append((3.25, 0.56))
for s in range(9):
    ang = -0.35 * pi + (1.35 * pi) * (s / 8.0)  # wraps smoothly from outer wall over rounded top to inner lip
    rr = 2.96 + 0.29 * cos(ang)
    yy = 0.78 + 0.27 * sin(ang)
    bullnose.append((rr, yy))
# Inner vertical pool wall down to pool bed & inward to central pedestal base
bullnose.append((2.64, 0.66))
bullnose.append((1.42, 0.66))
# Lower dark granite octagonal/cylindrical pedestal base (below the white inscribed drum y=1.35..2.02 m)
bullnose.append((1.42, 1.28))
bullnose.append((1.35, 1.36))
bullnose.append((0.92, 1.36))
add_lathe(bullnose, segs=48, cap_bot=False, cap_top=True)

# Solid bottom base cap at y=0 so nothing leaks from below
add_lathe([(3.56, 0.00), (0.01, 0.00)], segs=48)

# 2. Upper concave hydro-bearing granite cradle cup (sits on top of the white inscribed drum at y=2.02..2.28 m)
cup_profile = [
    (1.18, 2.00),
    (1.22, 2.08),
    (1.14, 2.20),
    (1.02, 2.26),
    (0.88, 2.18),
    (0.65, 2.06),
]
add_lathe(cup_profile, segs=36, cap_bot=True, cap_top=True)

# 3. Concentric perimeter fountain nozzle jets manifold ring (20 vertical pipe nozzles around r=1.82 m & 12 inner at r=1.50 m)
for ring_r, count in ((1.88, 18), (1.54, 10)):
    for i in range(count):
        a = 2.0 * pi * i / count + (0.15 if ring_r < 1.7 else 0.0)
        nx, ny_bl = ring_r * cos(a), -ring_r * sin(a)
        r_pipe = 0.032
        nsegs = 6
        r_bot, r_top = [], []
        for s in range(nsegs):
            sa = 2.0 * pi * s / nsegs
            r_bot.append(bm.verts.new((nx + r_pipe * cos(sa), ny_bl + r_pipe * sin(sa), 0.64)))
            r_top.append(bm.verts.new((nx + r_pipe * 0.72 * cos(sa), ny_bl + r_pipe * 0.72 * sin(sa), 1.06)))
        for s in range(nsegs):
            s2 = (s + 1) % nsegs
            bm.faces.new([r_bot[s], r_bot[s2], r_top[s2], r_top[s]])
        bm.faces.new(r_top)

bmesh.ops.remove_doubles(bm, verts=list(bm.verts), dist=1e-4)
bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))

mesh = bpy.data.meshes.new("CLGlobeFountain")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("CLGlobeFountain", mesh)
bpy.context.collection.objects.link(obj)
es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
es.use_edge_angle = True
es.split_angle = 0.52

deps = bpy.context.evaluated_depsgraph_get()
eval_obj = obj.evaluated_get(deps)
out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    eval_obj.data,
    "clGlobeFountain",
    out_path,
    "Hong Kong Central Library front plaza circular granite globe fountain basin. Generated from studio/tools/central-library/globe_fountain.py",
)
