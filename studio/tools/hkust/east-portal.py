"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/hkust/east-portal.py -- src/landmarks/hkust/close/east-portal.js
Sculpt the iconic HKUST East Atrium Sea-View Portal ('The Mushroom') curved balcony cantilever,
underside structural ribs, twin sweeping curved eyebrow canopies, and arched lunette surround.
Metres, origin at East portal centerline on G/F Mushroom level (y=20 m);
Blender X=South(+X Three.js), Y=East(-Z Three.js), Z=Up(+Y Three.js).
"""
import sys
sys.dont_write_bytecode = True
import math
from pathlib import Path
import bpy
import bmesh
from mathutils import Vector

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
    # Cap both ends
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])


# 1. CANTILEVERED SEMICIRCULAR 'MUSHROOM' SEA-VIEW BALCONY DECK & PARAPET (File:HKUST Campus view.jpg)
# Sweeps forward (+Y East) by ~6.8 m past the East portal wall, 22 m wide across N-S!
R_MUSH = 11.4
Y_MUSH_CTR = -4.6  # Center recessed inside portal wall so arc juts +6.8 m East (+Y)
ANG_MUSH = math.radians(66.0)

# Sculpted stepped/tapered cantilever fascia + solid curved balcony parapet wall
balcony_profile = [
    (-2.2, -1.65),   # inner soffit root
    (-0.25, -1.15),  # tapered cantilevered belly
    (0.0, -0.55),    # outer lower drip
    (0.06, 0.05),    # floor slab nose
    (0.06, 1.18),    # curved parapet outer face
    (-0.28, 1.22),   # curved parapet coping top
    (-0.34, 0.05),   # parapet inner base
    (-2.2, 0.05),    # deck top back edge
]
sweep_arc_profile(R_MUSH, Y_MUSH_CTR, 0.0, ANG_MUSH, 28, balcony_profile)

# Fill the flat semicircular walking floor slab inside the balcony arc (so standing on Mushroom is solid!)
n_deck = 24
top_ring = []
bot_ring = []
for i in range(n_deck + 1):
    a = -ANG_MUSH + 2.0 * ANG_MUSH * (i / n_deck)
    r = R_MUSH - 0.30
    px = r * math.sin(a)
    py = max(-0.2, Y_MUSH_CTR + r * math.cos(a))
    top_ring.append(bm.verts.new((px, py, 0.04)))
    bot_ring.append(bm.verts.new((px, py, -1.55)))
back_top_l = bm.verts.new((-R_MUSH * math.sin(ANG_MUSH), -0.4, 0.04))
back_top_r = bm.verts.new((R_MUSH * math.sin(ANG_MUSH), -0.4, 0.04))
back_bot_l = bm.verts.new((-R_MUSH * math.sin(ANG_MUSH), -0.4, -1.55))
back_bot_r = bm.verts.new((R_MUSH * math.sin(ANG_MUSH), -0.4, -1.55))
bm.faces.new([back_top_l] + top_ring + [back_top_r])
bm.faces.new(list(reversed([back_bot_l] + bot_ring + [back_bot_r])))

# Radial sculpted concrete structural corbel ribs underneath the Mushroom balcony cantilever
for rib_i in range(-2, 3):
    a = rib_i * math.radians(22.0)
    sx, cy = math.sin(a), math.cos(a)
    # Tapered bracket from wall (r=4.6, depth 3.4 m) out to balcony rim (r=11.0, depth 1.2 m)
    tx, ty = cy * 0.24, -sx * 0.24
    r_in, r_out = 4.6, R_MUSH - 0.35
    pts_rib = [
        (r_in * sx, Y_MUSH_CTR + r_in * cy, -1.50),
        (r_out * sx, Y_MUSH_CTR + r_out * cy, -1.25),
        (r_out * sx, Y_MUSH_CTR + r_out * cy, -2.05),
        (r_in * sx, Y_MUSH_CTR + r_in * cy, -3.55),
    ]
    vl = [bm.verts.new((p[0] - tx, p[1] - ty, p[2])) for p in pts_rib]
    vr = [bm.verts.new((p[0] + tx, p[1] + ty, p[2])) for p in pts_rib]
    bm.faces.new(vl)
    bm.faces.new(list(reversed(vr)))
    for k in range(4):
        kn = (k + 1) % 4
        bm.faces.new((vl[k], vr[k], vr[kn], vl[kn]))

# 2. TWIN CURVED EYEBROW CANOPIES CROWNING THE EAST PORTAL TOWER (z = 23.0 m & 26.8 m above Mushroom!)
# Visible at top of File:HKUST Campus view.jpg: two sculptural bowed white curved brow ledges!
eyebrow_profile = [
    (-2.4, -0.45),
    (0.0, -0.35),
    (0.12, 0.0),
    (0.08, 0.92),
    (-0.32, 0.96),
    (-0.36, 0.08),
    (-2.4, 0.08),
]
sweep_arc_profile(16.5, -13.2, 23.4, math.radians(34.0), 22, eyebrow_profile)
sweep_arc_profile(16.5, -13.0, 27.6, math.radians(34.0), 22, eyebrow_profile)

# 3. GIANT ARCHED WINDOW CROWN MOLDING (frames the curved blue-glass arch at z = 19.5 m)
arch_molding = [
    (-1.2, -0.35),
    (0.2, -0.35),
    (0.28, 0.35),
    (-1.2, 0.35),
]
sweep_arc_profile(15.2, -13.6, 19.8, math.radians(36.0), 22, arch_molding)

# 4. TOP SEMICIRCULAR LUNETTE ARCH FRAME AT PORTAL CROWN (z = 32.0 m above Mushroom!)
# Arched brow curving in the vertical X-Z plane at y = 0.05 m!
R_LUN = 3.2
segs_l = 18
lun_rings = []
lun_prof = [(-0.4, -0.25), (0.35, -0.25), (0.35, 0.35), (-0.4, 0.35)]
for i in range(segs_l + 1):
    a = -0.5 * math.pi + math.pi * (i / segs_l)
    sx, cz = math.sin(a), math.cos(a)
    ring = []
    for dy, dr in lun_prof:
        r = R_LUN + dr
        ring.append(bm.verts.new((r * sx, 0.0 + dy, 31.8 + r * cz)))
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
)
