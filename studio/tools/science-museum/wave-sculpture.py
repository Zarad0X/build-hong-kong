"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/science-museum/wave-sculpture.py -- src/landmarks/science-museum/close/wave-sculpture.js
White slatted arched wave sculpture at the foot of the Piazza Stairs slope
(evidenced in Wikimedia Commons Aug-2012 Piazza view photo).
Local metres: origin at ground center of base pad, Z up in Blender.
"""
import sys
sys.dont_write_bytecode = True
import math
from pathlib import Path
import bpy
import bmesh
from mathutils import Matrix, Vector

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)

bm = bmesh.new()

# 26 rhythmic white sculpted curved fins sweeping into an asymmetric cresting wave shell
num_fins = 26
span_x = 3.60
fin_thick = 0.048

for k in range(num_fins):
    u = k / (num_fins - 1)  # 0..1 along X
    x = (u - 0.5) * span_x
    # Asymmetric crest envelope: rises gracefully from 0.25m on one side to 1.48m crest at u=0.68
    envelope = math.sin(math.pi * (u ** 0.85))
    h_max = 0.30 + 1.25 * (envelope ** 0.78)
    chord_y = 0.65 + 0.95 * (envelope ** 0.65)
    # Build one curved boomerang/crescent fin profile in Y-Z plane extruded by fin_thick in X
    arc_n = 10
    pts_yz = []
    for s in range(arc_n + 1):
        t = s / arc_n
        # Upper outer sweep from front low tip (y=-chord*0.5, z=0.14) up to rear high crest
        py = -chord_y * 0.5 + chord_y * t
        pz = 0.12 + h_max * (math.sin(math.pi * 0.5 * t) ** 1.15)
        pts_yz.append((py, pz))
    for s in range(arc_n, -1, -1):
        t = s / arc_n
        py = -chord_y * 0.5 + chord_y * t
        # Underside scoop thickness
        thick_z = 0.14 + 0.10 * math.sin(math.pi * t)
        pz = max(0.06, 0.12 + h_max * (math.sin(math.pi * 0.5 * t) ** 1.15) - thick_z)
        pts_yz.append((py, pz))
    v_left = [bm.verts.new((x - fin_thick * 0.5, py, pz)) for py, pz in pts_yz]
    v_right = [bm.verts.new((x + fin_thick * 0.5, py, pz)) for py, pz in pts_yz]
    bm.faces.new(list(reversed(v_left)))
    bm.faces.new(v_right)
    m = len(pts_yz)
    for i in range(m):
        j = (i + 1) % m
        bm.faces.new((v_left[i], v_left[j], v_right[j], v_right[i]))

# Two longitudinal spine support rails uniting all fins
for ry, rz in [(-0.22, 0.24), (0.35, 0.56)]:
    bmesh.ops.create_cone(
        bm, cap_ends=True, cap_tris=False, segments=12,
        radius1=0.055, radius2=0.055, depth=span_x + 0.12,
        matrix=Matrix.Translation((0.0, ry, rz)) @ Matrix.Rotation(math.pi / 2, 4, "Y")
    )
# Four short support stanchions anchoring the wave sculpture onto its base pad
for sx in (-1.25, 1.25):
    for ry, rz in [(-0.22, 0.24), (0.35, 0.56)]:
        bmesh.ops.create_cone(
            bm, cap_ends=True, cap_tris=False, segments=10,
            radius1=0.055, radius2=0.048, depth=rz,
            matrix=Matrix.Translation((sx, ry, rz * 0.5))
        )

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

mesh = bpy.data.meshes.new("ScienceWaveSculpture")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("ScienceWaveSculpture", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

split = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
split.use_edge_angle = True
split.split_angle = math.radians(35.0)
bpy.ops.object.modifier_apply(modifier=split.name)

write_mesh(
    obj.data,
    "makeScienceWaveSculpture",
    sys.argv[sys.argv.index("--") + 1],
    "Hong Kong Science Museum Lower Piazza slatted wave sculpture, Blender 5.2, 0.1 mm units.",
)
