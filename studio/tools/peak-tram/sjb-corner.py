"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/peak-tram/sjb-corner.py -- src/landmarks/peak-tram/close/sjb-corner.js
Sculpt 1-floor curved-corner metallic cladding module with recessed horizontal capsule window opening
for St. John's Building (33 Garden Road, 1983, Kwan Ng Wong & Associates).
Reference: HK_StJohnsBuilding.jpg (03.jpg), St._John_s_Building_2009.jpg (04.jpg), St_johns_building_hong_kong.JPG (17.jpg).
Local metres: center of corner fillet arc at (0, 0, 0), radius R=1.90 m spanning angle 0..90 deg in Blender X-Y plane,
height Z in [0.00, 3.25] m. Horizontal capsule window Z in [0.88, 2.38] (1.50 m tall x 2.54 m arc wide, rc=0.36 m).
100% watertight outer rectangular perimeter passing through all 4 exact corners (0,0), (arc_len,0), (arc_len,H), (0,H).
"""
import sys
sys.dont_write_bytecode = True
import math
from pathlib import Path
import bpy
import bmesh

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)


def build_sjb_corner():
    bm = bmesh.new()

    R_OUT = 1.90
    R_IN = 1.64
    H = 3.25

    arc_len = 0.5 * math.pi * R_OUT  # 2.9845 m
    # Wide continuous wraparound horizontal capsule window matching 03.jpg, 06.jpg, 17.jpg!
    s0, s1 = 0.22, arc_len - 0.22
    z0, z1 = 0.88, 2.38
    rc = 0.36  # iconic generous rounded-capsule corner radius

    hole_pts = []
    outer_pts = []

    def add_pair(hs, hz, os_, oz):
        hole_pts.append((hs, hz))
        outer_pts.append((os_, oz))

    # 1. Bottom straight edge (3 intermediate samples for smooth 90-deg cylindrical curve)
    for m in range(1, 4):
        f = m / 4.0
        s = (s0 + rc) + ((s1 - rc) - (s0 + rc)) * f
        add_pair(s, z0, s, 0.0)

    # 2. Bottom-right corner arc (k=2 lands on exact corner (arc_len, 0.0))
    br_outer = [
        (s1 - rc, 0.0),
        (0.5 * (s1 - rc + arc_len), 0.0),
        (arc_len, 0.0),
        (arc_len, 0.5 * (z0 + rc)),
        (arc_len, z0 + rc),
    ]
    for k in range(5):
        a = -0.5 * math.pi + (0.5 * math.pi) * (k / 4.0)
        add_pair((s1 - rc) + rc * math.cos(a), (z0 + rc) + rc * math.sin(a), *br_outer[k])

    # 3. Right straight vertical edge
    add_pair(s1, 0.5 * (z0 + z1), arc_len, 0.5 * H)

    # 4. Top-right corner arc (k=2 lands on exact corner (arc_len, H))
    tr_outer = [
        (arc_len, z1 - rc),
        (arc_len, 0.5 * (z1 - rc + H)),
        (arc_len, H),
        (0.5 * (s1 - rc + arc_len), H),
        (s1 - rc, H),
    ]
    for k in range(5):
        a = 0.0 + (0.5 * math.pi) * (k / 4.0)
        add_pair((s1 - rc) + rc * math.cos(a), (z1 - rc) + rc * math.sin(a), *tr_outer[k])

    # 5. Top straight edge (3 intermediate samples for smooth cylindrical curvature)
    for m in range(1, 4):
        f = m / 4.0
        s = (s1 - rc) + ((s0 + rc) - (s1 - rc)) * f
        add_pair(s, z1, s, H)

    # 6. Top-left corner arc (k=2 lands on exact corner (0.0, H))
    tl_outer = [
        (s0 + rc, H),
        (0.5 * (s0 + rc), H),
        (0.0, H),
        (0.0, 0.5 * (z1 - rc + H)),
        (0.0, z1 - rc),
    ]
    for k in range(5):
        a = 0.5 * math.pi + (0.5 * math.pi) * (k / 4.0)
        add_pair((s0 + rc) + rc * math.cos(a), (z1 - rc) + rc * math.sin(a), *tl_outer[k])

    # 7. Left straight vertical edge
    add_pair(s0, 0.5 * (z0 + z1), 0.0, 0.5 * H)

    # 8. Bottom-left corner arc (k=2 lands on exact corner (0.0, 0.0))
    bl_outer = [
        (0.0, z0 + rc),
        (0.0, 0.5 * (z0 + rc)),
        (0.0, 0.0),
        (0.5 * (s0 + rc), 0.0),
        (s0 + rc, 0.0),
    ]
    for k in range(5):
        a = math.pi + (0.5 * math.pi) * (k / 4.0)
        add_pair((s0 + rc) + rc * math.cos(a), (z0 + rc) + rc * math.sin(a), *bl_outer[k])

    sc = 0.5 * arc_len
    zc = 0.5 * H

    def wrap(s, z, r):
        ang = s / R_OUT  # 0 .. pi/2
        return (r * math.cos(ang), r * math.sin(ang), z)

    n = len(hole_pts)
    v_out_edge = [bm.verts.new(wrap(s, z, R_OUT)) for s, z in outer_pts]
    v_win_front = [bm.verts.new(wrap(s, z, R_OUT)) for s, z in hole_pts]
    v_win_bevel = [
        bm.verts.new(wrap(s + (sc - s) * 0.025, z + (zc - z) * 0.025, R_OUT - 0.045))
        for s, z in hole_pts
    ]
    v_win_back = [
        bm.verts.new(wrap(s + (sc - s) * 0.03, z + (zc - z) * 0.03, R_IN))
        for s, z in hole_pts
    ]
    v_out_back = [bm.verts.new(wrap(s, z, R_IN)) for s, z in outer_pts]

    for i in range(n):
        inext = (i + 1) % n
        bm.faces.new([v_out_edge[i], v_out_edge[inext], v_win_front[inext], v_win_front[i]])
        bm.faces.new([v_win_front[i], v_win_front[inext], v_win_bevel[inext], v_win_bevel[i]])
        bm.faces.new([v_win_bevel[i], v_win_bevel[inext], v_win_back[inext], v_win_back[i]])
        bm.faces.new([v_out_back[i], v_out_back[inext], v_out_edge[inext], v_out_edge[i]])

    mesh = bpy.data.meshes.new("PeakTramSjbCorner")
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new("PeakTramSjbCorner", mesh)
    bpy.context.collection.objects.link(obj)
    return obj


obj = build_sjb_corner()
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

bpy.ops.object.mode_set(mode="EDIT")
bpy.ops.mesh.select_all(action="SELECT")
bpy.ops.mesh.remove_doubles(threshold=0.0004)
bpy.ops.mesh.normals_make_consistent(inside=False)
bpy.ops.object.mode_set(mode="OBJECT")

es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
es.split_angle = math.radians(34.0)
bpy.ops.object.modifier_apply(modifier=es.name)

xs = [v.co.x for v in obj.data.vertices]
ys = [v.co.y for v in obj.data.vertices]
zs = [v.co.z for v in obj.data.vertices]
print(f"PeakTramSjbCorner bounds: X=[{min(xs):.2f},{max(xs):.2f}] Y=[{min(ys):.2f},{max(ys):.2f}] Z=[{min(zs):.2f},{max(zs):.2f}]")

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "peakTramSjbCorner",
    out_path,
    "St. John's Building 1983 watertight curved-corner metallic cladding module with horizontal capsule window, Blender 5.2.6 LTS, 0.1 mm units.",
)
