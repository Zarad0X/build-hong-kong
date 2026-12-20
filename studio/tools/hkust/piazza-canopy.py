"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/hkust/piazza-canopy.py -- src/landmarks/hkust/close/piazza-canopy.js
Build the signature HKUST jade-green tubular space-frame Piazza entrance canopy with sawtooth A-frame crest.
Metres, origin at canopy underside center; Blender X=South(+X Three.js), Y=East(-Z Three.js), Z=Up(+Y Three.js).
"""
import sys
sys.dont_write_bytecode = True
import math
from pathlib import Path
import bpy
import bmesh
from mathutils import Vector

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)

# Verified against OSM way/1560604529 (14.2 m x 14.2 m) and File:科大火鸡 - panoramio.jpg
W = 14.2
D = 14.2
H_TRUSS = 0.88
NX = 6
NY = 6

bm = bmesh.new()


def add_strut(p0, p1, radius):
    v0 = Vector(p0)
    v1 = Vector(p1)
    d = v1 - v0
    length = d.length
    if length < 1e-4:
        return
    axis = d / length
    ref = Vector((0.0, 0.0, 1.0)) if abs(axis.z) < 0.92 else Vector((1.0, 0.0, 0.0))
    u = axis.cross(ref).normalized() * radius
    w = axis.cross(u).normalized() * radius
    dirs = [u, w, -u, -w]
    r0 = [bm.verts.new(v0 + dv) for dv in dirs]
    r1 = [bm.verts.new(v1 + dv) for dv in dirs]
    for k in range(4):
        kn = (k + 1) % 4
        bm.faces.new((r0[k], r0[kn], r1[kn], r1[k]))


def add_box(cx, cy, cz, sx, sy, sz):
    hx, hy, hz = sx * 0.5, sy * 0.5, sz * 0.5
    pts = [
        (cx - hx, cy - hy, cz - hz), (cx + hx, cy - hy, cz - hz),
        (cx + hx, cy + hy, cz - hz), (cx - hx, cy + hy, cz - hz),
        (cx - hx, cy - hy, cz + hz), (cx + hx, cy - hy, cz + hz),
        (cx + hx, cy + hy, cz + hz), (cx - hx, cy + hy, cz + hz),
    ]
    vs = [bm.verts.new(p) for p in pts]
    for f in [(0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (2, 3, 7, 6), (1, 2, 6, 5), (0, 4, 7, 3)]:
        bm.faces.new([vs[i] for i in f])


# Top grid (z = H_TRUSS) & bottom offset grid (z = 0)
top = [[(-0.5 * W + W * ix / NX, -0.5 * D + D * iy / NY, H_TRUSS) for iy in range(NY + 1)] for ix in range(NX + 1)]
bot = [[(-0.5 * W + W * (ix + 0.5) / NX, -0.5 * D + D * (iy + 0.5) / NY, 0.0) for iy in range(NY)] for ix in range(NX)]

# Top space-frame chords
for ix in range(NX + 1):
    for iy in range(NY):
        add_strut(top[ix][iy], top[ix][iy + 1], 0.10 if ix in (0, NX) else 0.075)
for iy in range(NY + 1):
    for ix in range(NX):
        add_strut(top[ix][iy], top[ix + 1][iy], 0.10 if iy in (0, NY) else 0.075)

# Bottom space-frame chords
for ix in range(NX):
    for iy in range(NY - 1):
        add_strut(bot[ix][iy], bot[ix][iy + 1], 0.072)
for iy in range(NY):
    for ix in range(NX - 1):
        add_strut(bot[ix][iy], bot[ix + 1][iy], 0.072)

# Pyramidal web diagonals
for ix in range(NX):
    for iy in range(NY):
        p = bot[ix][iy]
        for dx in (0, 1):
            for dy in (0, 1):
                add_strut(p, top[ix + dx][iy + dy], 0.055)

# Signature HKUST triangular sawtooth A-frame skylight crest along North (-X) and West (-Y) front edges
# (Clearly visible crowning the green canopy in File:科大火鸡 - panoramio.jpg!)
CREST_H = 1.65
CREST_D = 1.65
n_tri = 12
# Along the Piazza-facing North edge (x = -W/2, running along Y)
for k in range(n_tri):
    y0 = -0.5 * D + D * k / n_tri
    y1 = -0.5 * D + D * (k + 1) / n_tri
    ym = 0.5 * (y0 + y1)
    x_front = -0.5 * W
    x_back = x_front + CREST_D
    # A-frame triangle front legs + ridge strut + back brace
    add_strut((x_front, y0, H_TRUSS), (x_front, ym, H_TRUSS + CREST_H), 0.068)
    add_strut((x_front, y1, H_TRUSS), (x_front, ym, H_TRUSS + CREST_H), 0.068)
    add_strut((x_front, ym, H_TRUSS + CREST_H), (x_back, ym, H_TRUSS), 0.058)
# Continuous crest ridge rail
add_strut((-0.5 * W, -0.5 * D + D / (2 * n_tri), H_TRUSS + CREST_H),
          (-0.5 * W, 0.5 * D - D / (2 * n_tri), H_TRUSS + CREST_H), 0.085)

# Slatted green louvered ceiling ribs across top of space-frame
for ix in range(1, NX * 2):
    px = -0.5 * W + W * ix / (NX * 2)
    add_box(px, 0.0, H_TRUSS + 0.14, 0.14, D - 0.15, 0.20)

# Perimeter fascia trim band
for sx, sy, cx, cy in [
    (0.18, D + 0.2, -0.5 * W, 0.0),
    (0.18, D + 0.2, 0.5 * W, 0.0),
    (W + 0.2, 0.18, 0.0, -0.5 * D),
    (W + 0.2, 0.18, 0.0, 0.5 * D),
]:
    add_box(cx, cy, H_TRUSS + 0.08, sx, sy, 0.34)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("PiazzaGreenCanopy")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("PiazzaGreenCanopy", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)
es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
es.split_angle = math.radians(45.0)
bpy.ops.object.modifier_apply(modifier=es.name)

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "hkustPiazzaCanopy",
    out_path,
    "HKUST Entrance Piazza jade-green tubular space-frame canopy and sawtooth A-frame crest, Blender 5.2.6 LTS, 0.1 mm units.",
)
