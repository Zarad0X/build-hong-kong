"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/stonecutters/tower_lantern.py -- src/landmarks/stonecutters/close/tower-lantern.js
Sculpted stainless-steel architectural lantern frame continuing the tower taper (+293..+297.65 m),
16 vertical mullions, internal lamp truss rings, recessed circular steel-grating inspection roof
platform with 16 radial steel structural ribs (ref: 09.jpg), and tall slender lightning mast (ref: 15.jpg).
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


def add_annulus_loft(bm, profile_rz, segs=36, close_loop=True):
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


def add_taper_cyl(bm, cx, cy, z0, z1, r0, r1, segs=12):
    b = [bm.verts.new((cx + r0 * math.cos(2 * math.pi * i / segs), cy + r0 * math.sin(2 * math.pi * i / segs), z0)) for i in range(segs)]
    t = [bm.verts.new((cx + r1 * math.cos(2 * math.pi * i / segs), cy + r1 * math.sin(2 * math.pi * i / segs), z1)) for i in range(segs)]
    for i in range(segs):
        j = (i + 1) % segs
        bm.faces.new((b[i], b[j], t[j], t[i]))
    bm.faces.new(t)
    bm.faces.new(list(reversed(b)))


# 1. Flush tapered lower lantern sill ring (Z = 293.0..293.48 m, r = 3.51 -> 3.49 m — continues shaft taper!)
add_annulus_loft(bm, [
    (2.80, 293.00),
    (3.52, 293.00),
    (3.53, 293.42),
    (3.46, 293.48),
    (2.80, 293.48),
], segs=36)

# 2. Mid-height slim horizontal transom ring (Z = 295.22..295.38 m)
add_annulus_loft(bm, [
    (3.26, 295.22),
    (3.48, 295.23),
    (3.48, 295.37),
    (3.26, 295.38),
], segs=36)

# 3. Flush tapered top parapet rim (NO overhanging flat disc lid! Smooth continuation to r = 3.44 m)
add_annulus_loft(bm, [
    (2.96, 297.02),
    (3.46, 297.02),
    (3.45, 297.58),
    (3.38, 297.68),
    (3.04, 297.68),
    (2.96, 297.28),
], segs=36)

# 4. Recessed inner service hub ring + steel-grating platform beams (Z = 297.10..297.42 m, ref: 09.jpg!)
add_annulus_loft(bm, [
    (1.20, 297.10),
    (1.62, 297.10),
    (1.62, 297.42),
    (1.20, 297.42),
], segs=24)

# Concentric recessed steel-grating deck rings (creating open ribbed walkway grating seen in 09.jpg)
for r_bar in (1.92, 2.24, 2.56, 2.84):
    add_annulus_loft(bm, [
        (r_bar - 0.045, 297.26),
        (r_bar + 0.045, 297.26),
        (r_bar + 0.045, 297.38),
        (r_bar - 0.045, 297.38),
    ], segs=32)

# Inner central roof deck floor beneath grating (Z = 297.06 m)
cap_top = [bm.verts.new((3.04 * math.cos(2 * math.pi * i / 24), 3.04 * math.sin(2 * math.pi * i / 24), 297.12)) for i in range(24)]
cap_bot = [bm.verts.new((3.04 * math.cos(2 * math.pi * i / 24), 3.04 * math.sin(2 * math.pi * i / 24), 296.95)) for i in range(24)]
bm.faces.new(cap_top)
bm.faces.new(list(reversed(cap_bot)))

