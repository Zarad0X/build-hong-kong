import sys; sys.dont_write_bytecode = True
import math
from pathlib import Path
import bpy
import bmesh

bpy.ops.wm.read_factory_settings(use_empty=True)
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

# Central white marble peach-shaped / ogival dome of Kowloon Mosque (1984, I.M. Kadri).
# Calibrated from LandsD Z20 orthophoto (~9.6 m outer diameter), 08_east_1.jpg, 09_east_2.jpg,
# and 05_corner_nathan_haiphong.jpg (fuller smooth peach shoulder tapering cleanly to crisp ogival apex, no needle finial).
# Origin (0,0,0) sits on top of the charcoal-grey upper pavilion roof deck (y = 19.38 m in Three.js).

N_SEG = 48
N_GORES = 16  # 16 subtle vertical white marble cladding gore seams visible in oblique aerials

# Profile rings: (radius_m, z_m, gore_depth_m)
profile = [
    # Base plinth & drip bevel
    (5.06, 0.00, 0.000),
    (5.06, 0.20, 0.000),
    (4.90, 0.30, 0.000),
    # Cylindrical marble drum
    (4.78, 0.34, 0.010),
    (4.78, 1.00, 0.010),
    (4.78, 1.85, 0.010),
    (4.78, 2.55, 0.010),
    # Subtle molded drum transition band
    (4.86, 2.64, 0.000),
    (4.86, 2.76, 0.000),
    (4.80, 2.86, 0.008),
]

# Full smooth peach-shaped Mughlai ogival dome from z = 2.86 m to smooth pointed crown at z = 9.24 m
# Matches 08_east_1.jpg & 05_corner_nathan_haiphong.jpg: gentle bulb swell to r = 4.98 m,
# then broad rounded upper dome sweeping seamlessly into a soft pointed peach crown (no protruding needle).
z0, z1 = 2.86, 9.24
steps = 28
for i in range(1, steps + 1):
    t = i / steps
    z = z0 + (z1 - z0) * t
    if t < 0.22:
        u = t / 0.22
        r = 4.80 + 0.18 * math.sin(u * math.pi * 0.5)
    else:
        u = (t - 0.22) / 0.78
        ang = u * math.pi * 0.5
        # Fuller rounded peach-bulb curve meeting at a clean pointed peach apex (~55 deg tangent)
        r_hemi = math.cos(ang)
        r_peach = (1.0 - u) ** 0.66
        r = 4.98 * (0.72 * r_hemi + 0.28 * r_peach)
        if i == steps:
            r = 0.03
    gore = 0.012 * math.sin(min(1.0, (1.0 - t) * 1.35) * math.pi * 0.5)
    profile.append((max(0.02, r), z, gore))

bm = bmesh.new()
rings = []
for r, z, gore in profile:
    ring = []
    for s in range(N_SEG):
        ang = 2.0 * math.pi * s / N_SEG
        dr = -gore if (gore > 0.0 and s % (N_SEG // N_GORES) == 0) else 0.0
        rr = max(0.005, r + dr)
        ring.append(bm.verts.new((rr * math.cos(ang), rr * math.sin(ang), z)))
    rings.append(ring)

for i in range(len(rings) - 1):
    r0, r1 = rings[i], rings[i + 1]
    for s in range(N_SEG):
        s2 = (s + 1) % N_SEG
        bm.faces.new((r0[s], r0[s2], r1[s2], r1[s]))

# Smooth pointed peach crown apex cap (no needle pin!)
apex = bm.verts.new((0.0, 0.0, 9.28))
top_ring = rings[-1]
for s in range(N_SEG):
    s2 = (s + 1) % N_SEG
    bm.faces.new((top_ring[s], top_ring[s2], apex))

base_ctr = bm.verts.new((0.0, 0.0, 0.0))
bot_ring = rings[0]
for s in range(N_SEG):
    s2 = (s + 1) % N_SEG
    bm.faces.new((bot_ring[s2], bot_ring[s], base_ctr))

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

sharp_edges = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0.0) > math.radians(38.0)]
if sharp_edges:
    bmesh.ops.split_edges(bm, edges=sharp_edges)

mesh = bpy.data.meshes.new("KowloonMosqueDome")
bm.to_mesh(mesh)
bm.free()

out_path = sys.argv[sys.argv.index("--") + 1] if "--" in sys.argv else "shots/kowloon-mosque/dome.js"
write_mesh(
    mesh,
    "kowloonMosqueDome",
    out_path,
    "Kowloon Mosque sculpted white marble peach-shaped dome and drum (Blender 5.2.6 LTS).",
)
