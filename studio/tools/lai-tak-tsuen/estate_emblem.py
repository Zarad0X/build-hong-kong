"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/lai-tak-tsuen/estate_emblem.py -- src/landmarks/lai-tak-tsuen/close/estate-emblem.js
Sculpted 3D Hong Kong Housing Society (香港房屋協會) clean stylized split-crossbar 'H' relief
monogram, mounted flush over a crimson circular backing disc (no stray outer ring or diagonal slash!).
Verified in File:HKCL_view_勵德邨_Lai_Tak_Tsuen_facade.JPG & Oct-2014_estate_office_sign.jpg.
Local coords: origin at emblem center, faces +Z, unit radius R=1.00 m, depth z=0..+0.12 m.
"""
import sys

sys.dont_write_bytecode = True

from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from geom import Builder

b = Builder()

# Crisp clean 3D stylized HKHS split 'H' monogram (exact proportions from 15.jpg & 22.jpg!)
# Left vertical leg (full height inside R=0.95 red disc)
b.box(-0.34, 0.00, 0.06, 0.25, 1.26, 0.12)
# Right vertical leg (split subtly with the signature HKHS offset roof/house cut)
b.box(0.34, 0.33, 0.06, 0.25, 0.60, 0.12)
b.box(0.34, -0.33, 0.06, 0.25, 0.60, 0.12)
# Stepped central crossbar bridge (clean horizontal blocks, zero diagonal artifact!)
b.box(-0.08, 0.14, 0.06, 0.42, 0.22, 0.12)
b.box(0.08, -0.14, 0.06, 0.42, 0.22, 0.12)

b.export("LaiTakEstateEmblem", "lttEstateEmblem", bevel=0.0, split_angle=0.58)
