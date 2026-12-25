"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/bethanie/parapet_frieze.py -- src/landmarks/bethanie/close/parapet-frieze.js
Signature Béthanie Neo-Gothic roof parapet frieze:
moulded cornice bed rail, continuous row of 8 pierced interlocking Gothic oculus/quatrefoil rings
with diamond spandrel bosses, and overhanging chamfered parapet coping
(verified in HK Béthanie Front, M0103 Béthanie 16 & South gable close-ups).
Local coords: u in [-1.98, +1.98] (width 3.96 m = 1 main bay), y in [0.0, 0.90] m, d centered at 0.
"""
import sys
sys.dont_write_bytecode = True

from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import MeshBuilder

b = MeshBuilder()

W = 3.96
H = 0.90
TH = 0.22
N = 9
pitch = W / N  # 0.44 m per pierced ring

# 1. Projecting moulded cornice base bed (y = 0.00..0.18)
b.box(0.0, 0.045, 0.0, W + 0.02, 0.09, TH + 0.16)
b.box(0.0, 0.115, 0.0, W + 0.01, 0.06, TH + 0.10)
b.box(0.0, 0.165, 0.0, W, 0.04, TH + 0.04)

# 2. Upper coping cornice rail (y = 0.72..0.90)
b.box(0.0, 0.745, 0.0, W, 0.05, TH + 0.03)
b.box(0.0, 0.805, 0.0, W + 0.02, 0.07, TH + 0.10)
b.box(0.0, 0.870, 0.0, W + 0.04, 0.06, TH + 0.14)

# 3. End vertical stile stops
for s in (-1.0, 1.0):
    b.box(s * (W / 2.0 - 0.045), 0.45, 0.0, 0.09, 0.56, TH)

# 4. Continuous chain of pierced Gothic interlaced circles & cusped trefoil arches (y = 0.18..0.72)
yc = 0.45
r_mid = 0.215
bar_w = 0.056
for i in range(N):
    uc = -W / 2.0 + (i + 0.5) * pitch
    # Main pierced Gothic ring
    b.ring_uy(uc, yc, r_mid, bar_w * 0.5, -TH / 2.0, TH / 2.0, segs=12)
    # Four inward diagonal Gothic cusp teeth giving a crisp quatrefoil silhouette
    for sx in (-1.0, 1.0):
        for sy in (-1.0, 1.0):
            b.box(uc + sx * 0.12, yc + sy * 0.12, 0.0, 0.055, 0.055, TH * 0.78)
    # Diamond-like pointed arch keystone wedges between adjacent rings
    if i < N - 1:
        um = -W / 2.0 + (i + 1.0) * pitch
        b.box(um, 0.215, 0.0, 0.11, 0.08, TH * 0.92)
        b.box(um, 0.685, 0.0, 0.11, 0.08, TH * 0.92)

b.export("BethanieParapetFrieze", "bethanieParapetFrieze", bevel=0.0, split_angle=0.58)
