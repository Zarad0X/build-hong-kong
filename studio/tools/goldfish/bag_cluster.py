"""blender -b --factory-startup --python-exit-code 1 -P studio/tools/goldfish/bag_cluster.py -- src/landmarks/goldfish/close/bag-cluster.js
Sculpted dense cluster of 5 organically varied, plump rounded-dome water-filled plastic goldfish bags
matching 07.jpg & 13.jpg: tiny tucked tie-knot at top, immediate rounded air-inflated arch dome,
full bulging water belly, and softly pillowed bottom gussets (ZERO sharp hourglass triangles!).
Clean 5-column UVs map varied hand-scrawled blue marker prices, glistening water meniscus lines,
air bubbles, and glossy wet-plastic highlights cleanly onto every pouch.
Local coords: u in [-0.28, +0.28], y in [-0.255, +0.015] hanging from hook bar, d in [0, +0.13] outward (+Z).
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

# 5 plump organically varied rounded-dome pouches tightly shingled across a 0.56 m horizontal rack bay
# (u0, y0, d0, ru, rd, lean_u, lean_d, scale_h, b_idx)
specs = [
    (-0.222,  0.005, 0.056, 0.055, 0.048,  0.025,  0.005, 0.98, 0),
    (-0.112, -0.010, 0.072, 0.058, 0.050, -0.032,  0.022, 1.03, 1),
    ( 0.002,  0.004, 0.058, 0.057, 0.049,  0.018, -0.012, 1.00, 2),
    ( 0.114, -0.008, 0.074, 0.056, 0.050, -0.026,  0.018, 1.04, 3),
    ( 0.222,  0.006, 0.057, 0.055, 0.047,  0.030, -0.010, 0.97, 4),
]

# Smooth 7-ring rounded-dome teardrop/pillow profile matching real 07.jpg & 13.jpg inflated goldfish bags:
# (yr, su, sd, squareness, v_uv) — NO wide ruffled flare above neck, NO sharp pointy spikes at bottom!
profile = [
    ( 0.012, 0.11, 0.09, 0.00, 0.99),   # tiny cinched rubber-band tie knot at hook
    (-0.014, 0.62, 0.56, 0.00, 0.91),   # rounded top shoulder of inflated oxygen dome
    (-0.056, 0.94, 0.88, 0.04, 0.76),   # plump rounded air pillow
    (-0.116, 1.04, 0.98, 0.08, 0.54),   # full water meniscus mid-belly
    (-0.184, 1.07, 0.92, 0.14, 0.28),   # rounded heavy lower water sac
    (-0.232, 0.96, 0.54, 0.18, 0.10),   # softly pillowed tucked bottom gusset
    (-0.248, 0.68, 0.16, 0.14, 0.02),   # softly closed rounded bottom seam
]

segs = 9
bpy.ops.wm.read_factory_settings(use_empty=True)
bm = bmesh.new()
uv_layer = bm.loops.layers.uv.new("UVMap")

for u0, y0, d0, ru, rd, lean_u, lean_d, sh, b_idx in specs:
    u_min = b_idx / 5.0 + 0.006
    u_span = 1.0 / 5.0 - 0.012
    ring_verts = []
    ring_uvs = []
    for yr_raw, su, sd, sq, vv in profile:
        yr = yr_raw * sh
        t = max(0.0, -yr / (0.248 * sh))
        cx = u0 + lean_u * t * 0.16
        # Belly swells gently forward toward viewer (+Z) where water sits
        cz = d0 + lean_d * t * 0.14 + 0.014 * sin(t * pi)
        cy = y0 + yr
        r_v = []
        r_u = []
        for i in range(segs):
            a = 2.0 * pi * i / segs
            ca, sa = cos(a), sin(a)
            # Soft rounded-pillow cross-section (squircle-like fullness at lower water sac, never sharp spikes)
            full = 1.0 + sq * (ca * ca - 0.30)
            px = cx + ru * su * full * ca
            pz = cz + rd * sd * (1.0 - 0.12 * sq * abs(ca)) * sa
            py = cy - (0.005 * abs(ca) if yr_raw < -0.22 else 0.0)
            r_v.append(bm.verts.new((px, -pz, py)))
            uu = u_min + u_span * (0.5 + 0.46 * ca)
            r_u.append((uu, vv))
        ring_verts.append(r_v)
        ring_uvs.append(r_u)

    for ri in range(len(ring_verts) - 1):
        a_v, b_v = ring_verts[ri], ring_verts[ri + 1]
        a_u, b_u = ring_uvs[ri], ring_uvs[ri + 1]
        for i in range(segs):
            j = (i - 1) % segs
            f = bm.faces.new((a_v[j], a_v[i], b_v[i], b_v[j]))
            uvs = (a_u[j], a_u[i], b_u[i], b_u[j])
            for loop, uv in zip(f.loops, uvs):
                loop[uv_layer].uv = uv

    f_top = bm.faces.new(tuple(ring_verts[0][::-1]))
    for loop, uv in zip(f_top.loops, ring_uvs[0][::-1]):
        loop[uv_layer].uv = uv
    f_bot = bm.faces.new(tuple(ring_verts[-1]))
    for loop, uv in zip(f_bot.loops, ring_uvs[-1]):
        loop[uv_layer].uv = uv

bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))
mesh = bpy.data.meshes.new("GoldfishBagCluster")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("GoldfishBagCluster", mesh)
bpy.context.collection.objects.link(obj)
for p in mesh.polygons:
    p.use_smooth = True
es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
es.use_edge_angle = True
es.split_angle = 1.48

deps = bpy.context.evaluated_depsgraph_get()
eval_obj = obj.evaluated_get(deps)
out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    eval_obj.data,
    "gfBagCluster",
    out_path,
    "Goldfish Market Tung Choi St. Generated from studio/tools/goldfish/bag_cluster.py",
    uv=True,
    stable=True,
)
