"""Blender 5.2.6 LTS recipe: Larry Bell's 9 m bronze sculpture 'Happy Man' (Sumer #26).

Usage:
  blender -b --factory-startup --python-exit-code 1 -P studio/tools/langham-place/happy_man.py -- src/landmarks/langham-place/close/happy-man.js

Local origin: ground plaza center beneath the sculpture (Three.js: x=-42.58, y=0.0, z=83.39).
Oriented in local frame with front facing +Z (Argyle St) and slightly -X (Portland St corner).
Blender Z-up -> Three.js Y-up (X, Z, -Y). Metres.
"""
import sys
sys.dont_write_bytecode = True
import bpy
import math
from pathlib import Path
from mathutils import Vector

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)

# Faithful skeletal branch topology of Larry Bell's 'Happy Man' (9 m tall bronze, 2004),
# calibrated to 2019 & 2021 Wikimedia street photos (Langham_Place_Enterance_201907.jpg,
# Happy_Man_by_Larry_Bell_September_2021_SS2_02.jpg).
# Coordinates in Blender (X, Y, Z_up):
#   Notice Three.js (x, y, z) = Blender (x, -z, y).
#   Here local X spans left-to-right facing the entrance, local Z is height (0..8.85 m),
#   and local Y is depth (+Y goes toward the entrance behind it, -Y toward the street corner).

verts = [
    # 0..3: Left long striding/reclining bronze foot-limb resting on the brick plaza (right in photo)
    (2.35, -0.35, 0.28),   # 0: bulbous toe/foot resting on plaza
    (1.70, -0.20, 0.30),   # 1: foot arch resting along plaza
    (0.85,  0.05, 0.85),   # 2: ankle/shin sweeping up-left
    (-0.22, 0.18, 1.85),   # 3: sharp organic lower knee bend

    # 4..6: Left leg rising into hip junction
    (-0.12, 0.12, 3.05),   # 4: thigh mid
    (-0.18, 0.02, 4.10),   # 5: hip/pelvis fork (root)

    # 6..11: Right looped striding foot-limb (left in photo)
    (-0.78, -0.18, 3.25),  # 6: outer bent hip/thigh
    (-1.02, -0.25, 2.25),  # 7: bent knee
    (-0.48, -0.05, 1.32),  # 8: lower calf curving back down
    (-0.98,  0.22, 0.62),  # 9: ankle sweeping out-left
    (-1.82,  0.35, 0.28),  # 10: rear bronze foot lobe resting on plaza
    (-2.22,  0.40, 0.25),  # 11: rounded toe end on plaza

    # 12..14: Twisting slender bronze torso rising to shoulder fork
    (-0.08, -0.04, 5.15),  # 12: waist
    ( 0.08, -0.08, 6.25),  # 13: chest / shoulder junction

    # 14..17: Tall raised left arm (high on left in 2019 photo)
    (-0.52, -0.14, 6.72),  # 14: upper shoulder crook
    (-0.92, -0.10, 7.62),  # 15: elbow reaching high
    (-1.26, -0.04, 8.68),  # 16: high raised hand tip (8.9 m top!)

    # 17..18: Small tilted central head-nub at shoulder fork
    ( 0.36, -0.06, 7.12),  # 17: neck
    ( 0.44, -0.04, 7.56),  # 18: rounded head-bud

    # 19..21: Outstretched right waving arm (reaching upper-right in 2019 photo)
    ( 0.92, -0.16, 6.82),  # 19: right elbow
    ( 1.56, -0.22, 7.36),  # 20: forearm waving
    ( 1.92, -0.20, 7.68),  # 21: bulbous hand tip
]

edges = [
    (0, 1), (1, 2), (2, 3), (3, 4), (4, 5),
    (5, 6), (6, 7), (7, 8), (8, 9), (9, 10), (10, 11),
    (5, 12), (12, 13),
    (13, 14), (14, 15), (15, 16),
    (13, 17), (17, 18),
    (13, 19), (19, 20), (20, 21),
]

radii = [
    (0.40, 0.34),  # 0 bulbous foot
    (0.34, 0.30),  # 1 arch
    (0.27, 0.25),  # 2 shin
    (0.33, 0.30),  # 3 knee
    (0.28, 0.26),  # 4 thigh
    (0.35, 0.31),  # 5 hip fork
    (0.30, 0.27),  # 6 outer thigh
    (0.34, 0.30),  # 7 knee
    (0.29, 0.26),  # 8 calf
    (0.32, 0.28),  # 9 ankle
    (0.42, 0.34),  # 10 rear foot lobe
    (0.35, 0.30),  # 11 rear toe
    (0.26, 0.24),  # 12 waist
    (0.33, 0.29),  # 13 shoulder fork
    (0.27, 0.24),  # 14 left shoulder
    (0.24, 0.22),  # 15 left elbow
    (0.22, 0.20),  # 16 high hand tip
    (0.20, 0.19),  # 17 neck
    (0.26, 0.24),  # 18 head bud
    (0.25, 0.22),  # 19 right elbow
    (0.22, 0.20),  # 20 right forearm
    (0.28, 0.25),  # 21 right bulbous hand
]

mesh = bpy.data.meshes.new("HappyManSkel")
mesh.from_pydata(verts, edges, [])
obj = bpy.data.objects.new("HappyMan", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

# SKIN modifier builds organic fused branching bronze tubes with smooth molten junctions
skin = obj.modifiers.new("Skin", "SKIN")
skin.branch_smoothing = 0.65
skin.use_smooth_shade = True

skin_verts = obj.data.skin_vertices[0].data
for i, (rx, ry) in enumerate(radii):
    skin_verts[i].radius = (rx, ry)
    skin_verts[i].use_root = (i == 5)

# Subdivision surface turns blocky skin quads into sinuous cast-bronze organic sculpture
sub = obj.modifiers.new("Subsurf", "SUBSURF")
sub.levels = 2
sub.render_levels = 2

# Mild smooth pass for cast-bronze flow
sm = obj.modifiers.new("Smooth", "SMOOTH")
sm.factor = 0.45
sm.iterations = 3

deps = bpy.context.evaluated_depsgraph_get()
eval_obj = obj.evaluated_get(deps)
eval_mesh = eval_obj.to_mesh()

# Ground lowest vertex cleanly to z = 0.0 (zero floating, zero sinking!)
min_z = min(v.co.z for v in eval_mesh.vertices)
for v in eval_mesh.vertices:
    v.co.z -= min_z

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    eval_mesh,
    "lpHappyMan",
    out_path,
    "Larry Bell 9 m bronze sculpture 'Happy Man' at Langham Place corner plaza (Blender 5.2.6 LTS, 0.1 mm units).",
)
eval_obj.to_mesh_clear()
