"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/chi-lin/finial.py -- src/landmarks/chi-lin/close/finial.js
Tang-dynasty gilded lotus-stupa roof finial (鎏金寶頂) crowning the pyramidal roofs of Bell & Drum Towers.
Metres, origin at apex base on pyramidal roof, Z up. Total height ~1.55 m.
Ref: Hong Kong - Chi Lin Nunnery main building.jpg & Chi Lin Nunnery (218927973).jpeg.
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


# 1. Square-to-octagonal plinth seat (露盤) resting over the 4 converging hip ridges (z=0..0.34)
add_lathe([
    (0.68, 0.00), (0.64, 0.14), (0.58, 0.24), (0.62, 0.30), (0.52, 0.36),
], segs=4, phase=math.pi / 4.0)

# 2. Sculpted upturned lotus-petal seat (仰蓮座, z=0.34..0.72)
add_lathe([
    (0.44, 0.34), (0.52, 0.44), (0.56, 0.56), (0.48, 0.66), (0.36, 0.72),
], segs=16, phase=0.0, wave_amp=0.08, wave_z0=0.40, wave_z1=0.66)

# 3. Fluted waist, equatorial ring & flaming lotus jewel orb (寶瓶・寶珠, z=0.72..1.58)
add_lathe([
    (0.32, 0.72), (0.28, 0.80), (0.38, 0.88), (0.42, 0.96),
    (0.32, 1.04), (0.24, 1.10), (0.33, 1.22), (0.34, 1.32),
    (0.25, 1.44), (0.12, 1.53), (0.02, 1.59),
], segs=16, phase=0.0)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
sharp = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0.0) > 0.72]
if sharp:
    bmesh.ops.split_edges(bm, edges=sharp)

mesh = bpy.data.meshes.new("ChiLinBaoDing")
bm.to_mesh(mesh)
bm.free()

write_mesh(mesh, "chiLinBaoDing", sys.argv[sys.argv.index("--") + 1],
           "Chi Lin Nunnery gilded Tang lotus-stupa tower finial, Blender 5.2.6 LTS, 0.1 mm units.")
