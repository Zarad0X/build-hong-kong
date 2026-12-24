"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/chi-lin/censer.py -- src/landmarks/chi-lin/close/censer.js
Tang-dynasty sculpted bronze lotus incense lantern (銅蓮花寶燈 / 大香爐) at the centre of the Second Courtyard.
Metres, origin at base centre on octagonal marble plinth, Z up. Total height ~2.52 m (with open lotus calyx
framing a glowing warm-gold glass orb at z=2.55..2.86 in Three.js, ref: 19.jpg, 20.jpg, 42.jpg).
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


def add_lathe(profile, segs=16, phase=0.0, wave_amp=0.0, wave_z0=0.0, wave_z1=0.0):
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


# 1. Stepped octagonal lotus foot & deeply sculpted waisted pedestal (z=0..0.98, ref 19.jpg)
add_lathe([
    (0.68, 0.00), (0.66, 0.07), (0.56, 0.14), (0.44, 0.22),
    (0.32, 0.34), (0.28, 0.46), (0.36, 0.56), (0.54, 0.68),
    (0.68, 0.80), (0.64, 0.88), (0.44, 0.96),
], segs=16, phase=0.0, wave_amp=0.09, wave_z0=0.52, wave_z1=0.88)

# 2. Recessed ornate neck & broad multi-tiered lotus cauldron body (z=0.96..1.84)
add_lathe([
    (0.38, 0.96), (0.48, 1.08), (0.64, 1.24), (0.72, 1.40),
    (0.66, 1.54), (0.52, 1.66), (0.58, 1.76), (0.48, 1.84),
], segs=16, phase=math.pi / 16.0, wave_amp=0.08, wave_z0=1.18, wave_z1=1.62)

# 3. Broad sweeping octagonal lotus canopy with dramatic upturned corner petals (z=1.82..2.26)
canopy_rings = []
for rad, zbase, flare in [
    (1.04, 1.90, 0.095),
    (0.90, 1.88, 0.048),
    (0.70, 1.98, 0.022),
    (0.48, 2.12, 0.010),
    (0.32, 2.24, 0.000),
]:
    ring = []
    for k in range(16):
        a = k * math.pi / 8.0
        is_c = (k % 2 == 0)
        rr = rad * (1.08 if is_c else 0.89)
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

# 4. Flared lotus calyx crown cradle supporting the warm glowing golden finial orb (z=2.24..2.52, ref 19.jpg)
add_lathe([
    (0.32, 2.24), (0.38, 2.31), (0.28, 2.38), (0.34, 2.46),
    (0.30, 2.52), (0.18, 2.50),
], segs=16, phase=0.0, wave_amp=0.08, wave_z0=2.36, wave_z1=2.52)

# 4 delicate openwork halo ribs arching around the warm gold finial orb (z=2.48..2.94)
for k in range(4):
    a = k * math.pi * 0.5 + math.pi * 0.25
    ca, sa = math.cos(a), math.sin(a)
    pts = [
        (0.24, 2.48), (0.32, 2.60), (0.30, 2.75), (0.18, 2.88), (0.04, 2.94),
    ]
    rib_rings = []
    for r, z in pts:
        cx, cy = r * ca, r * sa
        tx, ty = -sa * 0.022, ca * 0.022
        nx, ny = ca * 0.022, sa * 0.022
        rib_rings.append([
            bm.verts.new(Vector((cx - tx - nx, cy - ty - ny, z))),
            bm.verts.new(Vector((cx + tx - nx, cy + ty - ny, z))),
            bm.verts.new(Vector((cx + tx + nx, cy + ty + ny, z))),
            bm.verts.new(Vector((cx - tx + nx, cy - ty + ny, z))),
        ])
    for i in range(len(rib_rings) - 1):
        r0, r1 = rib_rings[i], rib_rings[i + 1]
        for j in range(4):
            jn = (j + 1) % 4
            bm.faces.new((r0[j], r0[jn], r1[jn], r1[j]))
    bm.faces.new(list(reversed(rib_rings[0])))
    bm.faces.new(rib_rings[-1])

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
sharp = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0.0) > 0.72]
if sharp:
    bmesh.ops.split_edges(bm, edges=sharp)

mesh = bpy.data.meshes.new("ChiLinLotusCenser")
bm.to_mesh(mesh)
bm.free()

write_mesh(mesh, "chiLinLotusCenser", sys.argv[sys.argv.index("--") + 1],
           "Chi Lin Nunnery Tang bronze lotus censer lantern, Blender 5.2.6 LTS, 0.1 mm units.")
