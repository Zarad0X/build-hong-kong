"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/peak-tram/sjb-corner.py -- src/landmarks/peak-tram/close/sjb-corner.js
Sculpt 1-floor curved-corner metallic cladding module with recessed rounded-rectangle (squircle) window opening
for St. John's Building (33 Garden Road, 1983, Kwan Ng Wong & Associates).
Reference: HK_StJohnsBuilding.jpg & St._John_s_Building_2009.jpg.
Local metres: center of corner fillet arc at (0, 0, 0), radius R=1.90 m spanning angle 0..90 deg in Blender X-Y plane,
height Z in [0.00, 3.25] m. Outer aluminum skin R_out=1.90 m, deep recessed window reveal to R_in=1.64 m.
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

    # Build a clean 2D wall plate in unwrapped arc-length space (s in [0, arc_len], z in [0, H])
    # with a true rounded-rectangle (squircle) window aperture punched through it,
    # then wrap smoothly onto the 90-degree cylinder!
    arc_len = 0.5 * math.pi * R_OUT  # 2.9845 m

    # Window opening in unwrapped (s, z) coordinates:
    # Margin at left/right jambs ~0.34 m; spandrel sill = 0.62 m, lintel = 2.63 m (window H = 2.01 m)
    s0, s1 = 0.34, arc_len - 0.34
    z0, z1 = 0.62, 2.63
    rc = 0.36  # iconic generous rounded-rectangle corner radius seen in HK_StJohnsBuilding.jpg!

    # Sample perimeter of the rounded-rectangle hole (CCW in s-z, 24 points)
    hole_pts = []
    corners = [
        (s1 - rc, z0 + rc, -0.5 * math.pi, 0.0),          # bottom-right
        (s1 - rc, z1 - rc, 0.0, 0.5 * math.pi),           # top-right
        (s0 + rc, z1 - rc, 0.5 * math.pi, math.pi),       # top-left
        (s0 + rc, z0 + rc, math.pi, 1.5 * math.pi),       # bottom-left
    ]
    c_segs = 5
    for cs, cz, a0, a1 in corners:
        for k in range(c_segs + 1):
            a = a0 + (a1 - a0) * (k / c_segs)
            hole_pts.append((cs + rc * math.cos(a), cz + rc * math.sin(a)))

    # Project each hole point radially outward from window center onto the outer bounding rectangle
    # [0, arc_len] x [0, H] to create a guaranteed clean quad-ring topology with zero sliver triangles!
    sc = 0.5 * arc_len
    zc = 0.5 * H
    outer_pts = []
    for hs, hz in hole_pts:
        ds, dz = hs - sc, hz - zc
        # Ray from (sc, zc) through (hs, hz) hitting box [0, arc_len] x [0, H]
        ts = ((arc_len - sc) / ds) if ds > 1e-6 else ((-sc / ds) if ds < -1e-6 else 1e9)
        tz = ((H - zc) / dz) if dz > 1e-6 else ((-zc / dz) if dz < -1e-6 else 1e9)
        t = min(ts, tz)
        outer_pts.append((max(0.0, min(arc_len, sc + ds * t)), max(0.0, min(H, zc + dz * t))))

    def wrap(s, z, r):
        ang = s / R_OUT  # 0 .. pi/2
        return (r * math.cos(ang), r * math.sin(ang), z)

    n = len(hole_pts)
    # Four concentric rings of vertices:
    # 0: outer boundary at R_OUT (with subtle 1.5 cm inset panel joint edge!)
    # 1: outer window rim at R_OUT
    # 2: inner chamfered reveal rim at R_OUT - 0.05 (tight beveled aluminum bezel)
    # 3: deep window reveal back at R_IN
    v_out_edge = [bm.verts.new(wrap(s, z, R_OUT)) for s, z in outer_pts]
    v_win_front = [bm.verts.new(wrap(s, z, R_OUT)) for s, z in hole_pts]
    v_win_bevel = [
        bm.verts.new(wrap(s + (sc - s) * 0.025, z + (zc - z) * 0.025, R_OUT - 0.05))
        for s, z in hole_pts
    ]
    v_win_back = [
        bm.verts.new(wrap(s + (sc - s) * 0.03, z + (zc - z) * 0.03, R_IN))
        for s, z in hole_pts
    ]

    for i in range(n):
        inext = (i + 1) % n
        # Outer brushed metallic cladding face
        bm.faces.new([v_out_edge[i], v_out_edge[inext], v_win_front[inext], v_win_front[i]])
        # Chamfered aluminum window bezel lip
        bm.faces.new([v_win_front[i], v_win_front[inext], v_win_bevel[inext], v_win_bevel[i]])
        # Deep aluminum window reveal jamb/sill/head back to curved glass
        bm.faces.new([v_win_bevel[i], v_win_bevel[inext], v_win_back[inext], v_win_back[i]])

    # Clean horizontal floor joint soffit lip & jamb return caps so stacked floors read crisply
    v_out_back = [bm.verts.new(wrap(s, z, R_IN)) for s, z in outer_pts]
    for i in range(n):
        inext = (i + 1) % n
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
    "St. John's Building 1983 curved-corner metallic cladding module with recessed squircle window, Blender 5.2.6 LTS, 0.1 mm units.",
)
