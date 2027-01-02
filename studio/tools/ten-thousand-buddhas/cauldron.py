"""Ten Thousand Buddhas Monastery giant dragon-handled canopied incense cauldron (龍耳寶鼎大香爐).
Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ten-thousand-buddhas/cauldron.py -- src/landmarks/ten-thousand-buddhas/close/cauldron.js
Local metres: origin at tripod feet bottom (Z=0), total height ~3.78 m, matches burner.jpg & panorama-plaza.jpg.
"""
import sys
sys.dont_write_bytecode = True
from pathlib import Path
import math
import bpy
import bmesh
from mathutils import Vector, Matrix

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)
bm = bmesh.new()


def add_bulb(pos, scale, rot=(0.0, 0.0, 0.0), u=12, v=8):
    M = (
        Matrix.Translation(pos)
        @ Matrix.Rotation(rot[2], 4, "Z")
        @ Matrix.Rotation(rot[1], 4, "Y")
        @ Matrix.Rotation(rot[0], 4, "X")
        @ Matrix.Diagonal((*scale, 1.0))
    )
    bmesh.ops.create_uvsphere(bm, u_segments=u, v_segments=v, radius=1.0, matrix=M)


def add_limb(a, b, r, u=10):
    va, vb = Vector(a), Vector(b)
    d = vb - va
    L = d.length
    if L < 1e-5:
        return
    M = (
        Matrix.Translation(va + d * 0.5)
        @ d.to_track_quat("Z", "X").to_matrix().to_4x4()
        @ Matrix.Diagonal((r, r, L * 0.56, 1.0))
    )
    bmesh.ops.create_uvsphere(bm, u_segments=u, v_segments=8, radius=1.0, matrix=M)


def add_lathe(profile, segs=24):
    rings = []
    for r, z in profile:
        ring = []
        for i in range(segs):
            a = (i / segs) * math.tau
            ring.append(bm.verts.new((r * math.cos(a), r * math.sin(a), z)))
        rings.append(ring)
    for k in range(len(rings) - 1):
        r0, r1 = rings[k], rings[k + 1]
        for i in range(segs):
            j = (i + 1) % segs
            bm.faces.new((r0[i], r0[j], r1[j], r1[i]))
    # Cap bottom & top with center vertex triangle fans
    cb = bm.verts.new((0.0, 0.0, profile[0][1]))
    ct = bm.verts.new((0.0, 0.0, profile[-1][1]))
    for i in range(segs):
        j = (i + 1) % segs
        bm.faces.new((cb, rings[0][j], rings[0][i]))
        bm.faces.new((ct, rings[-1][i], rings[-1][j]))


# 1. Three carved beast-paw tripod legs (Z = 0.0 .. 0.62 m)
for k in range(3):
    a = k * (math.tau / 3.0) + math.pi / 6.0
    ca, sa = math.cos(a), math.sin(a)
    add_bulb((0.64 * ca, 0.64 * sa, 0.08), (0.17, 0.17, 0.09))
    add_limb((0.62 * ca, 0.62 * sa, 0.10), (0.56 * ca, 0.56 * sa, 0.54), 0.14)
    add_bulb((0.58 * ca, 0.58 * sa, 0.44), (0.19, 0.19, 0.16))  # sculpted lion mask knee

# 2. Bulbous bronze cauldron bowl & stepped rim (Z = 0.45 .. 1.66 m)
bowl_profile = [
    (0.32, 0.44),
    (0.76, 0.56),
    (1.04, 0.78),
    (1.12, 1.02),
    (1.06, 1.24),
    (0.86, 1.42),
    (0.88, 1.54),
    (0.98, 1.62),
    (0.96, 1.68),
    (0.78, 1.68),
    (0.76, 1.46),
]
add_lathe(bowl_profile, segs=24)

# 3. Twin sinuous sculpted dragon handles rising along +/-X flanks (Z = 0.72 .. 2.02 m)
for s in (-1.0, 1.0):
    pts = [
        (s * 1.04, 0.0, 0.76),
        (s * 1.26, 0.0, 0.92),
        (s * 1.38, 0.0, 1.18),
        (s * 1.32, 0.0, 1.44),
        (s * 1.24, 0.0, 1.68),
        (s * 1.12, 0.0, 1.88),
        (s * 0.96, 0.0, 1.92),
    ]
    for i in range(len(pts) - 1):
        r = 0.115 - i * 0.008
        add_limb(pts[i], pts[i + 1], r)
        # Dorsal scroll spines along outer edge of dragon handle
        mx = (pts[i][0] + pts[i + 1][0]) * 0.5 + s * 0.08
        mz = (pts[i][2] + pts[i + 1][2]) * 0.5
        add_bulb((mx, 0.0, mz), (0.07, 0.045, 0.075), u=8, v=6)
    # Dragon head crest looking inward toward burner rim
    add_bulb((s * 0.98, 0.0, 1.94), (0.14, 0.11, 0.12))
    add_bulb((s * 1.12, 0.0, 2.04), (0.08, 0.06, 0.09))

