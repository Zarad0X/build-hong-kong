import sys
sys.dont_write_bytecode = True

"""Blender 5.2.6 LTS recipe: Lion Head angular granite monolith & sheer cliff crag.

Anchored in local Lion Rock coordinates about origin (-142, 160, 0) (493 mPD crown at +23.2 m).
Sculpted directly against Chuk Yuen / Kowloon south views (File:Chuk_Un,_Hong_Kong_-_panoramio_(5).jpg),
telephoto Lion Head cliff close-ups (File:Lion_Rock,_Hong_Kong.jpg, File:Lion_Rock_3.jpg), and
east neck views (File:Lion_Rock_from_east.JPG, File:Lion_Rock_View1_201602.jpg):
- Compact jagged overhanging western Lion Snout/Nose prow with sharp angular granite cleavage
- Asymmetric stepped fractured summit crown (no paired brow cavities or symmetric lobes)
- Continuous interlocking vertically-jointed Kowloon Granite south & west cliff buttresses
- Crisp vertical east cliff slabs rising cleanly behind the neck trail without obstructing the footpath.
"""
from pathlib import Path
import bpy
import bmesh

HERE = Path(__file__).resolve().parent
if str(HERE) not in sys.path:
    sys.path.insert(0, str(HERE))
from dtm_util import load_dtm, fracture_block, finalize_and_export  # noqa: E402

OUTPUT = sys.argv[sys.argv.index("--") + 1] if "--" in sys.argv else str(
    HERE.parents[2] / "src" / "landmarks" / "lion-rock" / "close" / "lion-head-crag.js"
)

bpy.ops.wm.read_factory_settings(use_empty=True)
y_dtm = load_dtm()

OX, OY, OZ = -142.0, 160.0, 0.0
bm = bmesh.new()


def add_rock(wx, wy, wz, rx, ry, rz, yaw=0.0, pitch=0.0, roll=0.0,
             subdiv=2, seed=1, cleave=0.28, flat_top=0.12, overhang_x=0.0):
    fracture_block(
        bm, bmesh,
        (wx - OX, wy - OY, wz - OZ),
        (rx, ry, rz),
        yaw=yaw, pitch=pitch, roll=roll,
        subdiv=subdiv, seed=seed, cleave=cleave,
        flat_top=flat_top, overhang_x=overhang_x,
    )


# 1. Iconic Angular Western Lion Snout / Nose Prow (south_iconic.jpg, chukun_5.jpg, ridge_3.jpg)
add_rock(-152.0, 173.2, -0.8, 10.4, 8.4, 7.8, yaw=0.10, pitch=-0.05, subdiv=3, seed=121,
         cleave=0.27, flat_top=0.26, overhang_x=-0.26)
add_rock(-156.8, 173.6, -1.2,  5.2, 4.5, 4.7, yaw=0.06, pitch=-0.08, subdiv=2, seed=122,
         cleave=0.29, flat_top=0.34, overhang_x=-0.30)
add_rock(-152.5, 155.5,  1.2, 10.6, 15.8, 8.8, yaw=0.14, pitch=0.08, subdiv=2, seed=123,
         cleave=0.28, flat_top=0.08, overhang_x=-0.06)
add_rock(-158.0, 142.0,  2.5, 10.8, 14.5, 9.2, yaw=0.18, pitch=0.14, subdiv=2, seed=124,
         cleave=0.27, flat_top=0.05)

# 2. Lion Head Solid Asymmetric Crown / Forehead Monolith (ridge_1.jpg, lionrock_view1_2016.jpg)
#    Tightly overlapped irregular granite masses filling the forehead cleanly (zero twin shadow pits!)
add_rock(-141.8, 174.8, -1.4, 12.2,  9.8, 9.6, yaw=-0.10, pitch=0.04, subdiv=3, seed=125,
         cleave=0.25, flat_top=0.36)
add_rock(-146.2, 176.6, -1.6,  8.6,  6.8, 7.6, yaw=0.20,  pitch=0.03, subdiv=2, seed=126,
         cleave=0.26, flat_top=0.30)
