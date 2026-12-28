"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/kwc-park/taihu-rock.py -- src/landmarks/kwc-park/close/taihu-rock.js
Sculpted angular, craggy, pierced Taihu limestone rockery cluster (太湖石疊山置石 — 瘦皺漏透)
with sharp faceted cleavage ledges, eroded karst hollows and three real Boolean-pierced holes.
Metres, origin at base center (~2.7 m × 2.0 m × 2.0 m tall), Z up.
Ref: Mountain View Pavilion.jpg (08.jpg), Fui Sing Pavilion (47.jpg) & Commander Rock.jpg (40.jpg).
"""
import sys
sys.dont_write_bytecode = True
import math
from pathlib import Path
import bpy
import bmesh
from mathutils import Vector, Matrix

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)


def make_crag_obj(name, lobes):
    bm = bmesh.new()
    for cx, cy, cz, rx, ry, rz, phase in lobes:
        sub = bmesh.new()
        bmesh.ops.create_icosphere(sub, subdivisions=3, radius=1.0)
        for v in sub.verts:
            x, y, z = v.co.x, v.co.y, v.co.z
            # Crisp angular limestone cleavage planes + stepped jagged strata + vertical karst gullies
            p_a = x * 0.78 + y * 0.42 + z * 0.46
            p_b = -x * 0.52 + y * 0.76 - z * 0.38
            p_c = x * 0.34 - y * 0.44 + z * 0.83
            # Piecewise sharp rock facets (harder ridges, broken blocky planes -> ZERO marshmallow blobs!)
            f1 = abs(math.sin(p_a * 3.1 + phase))
            f2 = abs(math.cos(p_b * 3.9 + phase * 1.6))
            f3 = math.sin(p_c * 5.6 + phase * 2.1)
            # Crisp terraced limestone fracture shelves
            shelf = 0.14 * math.copysign(abs(f3) ** 0.45, f3)
            cut = 0.22 * (1.0 - 2.0 * f1) + 0.18 * (1.0 - 2.0 * f2) + shelf
            # Pinch narrow eroded waist, flare sharp upper ledges & jagged spire crest
            taper = 0.94 + 0.26 * z - 0.16 * (z * z)
            d = 0.96 + cut
            vx = cx + x * rx * d * taper
            vy = cy + y * ry * d * taper
            vz = max(-0.08, cz + z * rz * (0.92 + 0.24 * (1.0 - f1) + 0.14 * f3))
            v.co = Vector((vx, vy, vz))
        bmesh.ops.recalc_face_normals(sub, faces=sub.faces)
        vmap = {v.index: bm.verts.new(v.co) for v in sub.verts}
        for f in sub.faces:
            bm.faces.new([vmap[v.index] for v in f.verts])
        sub.free()
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    return obj


def make_hole_cutter(name, center, rot_euler, radius, length, phase):
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=9,
                          radius1=radius, radius2=radius * 0.80, depth=length)
    for v in bm.verts:
        wobble = 1.0 + 0.28 * math.sin(v.co.z * 4.2 + v.co.x * 5.4 + phase)
        v.co.x *= wobble
        v.co.y *= (1.16 - 0.22 * math.cos(v.co.z * 4.6 - phase))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    obj.location = Vector(center)
    obj.rotation_euler = rot_euler
    bpy.context.collection.objects.link(obj)
    return obj


# Interlocking 5-crag angular Taihu karst cluster with jagged vertical spires & fractured outcrops
rock = make_crag_obj("TaihuRock", [
    (0.00, 0.02, 1.02, 0.70, 0.54, 1.14, 0.5),
    (-0.92, -0.14, 0.66, 0.60, 0.46, 0.78, 2.3),
    (0.88, 0.14, 0.62, 0.56, 0.44, 0.74, 4.1),
    (-0.30, 0.50, 0.48, 0.52, 0.40, 0.56, 5.7),
    (0.38, -0.46, 0.42, 0.48, 0.38, 0.50, 7.2),
])

# Fuse into one continuous karst mass before cutting pierced cavities
remesh = rock.modifiers.new("Fuse", "REMESH")
remesh.mode = "VOXEL"
remesh.voxel_size = 0.092
remesh.use_smooth_shade = False

# Cut 3 clear jagged water-eroded pierced Taihu holes (漏/透) through central & flanking crags
cutters = [
    make_hole_cutter("Hole1", (0.04, 0.00, 1.02), (math.radians(80), math.radians(14), math.radians(16)), 0.25, 2.8, 0.7),
    make_hole_cutter("Hole2", (-0.74, -0.08, 0.62), (math.radians(74), math.radians(-16), math.radians(-20)), 0.21, 2.4, 2.1),
    make_hole_cutter("Hole3", (0.68, 0.08, 0.58), (math.radians(84), math.radians(18), math.radians(26)), 0.19, 2.4, 3.6),
]
for idx, cut in enumerate(cutters):
    mod = rock.modifiers.new(f"Pierce{idx}", "BOOLEAN")
    mod.operation = "DIFFERENCE"
    mod.solver = "EXACT"
    mod.object = cut

# Collapse cleanly to ~680 crisp angular karst faces (sharp broken facets & all 3 pierced holes, phone-friendly!)
dec = rock.modifiers.new("CrispDecimate", "DECIMATE")
dec.ratio = 0.115
dec.use_collapse_triangulate = True

deps = bpy.context.evaluated_depsgraph_get()
eval_obj = rock.evaluated_get(deps)
eval_mesh = bpy.data.meshes.new_from_object(eval_obj)

bm = bmesh.new()
bm.from_mesh(eval_mesh)
# Crisp angular rock fracture displacement + ground clamp
for v in bm.verts:
    x, y, z = v.co.x, v.co.y, v.co.z
    v.co.x += 0.042 * math.sin(y * 7.8 + z * 6.5)
    v.co.y += 0.042 * math.cos(x * 7.3 - z * 6.1)
    v.co.z = max(-0.08, z + 0.032 * math.sin(x * 6.8 + y * 7.2))
bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
# Split edges sharper than 22 degrees so sunlight catches crisp broken limestone cleavage facets & hole rims!
sharp = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0.0) > 0.38]
if sharp:
    bmesh.ops.split_edges(bm, edges=sharp)

out_mesh = bpy.data.meshes.new("KwcParkTaihuRock")
bm.to_mesh(out_mesh)
bm.free()

write_mesh(out_mesh, "kwcParkTaihuRock", sys.argv[sys.argv.index("--") + 1],
           "Kowloon Walled City Park angular craggy pierced Taihu karst rockery cluster, Blender 5.2.6 LTS, 0.1 mm units.",
           stable=True)
