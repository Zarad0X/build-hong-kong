"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/opus-hk/quarry_podium.py -- src/landmarks/opus-hk/close/quarry-podium.js
Sculpted Spanish-stone 'quarry' hillside podium, staggered cubist planter retaining blocks,
3-box stepped SW tan-stone pavilion wing, garden duplex infinity pool basins, monumental
cylindrical transfer pier under Petal 3, and Stubbs Road security entrance stone gate walls
of Opus Hong Kong (傲璇) — calibrated 1:1 to Z20 orthophoto, opus01a.jpg, opus02a.jpg,
opus12.jpg, opus15a.jpg & Opus_Hong_Kong.jpg.
Exports window.opusQuarryPodium(T) in Three.js local metres.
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


def add_stone_block(cx, cz, w, d, ang_deg, y0, y1, bev=0.05, coping=False):
    ang = math.radians(ang_deg)
    ca, sa = math.cos(ang), math.sin(ang)
    hw, hd = w * 0.5, d * 0.5
    specs = [
        (y0, hw - bev, hd - bev),
        (y0 + bev, hw, hd),
        (y1 - bev, hw, hd),
        (y1, hw - bev, hd - bev),
    ]
    rings = []
    for yy, rx, rz in specs:
        ring = []
        for lx, lz in [(-rx, -rz), (rx, -rz), (rx, rz), (-rx, rz)]:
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
    if coping:
        # Projecting beveled Spanish-stone coping stone cap atop retaining/planter wall (matches 02.jpg & opus12!)
        cw, cd = hw + 0.065, hd + 0.065
        c_specs = [
            (y1 - 0.01, cw - 0.025, cd - 0.025),
            (y1 + 0.02, cw, cd),
            (y1 + 0.11, cw, cd),
            (y1 + 0.135, cw - 0.03, cd - 0.03),
        ]
        crings = []
        for yy, rx, rz in c_specs:
            ring = []
            for lx, lz in [(-rx, -rz), (rx, -rz), (rx, rz), (-rx, rz)]:
                wx = cx + lx * ca - lz * sa
                wz = cz + lx * sa + lz * ca
                ring.append(bm.verts.new(to_bl(wx, yy, wz)))
            crings.append(ring)
        for s in range(len(crings) - 1):
            for j in range(4):
                nj = (j + 1) % 4
                bm.faces.new((crings[s][j], crings[s][nj], crings[s + 1][nj], crings[s + 1][j]))
        bm.faces.new(list(reversed(crings[0])))
        bm.faces.new(crings[-1])


def add_poly_prism(pts_xz, y0, y1):
    """Extrude a closed 2D polygon (assumed CCW or auto-fixed by recalc_face_normals) from y0 to y1."""
    vb = [bm.verts.new(to_bl(x, y0, z)) for x, z in pts_xz]
    vt = [bm.verts.new(to_bl(x, y1, z)) for x, z in pts_xz]
    n = len(pts_xz)
    for i in range(n):
        ni = (i + 1) % n
        bm.faces.new((vb[i], vb[ni], vt[ni], vt[i]))
    bm.faces.new(vt)
    bm.faces.new(list(reversed(vb)))


def add_cylinder(cx, cz, r_bot, r_top, y0, y1, n_seg=20):
    vb = []
    vt = []
    for i in range(n_seg):
        a = 2.0 * math.pi * i / n_seg
        vb.append(bm.verts.new(to_bl(cx + r_bot * math.cos(a), y0, cz + r_bot * math.sin(a))))
        vt.append(bm.verts.new(to_bl(cx + r_top * math.cos(a), y1, cz + r_top * math.sin(a))))
    for i in range(n_seg):
        ni = (i + 1) % n_seg
        bm.faces.new((vb[i], vb[ni], vt[ni], vt[i]))
    bm.faces.new(vt)
    bm.faces.new(list(reversed(vb)))


# =============================================================================
# 1. MAIN GARDEN DUPLEX PODIUM DECK (y = -0.6 .. 4.14m — 6cm cleanly below G/F ivory balcony slab y=4.20m!)
# Solid terraced Spanish-stone bedrock anchoring the 12-storey tower into the hillside
# =============================================================================
main_podium_poly = [
    (-22.5, 14.5), (-14.5, 19.2), (0.0, 18.8), (16.0, 18.8), (28.5, 16.5),
    (34.0, 9.0), (33.5, -8.5), (27.5, -14.5), (14.5, -14.8), (0.0, -14.5),
    (-16.5, -14.2), (-23.0, -7.5), (-23.5, 6.0),
]
add_poly_prism(main_podium_poly, -0.6, M.GARDEN_Y - 0.06)

