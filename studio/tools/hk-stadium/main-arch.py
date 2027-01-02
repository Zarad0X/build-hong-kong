"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/hk-stadium/main-arch.py -- src/landmarks/hk-stadium/close/main-arch.js
Hong Kong Stadium 240 m-arc, 12 deg inclined 4-chord smooth tubular steel Warren space-truss arch
with dense triangular web diagonals & sleek tapered clevis pin-knuckles (mounted at ry=0 West, ry=pi East).
Metres, pitch-center datum. Blender (X,Y,Z) -> Three.js (X,Z,-Y) via export_mesh.write_mesh.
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

# 100% synced with roof-membrane.py and thrust-block.py
TILT = math.radians(12.0)
N_PANELS = 36  # 36 dense Warren triangular truss panels over 224 m chord (~6.2 m bay pitch, matching 01.jpg & 02.jpg!)


def arch_pt_b(u):
    """Return Blender Vector (X, -Z_three, Y_three) along arch centerline for u in [-1, 1]."""
    z_three = 112.0 * u
    h = 43.0 * (1.0 - (u * u) * (0.88 + 0.12 * u * u))
    y_three = 7.4 + h
    x_three = 29.8 + h * math.tan(TILT)
    return Vector((x_three, -z_three, y_three))


def arch_frame(u):
    """Orthonormal frame (tangent T, radial-in-plane N, lateral-out-of-plane B) in Blender coords."""
    du = 1e-4
    p0 = arch_pt_b(max(-1.0, u - du))
    p1 = arch_pt_b(min(1.0, u + du))
    T = (p1 - p0).normalized()
    B = Vector((math.cos(TILT), 0.0, -math.sin(TILT))).normalized()
    N = B.cross(T).normalized()
    if N.z < 0:
        N = -N
    return T, N, B


def add_tube(bm, a, b, r, segs=6):
    vec = b - a
    L = vec.length
    if L < 1e-4:
        return
    z_dir = vec / L
    ref = Vector((0.0, 0.0, 1.0)) if abs(z_dir.z) < 0.9 else Vector((1.0, 0.0, 0.0))
    x_dir = ref.cross(z_dir).normalized()
    y_dir = z_dir.cross(x_dir).normalized()
    r0, r1 = [], []
    for k in range(segs):
        ang = 2.0 * math.pi * k / segs
        off = (x_dir * math.cos(ang) + y_dir * math.sin(ang)) * r
        r0.append(bm.verts.new(a + off))
        r1.append(bm.verts.new(b + off))
    for k in range(segs):
        kn = (k + 1) % segs
        bm.faces.new((r0[k], r0[kn], r1[kn], r1[k]))


def add_swept_chord(bm, pts, r, segs=10):
    rings = []
    n = len(pts)
    for i, p in enumerate(pts):
        if i == 0:
            t = (pts[1] - pts[0]).normalized()
        elif i == n - 1:
            t = (pts[-1] - pts[-2]).normalized()
        else:
            t = (pts[i + 1] - pts[i - 1]).normalized()
        ref = Vector((0.0, 0.0, 1.0)) if abs(t.z) < 0.9 else Vector((1.0, 0.0, 0.0))
        x_dir = ref.cross(t).normalized()
        y_dir = t.cross(x_dir).normalized()
        ring = []
        for k in range(segs):
            ang = 2.0 * math.pi * k / segs
            off = (x_dir * math.cos(ang) + y_dir * math.sin(ang)) * r
            ring.append(bm.verts.new(p + off))
        rings.append(ring)
    for i in range(n - 1):
        for k in range(segs):
            kn = (k + 1) % segs
            bm.faces.new((rings[i][k], rings[i][kn], rings[i + 1][kn], rings[i + 1][k]))
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])


bm = bmesh.new()

