"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/chi-lin/censer.py -- src/landmarks/chi-lin/close/censer.js
Tang-dynasty sculpted bronze lotus incense lantern (銅蓮花寶燈 / 大香爐) at the centre of the Second Courtyard.
Metres, origin at base centre on octagonal marble plinth, Z up. Total height ~2.75 m.
Ref: Chi Lin Nunnery, Hong Kong (6993841667).jpg & (6993843949).jpg.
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


def add_lathe(profile, segs=18, phase=0.0, wave_amp=0.0, wave_z0=0.0, wave_z1=0.0):
    rings = []
    for r, z in profile:
        ring = []
        for k in range(segs):
            a = phase + k * 2.0 * math.pi / segs
            rr = r
            if wave_amp > 0.0 and wave_z0 <= z <= wave_z1:
                rr *= 1.0 + wave_amp * math.cos(segs * 0.5 * a)
            ring.append(bm.verts.new(Vector((rr * math.cos(a), rr * math.sin(a), z))))
        rings.append(ring)
    for i in range(len(rings) - 1):
        r0, r1 = rings[i], rings[i + 1]
        for j in range(segs):
            jn = (j + 1) % segs
            bm.faces.new((r0[j], r0[jn], r1[jn], r1[j]))
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])


# 1. Flared octagonal lotus base & waisted pedestal (z=0..0.92)
add_lathe([
    (0.64, 0.00), (0.62, 0.08), (0.50, 0.18), (0.38, 0.30),
    (0.32, 0.44), (0.42, 0.56), (0.58, 0.72), (0.66, 0.86), (0.56, 0.94),
], segs=16, phase=0.0, wave_amp=0.08, wave_z0=0.52, wave_z1=0.90)

# 2. Openwork bulbous lotus cauldron body (z=0.92..1.72)
add_lathe([
    (0.46, 0.92), (0.56, 1.06), (0.64, 1.24), (0.66, 1.42),
    (0.60, 1.58), (0.50, 1.72),
], segs=16, phase=math.pi / 16.0, wave_amp=0.06, wave_z0=1.04, wave_z1=1.60)

# 3. Broad scalloped octagonal Tang lotus canopy roof (z=1.70..2.18)
canopy_rings = []
for rad, zbase, flare in [
    (1.06, 1.78, 0.075),
    (0.92, 1.76, 0.035),
    (0.70, 1.88, 0.018),
    (0.46, 2.02, 0.008),
    (0.28, 2.14, 0.000),
]:
    ring = []
    for k in range(16):
        a = k * math.pi / 8.0
        is_c = (k % 2 == 0)
        rr = rad * (1.06 if is_c else 0.91)
        zz = zbase + (flare if is_c else 0.0)
        ring.append(bm.verts.new(Vector((rr * math.cos(a), rr * math.sin(a), zz))))
    canopy_rings.append(ring)
for i in range(len(canopy_rings) - 1):
    r0, r1 = canopy_rings[i], canopy_rings[i + 1]
    for j in range(16):
        jn = (j + 1) % 16
        bm.faces.new((r0[j], r0[jn], r1[jn], r1[j]))
bm.faces.new(list(reversed(canopy_rings[0])))
bm.faces.new(canopy_rings[-1])

# 4. Flaming lotus halo & crown ring framing the glowing orb (z=2.14..2.74)
add_lathe([
    (0.30, 2.14), (0.36, 2.22), (0.28, 2.30), (0.22, 2.36),
    (0.27, 2.48), (0.24, 2.60), (0.14, 2.69), (0.02, 2.75),
], segs=14, phase=0.0)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
sharp = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0.0) > 0.72]
if sharp:
    bmesh.ops.split_edges(bm, edges=sharp)

mesh = bpy.data.meshes.new("ChiLinLotusCenser")
bm.to_mesh(mesh)
bm.free()

write_mesh(mesh, "chiLinLotusCenser", sys.argv[sys.argv.index("--") + 1],
           "Chi Lin Nunnery Tang bronze lotus censer lantern, Blender 5.2.6 LTS, 0.1 mm units.")
