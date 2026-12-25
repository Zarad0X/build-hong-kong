"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/nam-shan-estate/pavilion_roof.py -- src/landmarks/nam-shan-estate/close/pavilion-roof.js
Nam Shan Shopping Centre two-storey octagonal entrance pavilion emerald-green glazed Chinese tiled roof.
Metres, origin at center of octagonal eaves plane (z=0), Z up (maps to Three.js Y).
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


def add_beam(bm, p0, p1, w, h):
    d = p1 - p0
    if d.length < 1e-5:
        return
    t = d.normalized()
    up = Vector((0.0, 0.0, 1.0))
    if abs(t.dot(up)) > 0.95:
        up = Vector((1.0, 0.0, 0.0))
    u = t.cross(up).normalized()
    v = u.cross(t).normalized()
    hw, hh = w * 0.5, h * 0.5
    c0 = [
        bm.verts.new(p0 - u * hw - v * hh),
        bm.verts.new(p0 + u * hw - v * hh),
        bm.verts.new(p0 + u * hw + v * hh),
        bm.verts.new(p0 - u * hw + v * hh),
    ]
    c1 = [
        bm.verts.new(p1 - u * hw - v * hh),
        bm.verts.new(p1 + u * hw - v * hh),
        bm.verts.new(p1 + u * hw + v * hh),
        bm.verts.new(p1 - u * hw + v * hh),
    ]
    for i in range(4):
        j = (i + 1) % 4
        bm.faces.new((c0[i], c0[j], c1[j], c1[i]))
    bm.faces.new(list(reversed(c0)))
    bm.faces.new(c1)


bm = bmesh.new()

N_SIDES = 8
ROT0 = math.pi / 8.0      # Flat edges align with X and Y axes (matching street facade)
R_OUT = 7.75              # Eaves circumradius (straight flat octagonal eaves, matching 46.jpg & 52.jpg!)
R_IN = 0.38               # Tight octagonal ridge apex cap (NO white flat open hole!)
H_TOP = 2.08              # Top apex height above eaves
THICK = 0.24              # Roof deck slab thickness
SAGS = 5                  # Subtle nearly-straight Chinese hipped slope subdivisions


def roof_z(s):
    # s = 0 at outer eaves, s = 1 at octagonal apex; clean straight-eave Hong Kong 1970s glazed pavilion pitch (46/52.jpg)
    return H_TOP * (s ** 1.05)


def oct_pt(r, k, z):
    a = ROT0 + k * (2.0 * math.pi / N_SIDES)
    return Vector((r * math.cos(a), r * math.sin(a), z))


# 1. Main curved octagonal roof shell (top + soffit + outer eaves fascia + inner curb)
top_rings = []
bot_rings = []
for si in range(SAGS + 1):
    s = si / SAGS
    r = R_OUT + (R_IN - R_OUT) * s
    z = roof_z(s)
    # Subtle upward lip right at the outer eaves corners
    top_ring = []
    bot_ring = []
    for k in range(N_SIDES):
        top_ring.append(bm.verts.new(oct_pt(r, k, z)))
        bot_ring.append(bm.verts.new(oct_pt(r, k, z - THICK)))
    top_rings.append(top_ring)
    bot_rings.append(bot_ring)

for si in range(SAGS):
    for k in range(N_SIDES):
        kn = (k + 1) % N_SIDES
        bm.faces.new((top_rings[si][k], top_rings[si][kn], top_rings[si + 1][kn], top_rings[si + 1][k]))
        bm.faces.new((bot_rings[si][kn], bot_rings[si][k], bot_rings[si + 1][k], bot_rings[si + 1][kn]))

# Outer eaves drip lip + solid enclosed octagonal top apex cap (NO open hole / white cap!)
for k in range(N_SIDES):
    kn = (k + 1) % N_SIDES
    bm.faces.new((bot_rings[0][k], bot_rings[0][kn], top_rings[0][kn], top_rings[0][k]))
apex_top = bm.verts.new(Vector((0.0, 0.0, H_TOP + 0.16)))
apex_bot = bm.verts.new(Vector((0.0, 0.0, H_TOP - THICK)))
for k in range(N_SIDES):
    kn = (k + 1) % N_SIDES
    bm.faces.new((top_rings[SAGS][k], top_rings[SAGS][kn], apex_top))
    bm.faces.new((bot_rings[SAGS][kn], bot_rings[SAGS][k], apex_bot))

# 2. Straight glazed-tile hip ridges (8 corners, straight horizontal eaves — ZERO upturned temple corners!)
for k in range(N_SIDES):
    for si in range(SAGS):
        s0, s1 = si / SAGS, (si + 1) / SAGS
        r0 = R_OUT + (R_IN - R_OUT) * s0
        r1 = R_OUT + (R_IN - R_OUT) * s1
        p0 = oct_pt(r0, k, roof_z(s0) + 0.08)
        p1 = oct_pt(r1, k, roof_z(s1) + 0.08)
        add_beam(bm, p0, p1, 0.20, 0.14)

# 3. Compact glazed octagonal apex crown ring
for k in range(N_SIDES):
    kn = (k + 1) % N_SIDES
    p0 = oct_pt(R_IN, k, H_TOP + 0.08)
    p1 = oct_pt(R_IN, kn, H_TOP + 0.08)
    add_beam(bm, p0, p1, 0.18, 0.16)

# 4. Sculpted green bamboo-tile ribs (12 flutes per octagonal facet) + flat eaves drip-tile bosses (瓦當)
RIBS_PER_FACET = 12
for k in range(N_SIDES):
    kn = (k + 1) % N_SIDES
    for j in range(1, RIBS_PER_FACET):
        t = j / RIBS_PER_FACET
        # Each tile flute runs from outer eaves to inner ridge (converging nicely along the facet)
        p_out_a = oct_pt(R_OUT, k, 0.0)
        p_out_b = oct_pt(R_OUT, kn, 0.0)
        p_in_a = oct_pt(R_IN, k, H_TOP)
        p_in_b = oct_pt(R_IN, kn, H_TOP)
        # Follow concave profile in 3 segments
        prev = None
        for seg in range(4):
            s = seg / 3.0
            q_a = oct_pt(R_OUT + (R_IN - R_OUT) * s, k, roof_z(s) + 0.045)
            q_b = oct_pt(R_OUT + (R_IN - R_OUT) * s, kn, roof_z(s) + 0.045)
            pt = q_a.lerp(q_b, t)
            if prev is not None:
                add_beam(bm, prev, pt, 0.105, 0.09)
            prev = pt
        # Circular eaves drip-tile boss (瓦當) at outer edge
        eave_pt = p_out_a.lerp(p_out_b, t)
        eave_dir = (eave_pt - Vector((0.0, 0.0, 0.0))).normalized()
        add_beam(
            bm,
            eave_pt - eave_dir * 0.08 + Vector((0, 0, -0.02)),
            eave_pt + eave_dir * 0.10 + Vector((0, 0, -0.02)),
            0.13,
            0.13,
        )

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("NamShanPavilionRoof")
bm.to_mesh(mesh)
bm.free()

write_mesh(
    mesh,
    "nsePavilionRoof",
    sys.argv[sys.argv.index("--") + 1],
    "Nam Shan Shopping Centre octagonal green-glazed tiled pavilion roof (Blender 5.2.6 LTS), 0.1 mm units.",
)
