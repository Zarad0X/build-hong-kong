import sys
sys.dont_write_bytecode = True

"""Blender 5.2.6 LTS recipe: Organically weathered Kowloon Granite summit tor boulder formation (Round 3).

Spheroidally weathered stacked Hong Kong granite tors documented in File:Lion_Rock_2.jpg (2008),
File:Lion_Rock_10.jpg (2021), and File:Lion_Rock_Summit.jpg (2019).
Round 3 upgrade: softer weathered curvature & smooth normal shading (split_angle_deg = 46 deg) so
foreground boulders combine crisp rock contours with rich triplanar granite bump & lichen grain
instead of flat-faceted clay blocks.
"""
from pathlib import Path
import bpy
import bmesh

HERE = Path(__file__).resolve().parent
if str(HERE) not in sys.path:
    sys.path.insert(0, str(HERE))
from dtm_util import fracture_block, finalize_and_export  # noqa: E402

OUTPUT = sys.argv[sys.argv.index("--") + 1] if "--" in sys.argv else str(
    HERE.parents[2] / "src" / "landmarks" / "lion-rock" / "close" / "summit-boulders.js"
)

bpy.ops.wm.read_factory_settings(use_empty=True)
bm = bmesh.new()

# Stacked spheroidally-weathered HK granite tor (plinth blocks + perched mushroom-cap boulder)
fracture_block(bm, bmesh, (-0.48, 0.50,  0.18), (2.10, 1.28, 1.62), yaw= 0.16, pitch= 0.04,
               subdiv=3, seed=911, cleave=0.20, flat_top=0.14, flare_base=0.26)
fracture_block(bm, bmesh, ( 1.28, 0.42, -0.32), (1.52, 1.12, 1.34), yaw=-0.42, pitch=-0.05,
               subdiv=3, seed=912, cleave=0.21, flat_top=0.12, flare_base=0.24)
fracture_block(bm, bmesh, (-1.60, 0.34, -0.50), (1.26, 0.94, 1.12), yaw= 0.62, pitch= 0.07,
               subdiv=3, seed=913, cleave=0.22, flat_top=0.12, flare_base=0.24)
# Perched mushroom-cap tor boulder (iconic Lion_Rock_10.jpg & Lion_Rock_2.jpg silhouette!)
fracture_block(bm, bmesh, (-0.16, 1.92, -0.06), (1.42, 1.04, 1.18), yaw=-0.20, pitch= 0.05,
               subdiv=3, seed=914, cleave=0.18, flat_top=0.18, overhang_x=-0.10)
fracture_block(bm, bmesh, ( 0.44, 0.28,  1.26), (1.10, 0.76, 0.92), yaw= 0.85, pitch=-0.04,
               subdiv=2, seed=915, cleave=0.21, flat_top=0.12, flare_base=0.22)
fracture_block(bm, bmesh, (-0.86, 0.18,  1.02), (0.90, 0.66, 0.80), yaw=-0.72, pitch= 0.06,
               subdiv=2, seed=916, cleave=0.20, flat_top=0.12, flare_base=0.20)

finalize_and_export(
    bpy, bm, bmesh,
    "SummitBoulders", "lrSummitBoulders", OUTPUT,
    "Organically weathered Kowloon Granite summit tor formation (Blender 5.2.6 LTS, stable).",
    split_angle_deg=46.0,
)
