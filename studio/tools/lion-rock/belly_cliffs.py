import sys
sys.dont_write_bytecode = True

"""Blender 5.2.6 LTS recipe: Continuous interlocking south granite cliff ledges & Lion's Belly Slab.

Anchored deeply into the official HK LandsD 5 m DTM across Lion Rock's Kowloon south face:
- Middle Peak (獅背) continuous terraced south cliff crag wall (OSM way 527395947)
- Hind Paw Buttress continuous granite cliff ribs (OSM way 409742285 & way 628983983)
- Lion's Belly Slab (獅肚大坡板, OSM way 863546737) overlapping exfoliation granite sheets
- East Saddle & East Peak south crag buttresses (OSM way 633909813) & Lion's Tail Ridge rock ribs
"""
from pathlib import Path
import bpy
import bmesh

HERE = Path(__file__).resolve().parent
if str(HERE) not in sys.path:
    sys.path.insert(0, str(HERE))
from dtm_util import load_dtm, fracture_block, finalize_and_export  # noqa: E402

OUTPUT = sys.argv[sys.argv.index("--") + 1] if "--" in sys.argv else str(
    HERE.parents[2] / "src" / "landmarks" / "lion-rock" / "close" / "belly-cliffs.js"
)

bpy.ops.wm.read_factory_settings(use_empty=True)
y_dtm = load_dtm()

OX, OY, OZ = 0.0, 120.0, 40.0
bm = bmesh.new()


def add_slab(wx, wz, dy_top, depth_below, rx, rz, yaw=0.0, pitch=0.22, roll=0.0,
             subdiv=2, seed=1, cleave=0.26, flat_top=0.26):
    yg = y_dtm(wx, wz)
    hi = yg + dy_top
    lo = yg - depth_below
    cy = 0.5 * (hi + lo)
    ry = max(4.0, 0.54 * (hi - lo))
    fracture_block(
        bm, bmesh,
        (wx - OX, cy - OY, wz - OZ),
        (rx, ry, rz),
        yaw=yaw, pitch=pitch, roll=roll,
        subdiv=subdiv, seed=seed, cleave=cleave, flat_top=flat_top,
    )


# 1. Middle Peak (獅背) Continuous Interlocking South Cliff Wall (ridge_2.jpg right cliff face!)
mid_cliff = [
    (-106.0, 14.0, 1.8, 20.0, 12.0,  8.8, -0.14, 0.18, 511),
    ( -94.0, 17.0, 2.2, 22.0, 13.0,  9.2, -0.06, 0.16, 512),
    ( -82.0, 21.0, 2.2, 22.0, 13.5,  9.6,  0.04, 0.18, 513),
    ( -68.0, 24.5, 2.0, 20.0, 13.5,  9.4,  0.10, 0.18, 514),
    ( -54.0, 26.5, 1.8, 18.0, 13.0,  9.0,  0.12, 0.20, 515),
    ( -40.0, 25.5, 1.6, 16.0, 12.2,  8.6,  0.08, 0.22, 516),
    # Mid-slope terraced cliff apron tying seamlessly down into the bare granite belly
    ( -98.0, 32.0, 1.6, 18.0, 15.0, 11.0, -0.10, 0.28, 517),
    ( -80.0, 38.0, 1.8, 17.0, 15.8, 11.4, -0.02, 0.28, 518),
    ( -60.0, 44.0, 1.6, 16.0, 15.5, 11.2,  0.06, 0.30, 519),
    ( -42.0, 46.0, 1.5, 15.0, 14.4, 10.6,  0.12, 0.28, 520),
]
for wx, wz, top, dep, rx, rz, yaw, pitch, seed in mid_cliff:
    add_slab(wx, wz, top, dep, rx, rz, yaw=yaw, pitch=pitch, subdiv=2, seed=seed, cleave=0.27)

