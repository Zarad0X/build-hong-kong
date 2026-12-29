"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/hkust/atrium-vault.py -- src/landmarks/hkust/close/atrium-vault.js
Build ONE modular curved double-layer tubular space-frame arch bay of the HKUST Hong Kong Jockey Club Atrium skylight.
Instanced 12 times along the E-W barrel vault (33.4 m total length, 31.6 m N-S arch span, 7.2 m arch rise).
Metres, origin at bay springline center; Blender X=South(+X Three.js), Y=East(-Z Three.js), Z=Up(+Y Three.js).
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

# Verified Atrium skylight geometry (LandsD Z20 ortho + File:Academic Building Hall Ceiling - panoramio.jpg):
# 12 modular bays along 33.4 m E-W length (bay = 2.7833 m), 14 curved arch bays across 31.6 m N-S span.
# Shallow single-direction cylindrical barrel vault (rise 3.8 m) with slender painted-white tubular struts (19.jpg!).
SPAN_X = 31.6
BAY_Y = 33.4 / 12.0
RISE = 3.8
TRUSS_DEPTH = 0.62
R_OUT = (0.25 * SPAN_X * SPAN_X + RISE * RISE) / (2.0 * RISE)
Z_CTR = RISE - R_OUT
HALF_ANG = math.asin((0.5 * SPAN_X) / R_OUT)
NX = 14

bm = bmesh.new()


def add_strut(p0, p1, radius):
    """Add a crisp 4-sided diamond tubular steel strut between p0 and p1."""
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


def arch_pt(ix_f, y_val, r_offset=0.0):
    a = -HALF_ANG + (2.0 * HALF_ANG) * (ix_f / NX)
    r = R_OUT - r_offset
    return (r * math.sin(a), y_val, Z_CTR + r * math.cos(a))


y0, y1 = -0.5 * BAY_Y, 0.5 * BAY_Y
outer0 = [arch_pt(ix, y0, 0.0) for ix in range(NX + 1)]
outer1 = [arch_pt(ix, y1, 0.0) for ix in range(NX + 1)]
inner = [arch_pt(ix + 0.5, 0.0, TRUSS_DEPTH) for ix in range(NX)]
inner_prev = [arch_pt(ix + 0.5, y0, TRUSS_DEPTH) for ix in range(NX)]
inner_next = [arch_pt(ix + 0.5, y1, TRUSS_DEPTH) for ix in range(NX)]

# Outer primary arch rib at y0 & closing rib at y1 (slender bright-white tubular steel matching 19.jpg!)
for ix in range(NX):
    add_strut(outer0[ix], outer0[ix + 1], 0.058)
    add_strut(outer1[ix], outer1[ix + 1], 0.048)

# Outer longitudinal glazing purlins spanning y0 -> y1
for ix in range(NX + 1):
    r_tube = 0.072 if ix in (0, NX) else 0.052
    add_strut(outer0[ix], outer1[ix], r_tube)

# Inner space-frame arch chords (connecting inner pyramid apices along X)
for ix in range(NX - 1):
    add_strut(inner[ix], inner[ix + 1], 0.046)

# Inner longitudinal bottom chords spanning bay length (connect seamlessly to neighboring instanced bays!)
for ix in range(NX):
    add_strut(inner_prev[ix], inner_next[ix], 0.044)

# Pyramidal tetrahedral web diagonals from each inner node to its 4 outer corners
for ix in range(NX):
    p_in = inner[ix]
    add_strut(p_in, outer0[ix], 0.034)
    add_strut(p_in, outer0[ix + 1], 0.034)
    add_strut(p_in, outer1[ix], 0.034)
    add_strut(p_in, outer1[ix + 1], 0.034)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("AtriumSpaceFrameBay")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("AtriumSpaceFrameBay", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)
es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
es.split_angle = math.radians(45.0)
bpy.ops.object.modifier_apply(modifier=es.name)

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "hkustAtriumVault",
    out_path,
    "HKUST Jockey Club Atrium modular barrel-vault space-frame bay (instanced 12x), Blender 5.2.6 LTS, 0.1 mm units.",
)
