import sys
sys.dont_write_bytecode = True

"""Blender 5.2.6 LTS recipe: Weathered Kowloon Granite summit tor boulder cluster.

Models the iconic angular fractured granite summit tors visible in foregrounds of
Lion Head crown (File:Lion Rock 2.jpg), Middle Peak viewing ledge (File:Lion Rock View1 201602.jpg),
and the perched granite boulder behind the East Peak cliff warning sign (File:Lion Rock 10.jpg).
Origin at base center (0, 0, 0); scaled & instanced cleanly across the summit crest.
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

# Crisp angular weathered Kowloon Granite summit tor stack (base boulders + perched mushroom cap tor)
fracture_block(bm, bmesh, (-0.55, 0.85,  0.20), (2.05, 1.38, 1.60), yaw= 0.18, pitch= 0.04, subdiv=3, seed=911, cleave=0.26, flat_top=0.40)
fracture_block(bm, bmesh, ( 1.28, 0.72, -0.35), (1.50, 1.18, 1.35), yaw=-0.42, pitch=-0.05, subdiv=2, seed=912, cleave=0.27, flat_top=0.32)
fracture_block(bm, bmesh, (-1.68, 0.52, -0.55), (1.18, 0.92, 1.08), yaw= 0.62, pitch= 0.08, subdiv=2, seed=913, cleave=0.28, flat_top=0.28)
fracture_block(bm, bmesh, (-0.18, 2.26, -0.04), (1.36, 1.10, 1.15), yaw=-0.22, pitch= 0.06, subdiv=3, seed=914, cleave=0.24, flat_top=0.44)
fracture_block(bm, bmesh, ( 0.42, 0.46,  1.30), (1.02, 0.74, 0.86), yaw= 0.85, pitch=-0.04, subdiv=2, seed=915, cleave=0.28, flat_top=0.24)

finalize_and_export(
    bpy, bm, bmesh,
    "SummitBoulders", "lrSummitBoulders", OUTPUT,
    "Weathered angular Kowloon Granite summit tor cluster (Blender 5.2.6 LTS, 0.1 mm units).",
    split_angle_deg=32.0,
    split_uv_cones=True,
)
