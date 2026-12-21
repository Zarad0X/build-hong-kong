"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/times-square/clock_plinth.py -- src/landmarks/times-square/close/clock-plinth.js
Times Square (時代廣場) iconic Octagonal Rosy-Granite Clock Tower Base Plinth (1994–2019).
Features the octagonal granite pier with stepped bullnose cornice, recessed bronze plaque frame
on the Russell/Matheson corner face, open walk-through pedestrian portal underneath (per curated/03.jpg & 14.jpg),
and attached terraced concentric granite seating/planter steps on the Matheson St (-X) side (per refs/29.jpg).
Local Three.js coords: origin at center of octagonal plinth at Piazza deck y=0; +Z faces Russell St / NNW.
"""
import sys

sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy
import bmesh

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)

bm = bmesh.new()


def pt(x, y, z):
    """Map Three.js (x, y_up, z_out) -> Blender (x, -z_out, y_up)."""
    return (x, -z, y)


def add_prism(ring_xz, y0, y1, r_scale0=1.0, r_scale1=1.0, cx=0.0, cz=0.0):
    n = len(ring_xz)
    bot = [bm.verts.new(pt(cx + (x - cx) * r_scale0, y0, cz + (z - cz) * r_scale0)) for x, z in ring_xz]
    top = [bm.verts.new(pt(cx + (x - cx) * r_scale1, y1, cz + (z - cz) * r_scale1)) for x, z in ring_xz]
    bm.faces.new(list(reversed(bot)))
    bm.faces.new(top)
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new([bot[i], bot[j], top[j], top[i]])


def oct_ring(r_flat, rot_deg=22.5):
    """Regular octagon with flat-to-flat radius r_flat (circumradius = r_flat / cos(pi/8))."""
    R = r_flat / cos(pi / 8.0)
    a0 = rot_deg * pi / 180.0
    return [(R * cos(a0 + i * pi / 4.0), R * sin(a0 + i * pi / 4.0)) for i in range(8)]


def add_box(x0, y0, z0, w, h, d, ry=0.0):
    hw, hh, hd = w / 2.0, h / 2.0, d / 2.0
    ca, sa = cos(ry), sin(ry)
    corners = [
        (-hw, -hh, -hd), (hw, -hh, -hd), (hw, hh, -hd), (-hw, hh, -hd),
        (-hw, -hh, hd), (hw, -hh, hd), (hw, hh, hd), (-hw, hh, hd),
    ]
    vs = []
    for lx, ly, lz in corners:
        wx = x0 + lx * ca + lz * sa
        wz = z0 - lx * sa + lz * ca
        vs.append(bm.verts.new(pt(wx, y0 + ly, wz)))
    for f in (
        (0, 3, 2, 1), (4, 5, 6, 7),
        (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7),
    ):
        bm.faces.new([vs[i] for i in f])


# 1. Octagonal Granite Base Plinth with REAL walk-through pedestrian portal underneath!
# In curated/03.jpg, 14.jpg, 15.jpg:
#   - Base sits on the piazza (y=0), extends slightly below to y=-0.85 so it seats cleanly through steps.
#   - Open walk-through passage (width 2.20 m, height 2.95 m) runs along the Z axis (south-west wing behind)
#     leaving the grand NE front face (facing Russell/Matheson intersection) solid with the bronze plaque,
#     and two massive side piers framing the side doorway seen in curated/03.jpg & 14.jpg!
# Build the octagonal main shaft (flat radius 2.55 m -> 5.10 m across flats, y = -0.85 .. 4.35 m)
# Split into solid lower base + sculpted upper lintel/cornice + twin piers framing the passage on the south (-Z) half
# Actually per curated/03.jpg & 14.jpg: the octagonal main tower pier is solid (5.1 m wide, y=-0.85..4.55 m),
# and attached on its SW (-Z/+X) rear side is the granite passage wing (length 4.4 m) with a REAL open
# walk-through rectangular doorway (2.15 m wide × 2.85 m high) leading down into the plaza/MTR stairwell!
oct_main = oct_ring(2.52, rot_deg=22.5)
add_prism(oct_main, -0.85, 0.25, 1.04, 1.04)     # plinth footing skirt
add_prism(oct_main, 0.25, 0.42, 1.04, 1.00)      # bevelled granite plinth base
add_prism(oct_main, 0.42, 4.18, 1.00, 1.00)      # main octagonal granite shaft

# Stepped classical bullnose cornice around octagonal top (y = 4.18 .. 4.82 m, matching curated/15.jpg!)
cornice_profile = [
    (4.18, 1.00), (4.26, 1.05), (4.36, 1.05),
    (4.42, 1.12), (4.54, 1.15), (4.62, 1.12),
    (4.70, 1.07), (4.78, 1.01),
]
for k in range(len(cornice_profile) - 1):
    y0, s0 = cornice_profile[k]
    y1, s1 = cornice_profile[k + 1]
    add_prism(oct_main, y0, y1, s0, s1)
# Slightly recessed top capstone deck (y = 4.78 .. 4.90 m) where the 6 bronze columns land
add_prism(oct_main, 4.78, 4.90, 0.96, 0.94)

# Raised molded stone plaque frame on the NE corner face (facing -X, +Z toward Russell/Matheson intersection)
# At rot_deg=22.5, octagon face normals are at 0°, 45°, 90°, 135°, 180°, ...
# Face normal at 135° points (-0.707, +0.707) = (-X, +Z) = exact Russell/Matheson corner!
ang_ne = 135.0 * pi / 180.0
nx, nz = cos(ang_ne), sin(ang_ne)
# Rotate box so its +Z faces (nx, nz): ry = atan2(nx, nz) = -pi/4
ry_ne = -pi / 4.0
# Plaque surround: 1.56 m wide × 1.82 m tall, centered at y = 2.65 m, projecting 0.14 m from flat face r=2.52
px, pz = nx * 2.55, nz * 2.55
# Build 4 molding bars framing the recessed bronze plaque
add_box(px, 3.52, pz, 1.62, 0.11, 0.16, ry=ry_ne)  # top frame bar
add_box(px, 1.78, pz, 1.62, 0.11, 0.16, ry=ry_ne)  # bottom frame bar
tx, tz = cos(ry_ne), -sin(ry_ne)
add_box(px - tx * 0.76, 2.65, pz - tz * 0.76, 0.11, 1.68, 0.16, ry=ry_ne)
add_box(px + tx * 0.76, 2.65, pz + tz * 0.76, 0.11, 1.68, 0.16, ry=ry_ne)

# 2. Attached Granite Walk-Through Portal Wing on the Matheson/Piazza side (per curated/03.jpg & 14.jpg)
# Extends along +X (toward Tower One / Main Entrance) with an OPEN walk-through doorway (width 2.2 m, height 2.85 m)
# Pier A connects to octagon at x=2.3, Pier B at x=5.5, clear opening x=2.85..5.05, y=0..2.85, lintel y=2.85..3.95
add_box(2.50, 1.50, -0.35, 0.90, 4.40, 2.20)        # inner pier adjoining octagon
add_box(5.45, 1.50, -0.35, 0.85, 4.40, 2.20)        # outer flanking pier
add_box(3.98, 3.42, -0.35, 3.85, 1.10, 2.26)        # overhead granite lintel beam above doorway
add_box(3.98, 4.04, -0.35, 4.00, 0.16, 2.42)        # cornice cap over portal wing

# 3. Stepped Curved/Faceted Granite Terraced Seating & Planter Cascade on Matheson St (-Z / -X) side (refs/29.jpg!)
# Clearly visible to the left of the Clock Tower in refs/29.jpg & curated/15.jpg:
# 6 concentric chamfered granite steps rising from y=0.0 up to y=3.05 m wrapping the south-east flank!
for s in range(6):
    y_bot = -0.85 if s == 0 else (s * 0.50)
    y_top = (s + 1) * 0.50
    w_step = 4.60 - s * 0.44
    d_step = 3.20 - s * 0.38
    cx_s = -1.65 - (5 - s) * 0.22
    cz_s = -2.35 - (5 - s) * 0.20
    # Octagonal/chamfered quarter-terrace polygon
    hw, hd = w_step / 2.0, d_step / 2.0
    c = 0.45
    poly_s = [
        (cx_s - hw + c, cz_s - hd), (cx_s + hw - c, cz_s - hd),
        (cx_s + hw, cz_s - hd + c), (cx_s + hw, cz_s + hd),
        (cx_s - hw, cz_s + hd), (cx_s - hw, cz_s - hd + c),
    ]
    add_prism(poly_s, y_bot, y_top)

bmesh.ops.remove_doubles(bm, verts=list(bm.verts), dist=1e-4)
bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))

mesh = bpy.data.meshes.new("TimesSquareClockPlinth")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("TimesSquareClockPlinth", mesh)
bpy.context.collection.objects.link(obj)
es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
es.use_edge_angle = True
es.split_angle = 0.58

deps = bpy.context.evaluated_depsgraph_get()
eval_obj = obj.evaluated_get(deps)
out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    eval_obj.data,
    "tsClockPlinth",
    out_path,
    "Times Square Clock Tower granite plinth. Generated from studio/tools/times-square/clock_plinth.py",
)
