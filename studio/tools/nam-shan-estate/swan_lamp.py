"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/nam-shan-estate/swan_lamp.py -- src/landmarks/nam-shan-estate/close/swan-lamp.js
Nam Shan Estate podium playground & courtyard classic curved swan-neck lamppost with cobra-head luminaire.
Metres, base centered at (0,0,0), arm sweeps toward +X, Z up (maps to Three.js Y).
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


def add_loft(bm, spine_r, segs=10, cap_ends=True):
    rings = []
    n = len(spine_r)
    for i, (p, rad) in enumerate(spine_r):
        if i == 0:
            t = (spine_r[1][0] - p).normalized()
        elif i == n - 1:
            t = (p - spine_r[i - 1][0]).normalized()
        else:
            t = (spine_r[i + 1][0] - spine_r[i - 1][0]).normalized()
        ref = Vector((0.0, 1.0, 0.0)) if abs(t.y) < 0.85 else Vector((1.0, 0.0, 0.0))
        u = t.cross(ref).normalized()
        v = t.cross(u).normalized()
        ring = []
        for s in range(segs):
            a = 2.0 * math.pi * s / segs
            ring.append(bm.verts.new(p + (u * math.cos(a) + v * math.sin(a)) * rad))
        rings.append(ring)
    for i in range(n - 1):
        r0, r1 = rings[i], rings[i + 1]
        for s in range(segs):
            sn = (s + 1) % segs
            bm.faces.new((r0[s], r0[sn], r1[sn], r1[s]))
    if cap_ends:
        bm.faces.new(list(reversed(rings[0])))
        bm.faces.new(rings[-1])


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
    bm.faces.new((vs[3], vs[2], vs[1], vs[0]))
    bm.faces.new((vs[4], vs[5], vs[6], vs[7]))
    for i in range(4):
        j = (i + 1) % 4
        bm.faces.new((vs[i], vs[j], vs[j + 4], vs[i + 4]))


bm = bmesh.new()

# 1. Stepped square concrete anchor plinth at ground/podium level (seen in 2024 playground photos)
add_box(bm, 0.0, 0.0, 0.15, 0.28, 0.28, 0.30)
add_box(bm, 0.0, 0.0, 0.32, 0.23, 0.23, 0.05)

# 2. Lower thicker steel trunk + junction collar + slender upper shaft + sweeping swan-neck curve
spine = [
    (Vector((0.0, 0.0, 0.34)), 0.072),
    (Vector((0.0, 0.0, 1.38)), 0.066),
    (Vector((0.0, 0.0, 1.44)), 0.076),  # collar ring
    (Vector((0.0, 0.0, 1.50)), 0.048),
    (Vector((0.0, 0.0, 3.25)), 0.040),
]
# Smooth curved swan-neck arm rising from z=3.25 to crown z=4.48 and reaching x=0.92
arm_steps = 12
for k in range(1, arm_steps + 1):
    t = k / arm_steps
    # Cubic Bezier curve: P0=(0,3.25), P1=(0,4.35), P2=(0.35,4.68), P3=(0.94,4.42)
    u = 1.0 - t
    x = 3.0 * u * t * t * 0.35 + (t ** 3) * 0.94
    z = (u ** 3) * 3.25 + 3.0 * u * u * t * 4.35 + 3.0 * u * t * t * 4.68 + (t ** 3) * 4.42
    rad = 0.040 - 0.012 * t
    spine.append((Vector((x, 0.0, z)), rad))

add_loft(bm, spine, segs=10, cap_ends=True)

# 3. Sculpted oval cobra-head luminaire housing at tip of swan-neck
hood_profile = [
    (Vector((0.88, 0.0, 4.44)), 0.042, 0.038),
    (Vector((0.98, 0.0, 4.44)), 0.088, 0.058),
    (Vector((1.12, 0.0, 4.41)), 0.105, 0.062),
    (Vector((1.24, 0.0, 4.38)), 0.082, 0.048),
    (Vector((1.31, 0.0, 4.36)), 0.025, 0.018),
]
hood_rings = []
segs = 10
for p, ry, rz in hood_profile:
    ring = []
    for s in range(segs):
        a = 2.0 * math.pi * s / segs
        ring.append(bm.verts.new(p + Vector((0.0, ry * math.cos(a), rz * math.sin(a)))))
    hood_rings.append(ring)
for i in range(len(hood_rings) - 1):
    r0, r1 = hood_rings[i], hood_rings[i + 1]
    for s in range(segs):
        sn = (s + 1) % segs
        bm.faces.new((r0[s], r0[sn], r1[sn], r1[s]))
bm.faces.new(list(reversed(hood_rings[0])))
bm.faces.new(hood_rings[-1])

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("NamShanSwanLamp")
bm.to_mesh(mesh)
bm.free()

write_mesh(
    mesh,
    "nseSwanLamp",
    sys.argv[sys.argv.index("--") + 1],
    "Nam Shan Estate podium curved swan-neck lamppost with cobra-head luminaire (Blender 5.2.6 LTS), 0.1 mm units.",
)
