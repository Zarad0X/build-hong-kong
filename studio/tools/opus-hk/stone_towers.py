"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/opus-hk/stone_towers.py -- src/landmarks/opus-hk/close/stone-towers.js
Sculpted floor-by-floor stepped, twisting amber-sandstone corner towers & rooftop core bulkheads
of Opus Hong Kong (傲璇):
- Southeast (Petal 7: shafts 7A + 7B) and Southwest (Petal 5: shafts 5A + 5B) solid amber-stone
  service/kitchen towers where every storey shifts and twists subtly relative to the storey below,
  creating Gehry's signature stepped cubist overhangs and deep recessed window reveals
  (matching opus04.jpg, opus08.jpg, opus10.jpg, OPUS-9894.jpg, opus02a.jpg).
- Sculpted stepped amber-stone central stair & lift core rooftop bulkheads rising to y=46.4m
  (matching opus01a.jpg, opus02a.jpg, Opus_Hong_Kong_full_view_and_better_contrast_.jpg).
Exports window.opusStoneTowers(T) in Three.js local metres.
"""
import sys
sys.dont_write_bytecode = True
import math
from pathlib import Path
import bpy
import bmesh
from mathutils import Vector

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))
sys.path.insert(0, str(HERE))
from export_mesh import write_mesh
import _opus_math as M

bpy.ops.wm.read_factory_settings(use_empty=True)
bm = bmesh.new()


def to_bl(tx, ty, tz):
    return Vector((tx, -tz, ty))


def add_beveled_rot_box(cx, cz, w, d, ang, y0, y1, bev=0.05):
    """Add a crisp chamfered rotated architectural stone block with slightly recessed drip soffit."""
    ca, sa = math.cos(ang), math.sin(ang)
    hw, hd = w * 0.5, d * 0.5
    # 4 vertical levels for subtle top/bottom chamfer bevels (catches oblique sunlight!)
    specs = [
        (y0, hw - bev, hd - bev),
        (y0 + bev, hw, hd),
        (y1 - bev, hw, hd),
        (y1, hw - bev, hd - bev),
    ]
    rings = []
    for yy, rx, rz in specs:
        corners = [(-rx, -rz), (rx, -rz), (rx, rz), (-rx, rz)]
        ring = []
        for lx, lz in corners:
            wx = cx + lx * ca - lz * sa
            wz = cz + lx * sa + lz * ca
            ring.append(bm.verts.new(to_bl(wx, yy, wz)))
        rings.append(ring)
    for s in range(len(rings) - 1):
        for j in range(4):
            nj = (j + 1) % 4
            bm.faces.new((rings[s][j], rings[s][nj], rings[s + 1][nj], rings[s + 1][j]))
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])


# 1. Four stepped, twisting floor-by-floor amber-sandstone shafts (Petals 5 & 7)
for shaft in M.STONE_SHAFTS:
    # Solid lower stone plinth connecting shaft cleanly into the quarry base (y = 0..4.25m)
    cx0, cz0, w0, d0, ang0 = M.stone_shaft_box(shaft, 0)
    add_beveled_rot_box(cx0, cz0, w0 + 0.35, d0 + 0.35, ang0, 0.0, M.GARDEN_Y + 0.05, bev=0.06)

    # 12 individually shifted & rotated residential floor blocks
    for k in range(M.N_STOREYS):
        y0 = M.level_y(k) - 0.03
        y1 = M.level_y(k + 1) + 0.03
        cx, cz, w, d, ang = M.stone_shaft_box(shaft, k)
        add_beveled_rot_box(cx, cz, w, d, ang, y0, y1, bev=0.055)

    # Sculpted rooftop parapet & mechanical crown block (opus04.jpg & OPUS-9894.jpg top!)
    cxt, czt, wt, dt, angt = M.stone_shaft_box(shaft, M.N_STOREYS)
    add_beveled_rot_box(cxt, czt, wt * 0.96, dt * 0.96, angt, M.ROOF_Y - 0.05, shaft["top_y"], bev=0.06)

# 2. Central stair/lift core & stepped rooftop amber-stone penthouses (opus02a.jpg & opus01a.jpg!)
for blk in M.CORE_BULKHEADS:
    add_beveled_rot_box(
        blk["cx"], blk["cz"], blk["w"], blk["d"],
        math.radians(blk["ang"]), blk["y0"], blk["y1"], bev=0.06
    )

# Sculpted rooftop parapet walls enclosing the central sky terrace deck (opus02a.jpg)
add_beveled_rot_box(-6.4, -2.2, 5.2, 4.0, math.radians(21.0), 45.7, 46.25, bev=0.05)
add_beveled_rot_box(3.5, -1.7, 4.6, 3.8, math.radians(18.0), 46.3, 46.65, bev=0.05)

# Recessed sandstone cleft anchor walls tucked deep inside petal junctions (matches deep dark amber-stone clefts in 01.jpg & opus01a!)
cleft_walls = [
    (-7.3, 2.7, 2.2, 3.0, 32.0, 4.0, 42.6),
    (-0.2, 3.3, 2.6, 3.0,  4.0, 4.0, 42.6),
    ( 8.2, 2.5, 2.2, 3.0,-28.0, 4.0, 42.6),
    (-9.4,-3.0, 1.8, 2.6,-55.0, 4.0, 42.6),
    ( 9.8,-2.2, 1.8, 2.6, 52.0, 4.0, 42.6),
]
for cx, cz, w, d, ang, y0, y1 in cleft_walls:
    add_beveled_rot_box(cx, cz, w, d, math.radians(ang), y0, y1, bev=0.04)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("OpusStoneTowers")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("OpusStoneTowers", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

split = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
split.split_angle = math.radians(28.0)
bpy.ops.object.modifier_apply(modifier=split.name)

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "opusStoneTowers",
    out_path,
    "Original Blender 5.2.6 sculpted Opus Hong Kong stepped twisting amber-sandstone corner towers & rooftop core crowns.",
)
