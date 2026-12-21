"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/hk-stadium/raker-fin.py -- src/landmarks/hk-stadium/close/raker-fin.js
Sculptural pierced V-branched architectural concrete raker buttress supporting the cantilevered
upper grandstand bowl and PTFE roof eave of Hong Kong Stadium (verified from WestPlatform photo).
Origin at outer concourse beam base (0,0,0); sweeps outward along +X (Blender +X -> Three.js +X)
and upward along +Z (Blender +Z -> Three.js +Y). Mounted radially x26 around East & West stands.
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

# Dimensions (metres) scaled from File:HongKongStadium_WestPlatform.jpg:
# Sweeps from concourse base (x=0, z=0) outward +14.5 m and upward +17.0 m to roof eave corbel,
# with signature curved concrete lower leg, upper bowl cradle beam, rear strut & rounded triangular void!


def add_swept_prism(bm, spine_pts, half_widths, half_depths):
    """Sweep a rectangular section along a 2D (x, z) spine in Blender's X-Z plane (extruded in +-Y)."""
    rings = []
    n = len(spine_pts)
    for i, (px, pz) in enumerate(spine_pts):
        if i == 0:
            dx, dz = spine_pts[1][0] - px, spine_pts[1][1] - pz
        elif i == n - 1:
            dx, dz = px - spine_pts[i - 1][0], pz - spine_pts[i - 1][1]
        else:
            dx, dz = spine_pts[i + 1][0] - spine_pts[i - 1][0], spine_pts[i + 1][1] - spine_pts[i - 1][1]
        L = math.hypot(dx, dz) or 1.0
        nx, nz = -dz / L, dx / L  # in-plane normal
        hw = half_widths[i]       # thickness along Y (transverse fin width)
        hd = half_depths[i]       # depth perpendicular to spine
        ring = [
            bm.verts.new((px + nx * hd, -hw, pz + nz * hd)),
            bm.verts.new((px + nx * hd, hw, pz + nz * hd)),
            bm.verts.new((px - nx * hd, hw, pz - nz * hd)),
            bm.verts.new((px - nx * hd, -hw, pz - nz * hd)),
        ]
        rings.append(ring)
    for i in range(n - 1):
        for k in range(4):
            kn = (k + 1) % 4
            bm.faces.new((rings[i][k], rings[i][kn], rings[i + 1][kn], rings[i + 1][k]))
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])


bm = bmesh.new()

# 1. Main sweeping curved outer buttress arm (graceful S-curve rising from concourse to roof corbel)
arm_spine = [
    (0.0, 0.0),
    (1.4, 2.2),
    (3.4, 4.8),
    (5.8, 7.6),
    (8.6, 10.6),
    (11.4, 13.5),
    (13.8, 16.0),
    (14.8, 17.5),
]
arm_hw = [0.52, 0.48, 0.44, 0.42, 0.40, 0.38, 0.42, 0.46]
arm_hd = [0.95, 0.86, 0.78, 0.72, 0.68, 0.66, 0.74, 0.82]
add_swept_prism(bm, arm_spine, arm_hw, arm_hd)

# 2. Inner raked bowl-cradle strut branching upward from the lower base to support upper seating slab
inner_spine = [
    (-0.2, 0.4),
    (0.4, 3.2),
    (1.4, 6.4),
    (3.0, 9.6),
    (5.2, 12.6),
    (7.8, 15.0),
    (10.6, 16.6),
    (13.6, 17.4),
]
inner_hw = [0.46, 0.42, 0.40, 0.38, 0.38, 0.38, 0.40, 0.42]
inner_hd = [0.80, 0.70, 0.64, 0.62, 0.60, 0.62, 0.68, 0.74]
add_swept_prism(bm, inner_spine, inner_hw, inner_hd)

# 3. Sculpted cross-tie web connecting the two curving arms midway (frames the signature rounded triangular void!)
tie_spine = [
    (1.8, 6.8),
    (3.6, 7.2),
    (5.6, 7.6),
]
add_swept_prism(bm, tie_spine, [0.36, 0.32, 0.36], [0.68, 0.56, 0.68])

# 4. Top roof-truss corbel head & cantilevered fascia bracket with steel roof bearing seat
head_spine = [
    (12.2, 17.2),
    (13.8, 17.6),
    (15.2, 17.6),
    (15.6, 16.4),
]
add_swept_prism(bm, head_spine, [0.44, 0.48, 0.48, 0.42], [0.70, 0.86, 0.72, 0.52])

# 5. Lower concourse pedestal shoe anchoring cleanly into perimeter colonnade slab
shoe_spine = [
    (-0.5, -1.6),
    (-0.2, -0.4),
    (0.1, 0.6),
]
add_swept_prism(bm, shoe_spine, [0.58, 0.55, 0.52], [1.15, 1.05, 0.96])

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("HKStadiumRakerFin")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("HKStadiumRakerFin", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

bevel = obj.modifiers.new("ConcreteChamfer", "BEVEL")
bevel.width = 0.06
bevel.segments = 1
bevel.angle_limit = math.radians(35)
bpy.ops.object.modifier_apply(modifier=bevel.name)

edge_split = obj.modifiers.new("SharpSplit", "EDGE_SPLIT")
edge_split.split_angle = math.radians(40)
bpy.ops.object.modifier_apply(modifier=edge_split.name)

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "hkStadiumRakerFin",
    out_path,
    "Hong Kong Stadium sculpted pierced concrete raker buttress fin. Blender 5.2.6 LTS, 0.1 mm units.",
)
