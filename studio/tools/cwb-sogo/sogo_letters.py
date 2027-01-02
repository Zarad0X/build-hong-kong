"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/cwb-sogo/sogo_letters.py -- src/landmarks/cwb-sogo/close/sogo-letters.js
SOGO Causeway Bay iconic 3D Extruded Beveled Serif 'SOGO' flagship signage lettering
(refs/33.jpg, 38.jpg, curated/01.jpg, curated/02.jpg, curated/03.jpg).
Origin at exact center of the wordmark on the wall plane (z=0 in Three.js);
normalized height = 2.15 m, width ~7.15 m, extruded +0.22 m outward along +Z with crisp front bevel
and standoff pins for warm-white backlit halo separation.
"""
import sys

sys.dont_write_bytecode = True

from math import pi, radians
from pathlib import Path
import bpy
import bmesh

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from export_mesh import write_mesh
from fonts import font_path

bpy.ops.wm.read_factory_settings(use_empty=True)

font = bpy.data.fonts.load(str(font_path("liberation-serif-bold")))

TARGET_H = 2.15
STANDOFF = 0.08   # Backlit halo gap off perforated fascia
EXTRUDE = 0.11    # Half-extrusion in Blender -> 0.22 m total letter thickness
BEVEL = 0.022

# Step 1: measure flat un-beveled glyph height cleanly
curve = bpy.data.curves.new(name="sogo_txt", type="FONT")
curve.body = "SOGO"
curve.font = font
curve.size = 1.0
curve.space_character = 0.96
curve.align_x = "CENTER"
curve.align_y = "CENTER"
curve.extrude = 0.0
curve.bevel_depth = 0.0
curve.resolution_u = 3

obj = bpy.data.objects.new("sogo_txt", curve)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.update()

deps = bpy.context.evaluated_depsgraph_get()
raw_me = bpy.data.meshes.new_from_object(obj.evaluated_get(deps))
ys = [v.co.y for v in raw_me.vertices]
raw_h = (max(ys) - min(ys)) if ys else 1.0
bpy.data.meshes.remove(raw_me)

# Step 2: scale to exact metric height, apply extrusion & subtle crisp bevel
curve.size = TARGET_H / max(raw_h, 0.05)
curve.extrude = EXTRUDE
curve.bevel_depth = BEVEL
curve.bevel_resolution = 1

# Rotate upright: local font XY -> Blender XZ, facing -Y (= Three.js +Z)
obj.rotation_euler = (pi / 2.0, 0.0, 0.0)
obj.location = (0.0, -(STANDOFF + EXTRUDE), 0.0)
bpy.context.view_layer.update()

deps = bpy.context.evaluated_depsgraph_get()
me = bpy.data.meshes.new_from_object(obj.evaluated_get(deps))
me.transform(obj.matrix_world)

bm = bmesh.new()
bm.from_mesh(me)
bpy.data.meshes.remove(me)
bpy.data.objects.remove(obj, do_unlink=True)
bpy.data.curves.remove(curve, do_unlink=True)

# Center X and Z (Three.js Y) precisely
xs = [v.co.x for v in bm.verts]
zs = [v.co.z for v in bm.verts]
cx = (min(xs) + max(xs)) * 0.5
cz = (min(zs) + max(zs)) * 0.5
for v in bm.verts:
    v.co.x -= cx
    v.co.z -= cz

# Add subtle horizontal standoff mounting pins behind each letter back to z=0
span_w = max(xs) - min(xs)
for i in range(4):
    lx = -span_w * 0.375 + i * (span_w * 0.25)
    for lz in (-0.55, 0.55):
        ret = bmesh.ops.create_cone(
            bm, cap_ends=True, cap_tris=False, segments=8,
            radius1=0.032, radius2=0.032, depth=STANDOFF + 0.04,
        )
        for v in ret["verts"]:
            # Cone axis is Z -> rotate to Y (outward depth)
            x0, y0, z0 = v.co.x, v.co.y, v.co.z
            v.co.x = lx + x0
            v.co.y = -(STANDOFF * 0.5) + z0
            v.co.z = lz + y0

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
sharp = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0.0) > radians(36.0)]
bmesh.ops.split_edges(bm, edges=sharp)
bmesh.ops.triangulate(bm, faces=bm.faces)

final_me = bpy.data.meshes.new("SogoLetters")
bm.to_mesh(final_me)
bm.free()

print(f"SOGO letters: width={span_w:.2f}m, height={max(zs)-min(zs):.2f}m")
out = sys.argv[sys.argv.index("--") + 1]
write_mesh(final_me, "sogoLetters", out, "SOGO Causeway Bay 3D beveled serif flagship lettering (Blender 5.2).")
