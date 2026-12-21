"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/stonecutters/tower_lantern.py -- src/landmarks/stonecutters/close/tower-lantern.js
Sculpted stainless-steel architectural lantern frame, 16 mullions, crown cornice,
and twin lightning/aviation finial mast crowning Stonecutters Bridge towers (+293 to +298 m).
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

bm = bmesh.new()


def add_annulus_loft(bm, profile_rz, segs=32, close_loop=True):
    """Revolve a closed (r, z) polygon around Z axis."""
    rings = []
    for r, z in profile_rz:
        ring = []
        for i in range(segs):
            a = 2.0 * math.pi * i / segs
            ring.append(bm.verts.new((r * math.cos(a), r * math.sin(a), z)))
        rings.append(ring)
    m = len(rings)
    steps = m if close_loop else m - 1
    for k in range(steps):
        r0 = rings[k]
        r1 = rings[(k + 1) % m]
        for i in range(segs):
            j = (i + 1) % segs
            bm.faces.new((r0[i], r0[j], r1[j], r1[i]))


# 1. Lower stainless-steel lantern sill cornice ring (Z = 293.0..293.55 m)
add_annulus_loft(bm, [
    (2.90, 293.00),
    (3.56, 293.00),
    (3.64, 293.18),
    (3.62, 293.46),
    (3.48, 293.55),
    (2.90, 293.55),
], segs=32)

# 2. Mid-height horizontal architectural transom ring (Z = 295.20..295.42 m)
add_annulus_loft(bm, [
    (3.30, 295.20),
    (3.54, 295.22),
    (3.54, 295.40),
    (3.30, 295.42),
], segs=32)

# 3. Upper stainless-steel lantern crown cornice & roof parapet (Z = 297.10..297.80 m)
add_annulus_loft(bm, [
    (2.75, 297.10),
    (3.54, 297.10),
    (3.66, 297.32),
    (3.64, 297.62),
    (3.45, 297.78),
    (2.85, 297.78),
    (2.75, 297.52),
], segs=32)

# 4. Recessed circular maintenance roof deck plate (Z = 297.48 m)
cap_top = [bm.verts.new((2.82 * math.cos(2 * math.pi * i / 24), 2.82 * math.sin(2 * math.pi * i / 24), 297.52)) for i in range(24)]
cap_bot = [bm.verts.new((2.82 * math.cos(2 * math.pi * i / 24), 2.82 * math.sin(2 * math.pi * i / 24), 297.12)) for i in range(24)]
bm.faces.new(cap_top)
bm.faces.new(list(reversed(cap_bot)))

# 5. 16 crisp beveled vertical stainless-steel lantern mullions (Z = 293.50..297.15 m)
num_mullions = 16
for i in range(num_mullions):
    a = 2.0 * math.pi * i / num_mullions
    ca, sa = math.cos(a), math.sin(a)
    tx, ty = -sa, ca  # tangent
    # Trapezoidal mullion fin projecting outward cleanly past the glass drum
    r_in, r_out = 3.24, 3.57
    hw_in, hw_out = 0.095, 0.062
    z0, z1 = 293.48, 297.14
    bot = [
        bm.verts.new((r_in * ca - hw_in * tx, r_in * sa - hw_in * ty, z0)),
        bm.verts.new((r_out * ca - hw_out * tx, r_out * sa - hw_out * ty, z0)),
        bm.verts.new((r_out * ca + hw_out * tx, r_out * sa + hw_out * ty, z0)),
        bm.verts.new((r_in * ca + hw_in * tx, r_in * sa + hw_in * ty, z0)),
    ]
    top = [
        bm.verts.new(((r_in - 0.04) * ca - hw_in * tx, (r_in - 0.04) * sa - hw_in * ty, z1)),
        bm.verts.new(((r_out - 0.04) * ca - hw_out * tx, (r_out - 0.04) * sa - hw_out * ty, z1)),
        bm.verts.new(((r_out - 0.04) * ca + hw_out * tx, (r_out - 0.04) * sa + hw_out * ty, z1)),
        bm.verts.new(((r_in - 0.04) * ca + hw_in * tx, (r_in - 0.04) * sa + hw_in * ty, z1)),
    ]
    for k in range(4):
        kn = (k + 1) % 4
        bm.faces.new((bot[k], bot[kn], top[kn], top[k]))
    bm.faces.new(list(reversed(bot)))
    bm.faces.new(top)

# 6. Central aviation-beacon mast & service turret hub (reaching exactly Z = 298.0 m)
def add_taper_cyl(bm, cx, cy, z0, z1, r0, r1, segs=12):
    b = [bm.verts.new((cx + r0 * math.cos(2 * math.pi * i / segs), cy + r0 * math.sin(2 * math.pi * i / segs), z0)) for i in range(segs)]
    t = [bm.verts.new((cx + r1 * math.cos(2 * math.pi * i / segs), cy + r1 * math.sin(2 * math.pi * i / segs), z1)) for i in range(segs)]
    for i in range(segs):
        j = (i + 1) % segs
        bm.faces.new((b[i], b[j], t[j], t[i]))
    bm.faces.new(t)
    bm.faces.new(list(reversed(b)))


add_taper_cyl(bm, 0.0, 0.0, 297.50, 297.92, 0.95, 0.72, 16)
add_taper_cyl(bm, 0.0, 0.0, 297.90, 298.00, 0.14, 0.08, 10)
# Twin slender peripheral lightning rods flanking the crown
for side in (-1.0, 1.0):
    add_taper_cyl(bm, 0.0, side * 2.15, 297.50, 298.00, 0.08, 0.04, 8)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

mesh = bpy.data.meshes.new("StonecuttersLanternFrame")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("StonecuttersLanternFrame", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

edge_split = obj.modifiers.new("CrispMullions", "EDGE_SPLIT")
edge_split.split_angle = math.radians(32.0)
edge_split.use_edge_angle = True
bpy.ops.object.modifier_apply(modifier=edge_split.name)

write_mesh(
    obj.data,
    "makeStonecuttersLanternFrame",
    sys.argv[sys.argv.index("--") + 1],
    "Stonecutters Bridge tower-tip stainless-steel lantern mullion crown (+293..+298 m), Blender 5.2.6 LTS."
)
