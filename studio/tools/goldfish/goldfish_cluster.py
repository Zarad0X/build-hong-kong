"""blender -b --factory-startup --python-exit-code 1 -P studio/tools/goldfish/goldfish_cluster.py -- src/landmarks/goldfish/close/goldfish-cluster.js
Sculpted organic cluster of varied goldfish silhouettes with clean 5-column UVs matching gfBagCluster!
Each of the 5 bags holds uniquely posed, curved, variously sized goldfish (including twin-fish bags
and varied yaw/pitch/tail-sway) with per-column UVs so ONE canvas texture paints 5 genuinely distinct
breeds/colors (calico, orange-white, golden fantail, red-cap ryukin, silver-black shubunkin) per row!
"""
from math import cos, sin, pi
from pathlib import Path
import sys
import bpy
import bmesh

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from export_mesh import write_mesh

# 7 organic varied fish inside the 5 bag water bellies (bags 1 & 3 hold pairs of smaller lively fish!):
# (u, y, d, yaw_rad, pitch_rad, scale, bend, b_idx)
fish_specs = [
    (-0.220, -0.168, 0.062,  0.32,  0.18, 0.96,  1.0, 0),  # bag 0: plump curved oranda angled up-right
    (-0.126, -0.158, 0.074,  2.72, -0.14, 0.68, -0.8, 1),  # bag 1a: smaller top fish facing left-down
    (-0.098, -0.194, 0.080,  0.22,  0.12, 0.66,  0.9, 1),  # bag 1b: smaller bottom fish facing right
    ( 0.002, -0.174, 0.066, -0.44, -0.10, 1.06, -1.1, 2),  # bag 2: generous flowing fantail turning diagonally
    ( 0.098, -0.162, 0.080,  3.36,  0.20, 0.66,  0.8, 3),  # bag 3a: smaller upper fish swimming left-up
    ( 0.128, -0.196, 0.075, -0.28, -0.16, 0.64, -0.9, 3),  # bag 3b: smaller lower companion fish
    ( 0.220, -0.172, 0.064,  2.88,  0.15, 0.94,  1.0, 4),  # bag 4: sleek curved goldfish swimming left-up
]

# Smooth organic fish body + flowing forked tail (6 loft stations, 6 radial segs -> crisp organic curves & lean tris!)
body_stations = [
    ( 0.036, 0.004, 0.006,  0.001, 0.94),  # rounded snout
    ( 0.018, 0.015, 0.020,  0.002, 0.72),  # plump head/gills
    (-0.002, 0.017, 0.022,  0.001, 0.50),  # full rounded belly
    (-0.020, 0.008, 0.012,  0.000, 0.30),  # slender peduncle
    (-0.034, 0.009, 0.021,  0.001, 0.16),  # flaring fantail fan
    (-0.048, 0.013, 0.029, -0.001, 0.04),  # flowing double fantail tip
]

segs = 6
bpy.ops.wm.read_factory_settings(use_empty=True)
bm = bmesh.new()
uv_layer = bm.loops.layers.uv.new("UVMap")

for u0, y0, d0, yaw, pitch, sc, bend, b_idx in fish_specs:
    u_min = b_idx / 5.0 + 0.010
    u_span = 1.0 / 5.0 - 0.020
    cy, sy = cos(yaw), sin(yaw)
    cp, sp = cos(pitch), sin(pitch)

    def xform(lx, ly, lz):
        px = lx * cp - ly * sp
        py = lx * sp + ly * cp
        pz = lz
        rx = px * cy + pz * sy
        rz = -px * sy + pz * cy
        # Blender coords: (X=u, Y=-d, Z=y) -> Three.js (u, y, d)
        return (u0 + rx * sc, -(d0 + rz * sc), y0 + py * sc)

    ring_verts = []
    ring_uvs = []
    for s, hw, hh, yo, u_along in body_stations:
        sway = 0.007 * bend * sin((s + 0.01) * 58.0)
        r_v = []
        r_u = []
        for i in range(segs):
            a = 2.0 * pi * i / segs
            ca, sa = cos(a), sin(a)
            # Flatter translucent ribbon-like tail at rear
            tail_flat = 0.55 if s < -0.025 else 1.0
            ly = yo + hh * sa
            lz = sway + hw * ca * tail_flat
            r_v.append(bm.verts.new(xform(s, ly, lz)))
            uu = u_min + u_span * u_along
            vv = 0.50 + 0.44 * sa
            r_u.append((uu, vv))
        ring_verts.append(r_v)
        ring_uvs.append(r_u)

    for ri in range(len(ring_verts) - 1):
        a_v, b_v = ring_verts[ri], ring_verts[ri + 1]
        a_u, b_u = ring_uvs[ri], ring_uvs[ri + 1]
        for i in range(segs):
            j = (i + 1) % segs
            f = bm.faces.new((a_v[i], a_v[j], b_v[j], b_v[i]))
            for loop, uv in zip(f.loops, (a_u[i], a_u[j], b_u[j], b_u[i])):
                loop[uv_layer].uv = uv

    f_head = bm.faces.new(tuple(ring_verts[0][::-1]))
    for loop, uv in zip(f_head.loops, ring_uvs[0][::-1]):
        loop[uv_layer].uv = uv
    f_tail = bm.faces.new(tuple(ring_verts[-1]))
    for loop, uv in zip(f_tail.loops, ring_uvs[-1]):
        loop[uv_layer].uv = uv

    # Flowing curved dorsal fin crest
    d_pts = [
        (0.014, 0.019, 0.0, 0.70, 0.88),
        (0.000, 0.033, 0.002 * bend, 0.50, 0.98),
        (-0.017, 0.022, -0.002 * bend, 0.30, 0.88),
        (-0.016, 0.010, 0.0, 0.32, 0.65),
    ]
    v_fl = [bm.verts.new(xform(x, y, z - 0.0018)) for x, y, z, _, _ in d_pts]
    v_fr = [bm.verts.new(xform(x, y, z + 0.0018)) for x, y, z, _, _ in d_pts]
    uv_f = [(u_min + u_span * ua, vv) for _, _, _, ua, vv in d_pts]
    f1 = bm.faces.new(tuple(v_fl))
    for loop, uv in zip(f1.loops, uv_f):
        loop[uv_layer].uv = uv
    f2 = bm.faces.new(tuple(v_fr[::-1]))
    for loop, uv in zip(f2.loops, uv_f[::-1]):
        loop[uv_layer].uv = uv

bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))
mesh = bpy.data.meshes.new("GoldfishSilhouetteCluster")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("GoldfishSilhouetteCluster", mesh)
bpy.context.collection.objects.link(obj)
for p in mesh.polygons:
    p.use_smooth = True
es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
es.use_edge_angle = True
es.split_angle = 1.45

deps = bpy.context.evaluated_depsgraph_get()
eval_obj = obj.evaluated_get(deps)
out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    eval_obj.data,
    "gfFishCluster",
    out_path,
    "Goldfish Market Tung Choi St. Generated from studio/tools/goldfish/goldfish_cluster.py",
    uv=True,
    stable=True,
)
