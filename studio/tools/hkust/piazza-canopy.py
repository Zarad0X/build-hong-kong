"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/hkust/piazza-canopy.py -- src/landmarks/hkust/close/piazza-canopy.js
Build the signature HKUST jade-green tubular space-frame Piazza entrance canopy with UPWARD-SLOPING cantilevered roof
attached seamlessly to the South Entrance Wing and crowned by the 12-tooth sawtooth A-frame skylight crest
(verified against 科大火鸡 2011, HKUST 廣場 2022-11-05, and aerial 2011).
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

# Canopy extends from South Wing wall (+X/+Y rear) sloping UPWARD toward Piazza (-X front-north edge)
W = 15.6   # N-S span (X: -W/2 is raised Piazza front, +W/2 attaches to South wing wall)
D = 15.2   # E-W span (Y)
H_TRUSS = 0.92
SLOPE_Z = 2.10  # Rises +2.10 m from South wall (+W/2) up to raised Piazza front edge (-W/2)!
NX = 6
NY = 6

bm = bmesh.new()


def z_at(x):
    """Height offset along upward cantilever slope: 0 at center, +SLOPE_Z/2 at Piazza front (-W/2), -SLOPE_Z/2 at wall (+W/2)."""
    return -SLOPE_Z * (x / W)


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


def add_sloped_beam(x0, y0, z0, x1, y1, z1, width, height):
    """Add a crisp rectangular fascia/rib beam following the sloped canopy deck."""
    v0 = Vector((x0, y0, z0))
    v1 = Vector((x1, y1, z1))
    d = v1 - v0
    if d.length < 1e-4:
        return
    axis = d.normalized()
    up = Vector((0.0, 0.0, 1.0))
    if abs(axis.dot(up)) > 0.95:
        up = Vector((1.0, 0.0, 0.0))
    side = axis.cross(up).normalized() * (width * 0.5)
    nrm = side.cross(axis).normalized() * (height * 0.5)
    offs = [-side - nrm, side - nrm, side + nrm, -side + nrm]
    r0 = [bm.verts.new(v0 + o) for o in offs]
    r1 = [bm.verts.new(v1 + o) for o in offs]
    for k in range(4):
        kn = (k + 1) % 4
        bm.faces.new((r0[k], r0[kn], r1[kn], r1[k]))
    bm.faces.new(list(reversed(r0)))
    bm.faces.new(r1)


# Top and bottom space-frame node grids following the upward cantilevered slope
top = [[(-0.5 * W + W * ix / NX, -0.5 * D + D * iy / NY,
         z_at(-0.5 * W + W * ix / NX) + H_TRUSS) for iy in range(NY + 1)] for ix in range(NX + 1)]
bot = [[(-0.5 * W + W * (ix + 0.5) / NX, -0.5 * D + D * (iy + 0.5) / NY,
         z_at(-0.5 * W + W * (ix + 0.5) / NX)) for iy in range(NY)] for ix in range(NX)]

# Top space-frame chords
for ix in range(NX + 1):
    for iy in range(NY):
        add_strut(top[ix][iy], top[ix][iy + 1], 0.105 if ix in (0, NX) else 0.075)
for iy in range(NY + 1):
    for ix in range(NX):
        add_strut(top[ix][iy], top[ix + 1][iy], 0.105 if iy in (0, NY) else 0.075)

# Bottom space-frame chords
for ix in range(NX):
    for iy in range(NY - 1):
        add_strut(bot[ix][iy], bot[ix][iy + 1], 0.074)
for iy in range(NY):
    for ix in range(NX - 1):
        add_strut(bot[ix][iy], bot[ix + 1][iy], 0.074)

# Pyramidal web diagonals
for ix in range(NX):
    for iy in range(NY):
        p = bot[ix][iy]
        for dx in (0, 1):
            for dy in (0, 1):
                add_strut(p, top[ix + dx][iy + dy], 0.056)

# Signature HKUST 12-tooth triangular sawtooth A-frame skylight crest crowning the raised Piazza-facing front edge (-W/2)
CREST_H = 1.80
CREST_D = 1.75
n_tri = 12
x_front = -0.5 * W
x_back = x_front + CREST_D
zf_top = z_at(x_front) + H_TRUSS
zb_top = z_at(x_back) + H_TRUSS
for k in range(n_tri):
    y0 = -0.5 * D + D * k / n_tri
    y1 = -0.5 * D + D * (k + 1) / n_tri
    ym = 0.5 * (y0 + y1)
    add_strut((x_front, y0, zf_top), (x_front, ym, zf_top + CREST_H), 0.070)
    add_strut((x_front, y1, zf_top), (x_front, ym, zf_top + CREST_H), 0.070)
    add_strut((x_front, ym, zf_top + CREST_H), (x_back, ym, zb_top), 0.060)
add_strut((x_front, -0.5 * D + D / (2 * n_tri), zf_top + CREST_H),
          (x_front, 0.5 * D - D / (2 * n_tri), zf_top + CREST_H), 0.088)

# Slatted jade-green louvered ceiling purlins across the sloped roof plane
for ix in range(1, NX * 2):
    px = -0.5 * W + W * ix / (NX * 2)
    pz = z_at(px) + H_TRUSS + 0.14
    add_sloped_beam(px, -0.5 * D + 0.08, pz, px, 0.5 * D - 0.08, pz, 0.14, 0.22)

# Perimeter sloped fascia trim beams
add_sloped_beam(-0.5 * W, -0.5 * D, z_at(-0.5 * W) + H_TRUSS + 0.08, -0.5 * W, 0.5 * D, z_at(-0.5 * W) + H_TRUSS + 0.08, 0.22, 0.36)
add_sloped_beam(0.5 * W, -0.5 * D, z_at(0.5 * W) + H_TRUSS + 0.08, 0.5 * W, 0.5 * D, z_at(0.5 * W) + H_TRUSS + 0.08, 0.22, 0.36)
add_sloped_beam(-0.5 * W, -0.5 * D, z_at(-0.5 * W) + H_TRUSS + 0.08, 0.5 * W, -0.5 * D, z_at(0.5 * W) + H_TRUSS + 0.08, 0.22, 0.36)
add_sloped_beam(-0.5 * W, 0.5 * D, z_at(-0.5 * W) + H_TRUSS + 0.08, 0.5 * W, 0.5 * D, z_at(0.5 * W) + H_TRUSS + 0.08, 0.22, 0.36)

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
    "HKUST Entrance Piazza upward-sloping jade-green tubular space-frame canopy and sawtooth crest, Blender 5.2.6 LTS, 0.1 mm units.",
    stable=True,
)
