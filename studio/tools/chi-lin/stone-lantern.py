"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/chi-lin/stone-lantern.py -- src/landmarks/chi-lin/close/stone-lantern.js
Carved white granite Tang pagoda lantern (白石燈籠) flanking the grand stairs to Hall of Celestial Kings.
Metres, origin at base centre on courtyard pavement, Z up. Total height ~4.05 m.
Ref: Chi Lin Nunnery 8, Mar 06.JPG & Chi Lin Nunnery 11, Mar 06.JPG & Chi Lin Nunnery (218927973).jpeg.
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
bm = bmesh.new()


def add_lathe(profile, segs=8, phase=math.pi / 8.0, petal_amp=0.0, petal_z0=0.0, petal_z1=0.0):
    rings = []
    for r, z in profile:
        ring = []
        for k in range(segs):
            a = phase + k * 2.0 * math.pi / segs
            rr = r
            if petal_amp > 0.0 and petal_z0 <= z <= petal_z1:
                rr *= 1.0 + petal_amp * math.cos(segs * 0.5 * a)
            ring.append(bm.verts.new(Vector((rr * math.cos(a), rr * math.sin(a), z))))
        rings.append(ring)
    for i in range(len(rings) - 1):
        r0, r1 = rings[i], rings[i + 1]
        for j in range(segs):
            jn = (j + 1) % segs
            bm.faces.new((r0[j], r0[jn], r1[jn], r1[j]))
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])


def add_box(cx, cy, cz, sx, sy, sz):
    hx, hy, hz = sx * 0.5, sy * 0.5, sz * 0.5
    r0 = [bm.verts.new(Vector((cx + x, cy + y, cz - hz))) for x, y in ((-hx, -hy), (hx, -hy), (hx, hy), (-hx, hy))]
    r1 = [bm.verts.new(Vector((cx + x, cy + y, cz + hz))) for x, y in ((-hx, -hy), (hx, -hy), (hx, hy), (-hx, hy))]
    for j in range(4):
        jn = (j + 1) % 4
        bm.faces.new((r0[j], r0[jn], r1[jn], r1[j]))
    bm.faces.new(list(reversed(r0)))
    bm.faces.new(r1)


# 1. Octagonal carved lotus pedestal base (z=0..0.72)
base_prof = [
    (0.58, 0.00), (0.58, 0.14), (0.48, 0.22), (0.52, 0.34),
    (0.56, 0.44), (0.46, 0.56), (0.34, 0.64), (0.28, 0.72),
]
add_lathe(base_prof, segs=16, phase=math.pi / 16.0, petal_amp=0.06, petal_z0=0.30, petal_z1=0.58)

# 2. Tall octagonal granite shaft (z=0.72..2.12)
add_lathe([(0.245, 0.72), (0.235, 2.12)], segs=8, phase=math.pi / 8.0)

# 3. Carved double-tier lotus capital platform (中台, z=2.12..2.54)
cap_prof = [
    (0.25, 2.12), (0.36, 2.20), (0.48, 2.30), (0.54, 2.38),
    (0.54, 2.48), (0.48, 2.54),
]
add_lathe(cap_prof, segs=16, phase=math.pi / 16.0, petal_amp=0.05, petal_z0=2.20, petal_z1=2.42)

# 4. Pierced square/octagonal firebox chamber (火袋, 6 carved corner pillars, z=2.54..3.04)
add_lathe([(0.34, 2.54), (0.34, 2.60)], segs=6, phase=0.0)
for k in range(6):
    a = k * math.pi / 3.0
    add_box(0.31 * math.cos(a), 0.31 * math.sin(a), 2.81, 0.085, 0.085, 0.44)
add_lathe([(0.36, 3.00), (0.38, 3.06)], segs=6, phase=0.0)

# 5. Sweeping carved white stone hexagonal pagoda roof (笠, z=3.04..3.48)
roof_rings = []
for rad, zbase, flare in [
    (0.76, 3.12, 0.085),
    (0.64, 3.10, 0.040),
    (0.46, 3.22, 0.020),
    (0.28, 3.36, 0.008),
    (0.18, 3.46, 0.000),
]:
    ring = []
    for k in range(12):
        a = k * math.pi / 6.0
        is_c = (k % 2 == 0)
        rr = rad * (1.07 if is_c else 0.89)
        zz = zbase + (flare if is_c else 0.0)
        ring.append(bm.verts.new(Vector((rr * math.cos(a), rr * math.sin(a), zz))))
    roof_rings.append(ring)
for i in range(len(roof_rings) - 1):
    r0, r1 = roof_rings[i], roof_rings[i + 1]
    for j in range(12):
        jn = (j + 1) % 12
        bm.faces.new((r0[j], r0[jn], r1[jn], r1[j]))
bm.faces.new(list(reversed(roof_rings[0])))
bm.faces.new(roof_rings[-1])

# 6. Multi-tiered carved lotus stupa spire finial (寶珠・相輪, z=3.46..4.08)
spire_prof = [
    (0.20, 3.46), (0.24, 3.52), (0.16, 3.58), (0.22, 3.64),
    (0.14, 3.70), (0.18, 3.77), (0.11, 3.84), (0.15, 3.92),
    (0.13, 3.99), (0.07, 4.05), (0.015, 4.09),
]
add_lathe(spire_prof, segs=12, phase=0.0)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
sharp = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0.0) > 0.72]
if sharp:
    bmesh.ops.split_edges(bm, edges=sharp)

mesh = bpy.data.meshes.new("ChiLinStoneLantern")
bm.to_mesh(mesh)
bm.free()

write_mesh(mesh, "chiLinStoneLantern", sys.argv[sys.argv.index("--") + 1],
           "Chi Lin Nunnery carved white granite Tang pagoda lantern, Blender 5.2.6 LTS, 0.1 mm units.")
