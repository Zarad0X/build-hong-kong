"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/central-library/globe_fountain.py -- src/landmarks/central-library/close/globe-fountain.js
Iconic wide circular polished brown-granite Kugel Globe Fountain basin, broad bullnose coping ring,
recessed overflow channel, lower granite drum, and perimeter fountain nozzle manifolds on the 1/F front
forecourt plaza of Hong Kong Central Library.
Verified against File:Hong_Kong_Central_Library_13-04-2023.jpg, File:Hong_Kong_Central_Library2.jpg,
and File:HK_CWB_銅鑼灣_Causeway_Bay_高士威道_Road_香港中央圖書館_HKCL_front_terrace_fountain_ball_n_flagpoles_September_2025_N13P_01.jpg.
Local coords (Three.js metres): origin (0,0,0) at center of fountain base on 1/F plaza deck (world x=-1.8, y=4.94, z=28.2).
Note: NO thick brown cap above the white marble drum — the glossy black globe rests directly in a shallow concealed socket at the top of the warm-beige marble drum!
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


# 1. Wide low stepped granite outer plinth & broad glossy brown-granite bullnose rim (06.jpg, 07.jpg, f1.jpg!)
# Outer low step R=4.22 m (h=0.44 m), recessed water overflow gutter R=3.90..4.00 m,
# broad rounded glossy bullnose coping wall R_out=3.90 m -> R_in=3.26 m (top y=0.96 m),
# deep dark basin floor y=0.58 m rising to lower speckled brown-granite pedestal drum (R=1.34 m, y=0.58..1.28 m)
bullnose = [
    (4.22, 0.00),
    (4.22, 0.42),
    (4.18, 0.46),
    (3.98, 0.46),
    (3.96, 0.30),
    (3.88, 0.30),
    (3.90, 0.52),
]
for s in range(9):
    ang = -0.35 * pi + (1.35 * pi) * (s / 8.0)
    rr = 3.58 + 0.32 * cos(ang)
    yy = 0.72 + 0.24 * sin(ang)
    bullnose.append((rr, yy))
bullnose.extend([
    (3.26, 0.56),
    (1.36, 0.56),
    # Lower speckled brown-granite drum beneath the low warm-beige marble inscribed cylinder (y=1.28..1.98 m)
    (1.36, 1.24),
    (1.32, 1.28),
    (0.80, 1.28),
])
add_lathe(bullnose, segs=48, cap_bot=False, cap_top=True)

# Solid bottom base cap at y=0
add_lathe([(4.22, 0.00), (0.01, 0.00)], segs=48)

# 2. Concentric perimeter brass/dark-metal nozzle pipes rising from pool bed (R=2.25 m x 20, R=1.68 m x 12)
for ring_r, count in ((2.25, 20), (1.68, 12)):
    for i in range(count):
        a = 2.0 * pi * i / count + (0.14 if ring_r < 2.0 else 0.0)
        nx, ny_bl = ring_r * cos(a), -ring_r * sin(a)
        r_pipe = 0.028
        nsegs = 6
        r_bot, r_top = [], []
        for s in range(nsegs):
            sa = 2.0 * pi * s / nsegs
            r_bot.append(bm.verts.new((nx + r_pipe * cos(sa), ny_bl + r_pipe * sin(sa), 0.54)))
            r_top.append(bm.verts.new((nx + r_pipe * 0.75 * cos(sa), ny_bl + r_pipe * 0.75 * sin(sa), 1.00)))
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
