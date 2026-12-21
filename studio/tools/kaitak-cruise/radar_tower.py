"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/kaitak-cruise/radar_tower.py -- src/landmarks/kaitak-cruise/close/radar-tower.js
Iconic Marine Department Vessel Traffic Service (VTS) Radar Tower & Horizontal Sculpted Egg Radome perched on SE prow of Kai Tak Cruise Terminal.
Origin in Three.js local metres: mounted at (x=327.0, y=18.6, z=18.5) on the rooftop park deck inside the SE prow arch.
Total height above mount = 24.4 m (reaching world y = 43.0 m).
Verified against ref_02_exterior_2025.jpg, ref_05_june_2014.jpg, ref_06_march_2015.jpg, ref_11_park_aerial_2020.jpg, ref_15_park_amphitheatre.jpg.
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

def to_bl(tx, ty, tz):
    return Vector((tx, -tz, ty))

bm = bmesh.new()

def add_lathe(profile_ry, segs=32, cap_bot=True, cap_top=True, x_scale=1.0, z_scale=1.0):
    """Deterministic lathe surface (explicit rings, zero bmesh hash randomness!)."""
    rings = []
    for r, y in profile_ry:
        ring = []
        for k in range(segs):
            ang = (2.0 * math.pi * k) / segs
            x = r * math.cos(ang) * x_scale
            z = r * math.sin(ang) * z_scale
            ring.append(bm.verts.new(to_bl(x, y, z)))
        rings.append(ring)
    for i in range(len(rings) - 1):
        r0, r1 = rings[i], rings[i + 1]
        for k in range(segs):
            kn = (k + 1) % segs
            bm.faces.new((r0[k], r0[kn], r1[kn], r1[k]))
    if cap_bot:
        c_bot = bm.verts.new(to_bl(0.0, profile_ry[0][1], 0.0))
        for k in range(segs):
            kn = (k + 1) % segs
            bm.faces.new((c_bot, rings[0][kn], rings[0][k]))
    if cap_top:
        c_top = bm.verts.new(to_bl(0.0, profile_ry[-1][1], 0.0))
        for k in range(segs):
            kn = (k + 1) % segs
            bm.faces.new((c_top, rings[-1][k], rings[-1][kn]))

# 1. Tapered cylindrical tower mast + flared saucer service gallery deck (ref_02 & ref_05!)
# Starts at y=-2.0 (anchors cleanly down through the SE prow arch shell onto the roof slab!)
# Flared saucer gallery sits at y=15.0..17.6 (just clear above the SE prow arch!).
tower_profile = [
    (2.35, -2.0),
    (2.25,  0.0),
    (2.05,  5.5),
    (1.85, 11.2),
    (2.00, 12.8),   # smooth trumpet flare under gallery saucer
    (2.85, 14.0),
    (4.35, 15.0),   # cantilevered saucer gallery outer rim (radius 4.35m)
    (4.55, 15.6),
    (4.55, 16.5),   # crisp gallery parapet rim
    (4.25, 16.6),   # inner top edge of parapet
    (4.25, 15.65),  # recessed deck floor
    (2.15, 15.65),  # upper radome pedestal neck
    (2.10, 17.8),
    (2.45, 18.6),   # cradle collar supporting the white egg radome
]
add_lathe(tower_profile, segs=32, cap_bot=True, cap_top=True)

# 2. Iconic Sculpted Horizontal White Egg / Teardrop Radome!
# Look at ref_02_exterior_2025.jpg & ref_05_june_2014.jpg:
# Elongated horizontally along the terminal axis (X), slightly fuller toward SE (+X) and gently tapered aft (-X),
# length ~14.2 m (rx=7.1), width ~8.4 m (rz=4.2), height ~6.8 m (ry=3.4), centered at y=21.0 (top y=24.4 -> world y=43.0m!).
RAD_Y = 21.0
RX = 7.1
RY = 3.4
RZ = 4.2
NLAT = 18
NLON = 32

lat_rings = []
south_pole = bm.verts.new(to_bl(0.0, RAD_Y - RY, 0.0))
north_pole = bm.verts.new(to_bl(0.0, RAD_Y + RY, 0.0))

for il in range(1, NLAT):
    phi = -math.pi * 0.5 + math.pi * (il / NLAT)  # -pi/2 -> +pi/2
    cp = math.cos(phi)
    sp = math.sin(phi)
    ring = []
    for k in range(NLON):
        th = (2.0 * math.pi * k) / NLON
        ct = math.cos(th)
        st = math.sin(th)
        # Subtle aerodynamic egg asymmetry: slightly fuller on SE (+X) nose, sleeker aft (-X) tail!
        egg_mod = 1.0 + 0.07 * ct
        x = RX * cp * ct
        y = RAD_Y + RY * sp * egg_mod
        z = RZ * cp * st * egg_mod
        ring.append(bm.verts.new(to_bl(x, y, z)))
    lat_rings.append(ring)

# South cap
for k in range(NLON):
    kn = (k + 1) % NLON
    bm.faces.new((south_pole, lat_rings[0][kn], lat_rings[0][k]))
# Middle quads
for il in range(len(lat_rings) - 1):
    r0, r1 = lat_rings[il], lat_rings[il + 1]
    for k in range(NLON):
        kn = (k + 1) % NLON
        bm.faces.new((r0[k], r0[kn], r1[kn], r1[k]))
# North cap
for k in range(NLON):
    kn = (k + 1) % NLON
    bm.faces.new((north_pole, lat_rings[-1][k], lat_rings[-1][kn]))

# 3. Gallery equipment stanchions / radar communication masts & railing posts around y=15.65..17.6 (ref_02/ref_05!)
def add_cyl(cx, cz, y0, y1, rad, segs=8):
    r0 = [bm.verts.new(to_bl(cx + rad * math.cos(2*math.pi*k/segs), y0, cz + rad * math.sin(2*math.pi*k/segs))) for k in range(segs)]
    r1 = [bm.verts.new(to_bl(cx + rad * math.cos(2*math.pi*k/segs), y1, cz + rad * math.sin(2*math.pi*k/segs))) for k in range(segs)]
    for k in range(segs):
        kn = (k + 1) % segs
        bm.faces.new((r0[k], r0[kn], r1[kn], r1[k]))
    bm.faces.new(list(reversed(r0)))
    bm.faces.new(r1)

# 12 perimeter gallery handrail stanchions + 2 small marine sensor dishes/masts on gallery deck
for k in range(12):
    ang = (2.0 * math.pi * k) / 12
    add_cyl(4.32 * math.cos(ang), 4.32 * math.sin(ang), 16.45, 17.55, 0.06, 6)
# Secondary dome / VTS sensor mast on gallery perimeter (visible in ref_02_exterior_2025.jpg!)
add_cyl(-3.1, 1.4, 15.6, 17.4, 0.28, 10)
add_cyl(3.2, -1.2, 15.6, 17.2, 0.22, 10)
# Aviation warning beacon spire right on top of radome (ref_19_dusk_2016.png!)
add_cyl(0.0, 0.0, RAD_Y + RY - 0.15, RAD_Y + RY + 0.85, 0.14, 8)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("KTCTRadarTower")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("KTCTRadarTower", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

split = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
split.split_angle = math.radians(40.0)
bpy.ops.object.modifier_apply(modifier=split.name)

write_mesh(
    obj.data,
    "ktctRadarTower",
    sys.argv[sys.argv.index("--") + 1],
    "Kai Tak Cruise Terminal Marine Dept VTS Radar Tower and sculpted egg radome (Blender 5.2.6, 0.1 mm units).",
)
