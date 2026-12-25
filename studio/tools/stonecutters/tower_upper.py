"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/stonecutters/tower_upper.py -- src/landmarks/stonecutters/close/tower-upper.js
Sculpted brushed duplex stainless-steel composite upper tower (+175 to +293 m)
with bold chamfered vertical architectural lighting slots on +/-X faces and
28-tier stay-cable anchor collar shrouds. Metres, Z up (+Y in Three.js).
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


def slotted_circle_ring(r, slot_half_w, slot_depth, chamfer=0.20, arc_steps=26):
    """Smooth circular stainless steel shell with bold chamfered vertical slots on +X and -X faces."""
    outer_y = slot_half_w + chamfer
    a0 = math.asin(min(0.45, outer_y / r))
    x_outer = r * math.cos(a0)
    x_back = r - slot_depth
    x_chamf = x_outer - chamfer * 0.85

    pts = []
    # +X slot (-outer_y -> -slot_half_w -> +slot_half_w -> +outer_y)
    pts.append((x_outer, -outer_y))
    pts.append((x_chamf, -slot_half_w))
    pts.append((x_back, -slot_half_w))
    pts.append((x_back, slot_half_w))
    pts.append((x_chamf, slot_half_w))
    pts.append((x_outer, outer_y))

    # +Y curved stainless arc
    for i in range(1, arc_steps):
        t = i / arc_steps
        a = a0 + t * (math.pi - 2.0 * a0)
        pts.append((r * math.cos(a), r * math.sin(a)))

    # -X slot
    pts.append((-x_outer, outer_y))
    pts.append((-x_chamf, slot_half_w))
    pts.append((-x_back, slot_half_w))
    pts.append((-x_back, -slot_half_w))
    pts.append((-x_chamf, -slot_half_w))
    pts.append((-x_outer, -outer_y))

    # -Y curved stainless arc
    for i in range(1, arc_steps):
        t = i / arc_steps
        a = math.pi + a0 + t * (math.pi - 2.0 * a0)
        pts.append((r * math.cos(a), r * math.sin(a)))

    return pts


def radius_at(z):
    t = max(0.0, min(1.0, (z - 175.0) / (293.0 - 175.0)))
    return 5.5 + (3.5 - 5.5) * t


bm = bmesh.new()

# 175.0..293.0 m duplex stainless-steel shell with 10 fabricated ring courses & crisp panel grooves
z_levels = [175.0, 175.35]
for i in range(1, 10):
    zc = 175.0 + i * 11.8
    z_levels.extend([zc - 0.14, zc, zc + 0.14])
z_levels.extend([292.4, 292.75, 293.0])

rings = []
for z in z_levels:
    r = radius_at(z)
    if any(abs(z - (175.0 + i * 11.8)) < 0.02 for i in range(1, 10)):
        r -= 0.048
    if z >= 292.74:
        r += 0.04
    t_slot = 0.0 if z <= 175.01 else 1.0
    u = (z - 175.0) / 118.0
    # Bold vertical split slot along +/-X (keeps spatial probe #3 hit right at ~15.3 m in [14.9, 15.7])
    sw = 0.56 - 0.18 * u
    sd = (0.96 - 0.22 * u) * t_slot
    ch = 0.20 * t_slot + 0.02 * (1.0 - t_slot)
    pts = slotted_circle_ring(r, sw, max(0.02, sd), ch, arc_steps=26)
    rings.append([bm.verts.new((x, y, z)) for (x, y) in pts])

n = len(rings[0])
for k in range(len(rings) - 1):
    r0, r1 = rings[k], rings[k + 1]
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new((r0[i], r0[j], r1[j], r1[i]))
bm.faces.new(list(reversed(rings[0])))
bm.faces.new(rings[-1])

# Sculpted flush stainless anchor collar bezels flanking the vertical slot (28 tiers x 4 = 112)
# Paired in stonecutters.js with dark oval recessed anchor pockets & projecting metallic guide sleeves.
for tier in range(28):
    u = tier / 27.0
    za = 178.5 + (290.5 - 178.5) * (0.94 * u + 0.06 * (u ** 0.72))
    r = radius_at(za)
    sw = 0.56 - 0.18 * ((za - 175.0) / 118.0)
    y_off = sw + 0.46
    x_surf = math.sqrt(max(1.0, r * r - y_off * y_off))
    for sx in (-1.0, 1.0):
        for sy in (-1.0, 1.0):
            y0 = sy * y_off
            x0 = sx * (x_surf - 0.16)
            x1 = sx * (x_surf + 0.18)
            z_drop = -0.24 - 0.10 * (1.0 - u)
            rx_in, rz_in = 0.28, 0.44
            rx_out, rz_out = 0.22, 0.34
            ring_a = []
            ring_b = []
            for m in range(8):
                ang = 2.0 * math.pi * m / 8.0
                dy = math.cos(ang)
                dz = math.sin(ang)
                ring_a.append(bm.verts.new((x0, y0 + dy * rx_in, za + dz * rz_in)))
                ring_b.append(bm.verts.new((x1, y0 + dy * rx_out, za + z_drop + dz * rz_out)))
            for m in range(8):
                mn = (m + 1) % 8
                if sx > 0:
                    bm.faces.new((ring_a[m], ring_b[m], ring_b[mn], ring_a[mn]))
                else:
                    bm.faces.new((ring_a[mn], ring_b[mn], ring_b[m], ring_a[m]))
            bm.faces.new(ring_b if sx > 0 else list(reversed(ring_b)))

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

mesh = bpy.data.meshes.new("StonecuttersTowerUpper")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("StonecuttersTowerUpper", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

edge_split = obj.modifiers.new("CrispSlots", "EDGE_SPLIT")
edge_split.split_angle = math.radians(34.0)
edge_split.use_edge_angle = True
bpy.ops.object.modifier_apply(modifier=edge_split.name)

write_mesh(
    obj.data,
    "makeStonecuttersTowerUpper",
    sys.argv[sys.argv.index("--") + 1],
    "Stonecutters Bridge duplex stainless-steel upper tower with bold vertical slots & oval anchor bezels (175..293 m), Blender 5.2.6 LTS.",
    stable=True,
)
