import sys
sys.dont_write_bytecode = True

"""Blender 5.2.6 LTS recipe: Continuous terrain-hugging Middle Peak south granite cliff curtain (Round 3).

Replaces separate floating/protruding polygonal blocks on the south cliff face (visible on the right
half of view-head.png, 18-r2.jpg, and 19-r2.jpg) with ONE continuous, smoothly feathered granite
escarpment curtain hugging the exact HK LandsD 5 m DTM across Middle Peak, plus compact continuous
upper East Peak & Lion's Belly bedrock sheets. Zero floating blocks, smooth weathered normals (48 deg).
"""
from pathlib import Path
import bpy
import bmesh

HERE = Path(__file__).resolve().parent
if str(HERE) not in sys.path:
    sys.path.insert(0, str(HERE))
from dtm_util import load_dtm, sculpted_cliff_curtain, finalize_and_export  # noqa: E402

OUTPUT = sys.argv[sys.argv.index("--") + 1] if "--" in sys.argv else str(
    HERE.parents[2] / "src" / "landmarks" / "lion-rock" / "close" / "belly-cliffs.js"
)

bpy.ops.wm.read_factory_settings(use_empty=True)
y_dtm = load_dtm()

OX, OY, OZ = 0.0, 120.0, 40.0
bm = bmesh.new()

# ── 1. Continuous Middle Peak (獅背) Steep South Granite Cliff Escarpment (refs/18.jpg, 35.jpg, 01.jpg) ──
#    Spans smoothly from Lion's Neck (-122) across Middle Peak (-32) hugging exact 5 m DTM with
#    sculpted vertical granite ribs, stepped ledges, and deeply tucked perimeter edges (ZERO floating rocks!).
sculpted_cliff_curtain(
    bm, y_dtm, OX, OY, OZ,
    x_pts=[-122.0, -108.0, -92.0, -76.0, -60.0, -44.0, -30.0],
    z_top_pts=[3.0, 6.5, 9.5, 12.0, 14.0, 15.0, 14.5],
    z_span_pts=[22.0, 29.0, 34.0, 36.0, 35.0, 32.0, 24.0],
    nu=40, nv=16, seed=510, out_lift=1.9,
)

# ── 2. Compact Upper East Peak Emergent South Granite Escarpment Sheet (refs/28.jpg, 31.jpg) ──
sculpted_cliff_curtain(
    bm, y_dtm, OX, OY, OZ,
    x_pts=[36.0, 56.0, 78.0, 100.0, 122.0],
    z_top_pts=[3.5, 4.5, 7.5, 11.5, 13.5],
    z_span_pts=[14.0, 16.0, 17.0, 16.0, 14.0],
    nu=22, nv=10, seed=710, out_lift=1.4,
)

# ── 3. Compact Lion's Belly Upper Exfoliation Granite Sheet (OSM way 863546737) ──
sculpted_cliff_curtain(
    bm, y_dtm, OX, OY, OZ,
    x_pts=[74.0, 88.0, 102.0, 114.0],
    z_top_pts=[72.0, 69.0, 71.0, 75.0],
    z_span_pts=[18.0, 22.0, 21.0, 16.0],
    nu=14, nv=9, seed=810, out_lift=1.2,
)

finalize_and_export(
    bpy, bm, bmesh,
    "BellyCliffs", "lrBellyCliffs", OUTPUT,
    "Continuous terrain-hugging sculpted Kowloon Granite escarpment curtains (Blender 5.2.6 LTS, stable).",
    split_angle_deg=48.0,
)
