"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/science-museum/street-canopy.py -- src/landmarks/science-museum/close/street-canopy.js
Granville Road (-Z) curved stainless-steel barrel-arch entrance canopy.
Local metres: X along facade (-3.4..+3.4 m), Blender +Y projects outward (Three.js -Z toward Granville Rd),
Z up from bottom springline (z=0 -> Three.js Y=0).
"""
import sys
sys.dont_write_bytecode = True
import math
from pathlib import Path
import bpy
import bmesh

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)

# Elliptical barrel vault arch spanning W=6.8 m (x in -3.4..+3.4), rising 1.48 m at crown,
# projecting D=3.5 m outward along +Y (which maps to -Z in Three.js!).
half_w = 3.40
rise = 1.48
thick = 0.24
depth = 3.50
arch_segs = 48
depth_ribs = [0.0, 0.16, 1.15, 2.35, 3.22, 3.36, 3.50]

bm = bmesh.new()

def arch_ring(y_pos, r_scale=1.0, z_lift=0.0):
    outer = []
    inner = []
    for i in range(arch_segs + 1):
        u = i / arch_segs
        ang = math.pi * (1.0 - u)  # pi (left) -> 0 (right)
        xo = half_w * r_scale * math.cos(ang)
        zo = rise * r_scale * math.sin(ang) + z_lift
        xi = (half_w - thick) * r_scale * math.cos(ang)
        zi = max(0.0, (rise - thick) * r_scale * math.sin(ang)) + z_lift
        outer.append(bm.verts.new((xo, y_pos, zo)))
        inner.append(bm.verts.new((xi, y_pos, zi)))
    return outer, inner

rings = []
for idx, yp in enumerate(depth_ribs):
    # Subtle stepped overhanging fascia brow at front lip (y=3.36..3.50)
    scale = 1.025 if idx >= 5 else 1.0
    rings.append(arch_ring(yp, r_scale=scale))

# Loft barrel shell along depth
for k in range(len(rings) - 1):
    o0, i0 = rings[k]
    o1, i1 = rings[k + 1]
    for s in range(arch_segs):
        bm.faces.new((o0[s], o0[s + 1], o1[s + 1], o1[s]))
        bm.faces.new((i0[s + 1], i0[s], i1[s], i1[s + 1]))
    # Bottom springline ledges (left and right)
    bm.faces.new((i0[0], o0[0], o1[0], i1[0]))
    bm.faces.new((o0[-1], i0[-1], i1[-1], o1[-1]))

# Front and back arch end caps (solid crescent fascia)
o_back, i_back = rings[0]
o_front, i_front = rings[-1]
for s in range(arch_segs):
    bm.faces.new((o_back[s + 1], o_back[s], i_back[s], i_back[s + 1]))
    bm.faces.new((o_front[s], o_front[s + 1], i_front[s + 1], i_front[s]))

# Recessed solid tympanum signage panel sitting 0.35 m behind the front brow (y=3.05..3.20)
# spanning across the upper crescent above the doorway lintel (z=0.12..rise-thick)
tymp_y0, tymp_y1 = 3.04, 3.22
for s in range(arch_segs):
    u0, u1 = s / arch_segs, (s + 1) / arch_segs
    a0, a1 = math.pi * (1.0 - u0), math.pi * (1.0 - u1)
    x0 = (half_w - thick + 0.03) * math.cos(a0)
    x1 = (half_w - thick + 0.03) * math.cos(a1)
    z0 = max(0.10, (rise - thick + 0.03) * math.sin(a0))
    z1 = max(0.10, (rise - thick + 0.03) * math.sin(a1))
    v00 = bm.verts.new((x0, tymp_y0, 0.06))
    v01 = bm.verts.new((x1, tymp_y0, 0.06))
    v02 = bm.verts.new((x1, tymp_y0, z1))
    v03 = bm.verts.new((x0, tymp_y0, z0))
    v10 = bm.verts.new((x0, tymp_y1, 0.06))
    v11 = bm.verts.new((x1, tymp_y1, 0.06))
    v12 = bm.verts.new((x1, tymp_y1, z1))
    v13 = bm.verts.new((x0, tymp_y1, z0))
    bm.faces.new((v03, v02, v01, v00))
    bm.faces.new((v10, v11, v12, v13))
    bm.faces.new((v00, v01, v11, v10))

bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=0.001)
bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

mesh = bpy.data.meshes.new("ScienceStreetCanopy")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("ScienceStreetCanopy", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

split = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
split.use_edge_angle = True
split.split_angle = math.radians(32.0)
bpy.ops.object.modifier_apply(modifier=split.name)

write_mesh(
    obj.data,
    "makeScienceStreetCanopy",
    sys.argv[sys.argv.index("--") + 1],
    "Hong Kong Science Museum Granville Road barrel-arch stainless canopy, Blender 5.2, 0.1 mm units.",
    stable=True,
)