# 2. Hind Paw Buttress & Lower South Bare Rock Ribs (OSM ways 409742285 & 628983983)
buttress = [
    (-114.0, 54.0, 1.8, 16.0, 14.5, 11.2, -0.18, 0.32, 611),
    ( -96.0, 66.0, 2.2, 18.0, 15.5, 12.0, -0.20, 0.32, 612),
    ( -82.0, 82.0, 2.0, 16.0, 15.0, 11.8, -0.14, 0.30, 613),
    ( -64.0, 74.0, 1.8, 15.0, 16.0, 11.8,  0.06, 0.30, 614),
    ( -46.0, 84.0, 1.6, 14.0, 15.6, 11.5,  0.14, 0.28, 615),
    ( -28.0, 98.0, 1.5, 14.0, 15.2, 11.2,  0.10, 0.26, 616),
    (-112.0, 96.0, 1.6, 14.0, 15.4, 11.5, -0.16, 0.32, 617),
    ( -76.0, 104.0, 1.5, 13.0, 16.0, 11.5, -0.06, 0.30, 618),
]
for wx, wz, top, dep, rx, rz, yaw, pitch, seed in buttress:
    add_slab(wx, wz, top, dep, rx, rz, yaw=yaw, pitch=pitch, subdiv=2, seed=seed, cleave=0.26)

# 3. East Saddle & East Peak South Cliff Buttresses (OSM way 633909813, summit_12.jpg central crag!)
east_ledge = [
    (  32.0, 12.0, 2.0, 16.0, 12.2,  8.6, -0.16, 0.16, 711),
    (  48.0,  7.0, 2.2, 17.0, 13.2,  9.0, -0.10, 0.16, 712),
    (  64.0,  8.0, 2.0, 16.0, 13.0,  9.2,  0.04, 0.18, 713),
    (  84.0, 14.0, 1.6, 15.0, 13.4,  9.2,  0.10, 0.22, 714),
    ( 106.0, 18.0, 1.5, 14.0, 13.8,  9.4,  0.14, 0.24, 715),
    ( 130.0, 16.0, 1.6, 15.0, 13.6,  9.6,  0.22, 0.22, 716),
]
for wx, wz, top, dep, rx, rz, yaw, pitch, seed in east_ledge:
    add_slab(wx, wz, top, dep, rx, rz, yaw=yaw, pitch=pitch, subdiv=2, seed=seed, cleave=0.25)

# 4. Massive Lion's Belly Granite Slab (獅肚大坡板, OSM way 863546737) & Tail Ridge Rock Ribs
belly_slabs = [
    (  74.0,  82.0, 1.8, 14.0, 16.5, 12.2, -0.18, 0.36, 811),
    (  92.0,  78.0, 2.0, 15.0, 17.6, 12.8, -0.10, 0.34, 812),
    ( 110.0,  80.0, 1.8, 14.0, 16.2, 12.0,  0.06, 0.36, 813),
    (  84.0,  98.0, 1.6, 13.0, 17.0, 12.4, -0.14, 0.34, 814),
    ( 104.0,  97.0, 1.6, 13.0, 15.8, 11.8,  0.08, 0.34, 815),
    # Lion's Tail Ridge (獅尾脊) stepped rocky crags descending east (chukun_5.jpg right silhouette!)
    ( 168.0,  22.0, 1.8, 14.0, 14.2,  9.8,  0.26, 0.24, 816),
    ( 198.0,  52.0, 1.8, 14.0, 14.8, 10.2,  0.30, 0.26, 817),
    ( 228.0,  84.0, 1.6, 13.0, 14.0,  9.8,  0.34, 0.26, 818),
]
for wx, wz, top, dep, rx, rz, yaw, pitch, seed in belly_slabs:
    add_slab(wx, wz, top, dep, rx, rz, yaw=yaw, pitch=pitch, subdiv=2, seed=seed, cleave=0.24, flat_top=0.38)

finalize_and_export(
    bpy, bm, bmesh,
    "BellyCliffs", "lrBellyCliffs", OUTPUT,
    "Lion Rock interlocking south cliff crags & Lion's Belly slab (Blender 5.2.6 LTS, 0.1 mm units).",
    split_angle_deg=34.0,
    split_uv_cones=True,
)