add_rock(-136.2, 175.8, -0.6,  8.2,  7.2, 7.4, yaw=-0.18, pitch=0.06, subdiv=2, seed=127,
         cleave=0.27, flat_top=0.28)
# Asymmetric upper summit crag crest rising to 493.2 mPD (slightly west-shifted, sloping naturally east)
add_rock(-143.6, 179.4, -1.8,  7.4,  4.8, 6.2, yaw=0.16,  pitch=-0.04, subdiv=3, seed=128,
         cleave=0.26, flat_top=0.38)
add_rock(-138.0, 178.4, -1.0,  6.2,  4.2, 5.4, yaw=-0.24, pitch=0.08, subdiv=2, seed=129,
         cleave=0.27, flat_top=0.34)
add_rock(-148.8, 177.8, -2.2,  5.4,  3.8, 4.8, yaw=0.32,  pitch=-0.06, subdiv=2, seed=130,
         cleave=0.28, flat_top=0.30)

# 3. Continuous Interlocking Vertical South Cliff Columns (dropping 65 m toward Kowloon!)
south_columns = [
    (-156.5,  6.0, 160.0, 108.0,  9.2, 7.6,  0.18, 211),
    (-148.0,  6.8, 174.0, 114.0,  9.8, 8.0,  0.08, 212),
    (-139.5,  7.2, 176.0, 116.0, 10.2, 8.2, -0.04, 213),
    (-131.0,  6.8, 173.5, 120.0,  9.4, 7.8, -0.14, 214),
    (-124.5,  7.8, 165.0, 126.0,  8.2, 7.4, -0.18, 215),
    (-153.0, 15.0, 134.0,  94.0, 11.8, 9.2,  0.12, 216),
    (-141.0, 16.5, 139.0,  98.0, 12.6, 9.4, -0.06, 217),
    (-129.0, 16.0, 143.0, 102.0, 11.6, 9.0, -0.16, 218),
    (-144.0, 27.5, 114.0,  82.0, 14.5, 10.5, -0.04, 219),
    (-128.0, 29.0, 122.0,  88.0, 13.8, 10.2, -0.12, 220),
    (-163.5, -3.5, 152.0, 112.0,  8.8, 8.8,  0.22, 221),
    (-169.0,  0.5, 132.0,  96.0, 10.4, 9.6,  0.16, 222),
]
for wx, wz, top_y, bot_y, rx, rz, yaw, seed in south_columns:
    ty_ground = y_dtm(wx, wz)
    lo = min(bot_y, ty_ground - 5.0)
    hi = max(top_y, ty_ground + 1.8)
    cy = 0.5 * (lo + hi)
    ry = max(6.5, 0.54 * (hi - lo))
    add_rock(wx, cy, wz, rx, ry, rz, yaw=yaw, pitch=0.06, subdiv=2, seed=seed, cleave=0.28, flat_top=0.10)

# 4. East-Facing Vertical Granite Slabs (File:Lion_Rock_from_east.JPG hero close-up!)
east_pillars = [
    (-131.5, -1.2, 177.2, 152.0, 5.2, 5.8, -0.20, 311),
    (-128.8,  3.8, 173.5, 144.0, 5.4, 5.6, -0.14, 312),
    (-134.8, -6.2, 177.8, 158.0, 5.6, 5.2,  0.16, 313),
    (-129.0, -7.2, 171.5, 154.0, 4.6, 4.6, -0.24, 314),
    (-133.5,  6.2, 164.0, 134.0, 6.2, 5.8, -0.10, 315),
]
for wx, wz, top_y, bot_y, rx, rz, yaw, seed in east_pillars:
    cy = 0.5 * (top_y + bot_y)
    ry = 0.54 * (top_y - bot_y)
    add_rock(wx, cy, wz, rx, ry, rz, yaw=yaw, pitch=0.04, subdiv=2, seed=seed, cleave=0.30, flat_top=0.14)

finalize_and_export(
    bpy, bm, bmesh,
    "LionHeadCrag", "lrLionHeadCrag", OUTPUT,
    "Lion Head overhanging angular granite monolith & cliff crag (Blender 5.2.6 LTS, 0.1 mm units).",
    split_angle_deg=34.0,
    split_uv_cones=True,
)
