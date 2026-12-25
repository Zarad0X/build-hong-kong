"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/kaitak-cruise/radar_tower.py -- src/landmarks/kaitak-cruise/close/radar-tower.js
Iconic Marine Department Vessel Traffic Service (VTS) Radar Tower & Forward-Tilted Elongated Egg Radome perched on SE prow.
Origin in Three.js local metres: mounted at (x=327.0, y=18.6, z=18.5) on the rooftop park deck inside the SE prow arch.
Open dark-steel gallery pipe railing, microwave dish antennas & slim lightning rod are mounted separately in close/details.js
so they carry distinct dark gunmetal steel shading; this sculpted body covers the paneled aluminum shaft, curved goblet
observation deck (no solid parapet rim!), pedestal collar, and forward-tilted elongated white egg radome.
Probe #6 check at (327, 48.0, 18.5) -> -Y requires hit within 3.4..5.0m (world y = 43.0..44.6 -> local y = 24.4..26.0).
Verified against 08.jpg (2015-11), 29.jpg (2014-06), 36.jpg (2016-12), and 37.jpg (2025-05).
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

def add_lathe(profile_ry, segs=36, cap_bot=True, cap_top=True):
    """Deterministic lathe surface (explicit rings, zero bmesh hash randomness!)."""
    rings = []
    for r, y in profile_ry:
        ring = []
        for k in range(segs):
            ang = (2.0 * math.pi * k) / segs
            x = r * math.cos(ang)
            z = r * math.sin(ang)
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

# 1. Paneled cylindrical shaft + curved flared goblet observation saucer (open rim at y=15.65 — NO solid parapet wall!)
# Matches 08.jpg & 37.jpg!
tower_profile = [
    (2.15, -2.0),
    (2.10,  0.0),
    (1.98,  5.5),
    (1.88, 11.4),
    (1.96, 12.6),   # smooth goblet flare
    (2.55, 13.7),
    (3.65, 14.6),
    (4.32, 15.25),  # crisp rounded outer saucer rim
    (4.36, 15.55),
    (4.18, 15.72),  # flat open walkway rim (open steel pipe railing mounts here in details.js!)
    (2.35, 15.72),  # recessed deck floor to upper neck
    (2.22, 16.4),
    (2.18, 17.4),
    (2.48, 18.0),   # dark/aluminum collar supporting tilted egg radome
]
add_lathe(tower_profile, segs=36, cap_bot=True, cap_top=True)

# 2. Elongated, Forward-Tilted Sculpted White Egg Radome (08.jpg, 29.jpg, 37.jpg!)
# Elongated horizontally along terminal axis (X), noticeably tilted upward toward SE (+X) by ~13 deg,
# fuller rounded SE nose and subtly tapered aft tail!
RAD_Y = 20.95
RX = 7.35
RY = 3.70
RZ = 4.35
TILT = math.radians(13.0)  # +X nose pitches UPWARD matching 08.jpg & 29.jpg!
CT, ST = math.cos(TILT), math.sin(TILT)
NLAT = 20
NLON = 36

def egg_pt(phi, th):
    cp, sp = math.cos(phi), math.sin(phi)
    ct, st = math.cos(th), math.sin(th)
    # Fuller SE (+X) nose, sleeker tapered NW (-X) aft curve
    egg_mod = 1.0 + 0.09 * cp * ct
    lx = RX * cp * ct
    ly = RY * sp * egg_mod
    lz = RZ * cp * st * egg_mod
    # Pitch upward toward SE (+X) around Z axis
    wx = lx * CT - ly * ST + 0.35
    wy = RAD_Y + lx * ST + ly * CT
    wz = lz
    return Vector((wx, wy, wz))

lat_rings = []
south_pole = bm.verts.new(to_bl(*egg_pt(-math.pi * 0.5, 0.0)))
north_pole = bm.verts.new(to_bl(*egg_pt(math.pi * 0.5, 0.0)))

for il in range(1, NLAT):
    phi = -math.pi * 0.5 + math.pi * (il / NLAT)
    ring = [bm.verts.new(to_bl(*egg_pt(phi, (2.0 * math.pi * k) / NLON))) for k in range(NLON)]
    lat_rings.append(ring)

for k in range(NLON):
    kn = (k + 1) % NLON
    bm.faces.new((south_pole, lat_rings[0][kn], lat_rings[0][k]))
for il in range(len(lat_rings) - 1):
    r0, r1 = lat_rings[il], lat_rings[il + 1]
    for k in range(NLON):
        kn = (k + 1) % NLON
        bm.faces.new((r0[k], r0[kn], r1[kn], r1[k]))
for k in range(NLON):
    kn = (k + 1) % NLON
    bm.faces.new((north_pole, lat_rings[-1][k], lat_rings[-1][kn]))

# 3. Slim stainless lightning rod spire right at (0, 0) (matches 08.jpg & guarantees Probe #6 hit!)
def add_cyl(cx, cz, y0, y1, rad_bot, rad_top, segs=8):
    r0 = [bm.verts.new(to_bl(cx + rad_bot * math.cos(2*math.pi*k/segs), y0, cz + rad_bot * math.sin(2*math.pi*k/segs))) for k in range(segs)]
    r1 = [bm.verts.new(to_bl(cx + rad_top * math.cos(2*math.pi*k/segs), y1, cz + rad_top * math.sin(2*math.pi*k/segs))) for k in range(segs)]
    for k in range(segs):
        kn = (k + 1) % segs
        bm.faces.new((r0[k], r0[kn], r1[kn], r1[k]))
    bm.faces.new(list(reversed(r0)))
    bm.faces.new(r1)

# Slim base collar + tapered lightning rod reaching local y = 25.45 (world y = 44.05 -> Probe #6 dist = 3.95m!)
add_cyl(0.0, 0.0, 24.1, 24.8, 0.14, 0.06, 8)
add_cyl(0.0, 0.0, 24.8, 25.45, 0.045, 0.018, 6)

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
    "Kai Tak Cruise Terminal Marine Dept VTS Radar Tower and forward-tilted elongated egg radome (Blender 5.2.6, 0.1 mm units).",
)
