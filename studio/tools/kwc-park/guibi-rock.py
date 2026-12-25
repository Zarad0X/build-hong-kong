"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/kwc-park/guibi-rock.py -- src/landmarks/kwc-park/close/guibi-rock.js
Guibi Rock (歸璧石) — monumental Anhui Taihu scholar's limestone monolith (~3.75 m tall)
featuring organic porous karst cavities, craggy eroded silhouettes and 5 pierced through-holes (瘦・皺・漏・透),
smoothly shaded without flat origami facets.
Metres, origin at base center on ground, Z up.
Ref: Guibi Rock.jpg (32.jpg).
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


def make_rock_mesh():
    bm = bmesh.new()
    bmesh.ops.create_icosphere(bm, subdivisions=4, radius=1.0)
    for v in bm.verts:
        x, y, z = v.co.x, v.co.y, v.co.z
        t = (z + 1.0) * 0.5
        h = t * 3.75
        # Organic narrow-waisted scholar's rock with rugged asymmetric right pillar & fluted left shoulder (32.jpg)
        waist = 0.44 + 0.66 * math.sin(min(1.0, t * 1.12) * math.pi) ** 0.78
        if t < 0.24:
            waist = max(waist, 0.68 - 0.85 * t)
        width_y = 1.24 * waist
        thick_x = 0.58 * (0.74 + 0.34 * math.sin(t * math.pi))
        y_shift = 0.18 * math.sin(t * 2.6) + 0.16 * max(0.0, t - 0.48)
        h_mod = h
        # Taller right crag crest matching 32.jpg ("歸璧" shoulder on upper right)
        if y > 0.20 and t > 0.58:
            h_mod += 0.46 * ((y - 0.20) / 0.80) * ((t - 0.58) / 0.42)
        elif -0.16 < y < 0.22 and t > 0.74:
            h_mod -= 0.28 * (1.0 - abs(y - 0.03) / 0.22)

        # Organic multi-octave karst cavities & water-worn hollows (NO linear stripes!)
        n1 = math.sin(x * 3.8 + y * 4.7 + t * 8.4)
        n2 = math.cos(y * 7.9 - t * 13.1 + x * 5.9)
        n3 = math.sin(x * 14.3 - y * 12.7 + t * 19.3)
        n4 = math.cos(x * 21.1 + y * 18.7 - t * 27.5)
        pocket = max(0.0, math.sin(y * 5.4 + t * 9.2) * math.cos(x * 5.8 - t * 7.4))
        disp = 1.0 + 0.18 * n1 + 0.11 * n2 + 0.07 * n3 + 0.04 * n4 - 0.14 * pocket

        nx = x * thick_x * disp
        ny = (y * width_y + y_shift) * (0.94 + 0.13 * n1 + 0.07 * n2)
        nz = max(0.0, h_mod + 0.12 * n2 * math.sin(t * math.pi) + 0.05 * n3)
        v.co = Vector((nx, ny, nz))

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new("GuibiBase")
    bm.to_mesh(me)
    bm.free()
    obj = bpy.data.objects.new("GuibiBase", me)
    bpy.context.collection.objects.link(obj)
    return obj


def make_hole_cutter(name, cy, cz, ry, rz, tilt=0.0):
    bm = bmesh.new()
    bmesh.ops.create_cone(
        bm, cap_ends=True, cap_tris=False, segments=14,
        radius1=1.0, radius2=0.84, depth=2.8
    )
    for v in bm.verts:
        px, py, pz = v.co.z, v.co.x * ry, v.co.y * rz
        w = 1.0 + 0.18 * math.sin(py * 11.0 + pz * 9.0)
        ct, st = math.cos(tilt), math.sin(tilt)
        ry2 = py * ct - pz * st
        rz2 = py * st + pz * ct
        v.co = Vector((px, cy + ry2 * w, cz + rz2 * w))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    obj = bpy.data.objects.new(name, me)
    bpy.context.collection.objects.link(obj)
    return obj


rock = make_rock_mesh()

# Five irregular eroded karst through-holes matching 32.jpg
cutters = [
    make_hole_cutter("Hole1", -0.38, 2.72, 0.22, 0.25, 0.22),
    make_hole_cutter("Hole2", 0.04, 2.95, 0.14, 0.17, -0.18),
    make_hole_cutter("Hole3", -0.16, 2.12, 0.24, 0.28, 0.36),
    make_hole_cutter("Hole4", 0.34, 1.88, 0.19, 0.22, -0.28),
    make_hole_cutter("Hole5", -0.08, 1.24, 0.18, 0.21, 0.14),
]

for c in cutters:
    mod = rock.modifiers.new(name=f"Bool_{c.name}", type='BOOLEAN')
    mod.operation = 'DIFFERENCE'
    mod.solver = 'EXACT'
    mod.object = c

dec = rock.modifiers.new(name="Decimate", type='DECIMATE')
dec.ratio = 0.78

depsgraph = bpy.context.evaluated_depsgraph_get()
eval_obj = rock.evaluated_get(depsgraph)
eval_mesh = bpy.data.meshes.new_from_object(eval_obj)

bm_out = bmesh.new()
bm_out.from_mesh(eval_mesh)
bmesh.ops.recalc_face_normals(bm_out, faces=bm_out.faces)
# Keep organic karst surfaces smooth except around deeply undercut >58 deg rims (eliminates flat origami facets!)
sharp = [e for e in bm_out.edges if len(e.link_faces) == 2 and e.calc_face_angle(0.0) > 1.02]
if sharp:
    bmesh.ops.split_edges(bm_out, edges=sharp)

final_mesh = bpy.data.meshes.new("KwcParkGuibiRock")
bm_out.to_mesh(final_mesh)
bm_out.free()

write_mesh(final_mesh, "kwcParkGuibiRock", sys.argv[sys.argv.index("--") + 1],
           "Kowloon Walled City Park Guibi Taihu scholar rock monolith with 5 eroded karst holes, Blender 5.2.6 LTS, 0.1 mm units.",
           stable=True)
