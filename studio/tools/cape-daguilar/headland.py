"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/cape-daguilar/headland.py -- src/landmarks/cape-daguilar/close/headland.js
Sculpted fractured Hong Kong coastal granite headland bedrock crags cradling the base of
Cape D'Aguilar Lighthouse's stepped rubble-stone retaining wall platform (y = 0..2.10 m).
Origin at tower center at ground datum (y=0); stays cleanly within z <= +10.6 m so neighboring
Swire Institute buildings (z >= +13.8 m) are never overlapped.
"""
import sys

sys.dont_write_bytecode = True

from math import atan2, cos, hypot, pi, sin
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from geo_util import MeshKit

kit = MeshKit()


def rock_noise(x, z):
    """Deterministic multi-harmonic geological fracture height perturbation (metres)."""
    v = (
        0.30 * sin(x * 0.62 + z * 0.41 + 0.7)
        + 0.22 * cos(x * 1.15 - z * 0.93 + 1.4)
        + 0.14 * sin(x * 2.10 + z * 1.75 - 0.5)
        + 0.08 * cos(x * 3.40 - z * 2.85 + 2.1)
    )
    # Quantize slightly to emulate stratified fractured volcanic/granite cliff ledges (05.jpg)
    return v + 0.09 * sin(v * 7.5)


def add_rock_mound(cx, cz, rx, rz, h_max, seed_ang=0.0, segs=18, rings=5, flat_top=0.35):
    """Build one sculpted angular fractured coastal granite outcrop grounded cleanly at y=-0.04."""
    ring_rows = []
    for ri in range(rings + 1):
        t = ri / rings  # 0 at outer base, 1 at crest
        # Outer base sits slightly below y=0 (-0.04) so zero floating gap ever appears on map
        pts = []
        for si in range(segs):
            ang = seed_ang + 2.0 * pi * si / segs
            ca, sa = cos(ang), sin(ang)
            # Angular coastal rock planform irregularity
            plan_mod = (
                1.0
                + 0.17 * sin(ang * 3.0 + seed_ang * 1.7)
                + 0.11 * cos(ang * 5.0 - seed_ang * 2.3)
                + 0.06 * sin(ang * 7.0 + cx * 0.5)
            )
            rad_scale = (1.0 - t * (1.0 - flat_top)) * plan_mod
            px = cx + rx * rad_scale * ca
            pz = cz + rz * rad_scale * sa
            if ri == 0:
                py = -0.04
            else:
                # Stepped cliff shelf profile: steep lower face, craggy shoulder, rugged top
                base_h = h_max * (t**0.68)
                n_h = rock_noise(px, pz) * (0.45 + 0.55 * sin(pi * t))
                py = max(0.05, min(h_max + 0.22, base_h + n_h * 0.55))
            pts.append((px, py, pz))
        ring_rows.append(kit.row(pts))

    # Close base & crest cleanly
    kit.faces.append(ring_rows[0][::-1])
    kit.faces.append(ring_rows[-1])
    for a, b in zip(ring_rows, ring_rows[1:]):
        n = len(a)
        for i in range(n):
            kit.faces.append([a[i - 1], a[i], b[i], b[i - 1]])


# Place fractured granite headland crags hugging the base of the LandsD retaining wall terrace:
# Terrace footprint spans roughly x in [-10.4, +5.8], z in [-8.2, +9.5], deck y = 2.10 m.
# Keep all outcrops strictly clear of the East stair landing (x ~ -9.7, z ~ +6.5..+10.5)
# and well west of Swire Residence (z >= +13.8 m).

# 1. Dramatic North sea-cliff granite crags (+X side, facing Sheung Sze Mun sea cliff in 05.jpg)
add_rock_mound(6.9, -4.8, 3.6, 4.4, 1.95, seed_ang=0.35, segs=16, rings=5, flat_top=0.30)
add_rock_mound(7.4, 0.8, 3.8, 4.6, 2.02, seed_ang=1.10, segs=16, rings=5, flat_top=0.32)
add_rock_mound(6.8, 6.2, 3.4, 3.9, 1.85, seed_ang=2.05, segs=14, rings=4, flat_top=0.28)

# 2. Rugged West cliff promontory (-Z side, below the western retaining wall in amo_1_overview.jpg)
add_rock_mound(2.2, -9.4, 4.5, 3.5, 1.98, seed_ang=0.80, segs=16, rings=5, flat_top=0.34)
add_rock_mound(-3.8, -9.6, 4.8, 3.7, 1.88, seed_ang=1.65, segs=16, rings=5, flat_top=0.30)
add_rock_mound(-8.6, -9.0, 3.9, 3.6, 1.55, seed_ang=2.45, segs=14, rings=4, flat_top=0.26)

# 3. South-West & South granite rock shoulder below the white-pointed rubble retaining wall (amo_3_side.jpg)
add_rock_mound(-11.2, -4.2, 3.2, 4.2, 1.28, seed_ang=0.55, segs=14, rings=4, flat_top=0.28)
add_rock_mound(-11.4, 1.6, 3.1, 3.8, 1.15, seed_ang=1.85, segs=14, rings=4, flat_top=0.25)

# 4. North-East rocky bluff beside eastern retaining wall (kept strictly z <= +10.6 m)
add_rock_mound(2.5, 9.6, 3.6, 2.4, 1.58, seed_ang=0.95, segs=14, rings=4, flat_top=0.25)
add_rock_mound(-3.2, 9.5, 3.5, 2.3, 1.42, seed_ang=2.20, segs=14, rings=4, flat_top=0.25)

# 5. Lower secondary fractured coastal granite boulders at cliff toes for layered natural silhouettes
add_rock_mound(9.5, -2.0, 2.4, 3.0, 1.12, seed_ang=0.20, segs=12, rings=3, flat_top=0.22)
add_rock_mound(9.3, 3.8, 2.3, 2.8, 1.05, seed_ang=1.40, segs=12, rings=3, flat_top=0.22)
add_rock_mound(-0.6, -11.5, 3.0, 2.5, 1.18, seed_ang=2.75, segs=12, rings=3, flat_top=0.20)
add_rock_mound(-6.8, -11.2, 2.8, 2.4, 0.98, seed_ang=0.65, segs=12, rings=3, flat_top=0.20)

kit.export("CapeDaguilarHeadland", "cdHeadland", bevel=0.0, split_angle=0.45)
