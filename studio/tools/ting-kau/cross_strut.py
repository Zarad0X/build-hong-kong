"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ting-kau/cross_strut.py -- src/landmarks/ting-kau/close/cross-strut.js
Signature 49-metre white horizontal steel transverse cross-strut wing & sculpted twin-plate outer
spreader wingtip brackets mounted FLUSH beneath the twin decks at all three Ting Kau Bridge towers.
Ref: File:Ting Kau Bridge 3.jpg (16.jpg) — flush soffit seating, bolted web stiffeners, diagonal clevis
gusset plates & pin-joint anchor barrels.
Origin (0,0,0) = centerline of tower right at the underside of the twin deck girders (deck soffit level).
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


def add_loft_y(bm, sections, cap0=True, cap1=True):
    rings = []
    for y, pts in sections:
        rings.append([bm.verts.new((x, y, z)) for (x, z) in pts])
    n = len(rings[0])
    for k in range(len(rings) - 1):
        r0, r1 = rings[k], rings[k + 1]
        for i in range(n):
            j = (i + 1) % n
            bm.faces.new((r0[i], r1[i], r1[j], r0[j]))
    if cap0:
        bm.faces.new(rings[0])
    if cap1:
        bm.faces.new(list(reversed(rings[-1])))


def girder_profile(hx, z_top, z_bot, ch=0.18):
    return [
        (-hx + ch, z_top),
        (hx - ch, z_top),
        (hx, z_top - ch),
        (hx, z_bot + ch),
        (hx - ch, z_bot),
        (-hx + ch, z_bot),
        (-hx, z_bot + ch),
        (-hx, z_top - ch),
    ]


bm = bmesh.new()

# 1. Main horizontal white steel cross-strut wings extending to Y = +/-23.8 m, seated FLUSH against deck soffit (Z = +0.06 m)!
for sy in (-1.0, 1.0):
    ys = [
        (sy * 2.0, 1.55, +0.06, -2.52, 0.18),
        (sy * 4.5, 1.46, +0.06, -2.38, 0.18),
        (sy * 12.0, 1.32, +0.05, -2.14, 0.16),
        (sy * 20.4, 1.22, +0.04, -1.96, 0.16),
        (sy * 23.6, 1.18, +0.02, -1.88, 0.16),
    ]
    if sy < 0:
        ys.reverse()
    secs = [(y, girder_profile(hx, zt, zb, ch)) for (y, hx, zt, zb, ch) in ys]
    add_loft_y(bm, secs, cap0=True, cap1=True)

    # Flush top & bottom projecting flange plates sealing solidly into the deck soffit (zero gap!)
    add_box(bm, 0.0, sy * 12.8, +0.02, 3.35, 21.8, 0.22)
    add_box(bm, 0.0, sy * 12.8, -2.22, 3.05, 21.6, 0.18)

    # Rhythmic bolted vertical web stiffener ribs & splice flanges along the horizontal wing (ref: 16.jpg!)
    for d in (3.8, 6.6, 9.4, 12.2, 15.0, 17.8, 20.4, 22.8):
        add_box(bm, 0.0, sy * d, -1.08, 3.16, 0.20, 2.08)

    # Wide bearing pedestal collars uniting the twin deck box-girder undersides flush onto the strut
    for dy in (3.4, 11.4, 19.6):
        add_box(bm, 0.0, sy * dy, +0.08, 3.55, 2.15, 0.36)

    # 2. Sculpted white outer twin-plate spreader / bolted gusset wingtip head (Y = +/-22.4 to +/-25.55 m)
    def spreader_poly(y_sign):
        pts_yz = [
            (22.4, +0.02),   # Inner top root flush with deck soffit
            (24.0, +0.02),   # Upper neck
            (24.65, +1.72),  # Upper stay-cable nose horn rising beside yellow girder
            (25.38, +1.48),  # Outer top bevel
            (25.58, -0.45),  # Outer apex corner
            (24.92, -2.18),  # Lower angled bevel (keeps raycheck #4 at y=24.4 cleanly in 3.3..4.3 m!)
            (22.55, -4.60),  # Lower diagonal tie-down clevis throat (~37 deg inward!)
            (21.72, -3.92),  # Inner face of lower throat
            (23.15, -2.02),  # Underside knee notch
            (22.4, -2.02),   # Inner bottom root
        ]
        if y_sign < 0:
            return [(-y, z) for (y, z) in reversed(pts_yz)]
        return pts_yz

    poly = spreader_poly(sy)
    for (x0, x1) in ((-1.18, -0.76), (-0.26, 0.26), (0.76, 1.18)):
        v0 = [bm.verts.new((x0, y, z)) for (y, z) in poly]
        v1 = [bm.verts.new((x1, y, z)) for (y, z) in poly]
        n = len(poly)
        for i in range(n):
            j = (i + 1) % n
            bm.faces.new((v0[i], v1[i], v1[j], v0[j]))
        bm.faces.new(list(reversed(v0)))
        bm.faces.new(v1)

    # Bolted gusset flange plates, pin-joint barrel hubs & diagonal tie-down clevis bosses (ref: 16.jpg!)
    add_box(bm, 0.0, sy * 24.48, -0.72, 2.72, 1.22, 1.22)
    add_box(bm, 0.0, sy * 24.85, +0.98, 2.58, 0.92, 0.98)
    add_box(bm, 0.0, sy * 22.85, -3.38, 2.55, 1.12, 1.16)
    # Protruding bolted splice plates on outer cheek faces (+/-X)
    for sx in (-1.0, 1.0):
        add_box(bm, sx * 1.24, sy * 24.35, -0.72, 0.14, 1.65, 1.45)
        add_box(bm, sx * 1.24, sy * 22.85, -3.38, 0.14, 1.35, 1.35)
        # Cross-brace tie rod between cheek plates
        add_box(bm, sx * 1.22, sy * 23.4, -1.75, 0.12, 1.85, 0.28)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

mesh = bpy.data.meshes.new("TingKauCrossStrut")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("TingKauCrossStrut", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

edge_split = obj.modifiers.new("CrispEdges", "EDGE_SPLIT")
edge_split.split_angle = math.radians(34.0)
edge_split.use_edge_angle = True
bpy.ops.object.modifier_apply(modifier=edge_split.name)

write_mesh(
    obj.data,
    "makeTingKauCrossStrut",
    sys.argv[sys.argv.index("--") + 1],
    "Ting Kau Bridge sculpted 49 m white transverse steel cross-strut wing & bolted gusset wingtips, Blender 5.2.6 LTS, 0.1 mm units.",
    stable=True
)