# =============================================================================
# 2. STAGGERED CUBIST "STONE QUARRY" PLANTER & RETAINING BLOCKS (opus01a, opus12, opus02a!)
# Artfully stacked angular limestone terraces stepping down along NNW Harbour, East & West edges
# =============================================================================
quarry_blocks = [
    # NNW Harbour front cascading quarry blocks (between garden deck z=18 & driveway z=22.4)
    (-18.5, 18.4, 5.2, 3.8, -14.0, -0.6, 3.45),
    (-13.8, 19.2, 5.6, 3.6,  -8.0, -0.6, 4.15),
    ( -8.5, 18.6, 5.4, 3.8,   5.0, -0.6, 3.20),
    ( -3.2, 18.8, 5.8, 3.6,  -4.0, -0.6, 3.95),
    (  2.4, 18.4, 5.6, 3.8,   7.0, -0.6, 2.85),
    (  7.8, 18.9, 5.4, 3.6,  -6.0, -0.6, 3.70),
    ( 13.2, 18.5, 5.8, 3.8,   9.0, -0.6, 3.15),
    ( 18.8, 18.8, 5.8, 4.0, -11.0, -0.6, 4.05),
    ( 24.5, 18.2, 6.2, 4.2,  14.0, -0.6, 3.55),
    ( 30.2, 16.5, 5.8, 4.6,  24.0, -0.6, 2.95),
    # Lower stepped planter tier right along the NNW driveway edge (opus01a & Opus_Hong_Kong.jpg)
    (-16.2, 20.4, 4.8, 2.6,  -6.0, -0.6, 1.95),
    ( -9.5, 20.5, 5.2, 2.4,   4.0, -0.6, 1.65),
    ( -2.0, 20.3, 5.8, 2.5,  -3.0, -0.6, 2.25),
    (  5.2, 20.4, 5.6, 2.5,   5.0, -0.6, 1.80),
    ( 12.6, 20.3, 5.6, 2.6,  -5.0, -0.6, 2.10),
    ( 20.2, 20.2, 6.0, 2.6,   8.0, -0.6, 2.45),
    ( 28.0, 19.6, 5.6, 2.8,  16.0, -0.6, 1.85),
    # East (-X) stepped quarry wall along ascending driveway (opus15a right!) — grounded cleanly to y0=-0.45!
    (-22.8, 11.2, 4.4, 5.4,  18.0, -0.45, 3.85),
    (-24.2,  5.2, 4.2, 5.6,  12.0, -0.45, 3.65),
    (-25.4, -1.5, 4.2, 5.8,   8.0, -0.45, 4.35),
    (-25.8, -8.5, 4.4, 5.6, -10.0, -0.45, 4.45),
    # West (+X) cascading hillside stone quarry blocks stepping down toward West driveway & Stubbs Rd!
    ( 35.0, 10.5, 4.8, 5.6, -12.0, -0.6, 3.45),
    ( 36.2,  4.2, 4.6, 5.8,  -6.0, -0.6, 3.95),
    ( 36.4, -2.5, 4.8, 5.8,   8.0, -0.6, 3.30),
    ( 36.0, -9.2, 5.0, 5.6,  15.0, -0.6, 2.65),
    ( 33.8,-14.8, 5.4, 5.0,  22.0, -0.6, 2.20),
    # Lower stepped stone walls along the SW garden slope (opus01a far right!)
    ( 38.2, -5.5, 3.6, 5.0,  10.0, -0.6, 1.85),
    ( 38.0,  1.5, 3.6, 5.2,  -8.0, -0.6, 2.15),
    ( 37.4,  8.5, 3.8, 5.0, -14.0, -0.6, 1.75),
]
for cx, cz, w, d, ang, y0, y1 in quarry_blocks:
    add_stone_block(cx, cz, w, d, ang, y0, y1, bev=0.05, coping=True)

# =============================================================================
# 3. ICONIC 3-BOX STEPPED SW TAN-STONE PAVILION WING (opus01a right, opus02a lower-left, Z20!)
# Houses upper garden duplex A suites & clubhouse/utility terraces stepping gracefully up the hillside
# =============================================================================
sw_wing_blocks = [
    # Lower front stepped stone terrace box
    (25.2,  0.2, 7.6, 6.2, -16.0, 4.10,  9.45),
    # Mid stepping box slightly shifted & rotated (opus08.jpg overhang!)
    (22.6, -7.8, 7.0, 7.2, -22.0, 4.10, 11.20),
    # Tallest SW stone quarry pavilion box
    (28.2, -6.2, 6.8, 7.4, -14.0, 4.10, 13.10),
    # Sculpted overhanging upper dormer block (matches opus08.jpg!)
    (24.6, -4.4, 5.4, 5.0, -19.0, 8.80, 12.10),
    # Rear linking stone terrace into hillside
    (18.6, -9.6, 5.8, 5.6, -12.0, 4.10,  8.40),
    # Stepped low garden planter boxes descending from SW wing toward West pool
    (29.8,  4.4, 5.6, 5.2, -20.0, 4.10,  6.85),
    (20.4,  4.6, 5.2, 4.4, -10.0, 4.10,  5.75),
]
for cx, cz, w, d, ang, y0, y1 in sw_wing_blocks:
    add_stone_block(cx, cz, w, d, ang, y0, y1, bev=0.06)

