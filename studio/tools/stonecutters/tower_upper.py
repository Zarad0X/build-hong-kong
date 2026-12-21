"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/stonecutters/tower_upper.py -- src/landmarks/stonecutters/close/tower-upper.js
Sculpted brushed duplex stainless-steel composite upper tower (+175 to +293 m)
with deep chamfered vertical architectural lighting slots on +/-X faces and
28-tier stay-cable anchor socket housings. Metres, Z up (+Y in Three.js).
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


def slotted_circle_ring(r, slot_half_w, slot_depth, chamfer=0.18, arc_steps=20):
    """Circular stainless steel shell with crisp chamfered vertical slots on +X and -X faces."""
    # Angular margin from +X (0) and -X (pi) where the chamfer meets the outer circle
    outer_y = slot_half_w + chamfer
    a0 = math.asin(min(0.45, outer_y / r))
    x_outer = r * math.cos(a0)
    x_back = r - slot_depth
    x_chamf = x_outer - chamfer * 0.9

    pts = []
    # +X slot (bottom to top along Y: -outer_y -> -slot_half_w -> +slot_half_w -> +outer_y)
    pts.append((x_outer, -outer_y))
    pts.append((x_chamf, -slot_half_w))
    pts.append((x_back, -slot_half_w))
    pts.append((x_back, slot_half_w))
    pts.append((x_chamf, slot_half_w))
    pts.append((x_outer, outer_y))

    # +Y curved stainless arc from angle a0 to (pi - a0)
    for i in range(1, arc_steps):
        t = i / arc_steps
        a = a0 + t * (math.pi - 2.0 * a0)
        pts.append((r * math.cos(a), r * math.sin(a)))

    # -X slot (+outer_y -> +slot_half_w -> -slot_half_w -> -outer_y)
    pts.append((-x_outer, outer_y))
    pts.append((-x_chamf, slot_half_w))
    pts.append((-x_back, slot_half_w))
    pts.append((-x_back, -slot_half_w))
    pts.append((-x_chamf, -slot_half_w))
    pts.append((-x_outer, -outer_y))

    # -Y curved stainless arc from (pi + a0) to (2*pi - a0)
    for i in range(1, arc_steps):
        t = i / arc_steps
        a = math.pi + a0 + t * (math.pi - 2.0 * a0)
        pts.append((r * math.cos(a), r * math.sin(a)))

    return pts


def radius_at(z):
    t = max(0.0, min(1.0, (z - 175.0) / (293.0 - 175.0)))
    return 5.5 + (3.5 - 5.5) * t


bm = bmesh.new()

# 1. Flush bottom transition collar (175.0..175.6 m) merging from full circle into slotted shell
# Build the entire 175.0..293.0 m stainless skin with 10 fabricated ring courses & crisp panel shadow beads
z_levels = [175.0, 175.35]
for i in range(1, 10):
    zc = 175.0 + i * 11.8
    z_levels.extend([zc - 0.14, zc, zc + 0.14])
z_levels.extend([292.4, 292.75, 293.0])

rings = []
for z in z_levels:
    r = radius_at(z)
    # Subtle horizontal stainless panel joint grooves every 11.8 m
    if any(abs(z - (175.0 + i * 11.8)) < 0.02 for i in range(1, 10)):
        r -= 0.045
    # Crisp top neck flare collar meeting lantern sill
    if z >= 292.74:
        r += 0.07
    # Slot starts cleanly right above the concrete transition (Z = 175.35 m)
    t_slot = 0.0 if z <= 175.01 else 1.0
    sw = (0.48 - 0.14 * ((z - 175.0) / 118.0))
    sd = (0.88 - 0.22 * ((z - 175.0) / 118.0)) * t_slot
    ch = 0.16 * t_slot + 0.02 * (1.0 - t_slot)
    pts = slotted_circle_ring(r, sw, max(0.02, sd), ch, arc_steps=16)
    rings.append([bm.verts.new((x, y, z)) for (x, y) in pts])

n = len(rings[0])
for k in range(len(rings) - 1):
    r0, r1 = rings[k], rings[k + 1]
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new((r0[i], r0[j], r1[j], r1[i]))
bm.faces.new(list(reversed(rings[0])))
bm.faces.new(rings[-1])

# 2. Sculpted stay-cable exit anchor hoods flanking the vertical slots (28 tiers x 4 = 112 housings)
# Seen clearly in close-up photos flanking the vertical lighting slot on +/-X faces.
for tier in range(28):
    u = tier / 27.0
    # Slight architectural spacing progression (denser near top, matching real anchor box layout)
    za = 178.5 + (290.5 - 178.5) * (0.94 * u + 0.06 * (u ** 0.72))
    r = radius_at(za)
    sw = 0.48 - 0.14 * ((za - 175.0) / 118.0)
    y_off = sw + 0.44
    x_surf = math.sqrt(max(1.0, r * r - y_off * y_off))
    # Downward-canted cylindrical-hexagonal cable socket boot emerging from stainless shell
    for sx in (-1.0, 1.0):
        for sy in (-1.0, 1.0):
            # Inner ring tucked inside shell, outer chamfered lip protruding 0.38 m along X and canted downward
            y0 = sy * y_off
            x0 = sx * (x_surf - 0.18)
            x1 = sx * (x_surf + 0.34)
            z_drop = -0.36 - 0.14 * (1.0 - u)
            rad_in = 0.26
            rad_out = 0.19
            ring_a = []
            ring_b = []
            for m in range(6):
                ang = 2.0 * math.pi * m / 6.0
                dy = math.cos(ang)
                dz = math.sin(ang)
                ring_a.append(bm.verts.new((x0, y0 + dy * rad_in, za + dz * rad_in)))
                ring_b.append(bm.verts.new((x1, y0 + dy * rad_out, za + z_drop + dz * rad_out)))
            for m in range(6):
                mn = (m + 1) % 6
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
    "Stonecutters Bridge duplex stainless-steel upper tower with vertical lighting slots & cable hoods (175..293 m), Blender 5.2.6 LTS."
)
