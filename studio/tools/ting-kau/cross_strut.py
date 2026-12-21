"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ting-kau/cross_strut.py -- src/landmarks/ting-kau/close/cross-strut.js
Signature 49-metre white horizontal steel transverse cross-strut wing & sculpted twin-plate outer
spreader wingtip brackets mounted just beneath the twin decks at all three Ting Kau Bridge towers.
Ref: File:Ting Kau Bridge 3.jpg (Queraussteifung Pylone close-up!).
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
    """Loft a cross-section along Y (transverse): sections = [(y, [(x, z), ...]), ...]."""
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


def girder_profile(hx, z_top, z_bot, ch=0.22):
    """Bevelled structural steel box-girder profile in XZ plane."""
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

# 1. Main horizontal white steel cross-strut cantilever wings extending to Y = +/-23.8 m
# Sits directly under the twin deck girders (Z = -0.20 m top flange down to Z = -2.45 m root / -1.95 m tip).
# Ref: File:Ting Kau Bridge 3.jpg shows massive crisp white horizontal steel box-beam with bolted stiffeners!
for sy in (-1.0, 1.0):
    ys = [
        (sy * 2.0, 1.45, -0.18, -2.55, 0.20),
        (sy * 4.5, 1.38, -0.18, -2.42, 0.20),
        (sy * 12.0, 1.24, -0.22, -2.18, 0.18),
        (sy * 20.4, 1.15, -0.24, -2.02, 0.18),
        (sy * 23.6, 1.12, -0.26, -1.92, 0.18),
    ]
    if sy < 0:
        ys.reverse()
    secs = [(y, girder_profile(hx, zt, zb, ch)) for (y, hx, zt, zb, ch) in ys]
    add_loft_y(bm, secs, cap0=True, cap1=True)

    # Top and bottom projecting flange lips along the white steel box cross-strut
    add_box(bm, 0.0, sy * 12.8, -0.16, 3.05, 21.2, 0.16)
    add_box(bm, 0.0, sy * 12.8, -2.26, 2.85, 21.2, 0.16)

    # Vertical web stiffener ribs every ~3.2 m along the horizontal arm (clearly visible in ref-pylon-rigging.jpg!)
    for d in (4.0, 7.2, 10.4, 13.6, 16.8, 20.0, 22.8):
        add_box(bm, 0.0, sy * d, -1.20, 2.95, 0.18, 2.05)

    # Bearing pedestal cradles where the twin decks rest/guide atop the cross-strut (inner & outer deck lines)
    for dy in (3.3, 19.6):
        add_box(bm, 0.0, sy * dy, -0.05, 2.6, 1.45, 0.34)

    # 2. Iconic sculpted white outer twin-plate spreader / pin-joint wingtip head (Y = +/-23.4 to +/-25.4 m)!
    # Ref: File:Ting Kau Bridge 3.jpg! Notice the bold diagonal chevron/wingtip steel gusset cheeks
    # angling UPWARD to catch the 4 upper transverse stabilizing cables and DOWNWARD-INWARD at ~37°
    # to anchor the twin lower diagonal tie-down struts back to the tower shaft at +42 mPD!
    # Build two heavy parallel gusset cheek plates (at X = +/-1.08 m) united by diagonal pin barrels & cross-webs.
    def spreader_poly(y_sign):
        # 2D polygon in (Y, Z) plane of the sculpted wingtip bracket (exact silhouette from Ting Kau Bridge 3.jpg!)
        pts_yz = [
            (22.4, -0.22),   # Inner top root
            (24.0, -0.22),   # Upper neck
            (24.65, +1.65),  # Upper stay-cable nose horn (rising right beside yellow edge girder!)
            (25.35, +1.45),  # Outer top bevel
            (25.55, -0.45),  # Outer apex corner
            (24.90, -2.15),  # Lower angled bevel
            (22.55, -4.55),  # Lower diagonal tie-down sleeve exit throat (angled ~37° inward!)
            (21.75, -3.90),  # Inner face of lower throat
            (23.15, -2.05),  # Underside knee notch
            (22.4, -2.05),   # Inner bottom root
        ]
        if y_sign < 0:
            return [(-y, z) for (y, z) in reversed(pts_yz)]
        return pts_yz

    poly = spreader_poly(sy)
    # Extrude twin structural cheek plates at X = -1.10..-0.74 and X = +0.74..+1.10, plus central core web
    for (x0, x1) in ((-1.12, -0.74), (-0.24, 0.24), (0.74, 1.12)):
        v0 = [bm.verts.new((x0, y, z)) for (y, z) in poly]
        v1 = [bm.verts.new((x1, y, z)) for (y, z) in poly]
        n = len(poly)
        for i in range(n):
            j = (i + 1) % n
            bm.faces.new((v0[i], v1[i], v1[j], v0[j]))
        bm.faces.new(list(reversed(v0)))
        bm.faces.new(v1)

    # Heavy cylindrical/octagonal horizontal pin-joint hub & cable anchor blocks spanning between cheek plates
    add_box(bm, 0.0, sy * 24.45, -0.75, 2.55, 1.15, 1.15)
    add_box(bm, 0.0, sy * 24.85, +0.95, 2.40, 0.85, 0.95)
    add_box(bm, 0.0, sy * 22.85, -3.35, 2.35, 1.05, 1.10)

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
    "Ting Kau Bridge sculpted 49 m white transverse steel cross-strut wing & spreader wingtips, Blender 5.2.6 LTS, 0.1 mm units."
)
