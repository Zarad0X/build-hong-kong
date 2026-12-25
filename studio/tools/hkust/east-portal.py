"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/hkust/east-portal.py -- src/landmarks/hkust/close/east-portal.js
Sculpt the iconic HKUST East Atrium Sea-View Portal ('The Mushroom') curved balcony cantilever,
underside deep radial structural corbel ribs, twin sweeping curved eyebrow canopies, and arched crown lunette
(calibrated against HKUST_Campus_view.jpg 2018-08-14).
Metres, origin at East portal centerline on G/F Mushroom level (y=Y_PIAZZA);
Blender X=South(+X Three.js), Y=East(-Z Three.js), Z=Up(+Y Three.js).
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

bm = bmesh.new()


def sweep_arc_profile(radius, y_center, z_base, ang_span, segs, profile_rz):
    """Sweep a 2D (radial_offset, z_offset) closed cross-section along a circular arc facing +Y (East)."""
    ring_n = len(profile_rz)
    rings = []
    for i in range(segs + 1):
        a = -ang_span + 2.0 * ang_span * (i / segs)
        sx = math.sin(a)
        cy = math.cos(a)
        ring = []
        for dr, dz in profile_rz:
            r = radius + dr
            px = r * sx
            py = y_center + r * cy
            pz = z_base + dz
            ring.append(bm.verts.new((px, py, pz)))
        rings.append(ring)
    for i in range(segs):
        r0, r1 = rings[i], rings[i + 1]
        for j in range(ring_n):
            jn = (j + 1) % ring_n
            bm.faces.new((r0[j], r0[jn], r1[jn], r1[j]))
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])


# 1. CANTILEVERED SEMICIRCULAR 'MUSHROOM' SEA-VIEW BALCONY DECK & PARAPET (03.jpg 2018-08-14)
# Sweeps forward (+Y East) ~7.4 m past East portal wall, 22 m across N-S, directly beneath the curved blue-silver glass wall!
R_MUSH = 11.6
Y_MUSH_CTR = -4.2
ANG_MUSH = math.radians(66.0)

balcony_profile = [
    (-2.4, -1.75),
    (-0.28, -1.25),
    (0.0, -0.58),
    (0.08, 0.05),
    (0.08, 1.24),
    (-0.30, 1.28),
    (-0.36, 0.05),
    (-2.4, 0.05),
]
sweep_arc_profile(R_MUSH, Y_MUSH_CTR, 0.0, ANG_MUSH, 28, balcony_profile)

# Solid walking floor slab & deep soffit inside the semicircular Mushroom deck
n_deck = 24
top_ring = []
bot_ring = []
for i in range(n_deck + 1):
    a = -ANG_MUSH + 2.0 * ANG_MUSH * (i / n_deck)
    r = R_MUSH - 0.32
    px = r * math.sin(a)
    py = max(-0.4, Y_MUSH_CTR + r * math.cos(a))
    top_ring.append(bm.verts.new((px, py, 0.04)))
    bot_ring.append(bm.verts.new((px, py, -1.65)))
back_top_l = bm.verts.new((-R_MUSH * math.sin(ANG_MUSH), -0.5, 0.04))
back_top_r = bm.verts.new((R_MUSH * math.sin(ANG_MUSH), -0.5, 0.04))
back_bot_l = bm.verts.new((-R_MUSH * math.sin(ANG_MUSH), -0.5, -1.65))
back_bot_r = bm.verts.new((R_MUSH * math.sin(ANG_MUSH), -0.5, -1.65))
bm.faces.new([back_top_l] + top_ring + [back_top_r])
bm.faces.new(list(reversed([back_bot_l] + bot_ring + [back_bot_r])))

# 5 deep sculpted radial structural corbel ribs supporting the Mushroom soffit (03.jpg)
for rib_i in range(-2, 3):
    a = rib_i * math.radians(22.0)
    sx, cy = math.sin(a), math.cos(a)
    tx, ty = cy * 0.26, -sx * 0.26
    r_in, r_out = 4.2, R_MUSH - 0.35
    pts_rib = [
        (r_in * sx, Y_MUSH_CTR + r_in * cy, -1.55),
        (r_out * sx, Y_MUSH_CTR + r_out * cy, -1.30),
        (r_out * sx, Y_MUSH_CTR + r_out * cy, -2.20),
        (r_in * sx, Y_MUSH_CTR + r_in * cy, -4.10),
    ]
    vl = [bm.verts.new((p[0] - tx, p[1] - ty, p[2])) for p in pts_rib]
    vr = [bm.verts.new((p[0] + tx, p[1] + ty, p[2])) for p in pts_rib]
    bm.faces.new(vl)
    bm.faces.new(list(reversed(vr)))
    for k in range(4):
        kn = (k + 1) % 4
        bm.faces.new((vl[k], vr[k], vr[kn], vl[kn]))

# 2. UPPER CURVED ARCHED WINDOW CROWN & TWIN SWEEPING EYEBROW BALCONY CANOPIES (03.jpg)
# Directly crowning the tall curved blue-silver glass bay (z = 1.2..19.2 above Mushroom deck!)
arch_molding = [
    (-1.6, -0.45),
    (0.25, -0.45),
    (0.32, 0.45),
    (-1.6, 0.45),
]
sweep_arc_profile(16.2, -13.4, 19.6, math.radians(36.0), 24, arch_molding)

# Lower sweeping white eyebrow canopy (below the red-railed recessed sky balcony, z = 23.4)
eyebrow_profile = [
    (-2.8, -0.48),
    (0.0, -0.38),
    (0.18, 0.0),
    (0.14, 0.96),
    (-0.32, 1.00),
    (-0.36, 0.10),
    (-2.8, 0.10),
]
sweep_arc_profile(17.0, -13.2, 23.2, math.radians(34.0), 24, eyebrow_profile)
# Upper sweeping white eyebrow canopy (crowning the upper curved band window, z = 28.0)
sweep_arc_profile(17.0, -13.0, 28.0, math.radians(34.0), 24, eyebrow_profile)

# 3. TOP SEMICIRCULAR LUNETTE ARCH FRAME AT PORTAL CROWN (z = 32.2 above Mushroom!)
R_LUN = 3.4
segs_l = 18
lun_rings = []
lun_prof = [(-0.45, -0.26), (0.38, -0.26), (0.38, 0.36), (-0.45, 0.36)]
for i in range(segs_l + 1):
    a = -0.5 * math.pi + math.pi * (i / segs_l)
    sx, cz = math.sin(a), math.cos(a)
    ring = []
    for dy, dr in lun_prof:
        r = R_LUN + dr
        ring.append(bm.verts.new((r * sx, 0.0 + dy, 32.0 + r * cz)))
    lun_rings.append(ring)
for i in range(segs_l):
    r0, r1 = lun_rings[i], lun_rings[i + 1]
    for j in range(4):
        jn = (j + 1) % 4
        bm.faces.new((r0[j], r0[jn], r1[jn], r1[j]))
bm.faces.new(list(reversed(lun_rings[0])))
bm.faces.new(lun_rings[-1])

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("EastPortalShell")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("EastPortalShell", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)
es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
es.split_angle = math.radians(38.0)
bpy.ops.object.modifier_apply(modifier=es.name)

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "hkustEastPortal",
    out_path,
    "HKUST East Sea-View Portal ('The Mushroom') cantilevered semicircular balcony and curved crown eyebrows, Blender 5.2.6 LTS, 0.1 mm units.",
    stable=True,
)