# =============================================================================
# 4. GARDEN POOL COPING WALLS & STEPPED TERRACE LEDGES (opus06.jpg, opus02a.jpg!)
# Raise crisp stepped stone infinity basins around East & West garden duplex pools
# =============================================================================
def add_pool_coping_wall(poly, y0, y1, wall_t=0.65):
    cx = sum(p[0] for p in poly) / len(poly)
    cz = sum(p[1] for p in poly) / len(poly)
    n = len(poly)
    outer = []
    for x, z in poly:
        vx, vz = x - cx, z - cz
        vl = math.hypot(vx, vz) or 1.0
        outer.append((x + (vx / vl) * wall_t, z + (vz / vl) * wall_t))
    for i in range(n):
        ni = (i + 1) % n
        quad = [poly[i], outer[i], outer[ni], poly[ni]]
        add_poly_prism(quad, y0, y1)

add_pool_coping_wall(M.EAST_POOL_POLY, M.GARDEN_Y - 0.5, M.GARDEN_Y + 0.52, wall_t=0.72)
add_pool_coping_wall(M.WEST_POOL_POLY, M.GARDEN_Y - 0.5, M.GARDEN_Y + 0.52, wall_t=0.72)

# =============================================================================
# 5. MONUMENTAL CYLINDRICAL LIMESTONE TRANSFER PIER UNDER PETAL 3 (opus01a & opus15a left!)
# =============================================================================
tp = M.TRANSFER_PIER
add_cylinder(tp["cx"], tp["cz"], tp["r"] * 1.04, tp["r"], tp["y0"], tp["y1"], n_seg=24)
# Pier base plinth ring
add_cylinder(tp["cx"], tp["cz"], tp["r"] * 1.22, tp["r"] * 1.14, tp["y0"] - 0.2, tp["y0"] + 0.45, n_seg=24)

# =============================================================================
# 6. SSE ARRIVAL COURT PORTE-COCHERE WALLS, CARPARK PORTAL & STUBBS RD GATE WALLS
# =============================================================================
# SSE Arrival Court stepped retaining terrace flanking the drop-off turning circle (opus02a!) — grounded to y0=-0.45!
arrival_walls = [
    (-16.0, -14.8, 8.0, 2.4,  10.0, -0.45, 5.2),
    ( 15.5, -14.5, 8.5, 2.8, -14.0, -0.45, 5.6),
    # Porte-cochere sculptural stone entrance canopy lintel bridging SE & SW towers over lobby
    (  0.4, -12.8, 9.6, 3.8,   0.0,  7.60, 8.75),
    # Side piers of porte-cochere lobby entrance (grounded solidly into court foundation)
    ( -4.4, -12.6, 1.5, 2.8,   0.0, -0.45, 7.7),
    (  5.2, -12.6, 1.5, 2.8,   0.0, -0.45, 7.7),
    # East-side carpark entry portal stone surround (opus15a right!)
    (-22.6,  -4.2, 3.2, 7.4,  14.0, -0.45, 5.4),
    # Stubbs Road 53 entrance security gatehouse & sculpted Spanish-stone signage walls (SW approach!)
    # Perpendicular to driveway at (47.2, -21.2) -> ang_deg=+48 deg, outward normal (+0.743, -0.669) faces Stubbs Rd!
    ( 43.4, -25.2, 5.6, 1.35,  48.0, -0.45, 3.05),  # Primary Spanish-stone entrance signage wall facing Stubbs Rd!
    ( 50.6, -17.4, 4.4, 1.35,  48.0, -0.45, 2.85),  # Flanking stone gate pier wall on Stubbs Rd outer side
    ( 41.2, -20.8, 3.6, 3.2,   48.0, -0.45, 3.40),  # Discreet Spanish-stone security guard pavilion just inside gate
]
for idx_w, (cx, cz, w, d, ang, y0, y1) in enumerate(arrival_walls):
    add_stone_block(cx, cz, w, d, ang, y0, y1, bev=0.05, coping=(idx_w in (0, 1, 2, 5)))

# Cascading stepped stone planter wall along SSE Mount Cameron hillside behind arrival court (opus02a!) — grounded to y0=-0.45!
sse_hill_blocks = [
    (-18.5, -22.2, 6.4, 3.2,  14.0, -0.45, 5.1),
    (-10.5, -23.6, 7.0, 3.2,   8.0, -0.45, 5.5),
    ( -2.0, -24.4, 7.4, 3.4,   2.0, -0.45, 5.8),
    (  7.2, -23.6, 7.0, 3.4, -12.0, -0.45, 5.6),
    ( 15.6, -21.8, 6.6, 3.6, -22.0, -0.45, 5.2),
    ( 23.2, -19.0, 6.2, 3.6, -28.0, -0.45, 4.6),
]
for cx, cz, w, d, ang, y0, y1 in sse_hill_blocks:
    add_stone_block(cx, cz, w, d, ang, y0, y1, bev=0.05, coping=True)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("OpusQuarryPodium")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("OpusQuarryPodium", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

split = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
split.split_angle = math.radians(30.0)
bpy.ops.object.modifier_apply(modifier=split.name)

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "opusQuarryPodium",
    out_path,
    "Original Blender 5.2.6 sculpted Opus Hong Kong Spanish-stone quarry podium, 3-box SW wing, pool basins, transfer pier & gate walls.",
)
