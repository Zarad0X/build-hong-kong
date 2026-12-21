"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/kwc-park/taihu-rock.py -- src/landmarks/kwc-park/close/taihu-rock.js
Sculpted porous Taihu limestone garden rockery cluster (太湖石疊山置石) used across
Mountain View Pavilion rockery base, Southern Pond & Waterfall shoreline, Six Arts Terrace
(Jackie Pullinger Rock), Commander Rock and Yamen forecourt.
Metres, origin at base center (~2.6 m × 2.0 m × 2.1 m tall), Z up.
Ref: Mountain View Pavilion.jpg & Lung Nam Pavilion.jpg.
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


def add_karst_lobe(cx, cy, cz, rx, ry, rz, phase, subs=2):
    sub = bmesh.new()
    bmesh.ops.create_icosphere(sub, subdivisions=subs, radius=1.0)
    for v in sub.verts:
        x, y, z = v.co.x, v.co.y, v.co.z
        # Multi-frequency stratified limestone fracture + karst scoops
        n1 = math.sin(x * 3.4 + y * 4.1 + z * 5.2 + phase)
        n2 = math.cos(z * 7.8 - x * 4.7 + y * 3.9 + phase * 1.7)
        strata = 0.08 * math.sin((z * rz + cz) * 9.0 + x * 2.0)
        # Taper base slightly and create overhanging craggy shoulders
        overhang = 1.0 + 0.18 * z - 0.12 * (z ** 2)
        d = 1.0 + 0.16 * n1 + 0.09 * n2 + strata
        vx = cx + x * rx * d * overhang
        vy = cy + y * ry * d * overhang
        vz = max(-0.08, cz + z * rz * (0.95 + 0.12 * n1))
        v.co = Vector((vx, vy, vz))
    bmesh.ops.recalc_face_normals(sub, faces=sub.faces)
    # Merge into main bmesh
    vert_map = {}
    for v in sub.verts:
        vert_map[v.index] = bm.verts.new(v.co)
    for f in sub.faces:
        bm.faces.new([vert_map[v.index] for v in f.verts])
    sub.free()


# Interlocking 5-peak Jiangnan stacked rockery mound (疊石群)
add_karst_lobe(0.00, 0.05, 0.92, 0.72, 0.56, 1.08, 0.4, subs=3)   # central peak
add_karst_lobe(-0.78, -0.18, 0.62, 0.62, 0.54, 0.74, 2.1, subs=2) # left crag
add_karst_lobe(0.82, 0.12, 0.54, 0.58, 0.52, 0.66, 3.8, subs=2)   # right shoulder
add_karst_lobe(-0.22, 0.58, 0.46, 0.55, 0.46, 0.54, 5.2, subs=2)  # rear buttress
add_karst_lobe(0.32, -0.52, 0.36, 0.50, 0.42, 0.44, 6.7, subs=2)  # front stepping stone

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
sharp = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0.0) > 0.42]
if sharp:
    bmesh.ops.split_edges(bm, edges=sharp)

mesh = bpy.data.meshes.new("KwcParkTaihuRock")
bm.to_mesh(mesh)
bm.free()

write_mesh(mesh, "kwcParkTaihuRock", sys.argv[sys.argv.index("--") + 1],
           "Kowloon Walled City Park sculpted Taihu limestone rockery cluster, Blender 5.2.6 LTS, 0.1 mm units.")
