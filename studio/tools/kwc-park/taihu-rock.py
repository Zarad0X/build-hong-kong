"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/kwc-park/taihu-rock.py -- src/landmarks/kwc-park/close/taihu-rock.js
Sculpted organic craggy Taihu / garden limestone rockery cluster (太湖石疊山置石)
with smooth water-eroded karst hollows, stacked natural boulders and zero origami facets.
Metres, origin at base center (~2.7 m × 2.1 m × 2.1 m tall), Z up.
Ref: Mountain View Pavilion.jpg (08.jpg), Lung Nam Pavilion.jpg (34.jpg) & Commander Rock.jpg (40.jpg).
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


def add_karst_lobe(cx, cy, cz, rx, ry, rz, phase, subs=3):
    sub = bmesh.new()
    bmesh.ops.create_icosphere(sub, subdivisions=subs, radius=1.0)
    for v in sub.verts:
        x, y, z = v.co.x, v.co.y, v.co.z
        # Multi-octave organic karst erosion + blocky fractured rock ledges (no sharp origami spikes!)
        n1 = math.sin(x * 3.1 + y * 3.9 + z * 4.5 + phase)
        n2 = math.cos(z * 6.7 - x * 5.2 + y * 4.3 + phase * 1.7)
        n3 = math.sin(x * 11.4 + y * 9.8 - z * 12.1 + phase * 2.3)
        ledge = 0.06 * math.sin((z * rz + cz) * 5.5 + n1 * 1.6)
        pocket = max(0.0, math.sin(x * 4.8 + phase) * math.cos(z * 5.4 - y * 4.2))
        overhang = 1.0 + 0.14 * z - 0.10 * (z ** 2)
        d = 1.0 + 0.15 * n1 + 0.09 * n2 + 0.05 * n3 + ledge - 0.12 * pocket
        vx = cx + x * rx * d * overhang
        vy = cy + y * ry * d * overhang
        vz = max(-0.10, cz + z * rz * (0.94 + 0.10 * n1 + 0.05 * n2))
        v.co = Vector((vx, vy, vz))
    bmesh.ops.recalc_face_normals(sub, faces=sub.faces)
    vert_map = {}
    for v in sub.verts:
        vert_map[v.index] = bm.verts.new(v.co)
    for f in sub.faces:
        bm.faces.new([vert_map[v.index] for v in f.verts])
    sub.free()


# Interlocking 6-boulder natural stacked garden rockery mound (smooth subdivisions=3 -> organic crags!)
add_karst_lobe(0.00, 0.05, 0.90, 0.72, 0.56, 1.04, 0.4, subs=3)
add_karst_lobe(-0.82, -0.16, 0.60, 0.62, 0.52, 0.72, 2.1, subs=3)
add_karst_lobe(0.84, 0.14, 0.54, 0.60, 0.50, 0.66, 3.8, subs=3)
add_karst_lobe(-0.24, 0.56, 0.48, 0.56, 0.48, 0.54, 5.2, subs=2)
add_karst_lobe(0.34, -0.54, 0.36, 0.52, 0.44, 0.42, 6.7, subs=2)
add_karst_lobe(-0.56, 0.38, 0.32, 0.44, 0.40, 0.38, 8.3, subs=2)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
# Keep smooth shading across rock faces (only split extreme >65 deg creases) -> zero origami triangles!
sharp = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0.0) > 1.14]
if sharp:
    bmesh.ops.split_edges(bm, edges=sharp)

mesh = bpy.data.meshes.new("KwcParkTaihuRock")
bm.to_mesh(mesh)
bm.free()

write_mesh(mesh, "kwcParkTaihuRock", sys.argv[sys.argv.index("--") + 1],
           "Kowloon Walled City Park sculpted organic craggy Taihu garden rockery cluster, Blender 5.2.6 LTS, 0.1 mm units.")
