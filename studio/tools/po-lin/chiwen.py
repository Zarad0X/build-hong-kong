"""Po Lin Monastery imperial ridge dragon finial (Chiwen / 鴟吻).
Blender -b --factory-startup --python-exit-code 1 -P studio/tools/po-lin/chiwen.py -- src/landmarks/po-lin/close/chiwen.js
Local metres: origin at ridge-collar base, +X bites inward along ridge, +Z up.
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


def add_ellipsoid(pos, scale, rot=(0.0, 0.0, 0.0), u=14, v=10):
    M = (
        Matrix.Translation(pos)
        @ Matrix.Rotation(rot[2], 4, "Z")
        @ Matrix.Rotation(rot[1], 4, "Y")
        @ Matrix.Rotation(rot[0], 4, "X")
        @ Matrix.Diagonal((*scale, 1.0))
    )
    bmesh.ops.create_uvsphere(bm, u_segments=u, v_segments=v, radius=1.0, matrix=M)


def add_tube(pts, radii, u=10):
    for i in range(len(pts) - 1):
        a = Vector(pts[i])
        b = Vector(pts[i + 1])
        d = b - a
        L = d.length
        if L < 1e-5:
            continue
        r = 0.5 * (radii[i] + radii[i + 1])
        M = (
            Matrix.Translation(a + d * 0.5)
            @ d.to_track_quat("Z", "X").to_matrix().to_4x4()
            @ Matrix.Diagonal((r, r * 0.78, L * 0.62, 1.0))
        )
        bmesh.ops.create_uvsphere(bm, u_segments=u, v_segments=8, radius=1.0, matrix=M)


# Moulded ridge saddle base collar gripping the main roof ridge
add_ellipsoid((0.02, 0.0, 0.06), (0.34, 0.16, 0.08))
add_ellipsoid((0.06, 0.0, 0.16), (0.30, 0.15, 0.11))

# Sweeping dragon body & upturned fishtail crest (curving up & back, then curling inward)
spine = [
    (0.18, 0.0, 0.16),
    (0.02, 0.0, 0.24),
    (-0.14, 0.0, 0.36),
    (-0.24, 0.0, 0.54),
    (-0.26, 0.0, 0.74),
    (-0.20, 0.0, 0.92),
    (-0.08, 0.0, 1.03),
    (0.06, 0.0, 1.04),
    (0.16, 0.0, 0.96),
    (0.18, 0.0, 0.84),
]
radii = [0.16, 0.18, 0.175, 0.165, 0.15, 0.135, 0.12, 0.105, 0.088, 0.068]
add_tube(spine, radii, u=12)

# Flared dragon-tail fin lobe curling inward at top
add_ellipsoid((0.08, 0.0, 0.89), (0.14, 0.075, 0.11), (0.0, 0.3, 0.0))
add_ellipsoid((-0.02, 0.0, 0.72), (0.13, 0.085, 0.15), (0.0, -0.25, 0.0))

# Serrated flame-like dorsal spines along the outer rear spine
for i in range(7):
    t = i / 6.0
    ang = 0.25 + t * 2.2
    px = -0.24 - 0.14 * math.sin(ang) + 0.12 * t * t
    pz = 0.30 + t * 0.74
    add_ellipsoid((px, 0.0, pz), (0.095, 0.048, 0.042), (0.0, -0.6 + t * 1.3, 0.0))

# Open jaws biting the ridge beam toward +X
add_ellipsoid((0.28, 0.0, 0.26), (0.19, 0.145, 0.11), (0.0, -0.22, 0.0))  # upper jaw
add_ellipsoid((0.36, 0.0, 0.31), (0.10, 0.125, 0.075), (0.0, 0.15, 0.0))  # upturned snout
add_ellipsoid((0.24, 0.0, 0.10), (0.15, 0.12, 0.065), (0.0, 0.18, 0.0))   # lower jaw
# Cheek manes, brows, bulging eyes and swept dragon horns
for s in (-1.0, 1.0):
    add_ellipsoid((0.20, s * 0.13, 0.34), (0.065, 0.055, 0.055))
    add_ellipsoid((0.10, s * 0.14, 0.28), (0.09, 0.055, 0.075), (0.0, 0.4, 0.0))
    add_tube(
        [(0.12, s * 0.10, 0.36), (0.00, s * 0.14, 0.49), (-0.12, s * 0.15, 0.60)],
        [0.042, 0.032, 0.022],
        u=8,
    )
    # Lateral sculpted cloud scroll along flank
    add_ellipsoid((-0.05, s * 0.13, 0.46), (0.11, 0.042, 0.13), (0.0, -0.3, 0.0))

mesh = bpy.data.meshes.new("PoLinChiwen")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("PoLinChiwen", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

mesh.remesh_voxel_size = 0.018
bpy.ops.object.voxel_remesh()

sm = obj.modifiers.new("Smooth", "SMOOTH")
sm.factor = 0.55
sm.iterations = 4

dec = obj.modifiers.new("Decimate", "DECIMATE")
dec.ratio = min(1.0, 2100.0 / max(1, len(obj.data.polygons) * 2))

deps = bpy.context.evaluated_depsgraph_get()
ev = obj.evaluated_get(deps)
out_mesh = ev.to_mesh()

write_mesh(
    out_mesh,
    "poLinChiwen",
    sys.argv[sys.argv.index("--") + 1],
    "Po Lin Monastery ridge dragon finial (Chiwen), Blender 5.2.6 voxel-sculpted, 0.1 mm units.",
)
ev.to_mesh_clear()