# Compute 4 chord station curves (smoothly tapering over final 2 bays into sleek pin-clevis knuckle at u = +-1)
chords = [[], [], [], []]  # 0: top-inner, 1: top-outer, 2: bot-outer, 3: bot-inner
us = [-1.0 + 2.0 * i / N_PANELS for i in range(N_PANELS + 1)]

for idx, u in enumerate(us):
    c = arch_pt_b(u)
    _, N, B = arch_frame(u)
    dist_end = min(idx, N_PANELS - idx)
    if dist_end == 0:
        hw, hh = 0.24, 0.20
    elif dist_end == 1:
        hw, hh = 1.08, 1.05
    elif dist_end == 2:
        hw, hh = 1.56, 1.56
    else:
        hw, hh = 1.75, 1.75
    offsets = [
        N * hh - B * hw,
        N * hh + B * hw,
        -N * hh + B * hw,
        -N * hh - B * hw,
    ]
    for ci in range(4):
        chords[ci].append(c + offsets[ci])

# 1. Four continuous smooth 10-sided tubular steel main chords (r = 0.28 m -> 560 mm OD pipe)
for ci in range(4):
    add_swept_chord(bm, chords[ci], 0.28, segs=10)

# 2. Dense transverse ring struts + alternating Warren diagonal braces on all 4 faces
for i in range(N_PANELS):
    if 0 < i < N_PANELS:
        for ci in range(4):
            add_tube(bm, chords[ci][i], chords[(ci + 1) % 4][i], 0.14, segs=6)
    flip = (i % 2) == 0
    for ci in range(4):
        cn = (ci + 1) % 4
        if i == 0 or i == N_PANELS - 1:
            add_tube(bm, chords[ci][i], chords[cn][i + 1], 0.15, segs=6)
        else:
            if flip:
                add_tube(bm, chords[ci][i], chords[cn][i + 1], 0.14, segs=6)
            else:
                add_tube(bm, chords[cn][i], chords[ci][i + 1], 0.14, segs=6)

# 3. Sleek tapered conical/cylindrical welded steel clevis eye boots gripping the thrust-block hinge pins (02.jpg, 28.jpg)
for end_u in (-1.0, 1.0):
    p_pin = arch_pt_b(end_u)
    T, N, B = arch_frame(end_u)
    t_in = T if end_u < 0 else -T
    # Smooth tapered tubular transition collar from pin eye up into the 4 converging main chords
    collar_rings = []
    for offset, rad_n, rad_b in ((-0.42, 0.56, 0.56), (0.55, 0.62, 0.62), (2.4, 0.78, 0.72)):
        p_c = p_pin + t_in * offset
        ring = []
        for k in range(12):
            a = 2.0 * math.pi * k / 12
            ring.append(bm.verts.new(p_c + N * (rad_n * math.cos(a)) + B * (rad_b * math.sin(a))))
        collar_rings.append(ring)
    for ri in range(len(collar_rings) - 1):
        for k in range(12):
            kn = (k + 1) % 12
            bm.faces.new((collar_rings[ri][k], collar_rings[ri][kn], collar_rings[ri + 1][kn], collar_rings[ri + 1][k]))
    bm.faces.new(list(reversed(collar_rings[0])))
    bm.faces.new(collar_rings[-1])
    # Smooth circular stainless bearing pin sleeve aligned cleanly with thrust block clevis ears
    add_tube(bm, p_pin - B * 0.66, p_pin + B * 0.66, 0.50, segs=16)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("HKStadiumMainArch")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("HKStadiumMainArch", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

# Keep curved pipes smooth-shaded while keeping sharp breaks crisp
edge_split = obj.modifiers.new("SharpSplit", "EDGE_SPLIT")
edge_split.split_angle = math.radians(52)
bpy.ops.object.modifier_apply(modifier=edge_split.name)

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "hkStadiumMainArch",
    out_path,
    "Hong Kong Stadium 240m 12-deg inclined 36-panel smooth tubular steel Warren arch truss. Blender 5.2.6 LTS, 0.1 mm units.",
)
