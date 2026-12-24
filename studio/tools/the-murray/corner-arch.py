"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/the-murray/corner-arch.py -- src/landmarks/the-murray/close/corner-arch.js
Corner of The Murray's arcade. The corner has no pier: a square notch 3.05 m deep is cut out of it, whose
two return walls meet in an inside corner, and a vault of two quarter barrels (radius 2.67 m) closes it, so
that on either street the last arch ends in a point at the edge of the building.
Seen in "HK Central Garden Road hotel January 2021 SS2" and "Cotton Tree Drive May 2020 SS2 03".
Local metres (Blender Z-up -> Three.js Y-up): the outer edge of the building is x = y = 0, the building lies
towards -x and +y, z = 0 is the deck (y = 3.85 on the model). Symmetrical about its diagonal.
"""
import sys
sys.dont_write_bytecode = True
import math
from pathlib import Path
import bpy
import bmesh

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)

SPAN = 3.59      # from the outer edge to the middle of the last arch pier
NOTCH = 3.05     # depth of the square notch
BACK = 4.15      # inner side of the angled pier
DEEP = 2.70      # depth of the ordinary arches beside it
SPRING, TOP, R, CENTRE = 8.25, 12.50, 2.67, 0.38
N = 20

bm = bmesh.new()
p = [(-SPAN, 0), (-NOTCH, 0), (-NOTCH, NOTCH), (0, NOTCH), (0, SPAN), (-DEEP, SPAN), (-DEEP, BACK), (-BACK, BACK), (-BACK, DEEP), (-SPAN, DEEP)]
low = [bm.verts.new((x, y, 0)) for x, y in p]
high = [bm.verts.new((x, y, TOP)) for x, y in p]
for i in range(len(p)):
    j = (i + 1) % len(p)
    bm.faces.new([low[i], low[j], high[j], high[i]])
bm.faces.new(low)
bm.faces.new(high)

# Distances from the outer edge, spaced evenly along the arc so that the curve stays smooth.

steps = [CENTRE + R * math.cos((math.pi / 2 + math.asin(CENTRE / R)) * k / N) for k in range(N + 1)]
height = [SPRING + math.sqrt(max(0.0, R * R - (d - CENTRE) ** 2)) for d in steps]
under = [[bm.verts.new((-steps[i], steps[j], min(height[i], height[j]))) for j in range(N + 1)] for i in range(N + 1)]
for i in range(N):
    for j in range(N):
        a, b, c, d = under[i][j], under[i + 1][j], under[i + 1][j + 1], under[i][j + 1]
        if i == j:
            bm.faces.new([a, b, c])
            bm.faces.new([a, c, d])
        else:
            bm.faces.new([a, b, c, d])
# Faces on the two streets, above the curve.
for side in (0, 1):
    lip = [under[k][N] if side == 0 else under[N][k] for k in range(N + 1)]
    rim = [bm.verts.new((v.co.x, v.co.y, TOP)) for v in lip]
    for k in range(N):
        bm.faces.new([lip[k], lip[k + 1], rim[k + 1], rim[k]])
bm.faces.new([bm.verts.new(q) for q in ((-NOTCH, 0, TOP), (0, 0, TOP), (0, NOTCH, TOP), (-NOTCH, NOTCH, TOP))])

bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=0.0004)
bmesh.ops.triangulate(bm, faces=[f for f in bm.faces if len(f.verts) > 4])
bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("TheMurrayCornerArch")
bm.to_mesh(mesh)
bm.free()
obj = bpy.data.objects.new("TheMurrayCornerArch", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
es.split_angle = math.radians(28.0)
bpy.ops.object.modifier_apply(modifier=es.name)
for axis in range(3):
    v = [q.co[axis] for q in obj.data.vertices]
    print("xyz"[axis], round(min(v), 3), round(max(v), 3))

write_mesh(obj.data, "theMurrayCornerArch", sys.argv[sys.argv.index("--") + 1],
           "The Murray: re-entrant corner of the arcade with its pointed vault, 0.1 mm units.")
