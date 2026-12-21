"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ting-kau/cable_head.py -- src/landmarks/ting-kau/close/cable-head.js
Signature bright golden-yellow steel upper cable-anchorage fairing casings wrapping the top ~28 m
of all three Ting Kau Bridge monoleg towers (local Z = -28.0 m to 0.0 m at tower top cap).
Ref: File:Ting Kau Bridge, 2006 (01).jpg, File:HK CityBus 962B ... 08.jpg, File:Ting Kau Bridge (Hong Kong).JPG.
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

# Twin golden-yellow steel composite anchor boxes flanking the concrete pylon head on +/-Y (transverse +/-Z)
# Origin (0,0,0) = exact top of tower cap (e.g. +201.55 / +173.30 / +163.30 mPD).
# Fairing wraps Z = -28.0 m up to Z = -1.2 m, tapering inward to match the concrete pylon taper,
# leaving the central concrete spine visible on +/-X faces (exactly matching ref-approach-08.jpg!).
z_bot = -28.0
z_top = -1.2
n_tiers = 16  # 16 stay-cable anchor tiers!

for sy in (-1.0, 1.0):
    # Main tapered faceted steel side fairing wing on +Y and -Y sides of the tower head
    # Cross-section in XY is a crisp bevelled C-cheek protruding transversely outside the concrete core
    def cheek_ring(z):
        u = (z - z_bot) / (z_top - z_bot)
        # Concrete core at this height tapers from hx=3.55 -> 3.10, hy=1.88 -> 1.72
        hx_in = 3.25 + (2.78 - 3.25) * u
        hx_out = 2.80 + (2.38 - 2.80) * u
        y_in = sy * (1.58 + (1.42 - 1.58) * u)
        y_mid = sy * (2.38 + (2.18 - 2.38) * u)
        y_out = sy * (2.68 + (2.46 - 2.68) * u)
        pts = [
            (-hx_in, y_in, z),
            (hx_in, y_in, z),
            (hx_in, y_mid, z),
            (hx_out, y_out, z),
            (-hx_out, y_out, z),
            (-hx_in, y_mid, z),
        ]
        if sy < 0:
            pts.reverse()
        return pts

    # Tapered bottom soffit transition nose (-29.4 -> -28.0 m)
    r_tip = [
        (-2.55, sy * 1.62, z_bot - 1.4),
        (2.55, sy * 1.62, z_bot - 1.4),
        (2.55, sy * 1.98, z_bot - 1.4),
        (2.20, sy * 2.08, z_bot - 1.4),
        (-2.20, sy * 2.08, z_bot - 1.4),
        (-2.55, sy * 1.98, z_bot - 1.4),
    ]
    if sy < 0:
        r_tip.reverse()

    r0 = cheek_ring(z_bot)
    r1 = cheek_ring(z_top)
    add_prism(bm, r_tip, r0, cap0=True, cap1=False)
    add_prism(bm, r0, r1, cap0=False, cap1=True)

    # 16 horizontal louver/anchor-cell rib fins along each yellow fairing face (clearly visible in ref-approach-10.jpg!)
    for k in range(n_tiers):
        u = (k + 0.5) / n_tiers
        z = z_bot + 1.0 + u * (z_top - z_bot - 2.0)
        hx = 3.12 + (2.64 - 3.12) * u
        y_c = sy * (2.54 + (2.32 - 2.54) * u)
        # Crisp horizontal steel divider fin plate protruding 0.18 m
        add_box(bm, 0.0, y_c + sy * 0.08, z, hx * 1.94, 0.24, 0.16)
        # Left & right stay-cable exit sleeve blisters on +/-X faces of the yellow cheek
        for sx in (-1.0, 1.0):
            add_box(bm, sx * (hx + 0.12), y_c - sy * 0.22, z, 0.42, 0.52, 0.48)

    # Top angled chamfer cap & transverse stabilizing cable saddle housing at Z = -1.2..-0.3 m
    add_box(bm, 0.0, sy * 2.15, -0.78, 4.95, 0.92, 0.86)
    # Corner lifting/maintenance stanchion blocks on top rim
    for sx in (-1.0, 1.0):
        add_box(bm, sx * 2.45, sy * 1.72, -0.15, 0.24, 0.24, 0.55)

# Top perimeter safety cornice bar uniting the two yellow cheeks around the crown cap
for sx in (-1.0, 1.0):
    add_box(bm, sx * 2.78, 0.0, -0.95, 0.26, 3.65, 0.55)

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
    "Ting Kau Bridge sculpted golden-yellow steel upper cable-anchor head fairings, Blender 5.2.6 LTS, 0.1 mm units."
)
