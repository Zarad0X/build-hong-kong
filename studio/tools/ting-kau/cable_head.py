"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ting-kau/cable_head.py -- src/landmarks/ting-kau/close/cable-head.js
Signature golden-yellow steel upper cable-anchorage fairing housings flanking ONLY the four corner/longitudinal
stay-cable exit planes of all three Ting Kau Bridge monoleg towers (Z = -27.5 m to -1.0 m below crown cap).
Crucially leaves the central weathered grey concrete pylon spine EXPOSED right up to the crown cap on BOTH
the wide transverse elevation faces (+/-Y in Blender, +/-Z in Three.js — ref 14.jpg, 07.jpg, 08.jpg, 11.jpg)
AND the narrow longitudinal axial faces (+/-X — ref 12.jpg, 02.jpg, 03.jpg)!
Metres, Blender X along bridge, Y transverse (-Z in Three.js), Z up (+Y in Three.js).
"""
import sys
sys.dont_write_bytecode = True
import bpy
import bmesh
import math
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)


def add_box(bm, cx, cy, cz, sx, sy, sz):
    hx, hy, hz = sx * 0.5, sy * 0.5, sz * 0.5
    vs = [
        bm.verts.new((cx - hx, cy - hy, cz - hz)),
        bm.verts.new((cx + hx, cy - hy, cz - hz)),
        bm.verts.new((cx + hx, cy + hy, cz - hz)),
        bm.verts.new((cx - hx, cy + hy, cz - hz)),
        bm.verts.new((cx - hx, cy - hy, cz + hz)),
        bm.verts.new((cx + hx, cy - hy, cz + hz)),
        bm.verts.new((cx + hx, cy + hy, cz + hz)),
        bm.verts.new((cx - hx, cy + hy, cz + hz)),
    ]
    for f in [(0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (2, 3, 7, 6), (1, 2, 6, 5), (3, 0, 4, 7)]:
        bm.faces.new([vs[i] for i in f])


def add_prism(bm, ring0, ring1, cap0=True, cap1=True):
    v0 = [bm.verts.new(p) for p in ring0]
    v1 = [bm.verts.new(p) for p in ring1]
    n = len(v0)
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new((v0[i], v0[j], v1[j], v1[i]))
    if cap0:
        bm.faces.new(list(reversed(v0)))
    if cap1:
        bm.faces.new(v1)


bm = bmesh.new()

# Concrete core in main tower tapers from (hx=4.20, hy=2.48) at Z=-32.5 m to (hx=3.60, hy=2.38) at Z=-1.0 m.
# Mount 4 crisp golden-yellow corner/flank steel anchor box cheeks (sx in {-1,+1}, sy in {-1,+1}):
# - Exposed central concrete spine along wide +/-Y face: |x| < 1.95 -> 1.65 m (~3.3-3.9 m wide grey spine!)
# - Exposed central concrete spine along axial +/-X face: |y| < 1.18 -> 1.12 m (~2.25 m wide grey spine!)
# - Yellow steel anchor boxes sit crisply on +/-X cable-exit flanks & wrap neatly around each corner!
z_bot = -27.2
z_top = -1.1
n_tiers = 16


def corner_ring(sx, sy, z, tip=False):
    u = max(0.0, min(1.0, (z - z_bot) / (z_top - z_bot)))
    # Inner edges tuck cleanly inside concrete core chamfer while leaving broad central grey spine clear!
    x_inner = 2.02 + (1.68 - 2.02) * u
    x_outer = (3.85 if tip else (4.42 + (3.88 - 4.42) * u))
    x_chamf = x_outer - 0.34
    y_inner = 1.24 + (1.16 - 1.24) * u
    y_outer = (2.35 if tip else (2.78 + (2.64 - 2.78) * u))
    y_chamf = y_outer - 0.28
    pts = [
        (sx * x_inner, sy * y_inner, z),
        (sx * x_outer, sy * y_inner, z),
        (sx * x_outer, sy * y_chamf, z),
        (sx * x_chamf, sy * y_outer, z),
        (sx * x_inner, sy * y_outer, z),
    ]
    if sx * sy < 0:
        pts.reverse()
    return pts


for sx in (-1.0, 1.0):
    for sy in (-1.0, 1.0):
        # Tapered bottom nose transition (-28.8 -> -27.2 m)
        r_tip = corner_ring(sx, sy, z_bot - 1.5, tip=True)
        r0 = corner_ring(sx, sy, z_bot)
        r1 = corner_ring(sx, sy, z_top)
        add_prism(bm, r_tip, r0, cap0=True, cap1=False)
        add_prism(bm, r0, r1, cap0=False, cap1=True)

        # 16 horizontal louver divider ribs & stay-cable exit sleeve blisters on each corner box!
        for k in range(n_tiers):
            u = (k + 0.5) / n_tiers
            z = z_bot + 0.9 + u * (z_top - z_bot - 1.8)
            x_in = 2.02 + (1.68 - 2.02) * u
            x_out = 4.42 + (3.88 - 4.42) * u
            y_in = 1.24 + (1.16 - 1.24) * u
            y_out = 2.78 + (2.64 - 2.78) * u
            # Horizontal steel divider fin on outer +/-Y cheek & +/-X exit flank
            add_box(bm, sx * (x_in + x_out) * 0.5, sy * (y_out + 0.04), z, (x_out - x_in) * 0.94, 0.16, 0.14)
            # Stay-cable exit blister nozzle on +/-X flank
            add_box(bm, sx * (x_out + 0.14), sy * (y_in + y_out) * 0.5, z, 0.36, (y_out - y_in) * 0.62, 0.44)

        # Top chamfered anchor-saddle hood on each corner (Z = -1.1..-0.35 m)
        add_box(bm, sx * 2.82, sy * 2.05, -0.75, 2.25, 1.38, 0.72)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

mesh = bpy.data.meshes.new("TingKauCableHead")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("TingKauCableHead", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

edge_split = obj.modifiers.new("CrispEdges", "EDGE_SPLIT")
edge_split.split_angle = math.radians(34.0)
edge_split.use_edge_angle = True
bpy.ops.object.modifier_apply(modifier=edge_split.name)

write_mesh(
    obj.data,
    "makeTingKauCableHead",
    sys.argv[sys.argv.index("--") + 1],
    "Ting Kau Bridge sculpted golden-yellow steel flank cable-anchor boxes (exposed concrete core), Blender 5.2.6 LTS, 0.1 mm units.",
    stable=True
)
