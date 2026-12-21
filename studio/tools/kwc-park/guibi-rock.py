"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/kwc-park/guibi-rock.py -- src/landmarks/kwc-park/close/guibi-rock.js
Guibi Rock (歸璧石) — monumental Anhui Taihu scholar's limestone monolith (~3.65 m tall)
standing directly west of Kuixing Half-Pavilion, featuring a tapered waist, overhanging craggy
shoulder, taller right crest, deeply eroded karst crevices and 4 pierced through-holes (瘦・皺・漏・透).
Metres, origin at base center on ground, Z up.
Ref: Guibi Rock.jpg.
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
        h = t * 3.65
        # Dramatic Taihu scholar's silhouette matching Guibi Rock.jpg:
        # narrower fluted waist around t=0.18..0.28, flaring overhanging left lobe & taller right crest
        waist = 0.46 + 0.68 * math.sin(min(1.0, t * 1.15) * math.pi) ** 0.75
        if t < 0.22:
            waist = max(waist, 0.70 - 0.95 * t)
        width_y = 1.28 * waist
        thick_x = 0.56 * (0.76 + 0.36 * math.sin(t * math.pi))
        y_shift = 0.20 * math.sin(t * 2.5) + 0.14 * max(0.0, t - 0.52)
        h_mod = h
        if y > 0.22 and t > 0.62:
            h_mod += 0.38 * ((y - 0.22) / 0.78) * ((t - 0.62) / 0.38)
        elif -0.18 < y < 0.26 and t > 0.76:
            h_mod -= 0.24 * (1.0 - abs(y - 0.04) / 0.26)

        # Deep sharp karst flutes, concave water-eroded scoops & craggy ribs (皺)
        n1 = math.sin(x * 4.2 + y * 5.3 + t * 9.8)
        n2 = math.cos(y * 8.6 - t * 14.4 + x * 6.4)
        n3 = math.sin(x * 13.5 - y * 11.2 + t * 21.0)
        crevice = abs(math.sin(y * 6.2 + t * 7.5)) - 0.5
        disp = 1.0 + 0.19 * n1 + 0.12 * n2 + 0.06 * n3 + 0.11 * crevice

        nx = x * thick_x * disp
        ny = (y * width_y + y_shift) * (0.92 + 0.14 * n1 + 0.07 * n2)
        nz = max(0.0, h_mod + 0.11 * n2 * math.sin(t * math.pi))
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
        radius1=1.0, radius2=0.86, depth=2.8
    )
    for v in bm.verts:
        px, py, pz = v.co.z, v.co.x * ry, v.co.y * rz
        w = 1.0 + 0.16 * math.sin(py * 10.0 + pz * 8.0)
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

# Four prominent pierced through-holes matching Guibi Rock.jpg
cutters = [
    make_hole_cutter("Hole1", -0.36, 2.52, 0.27, 0.31, 0.25),
    make_hole_cutter("Hole2", 0.34, 2.25, 0.22, 0.27, -0.30),
    make_hole_cutter("Hole3", -0.24, 1.66, 0.22, 0.26, 0.42),
    make_hole_cutter("Hole4", 0.22, 1.32, 0.18, 0.22, -0.22),
]

for c in cutters:
    mod = rock.modifiers.new(name=f"Bool_{c.name}", type='BOOLEAN')
    mod.operation = 'DIFFERENCE'
    mod.solver = 'EXACT'
    mod.object = c

dec = rock.modifiers.new(name="Decimate", type='DECIMATE')
dec.ratio = 0.72

depsgraph = bpy.context.evaluated_depsgraph_get()
eval_obj = rock.evaluated_get(depsgraph)
eval_mesh = bpy.data.meshes.new_from_object(eval_obj)

bm_out = bmesh.new()
bm_out.from_mesh(eval_mesh)
bmesh.ops.recalc_face_normals(bm_out, faces=bm_out.faces)
# Crisp rock facets everywhere over ~20 deg dihedral so every karst crevice catches directional light
sharp = [e for e in bm_out.edges if len(e.link_faces) == 2 and e.calc_face_angle(0.0) > 0.35]
if sharp:
    bmesh.ops.split_edges(bm_out, edges=sharp)

final_mesh = bpy.data.meshes.new("KwcParkGuibiRock")
bm_out.to_mesh(final_mesh)
bm_out.free()

write_mesh(final_mesh, "kwcParkGuibiRock", sys.argv[sys.argv.index("--") + 1],
           "Kowloon Walled City Park Guibi Taihu scholar rock monolith with through-holes, Blender 5.2.6 LTS, 0.1 mm units.")
