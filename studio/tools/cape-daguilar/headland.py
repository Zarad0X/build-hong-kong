"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/cape-daguilar/headland.py -- src/landmarks/cape-daguilar/close/headland.js
Natural rugged Cape D'Aguilar coastal granite promontory & grassy knoll cradling the 1875
lighthouse directly at its hilltop summit (Y0 = 2.10 m) and ONLY the compact SW random-rubble
retaining terrace (15.jpg, 13.jpg).
SW retaining wall face sits cleanly proud of the hillside (ZERO sawtooth terrain triangles
cutting through the stone wall!), its toe embedded cleanly into the slope above y = 0.00 m,
and all jagged granite cliff outcrops sit securely inside the smooth outer feather apron.
"""
import sys

sys.dont_write_bytecode = True

from math import atan2, cos, exp, hypot, pi, sin
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from geo_util import MeshKit

kit = MeshKit()
Y0 = 2.10


def smoothstep(e0, e1, x):
    t = max(0.0, min(1.0, (x - e0) / (e1 - e0)))
    return t * t * (3.0 - 2.0 * t)


def ridged_rock(x, z):
    """Angular stratified Hong Kong coastal granite/rhyolite fracture relief (metres)."""
    r1 = 1.0 - abs(sin(x * 0.48 + z * 0.30 + 0.6))
    r2 = 1.0 - abs(sin(x * 0.90 - z * 0.78 + 1.9))
    r3 = 1.0 - abs(cos(x * 1.55 + z * 1.22 - 0.5))
    r4 = sin(x * 2.50 - z * 2.25 + 1.1)
    v = 0.44 * (r1 * r1 - 0.45) + 0.30 * (r2 * r2 - 0.45) + 0.16 * (r3 - 0.5) + 0.08 * r4
    return v + 0.08 * sin(v * 8.5)


def terrain_height(x, z):
    """Continuous natural hilltop height around lighthouse summit (0, 0) at y = Y0 = 2.10 m."""
    r = hypot(x, z)
    ang = atan2(z, x)  # 0 = +X North, pi/2 = +Z East, -pi/2 = -Z West, pi = -X South
    ca, sa = cos(ang), sin(ang)

    # Organic promontory reach by direction (compact on East so road & Swire dorms stay clear)
    reach = 13.6 + 2.2 * max(0.0, ca) + 1.8 * max(0.0, -sa)
    reach += 1.0 * sin(ang * 3.0 + 0.5) + 0.65 * cos(ang * 5.0 - 1.2)
    east_pull = smoothstep(0.15, 0.90, sa)
    reach = reach * (1.0 - 0.34 * east_pull) + 10.6 * east_pull

    # Summit plateau holding tower (r <= 3.35 m) + front entrance clearing (06.jpg: z in [2.6..5.7], |x| < 1.6)
    d_apron = hypot(max(0.0, abs(x) - 1.45), max(0.0, z - 5.55, 2.5 - z))
    summit_hold = max(1.0 - smoothstep(3.15, 4.90, r), 1.0 - smoothstep(0.45, 2.30, d_apron))

    f = min(1.0, max(0.0, (r - 3.0) / max(1.0, reach - 3.0)))
    cliff_bias = 0.5 * (smoothstep(-0.2, 0.85, ca) + smoothstep(-0.2, 0.85, -sa))
    profile = (1.0 - f) ** (1.26 + 0.42 * cliff_bias)
    bench = 0.14 * cliff_bias * exp(-((f - 0.30) / 0.16) ** 2)

    base_h = Y0 * max(summit_hold, min(1.0, profile + bench))

    # Clean SW retaining wall basin (15.jpg, 13.jpg):
    # SW terrace slab covers x in [-7.08, -1.05], z in [-4.78, +1.15] at y = Y0 - 0.06.
    # Start sloping the headland mesh cleanly BELOW the terrace slab starting inside (x < -2.6, z < 1.0)
    # so NO terrain triangle EVER cuts upward through the battered stone wall face!
    # At the wall face (z = -4.78, x = -7.08), ground meets the wall smoothly at y ~ 0.45..0.75 m
    # near the SW corner, climbing diagonally across the left end (x = -1.05..-2.8, z = -4.78) to meet Y0
    # just like 15.jpg!
    in_sw_x = smoothstep(-0.8, -3.4, x)
    in_sw_z = smoothstep(2.4, -1.6, z)
    sw_basin = in_sw_x * in_sw_z
    # Extra smooth depression right along & just inside the SW wall corner so rubble face is 100% exposed cleanly!
    corner_w = smoothstep(-1.4, -5.8, x) * smoothstep(1.8, -3.6, z)
    base_h *= 1.0 - 0.56 * sw_basin - 0.14 * corner_w

    # Angular coastal granite ridge displacement (muted right along SW wall face so no spike pokes through stone!)
    rock_mask = (1.0 - summit_hold) * smoothstep(0.05, 0.22, f) * (1.0 - smoothstep(0.68, 0.96, f))
    rock_mask *= 1.0 - 0.72 * sw_basin
    rock_amp = 0.46 + 0.34 * cliff_bias
    h = base_h + ridged_rock(x, z) * rock_amp * rock_mask

    # Smooth outer taper down to flush y = 0.00 m around full perimeter
    outer_fade = 1.0 - smoothstep(0.75, 1.00, f)
    east_clamp = 1.0 - smoothstep(10.1, 11.75, z)
    h = max(0.0, min(Y0 + 0.04, h * outer_fade * east_clamp))
    return h


# -----------------------------------------------------------------------------
# 1. CONTINUOUS SCULPTED RADIAL HEADLAND PROMONTORY (96 azimuth x 17 radial rings)
# -----------------------------------------------------------------------------
N_ANG = 96
RADII = [
    2.65,
    3.12,
    3.65,
    4.30,
    5.05,
    5.90,
    6.80,
    7.75,
    8.75,
    9.80,
    10.85,
    11.95,
    13.05,
    14.15,
    15.20,
    16.20,
    17.10,
]

ring_rows = []
for ri, rad_nom in enumerate(RADII):
    pts = []
    for ai in range(N_ANG):
        ang = 2.0 * pi * ai / N_ANG
        ca, sa = cos(ang), sin(ang)
        reach_scale = 0.88 + 0.16 * max(0.0, ca) + 0.12 * max(0.0, -sa)
        east_pull = smoothstep(0.15, 0.90, sa)
        reach_scale = reach_scale * (1.0 - 0.28 * east_pull) + 0.70 * east_pull
        r = rad_nom if ri <= 1 else (2.65 + (rad_nom - 2.65) * reach_scale)
        px = r * ca
        pz = r * sa
        if pz > 11.80:
            pz = 11.80 - 0.10 * (1.0 - ri / (len(RADII) - 1))
        if ri == len(RADII) - 1:
            py = 0.0
        elif ri == 0:
            py = Y0 - 0.04
        else:
            py = terrain_height(px, pz)
        pts.append((px, py, pz))
    ring_rows.append(kit.row(pts))

for a, b in zip(ring_rows, ring_rows[1:]):
    n = len(a)
    for i in range(n):
        kit.faces.append([a[i], a[(i + 1) % n], b[(i + 1) % n], b[i]])


# -----------------------------------------------------------------------------
# 2. CRAGGY GRANITE CLIFF OUTCROP LEDGES NESTED SECURELY INSIDE UPPER/MID CLIFF SHOULDER
#    Kept strictly within r <= 9.0 m (well inside outer feather rim -> ZERO pointy ears on map-top!)
# -----------------------------------------------------------------------------
def add_crag(cx, cz, rx, rz, h_max, seed_ang=0.0, segs=10, rings=4):
    rows = []
    for ri in range(rings + 1):
        t = ri / rings
        pts = []
        for si in range(segs):
            ang = seed_ang + 2.0 * pi * si / segs
            ca, sa = cos(ang), sin(ang)
            mod = 1.0 + 0.20 * sin(ang * 3.0 + seed_ang) + 0.12 * cos(ang * 5.0 - seed_ang * 1.9)
            sc = (1.0 - 0.68 * (t ** 1.35)) * mod
            px = cx + rx * sc * ca
            pz = cz + rz * sc * sa
            if ri == 0:
                py = 0.22
            else:
                step_t = t ** 0.62
                py = 0.22 + (h_max - 0.22) * step_t + 0.24 * ridged_rock(px, pz) * sin(pi * t)
                py = max(0.24, min(Y0 - 0.04, py))
            pts.append((px, py, pz))
        rows.append(kit.row(pts))
    kit.faces.append(rows[-1])
    for a, b in zip(rows, rows[1:]):
        n = len(a)
        for i in range(n):
            kit.faces.append([a[i - 1], a[i], b[i], b[i - 1]])


# Prominent fractured granite cliff shoulders strictly on upper/mid N, NW & W slopes (04.jpg, 13.jpg)
add_crag(6.0, -2.6, 2.7, 2.8, 1.96, seed_ang=0.35)
add_crag(6.2, 1.8, 2.5, 2.6, 1.88, seed_ang=1.20)
add_crag(5.0, 4.9, 2.0, 2.0, 1.54, seed_ang=2.05)
add_crag(2.6, -5.8, 2.8, 2.5, 1.92, seed_ang=0.80)
add_crag(-0.8, -7.2, 2.6, 2.1, 1.52, seed_ang=1.65)
add_crag(7.8, -0.4, 2.2, 2.5, 1.48, seed_ang=2.45)
add_crag(5.8, -5.4, 2.4, 2.2, 1.56, seed_ang=0.15)

kit.export("CapeDaguilarHeadland", "cdHeadland", bevel=0.0, split_angle=0.58)
