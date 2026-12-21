"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/hk-stadium/roof-membrane.py -- src/landmarks/hk-stadium/close/roof-membrane.js
Doubly-curved saddle-shaped white PTFE tensile fabric roof membrane for Hong Kong Stadium
(one complete grandstand wing, 12 scalloped bays; mounted at ry=0 for West and ry=pi for East).
Metres, pitch-center datum. Blender (X,Y,Z) -> Three.js (X,Z,-Y) via export_mesh.write_mesh.
"""
import sys
sys.dont_write_bytecode = True
import math
from pathlib import Path
import bpy
import bmesh

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)

# Master arch & roof plan equations (100% synced with hk-stadium.js & main-arch.py)
# Three.js (x, y, z) -> Blender (x, -z, y)
U_MAX = 0.79        # z in [-88.48, +88.48] m (matches OSM 178-182 m roof length)
N_BAYS = 12         # 12 scalloped bays verified from Wikimedia Commons 2026 & panorama photos
SUB_U = 4           # subdivisions per bay along Z (valley cable midway at sub=2)
SUB_V = 10          # subdivisions across transverse arch camber from main arch to rear eave
THICK = 0.24        # double-sided shell thickness (m) so both topside & soffit render solidly


def arch_center_three(u):
    z = 112.0 * u
    h = 43.0 * (1.0 - (u * u) * (0.88 + 0.12 * u * u))
    y = 7.4 + h
    x = 29.8 + h * 0.21256  # 12 deg outward tilt (Tensinet)
    return x, y, z


def roof_point_three(bay_f, v):
    """Return Three.js (x, y, z) on the sculpted saddle PTFE membrane.
    bay_f in [0, N_BAYS], v in [0, 1] (0 = inner arch attachment, 1 = scalloped outer eave).
    """
    s = -1.0 + 2.0 * (bay_f / N_BAYS)  # [-1, +1]
    u = s * U_MAX
    ax, ay, az = arch_center_three(u)

    # Inner attachment just outboard of the 3.5m tubular arch truss
    x_in = ax + 1.35
    y_in = ay - 0.55

    # Outer curved rear edge following OSM grandstand envelope & stadium bowl
    x_out_base = 90.0 - 26.5 * (s * s)
    y_out_base = 31.2 - 10.2 * (s * s)

    # Bay phase in [0, 1]: 0 & 1 are raised radial secondary trusses, 0.5 is depressed valley cable
    phase = bay_f - math.floor(bay_f)
    if bay_f >= N_BAYS - 1e-9:
        phase = 1.0
    scallop = math.sin(math.pi * phase)  # 0 at ribs, 1 at mid-bay valley

    # Outer eave scallops inward between ribs & forms crisp triangular gable peaks at ribs
    x_out = x_out_base - 3.6 * scallop
    y_out = y_out_base + 1.45 * (1.0 - scallop) - 0.65 * scallop

    # Smooth convex transverse arch camber from inner arch down to outer rear eave
    x = x_in + (x_out - x_in) * v
    camber = (6.2 - 1.6 * (s * s)) * 4.0 * v * (1.0 - v)
    # Valley cable anticlastic saddle dip between radial trusses (deepest in mid-span & outer bays)
    valley_dip = -(1.55 - 0.35 * (s * s)) * scallop * math.sin(math.pi * (0.12 + 0.88 * v))
    # Subtle rib crest highlight right along radial trusses
    rib_ridge = 0.22 * (1.0 - scallop) * math.sin(math.pi * v)
    # Taper end-gable overhang cleanly at north & south roof ends
    end_tuck = 0.0
    if abs(s) > 0.96:
        end_tuck = -0.35 * ((abs(s) - 0.96) / 0.04) * v

    y = y_in + (y_out - y_in) * v + camber + valley_dip + rib_ridge + end_tuck
    return x, y, az


def to_blender(pt):
    # Inverse of export_mesh (x, z, -y) -> Blender (x, -z_three, y_three)
    return (pt[0], -pt[2], pt[1])


bm = bmesh.new()

nu = N_BAYS * SUB_U + 1
nv = SUB_V + 1

top_grid = []
bot_grid = []

for iu in range(nu):
    bay_f = iu / SUB_U
    top_row = []
    bot_row = []
    for iv in range(nv):
        v = iv / SUB_V
        x, y, z = roof_point_three(bay_f, v)
        # Slightly thinner at inner & outer lips for crisp architectural edge
        t = THICK * (0.65 + 0.35 * math.sin(math.pi * v))
        top_row.append(bm.verts.new(to_blender((x, y + t * 0.5, z))))
        bot_row.append(bm.verts.new(to_blender((x, y - t * 0.5, z))))
    top_grid.append(top_row)
    bot_grid.append(bot_row)

# Top surface & bottom soffit quads
for iu in range(nu - 1):
    for iv in range(nv - 1):
        # Top face (+Z in Blender = +Y in Three.js)
        bm.faces.new((
            top_grid[iu][iv],
            top_grid[iu + 1][iv],
            top_grid[iu + 1][iv + 1],
            top_grid[iu][iv + 1],
        ))
        # Bottom soffit face (-Z in Blender = -Y in Three.js)
        bm.faces.new((
            bot_grid[iu][iv],
            bot_grid[iu][iv + 1],
            bot_grid[iu + 1][iv + 1],
            bot_grid[iu + 1][iv],
        ))

# Close perimeter skirts cleanly (inner arch edge, outer scalloped edge, north/south gable edges)
for iu in range(nu - 1):
    bm.faces.new((top_grid[iu][0], bot_grid[iu][0], bot_grid[iu + 1][0], top_grid[iu + 1][0]))
    bm.faces.new((top_grid[iu][-1], top_grid[iu + 1][-1], bot_grid[iu + 1][-1], bot_grid[iu][-1]))

for iv in range(nv - 1):
    bm.faces.new((top_grid[0][iv], top_grid[0][iv + 1], bot_grid[0][iv + 1], bot_grid[0][iv]))
    bm.faces.new((top_grid[-1][iv], bot_grid[-1][iv], bot_grid[-1][iv + 1], top_grid[-1][iv + 1]))

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("HKStadiumRoofMembrane")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("HKStadiumRoofMembrane", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

# Crisp edge split along the 12 ridge seams & perimeter eaves while keeping saddle bays smooth
edge_split = obj.modifiers.new("RidgeSplit", "EDGE_SPLIT")
edge_split.split_angle = math.radians(32)
bpy.ops.object.modifier_apply(modifier=edge_split.name)

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "hkStadiumRoofMembrane",
    out_path,
    "Hong Kong Stadium doubly-curved 12-bay scalloped PTFE tensile roof wing. Blender 5.2.6 LTS, 0.1 mm units.",
)