# 4. Four sturdy vertical canopy columns with lotus bases & capitals (Z = 1.60 .. 2.84 m)
for ang_deg in (45, 135, 225, 315):
    a = math.radians(ang_deg)
    cx, cy = 0.72 * math.cos(a), 0.72 * math.sin(a)
    # Use multi-segment stacked cylinders/bulbs so voxel remesh preserves full solid shafts
    for seg in range(5):
        z0 = 1.60 + seg * 0.25
        z1 = z0 + 0.28
        add_limb((cx, cy, z0), (cx, cy, z1), 0.092)
    add_bulb((cx, cy, 1.68), (0.125, 0.125, 0.075))
    add_bulb((cx, cy, 2.74), (0.125, 0.125, 0.080))

# 5. Swept upturned four-corner dragon canopy roof & hanging bells (Z = 2.70 .. 3.40 m)
canopy_rings = [
    (1.26, 2.76),
    (1.06, 2.86),
    (0.76, 3.00),
    (0.42, 3.16),
    (0.18, 3.30),
]
c_verts = []
for r, z in canopy_rings:
    ring = []
    for i in range(16):
        a = (i / 16.0) * math.tau + math.pi / 4.0
        # Square-ish flared profile peaking cleanly at 45/135/225/315 deg corners (sin(2a) = +-1)
        corner = abs(math.sin(2.0 * a))
        rr = r * (1.0 + 0.18 * corner)
        zz = z + (0.16 * corner if r > 0.9 else 0.0)
        ring.append(bm.verts.new((rr * math.cos(a), rr * math.sin(a), zz)))
    c_verts.append(ring)

for k in range(len(c_verts) - 1):
    r0, r1 = c_verts[k], c_verts[k + 1]
    for i in range(16):
        j = (i + 1) % 16
        bm.faces.new((r0[i], r0[j], r1[j], r1[i]))
# Close top & bottom of canopy roof
c_bot = bm.verts.new((0.0, 0.0, 2.74))
c_top = bm.verts.new((0.0, 0.0, 3.34))
for i in range(16):
    j = (i + 1) % 16
    bm.faces.new((c_bot, c_verts[0][j], c_verts[0][i]))
    bm.faces.new((c_top, c_verts[-1][i], c_verts[-1][j]))

# Corner upturned dragon ridge scrolls & 8 solidly attached hanging bronze bells
for k in range(4):
    a = k * (math.pi / 2.0) + math.pi / 4.0
    ca, sa = math.cos(a), math.sin(a)
    add_limb((0.72 * ca, 0.72 * sa, 3.04), (1.44 * ca, 1.44 * sa, 2.94), 0.072)
    add_bulb((1.48 * ca, 1.48 * sa, 3.03), (0.095, 0.095, 0.125))
    # Corner bell + mid-edge bell connected by sturdy vertical hanger stems to canopy eaves
    for b_ang, br, bz, eave_z in ((a, 1.38, 2.66, 2.94), (a + math.pi / 4.0, 1.18, 2.54, 2.82)):
        bx, by = br * math.cos(b_ang), br * math.sin(b_ang)
        add_limb((bx, by, bz + 0.04), (bx, by, eave_z), 0.058)
        add_bulb((bx, by, bz), (0.068, 0.068, 0.095), u=8, v=6)

# 6. Circular flaming-pearl halo finial at canopy apex (Z = 3.32 .. 3.78 m)
add_bulb((0.0, 0.0, 3.40), (0.14, 0.14, 0.12))
for i in range(12):
    a = (i / 12.0) * math.tau
    add_bulb((0.20 * math.cos(a), 0.0, 3.58 + 0.18 * math.sin(a)), (0.042, 0.036, 0.042), u=6, v=5)
add_bulb((0.0, 0.0, 3.58), (0.09, 0.08, 0.10))

mesh = bpy.data.meshes.new("TTBCauldron")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("TTBCauldron", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

mesh.remesh_voxel_size = 0.022
bpy.ops.object.voxel_remesh()

sm = obj.modifiers.new("Smooth", "SMOOTH")
sm.factor = 0.42
sm.iterations = 3

dec = obj.modifiers.new("Decimate", "DECIMATE")
dec.ratio = min(1.0, 4400.0 / max(1, len(obj.data.polygons) * 2))

deps = bpy.context.evaluated_depsgraph_get()
ev = obj.evaluated_get(deps)
out_mesh = ev.to_mesh()

write_mesh(
    out_mesh,
    "ttbCauldron",
    sys.argv[sys.argv.index("--") + 1],
    "Ten Thousand Buddhas Monastery dragon-handled canopied bronze cauldron, Blender 5.2.6 voxel-sculpted, 0.1 mm units.",
)
ev.to_mesh_clear()
