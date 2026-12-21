"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/tamar-cgc/civic_flagpole.py -- src/landmarks/tamar-cgc/close/civic-flagpole.js
Sculpted ceremonial civic flag cloth with natural double-harmonic harbour wind folds
for the East Wing Forecourt (Civic Square) and LegCo Square flagpoles
(verified from ref_05 & ref_10).
Three.js local metres: origin at hoist top attachment (0, 0, 0), flag flies along +X [0..2.7m],
drops along -Y [-1.8..0m] (standard 3:2 proportion).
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

def to_bl(tx, ty, tz):
    return Vector((tx, -tz, ty))

bm = bmesh.new()

# Sculpted 3D fluttering flag banner (2.7m wide x 1.8m hoist) with solid 24mm thickness so it renders
# cleanly from both sides with crisp highlights and shadows in daylight and night lighting.
NX, NY = 22, 10
W, H = 2.70, 1.80
THICK = 0.022

def flag_pt(u, v, side_sign):
    # u in [0..1] along fly (+X), v in [0..1] down hoist (-Y)
    x = u * W
    # Gentle gravity drape plus wind ripple along fly
    drape = -0.22 * (u ** 1.35) - 0.05 * math.sin(u * math.pi * 2.4 + v * 0.7) * u
    y = -v * H + drape
    # Double-harmonic harbour breeze billowing fold along Z
    amp = 0.16 * (u ** 1.15)
    z = amp * math.sin(u * 5.2 - v * 1.1) + 0.045 * u * math.cos(u * 9.5 + v * 2.2)
    z += side_sign * THICK * 0.5
    return to_bl(x, y, z)

front = [[bm.verts.new(flag_pt(ix / NX, iy / NY, 1.0)) for ix in range(NX + 1)] for iy in range(NY + 1)]
back = [[bm.verts.new(flag_pt(ix / NX, iy / NY, -1.0)) for ix in range(NX + 1)] for iy in range(NY + 1)]

for iy in range(NY):
    for ix in range(NX):
        bm.faces.new((front[iy][ix], front[iy][ix + 1], front[iy + 1][ix + 1], front[iy + 1][ix]))
        bm.faces.new((back[iy][ix], back[iy + 1][ix], back[iy + 1][ix + 1], back[iy][ix + 1]))

# Stitch perimeter edges cleanly so mesh is watertight manifold
for ix in range(NX):
    bm.faces.new((front[0][ix], back[0][ix], back[0][ix + 1], front[0][ix + 1]))
    bm.faces.new((front[NY][ix + 1], back[NY][ix + 1], back[NY][ix], front[NY][ix]))
for iy in range(NY):
    bm.faces.new((front[iy + 1][0], back[iy + 1][0], back[iy][0], front[iy][0]))
    bm.faces.new((front[iy][NX], back[iy][NX], back[iy + 1][NX], front[iy + 1][NX]))

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("TamarCivicFlag")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("TamarCivicFlag", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

write_mesh(
    obj.data,
    "tamarCivicFlag",
    sys.argv[sys.argv.index("--") + 1],
    "Civic ceremonial 3D wind-rippled flag cloth for CGO & LegCo flagpoles. Blender 5.2.6, 0.1 mm units.",
)
