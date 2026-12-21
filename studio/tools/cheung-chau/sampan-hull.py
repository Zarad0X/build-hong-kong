"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/cheung-chau/sampan-hull.py -- src/landmarks/cheung-chau/close/sampan-hull.js
Loft a traditional Cheung Chau Typhoon Shelter wooden/fibreglass fishing sampan hull with upturned sheer, gunwale strake and thwarts.
Local metres: X beam (-0.95..+0.95), Y length (-2.80 bow -> +2.80 stern; Three.js +Z bow), Z up from waterline (0.0).
"""
import sys
sys.dont_write_bytecode = True
import math
from pathlib import Path
import bpy
import bmesh
from mathutils import Vector

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)

bm = bmesh.new()

# Cross-section stations from pointed bow (t=0, y=-2.80) to transom stern (t=1, y=+2.80)
# Each station: (y, half_beam, keel_z, sheer_z, bilge_fullness)
STATIONS = [
    (-2.80, 0.04, 0.08, 0.80, 0.30),
    (-2.45, 0.30, -0.14, 0.72, 0.55),
    (-1.95, 0.60, -0.24, 0.63, 0.72),
    (-1.30, 0.80, -0.28, 0.56, 0.82),
    (-0.55, 0.90, -0.30, 0.52, 0.88),
    ( 0.25, 0.92, -0.30, 0.51, 0.88),
    ( 1.05, 0.88, -0.28, 0.53, 0.86),
    ( 1.80, 0.80, -0.24, 0.56, 0.82),
    ( 2.38, 0.70, -0.18, 0.60, 0.78),
    ( 2.80, 0.62, -0.12, 0.64, 0.76),
]

WALL = 0.065
OUT_U = 9  # points from port sheer -> keel -> starboard sheer


def station_profile(y, hb, kz, sz, full, inset=0.0):
    pts = []
    hb_i = max(0.015, hb - inset)
    kz_i = kz + inset * 1.15
    sz_i = sz - (0.015 if inset > 0 else 0.0)
    for k in range(OUT_U):
        s = -1.0 + 2.0 * k / (OUT_U - 1)  # -1 = port sheer, 0 = keel, +1 = starboard sheer
        a = abs(s)
        # Flared Cantonese sampan side profile: rounded bilge, gentle outward flare at gunwale
        x = s * hb_i * (a ** (1.0 - 0.38 * full))
        z = kz_i + (sz_i - kz_i) * (a ** (1.55 + 0.55 * full))
        pts.append(Vector((x, y, z)))
    return pts


outer_rings = []
inner_rings = []
for y, hb, kz, sz, full in STATIONS:
    outer_rings.append([bm.verts.new(p) for p in station_profile(y, hb, kz, sz, full, 0.0)])
    inner_rings.append([bm.verts.new(p) for p in station_profile(y, hb, kz, sz, full, WALL)])

n_st = len(STATIONS)
# Outer planking & inner cockpit shell
for i in range(n_st - 1):
    for k in range(OUT_U - 1):
        bm.faces.new((outer_rings[i][k], outer_rings[i + 1][k], outer_rings[i + 1][k + 1], outer_rings[i][k + 1]))
        bm.faces.new((inner_rings[i][k], inner_rings[i][k + 1], inner_rings[i + 1][k + 1], inner_rings[i + 1][k]))
    # Top gunwale rail connecting outer sheer to inner sheer on port (k=0) and starboard (k=OUT_U-1)
    bm.faces.new((outer_rings[i][0], inner_rings[i][0], inner_rings[i + 1][0], outer_rings[i + 1][0]))
    bm.faces.new((inner_rings[i][-1], outer_rings[i][-1], outer_rings[i + 1][-1], inner_rings[i + 1][-1]))

# Close bow stem cap (station 0) and flat transom stern wall (station -1)
for k in range(OUT_U - 1):
    bm.faces.new((outer_rings[0][k], outer_rings[0][k + 1], inner_rings[0][k + 1], inner_rings[0][k]))
    bm.faces.new((outer_rings[-1][k], inner_rings[-1][k], inner_rings[-1][k + 1], outer_rings[-1][k + 1]))

# Foredeck bow triangle & stern bench + midship rowing thwart (classic Cheung Chau sampan interior)
def add_plank(y0, y1, half_w0, half_w1, z_top, thick=0.045):
    v = [
        bm.verts.new((-half_w0, y0, z_top)), bm.verts.new((half_w0, y0, z_top)),
        bm.verts.new((half_w1, y1, z_top)), bm.verts.new((-half_w1, y1, z_top)),
        bm.verts.new((-half_w0, y0, z_top - thick)), bm.verts.new((half_w0, y0, z_top - thick)),
        bm.verts.new((half_w1, y1, z_top - thick)), bm.verts.new((-half_w1, y1, z_top - thick)),
    ]
    bm.faces.new((v[0], v[1], v[2], v[3]))
    bm.faces.new((v[7], v[6], v[5], v[4]))
    for a, b in [(0, 1), (1, 2), (2, 3), (3, 0)]:
        bm.faces.new((v[a], v[a + 4], v[b + 4], v[b]))


add_plank(-2.55, -1.75, 0.14, 0.56, 0.58, 0.05)   # bow breast-hook foredeck
add_plank(-0.78, -0.46, 0.78, 0.80, 0.34, 0.045)  # forward thwart bench
add_plank( 0.52,  0.86, 0.78, 0.75, 0.34, 0.045)  # aft thwart bench
add_plank( 2.18,  2.72, 0.62, 0.56, 0.44, 0.05)   # stern engine/helm bench

# Raised exterior rubbing strake fender rail along both sheerlines
for side_idx in (0, OUT_U - 1):
    s = -1.0 if side_idx == 0 else 1.0
    rings = []
    for y, hb, kz, sz, full in STATIONS:
        cx = s * (hb + 0.028)
        cz = sz - 0.055
        r_pts = [
            bm.verts.new((cx - s * 0.032, y, cz - 0.038)),
            bm.verts.new((cx + s * 0.025, y, cz - 0.028)),
            bm.verts.new((cx + s * 0.025, y, cz + 0.028)),
            bm.verts.new((cx - s * 0.032, y, cz + 0.038)),
        ]
        rings.append(r_pts)
    for i in range(n_st - 1):
        for j in range(4):
            jn = (j + 1) % 4
            bm.faces.new((rings[i][j], rings[i][jn], rings[i + 1][jn], rings[i + 1][j]))
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])

mesh = bpy.data.meshes.new("SampanHull")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("SampanHull", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

bpy.ops.object.mode_set(mode="EDIT")
bpy.ops.mesh.select_all(action="SELECT")
bpy.ops.mesh.normals_make_consistent(inside=False)
bpy.ops.object.mode_set(mode="OBJECT")

write_mesh(
    obj.data,
    "makeSampanHull",
    sys.argv[sys.argv.index("--") + 1],
    "Traditional Cheung Chau Typhoon Shelter fishing sampan lofted hull and thwarts. Blender 5.2 LTS, 0.1 mm units.",
)
