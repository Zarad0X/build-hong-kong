"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/chungking/sign_truss.py -- src/landmarks/chungking/close/sign-truss.js
Hong Kong cantilevered tubular-steel space-frame bracket truss supporting the vertical corner podium lightboxes
at the north & south Nathan Road corners of Chungking Mansions (verified in 14_feb2023_bus07.jpg & 18_isquare_view.jpg).
Local coords: u thickness along Nathan Rd (+X, -0.35..+0.35), y height (+Y, 0..5.20 m), d projection from wall (+Z, 0..1.65 m).
"""
from pathlib import Path
import sys
import bpy

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
from geom import Builder

b = Builder()

H = 5.20
D = 1.58
HU = 0.28
R_CHORD = 0.036
R_BRACE = 0.022
N_BAYS = 6

# Four main vertical tubular chords (2 wall-mounted, 2 outer sign-bearing)
for s in (-1.0, 1.0):
    u = s * HU
    b.strut((u, 0.0, 0.06), (u, H, 0.06), R_CHORD, segs=8)
    b.strut((u, 0.0, D), (u, H, D), R_CHORD, segs=8)

# Horizontal cantilevered ladder arms, cross-ties, and diagonal K/X-braces
for i in range(N_BAYS + 1):
    y = H * i / N_BAYS
    for s in (-1.0, 1.0):
        u = s * HU
        b.strut((u, y, 0.04), (u, y, D + 0.04), 0.028, segs=8)
    # Transverse ties between front & rear frames
    b.strut((-HU, y, 0.06), (HU, y, 0.06), 0.024, segs=8)
    b.strut((-HU, y, D), (HU, y, D), 0.028, segs=8)
    b.strut((-HU, y, D * 0.52), (HU, y, D * 0.52), 0.020, segs=6)

# Diagonal web struts on both left & right truss faces (alternating Warren truss)
for i in range(N_BAYS):
    y0 = H * i / N_BAYS
    y1 = H * (i + 1) / N_BAYS
    for s in (-1.0, 1.0):
        u = s * HU
        if i % 2 == 0:
            b.strut((u, y0, 0.06), (u, y1, D), R_BRACE, segs=6)
        else:
            b.strut((u, y1, 0.06), (u, y0, D), R_BRACE, segs=6)
    # Cross diagonal wind brace on outer sign plane
    b.strut((-HU, y0, D), (HU, y1, D), 0.018, segs=6)

# Bolted wall anchor baseplates & top/bottom corner gusset plates
for y in (0.05, H * 0.33, H * 0.67, H - 0.05):
    for s in (-1.0, 1.0):
        b.box(s * HU, y, 0.02, 0.16, 0.22, 0.04)

# Angled bottom knee-brace struts tying the cantilevered frame back to the podium column
for s in (-1.0, 1.0):
    u = s * HU
    b.strut((u, -0.62, 0.06), (u, 0.0, D * 0.85), 0.030, segs=8)

b.export("ChungkingSignTruss", "ckSignTruss", bevel=0.0, split_angle=0.58)
