"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/kwc-park/pavilion-finial.py -- src/landmarks/kwc-park/close/pavilion-finial.js
Jiangnan slender lotus-gourd roof finial spire (江南寶瓶尖頂屋剎) crowning Mountain View Pavilion,
Lung Nam Pavilion, Twin Pavilion, Brook Chamber & Yuk Tong Pavilion roofs.
Metres, origin at roof ridge/apex seat, Z up. Total height ~1.65 m.
Ref: Mountain View Pavilion.jpg.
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


def add_lathe(profile, segs=16, phase=0.0, wave_amp=0.0, z0=0.0, z1=0.0):
    rings = []
    for r, z in profile:
        ring = []
        for k in range(segs):
            a = phase + k * 2.0 * math.pi / segs
            rr = r * (1.0 + wave_amp * math.cos(segs * 0.5 * a)) if (wave_amp > 0.0 and z0 <= z <= z1) else r
            ring.append(bm.verts.new(Vector((rr * math.cos(a), rr * math.sin(a), z))))
        rings.append(ring)
    for i in range(len(rings) - 1):
        for j in range(segs):
            jn = (j + 1) % segs
            bm.faces.new((rings[i][j], rings[i][jn], rings[i + 1][jn], rings[i + 1][j]))
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])


# Octagonal base collar resting on converging hip ridges
add_lathe([
    (0.32, 0.00), (0.30, 0.09), (0.24, 0.16), (0.27, 0.21), (0.20, 0.26),
], segs=8, phase=math.pi / 8.0)

# Sculpted lotus petal bowl & slender Qing gourd spire (寶瓶與長剎針 seen clearly atop Mountain View Pavilion!)
add_lathe([
    (0.18, 0.25), (0.25, 0.34), (0.26, 0.43), (0.19, 0.52), (0.13, 0.58),
    (0.19, 0.68), (0.21, 0.78), (0.15, 0.88), (0.09, 0.96),
    (0.12, 1.04), (0.07, 1.12), (0.052, 1.26), (0.036, 1.44), (0.018, 1.60), (0.008, 1.66),
], segs=14, wave_amp=0.07, z0=0.30, z1=0.50)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
sharp = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0.0) > 0.72]
if sharp:
    bmesh.ops.split_edges(bm, edges=sharp)

mesh = bpy.data.meshes.new("KwcParkPavilionFinial")
bm.to_mesh(mesh)
bm.free()

write_mesh(mesh, "kwcParkPavilionFinial", sys.argv[sys.argv.index("--") + 1],
           "Kowloon Walled City Park Jiangnan lotus-gourd pavilion roof spire, Blender 5.2.6 LTS, 0.1 mm units.")