# 5. 16 crisp vertical mullions + 16 radial steel platform ribs + interior lamp-rack trusswork!
num_mullions = 16
for i in range(num_mullions):
    a = 2.0 * math.pi * i / num_mullions
    ca, sa = math.cos(a), math.sin(a)
    tx, ty = -sa, ca
    # Vertical exterior mullion fin (r = 3.24..3.51 -> 3.45, keeping Spatial Probe #4 right at ~11.5 m!)
    r_in, r_out = 3.24, 3.51
    hw_in, hw_out = 0.088, 0.056
    z0, z1 = 293.42, 297.06
    bot = [
        bm.verts.new((r_in * ca - hw_in * tx, r_in * sa - hw_in * ty, z0)),
        bm.verts.new((r_out * ca - hw_out * tx, r_out * sa - hw_out * ty, z0)),
        bm.verts.new((r_out * ca + hw_out * tx, r_out * sa + hw_out * ty, z0)),
        bm.verts.new((r_in * ca + hw_in * tx, r_in * sa + hw_in * ty, z0)),
    ]
    top = [
        bm.verts.new(((r_in - 0.05) * ca - hw_in * tx, (r_in - 0.05) * sa - hw_in * ty, z1)),
        bm.verts.new(((r_out - 0.06) * ca - hw_out * tx, (r_out - 0.06) * sa - hw_out * ty, z1)),
        bm.verts.new(((r_out - 0.06) * ca + hw_out * tx, (r_out - 0.06) * sa + hw_out * ty, z1)),
        bm.verts.new(((r_in - 0.05) * ca + hw_in * tx, (r_in - 0.05) * sa + hw_in * ty, z1)),
    ]
    for k in range(4):
        kn = (k + 1) % 4
        bm.faces.new((bot[k], bot[kn], top[kn], top[k]))
    bm.faces.new(list(reversed(bot)))
    bm.faces.new(top)

    # Radial top steel structural rib connecting central hub to rim parapet (ref: 09.jpg!)
    r_a, r_b = 1.48, 3.12
    hw = 0.055
    rb0, rb1 = 297.12, 297.46
    rib_b = [
        bm.verts.new((r_a * ca - hw * tx, r_a * sa - hw * ty, rb0)),
        bm.verts.new((r_b * ca - hw * tx, r_b * sa - hw * ty, rb0)),
        bm.verts.new((r_b * ca + hw * tx, r_b * sa + hw * ty, rb0)),
        bm.verts.new((r_a * ca + hw * tx, r_a * sa + hw * ty, rb0)),
    ]
    rib_t = [
        bm.verts.new((r_a * ca - hw * tx, r_a * sa - hw * ty, rb1)),
        bm.verts.new((r_b * ca - hw * tx, r_b * sa - hw * ty, rb1)),
        bm.verts.new((r_b * ca + hw * tx, r_b * sa + hw * ty, rb1)),
        bm.verts.new((r_a * ca + hw * tx, r_a * sa + hw * ty, rb1)),
    ]
    for k in range(4):
        kn = (k + 1) % 4
        bm.faces.new((rib_b[k], rib_b[kn], rib_t[kn], rib_t[k]))
    bm.faces.new(rib_t)

    # Interior structural steel column visible through translucent blue-green glass (every 2nd bay)
    if i % 2 == 0:
        add_taper_cyl(bm, 2.74 * ca, 2.74 * sa, 293.45, 297.02, 0.075, 0.075, 6)

# Internal circular lamp-truss ring visible through translucent glazing (Z = 294.5 & 296.0 m)
for z_ring in (294.45, 296.05):
    add_annulus_loft(bm, [
        (2.62, z_ring - 0.06),
        (2.86, z_ring - 0.06),
        (2.86, z_ring + 0.06),
        (2.62, z_ring + 0.06),
    ], segs=24)

# 6. Central service turret hub + tall slender steel lightning mast (ref: 15.jpg — rises 3.8 m above rim!)
add_taper_cyl(bm, 0.0, 0.0, 297.10, 297.72, 0.86, 0.62, 16)
add_taper_cyl(bm, 0.0, 0.0, 297.70, 301.20, 0.085, 0.028, 10)
# Twin slender peripheral aviation-beacon posts on opposite rim sides
for side in (-1.0, 1.0):
    add_taper_cyl(bm, 0.0, side * 2.25, 297.35, 298.85, 0.055, 0.032, 8)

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
    "Stonecutters Bridge tapered lantern frame, recessed grating roof & slender lightning mast (+293..+301.2 m), Blender 5.2.6 LTS.",
    stable=True,
)
