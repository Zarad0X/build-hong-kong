"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/science-park/amphitheatre_canopy.py -- src/landmarks/science-park/close/amphitheatre-canopy.js

Sculpt the sweeping doubly-curved white PTFE tensile membrane shell of the
Hong Kong Science Park Waterfront Amphitheatre (露天劇場, OSM way/733045757),
verified against Hong_Kong_Science_Park_Forum_201504.jpg and LandsD Z19 orthophoto.

Local coordinate frame (centered at amphitheatre seating center, z = 0 at promenade level):
  Blender +X -> Three.js +X (SE)
  Blender +Y -> Three.js -Z (NE, soaring front prow facing Pak Shek Kok Promenade & Tolo Harbour)
  Blender +Z -> Three.js +Y (Up)
"""
import sys
sys.dont_write_bytecode = True
import bpy
import bmesh
import math
from mathutils import Vector
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)


def canopy_surface(u, v):
    """Parametric doubly-curved hyperbolic-paraboloid (hypar) twin-wing tensile membrane.
    u in [-1, 1]: -1 = upturned NW arch wing (~10.2 m), +1 = soaring SE prow (~15.8 m).
    v in [-1, 1]: -1/+1 = two low waist anchor piers at u = 0 (~4.6 m).
    side_drop scales by r2 = (1 - u*u) so BOTH upturned ends stay soaring open above the bowl!
    """
    r2 = max(0.0, 1.0 - u * u)
    r_max = math.sqrt(r2)
    x = v * r_max * 13.4
    y = u * 13.5 + 0.6 * (1.0 - v * v) * r2

    # Upturned longitudinal saddle profile (v = 0):
    #   u = -1 (NW arch wing):  9.4 - 2.8 + 3.6 = 10.2 m
    #   u =  0 (central arch):  9.4 m
    #   u = +1 (SE sharp prow): 9.4 + 2.8 + 3.6 = 15.8 m
    center_h = 9.4 + 2.8 * u + 3.6 * (u * u)
    # Transverse anchor dip scaled by r2 = (1 - u*u) -> 4.6 m at waist piers (u=0, v=+-1), 0 at tips!
    side_drop = (v * v) * r2 * 4.8
    tension_sag = -0.35 * math.sin(math.pi * abs(v)) * r2
    z = center_h - side_drop + tension_sag
    return Vector((x, y, z))


bm = bmesh.new()

NU = 24
NV = 20
THICK = 0.14  # Crisp structural membrane thickness for clean two-sided shading

top_grid = []
bot_grid = []
for iu in range(NU + 1):
    # Slightly inset ends to avoid zero-length degenerate pole quads; cap cleanly with fans
    u = -0.985 + (iu / NU) * 1.970
    row_t = []
    row_b = []
    for iv in range(NV + 1):
        v = -1.0 + (iv / NV) * 2.0
        p = canopy_surface(u, v)
        row_t.append(bm.verts.new(p + Vector((0, 0, THICK * 0.5))))
        row_b.append(bm.verts.new(p - Vector((0, 0, THICK * 0.5))))
    top_grid.append(row_t)
    bot_grid.append(row_b)

for iu in range(NU):
    for iv in range(NV):
        bm.faces.new((top_grid[iu][iv], top_grid[iu][iv + 1], top_grid[iu + 1][iv + 1], top_grid[iu + 1][iv]))
        bm.faces.new((bot_grid[iu][iv + 1], bot_grid[iu][iv], bot_grid[iu + 1][iv], bot_grid[iu + 1][iv + 1]))

# Stitch perimeter side walls cleanly
for iu in range(NU):
    bm.faces.new((top_grid[iu][0], top_grid[iu + 1][0], bot_grid[iu + 1][0], bot_grid[iu][0]))
    bm.faces.new((top_grid[iu + 1][NV], top_grid[iu][NV], bot_grid[iu][NV], bot_grid[iu + 1][NV]))
for iv in range(NV):
    bm.faces.new((top_grid[0][iv + 1], top_grid[0][iv], bot_grid[0][iv], bot_grid[0][iv + 1]))
    bm.faces.new((top_grid[NU][iv], top_grid[NU][iv + 1], bot_grid[NU][iv + 1], bot_grid[NU][iv]))

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

mesh = bpy.data.meshes.new("AmphitheatreShell")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("AmphitheatreShell", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

split = obj.modifiers.new("MembraneRimSplit", "EDGE_SPLIT")
split.split_angle = math.radians(42.0)
bpy.ops.object.modifier_apply(modifier=split.name)

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "makeScienceParkAmphitheatreShell",
    out_path,
    "Hong Kong Science Park Waterfront Amphitheatre doubly-curved PTFE tensile membrane shell, Blender 5.2, 0.1 mm units.",
)
