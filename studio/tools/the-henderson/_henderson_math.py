"""Shared deterministic parametric geometry math for The Henderson (2 Murray Road, Central, 2024).
Mirrored 1:1 in src/landmarks/the-henderson/the-henderson.js.
Coordinate frame: origin [114.1621339, 22.2801592], heading = -164.58 deg:
  +Z = North (15.42 deg NNE, Lambeth Walk Art Garden & North cradle portal)
  -Z = South (195.42 deg SSW, VIP drop-off & Queensway / BOC direction)
  +X = West (285.42 deg WNW, Murray Road & Chater Garden — 3 billowing glass lobes)
  -X = East (105.42 deg ESE, East driveway, living green wall & Bank of America Tower)
  +Y = Up (0.0 m ground plaza .. 190.0 m SW Cloud 39 crown peak)
"""
import sys
sys.dont_write_bytecode = True
import math


def clamp(v, lo=0.0, hi=1.0):
    return lo if v < lo else (hi if v > hi else v)


def smoothstep(e0, e1, x):
    t = clamp((x - e0) / (e1 - e0), 0.0, 1.0)
    return t * t * (3.0 - 2.0 * t)


def catmull_rom_open(pts, t):
    n = len(pts)
    if n == 1:
        return list(pts[0])
    u = clamp(t, 0.0, 1.0) * (n - 1)
    i = min(int(math.floor(u)), n - 2)
    f = u - i
    f2, f3 = f * f, f * f * f
    p0 = pts[max(0, i - 1)]
    p1 = pts[i]
    p2 = pts[i + 1]
    p3 = pts[min(n - 1, i + 2)]
    return [
        0.5 * (
            2.0 * p1[k]
            + (-p0[k] + p2[k]) * f
            + (2.0 * p0[k] - 5.0 * p1[k] + 4.0 * p2[k] - p3[k]) * f2
            + (-p0[k] + 3.0 * p1[k] - 3.0 * p2[k] + p3[k]) * f3
        )
        for k in range(len(p1))
    ]


# 5 Bauhinia lobes calibrated 1:1 to OSM way/26434768 & HK LandsD Z19 orthophoto
# Each lobe spans a 0.20 interval of u in [0, 1):
#   Lobe 0 [0.00..0.20]: SE lobe (South crease -> SE corner -> East mid-crease)
#   Lobe 1 [0.20..0.40]: NE lobe (East mid-crease -> NE corner -> North crease)
#   Lobe 2 [0.40..0.60]: NW lobe (North crease -> NW belly -> NW-MidW crease)
#   Lobe 3 [0.60..0.80]: Mid-W lobe (NW-MidW crease -> Mid-W belly -> MidW-SW crease)
#   Lobe 4 [0.80..1.00]: SW lobe (MidW-SW crease -> SW belly -> South crease)
LOBE_CURVES = [
    # Lobe 0: SE
    [(0.72, -22.05), (-6.80, -23.52), (-14.10, -22.25), (-18.45, -17.40), (-19.62, -11.60), (-18.82, 0.15)],
    # Lobe 1: NE
    [(-18.82, 0.15), (-19.72, 10.60), (-18.40, 17.75), (-14.20, 22.22), (-7.80, 23.38), (0.38, 22.02)],
    # Lobe 2: NW (lower West petal)
    [(0.38, 22.02), (7.60, 23.45), (14.40, 22.55), (18.75, 18.00), (19.50, 13.60), (18.00, 8.52)],
    # Lobe 3: Mid-W (central West petal)
    [(18.00, 8.52), (19.05, 5.20), (19.62, 1.00), (19.50, -3.60), (18.85, -6.40), (18.16, -8.18)],
    # Lobe 4: SW (tallest West petal)
    [(18.16, -8.18), (19.62, -13.10), (19.15, -17.50), (15.40, -21.95), (9.40, -23.42), (0.72, -22.05)],
]

# Lobe centers (for subtle local lobe-wise billowing & crease deepening)
LOBE_CENTERS = [
    (-9.5, -11.5),  # 0: SE
    (-9.5, +11.5),  # 1: NE
    (+9.5, +15.8),  # 2: NW
    (+9.5, +0.2),   # 3: Mid-W
    (+9.5, -15.8),  # 4: SW
]


def base_plan_xy(u):
    uu = u % 1.0
    lobe_idx = min(4, int(uu * 5.0))
    t = uu * 5.0 - lobe_idx
    x, z = catmull_rom_open(LOBE_CURVES[lobe_idx], t)
    return x, z, lobe_idx, t


def base_plan_normal(u):
    du = 0.0012
    x0, z0, _, _ = base_plan_xy(u - du)
    x1, z1, _, _ = base_plan_xy(u + du)
    tx, tz = x1 - x0, z1 - z0
    ln = math.hypot(tx, tz) or 1.0
    return -tz / ln, tx / ln


def lobe_stagger_levels(u):
    """Return staggered (band1_bot, band1_top, band2_bot, band2_top, crown_top) in metres at perimeter u.
    Matches the real Bauhinia petal stepping seen in 06.jpg, 11.jpg, 22.jpg, 04.jpg, hk12.jpg, aerial_z19.png:
      NW lobe (2):    Band1 50.0..63.8m, Band2 108.5..116.8m, Crown 181.2m
      Mid-W lobe (3): Band1 51.4..65.4m, Band2 110.8..119.2m, Crown 187.2m
      SW lobe (4):    Band1 52.0..66.4m, Band2 113.0..121.4m, Crown 190.0m
      NE lobe (1):    Band1 50.0..63.8m, Band2 108.5..116.8m, Crown 179.0m (East green roof parapet)
      SE lobe (0):    Band1 51.6..65.6m, Band2 111.2..119.6m, Crown 179.8m (East green roof parapet)
    """
    uu = u % 1.0
    # Smoothly interpolate across creases (half-width 0.018 in u)
    specs = [
        (51.6, 65.6, 111.2, 119.6, 179.8),  # 0: SE
        (50.0, 63.8, 108.5, 116.8, 179.0),  # 1: NE
        (50.0, 63.8, 108.5, 116.8, 181.2),  # 2: NW
        (51.4, 65.4, 110.8, 119.2, 187.2),  # 3: Mid-W
        (52.0, 66.4, 113.0, 121.4, 190.0),  # 4: SW
    ]
    lobe = min(4, int(uu * 5.0))
    t = uu * 5.0 - lobe
    # Blend smoothly across creases (t < 0.12 or t > 0.88) for molten-silver Bauhinia stepping
    s_cur = specs[lobe]
    if t < 0.12:
        s_prev = specs[(lobe - 1) % 5]
        w = smoothstep(0.0, 0.12, t) * 0.5 + 0.5
        return tuple(s_prev[k] * (1.0 - w) + s_cur[k] * w for k in range(5))
    elif t > 0.88:
        s_next = specs[(lobe + 1) % 5]
        w = smoothstep(0.88, 1.0, t) * 0.5
        return tuple(s_cur[k] * (1.0 - w) + s_next[k] * w for k in range(5))
    return s_cur


def east_spine_weight(u):
    """Weight in [0, 1] identifying the sleek flatter East service core spine (facing Bank of America Tower).
    Active along u in [0.11, 0.29] (x < -16.5, z in [-14, +14])."""
    uu = u % 1.0
    return smoothstep(0.10, 0.145, uu) * (1.0 - smoothstep(0.255, 0.30, uu))


def tier_surface_xy(tier, u, y, outset=0.0):
    """Return 3D horizontal position (x, z) for tier in {1, 2, 3} at perimeter u and elevation y (metres).
    Captures:
      - Tier 1 (y = 8.8..band1_top): bulbous inward-tucking glass belly at base (y=8.8..18m),
        full lower Bauhinia lobes (y=18..48m), sweeping inward shoulder over tall lancet arcade (Band 1).
        NW, Mid-W, NE, SE lobes flare outward in Tier 1 creating the iconic stepped terrace shoulder;
        SW lobe transitions sleekly with a gentler setback matching 06.jpg & 11.jpg.
      - Tier 2 (y = band1_top-1.0..band2_top): layered inward setback at base, graceful outward
        organic belly swell mid-tier, curving inward through the 22/F almond-oval Sky Garden arcade (Band 2).
      - Tier 3 (y = band2_top-1.2..crown_top): pinched Bauhinia waist emerging from Band 2 with
        sculpted crease deepening, billowing upper glass bud, curving smoothly into the staggered
        Cloud 39 dome peaks (West) and green-roof parapet (East).
    """
    bx, bz, lobe, t = base_plan_xy(u)
    nx, nz = base_plan_normal(u)
    b1_bot, b1_top, b2_bot, b2_top, crown_top = lobe_stagger_levels(u)
    esw = east_spine_weight(u)

    # Smooth valley proximity: 0 at creases (t=0,1), 1 on lobe belly
    belly = math.sin(math.pi * t)
    crease = (1.0 - belly) ** 2.2
    # Deepen creases slightly on the 3 West lobes & N/S creases (less on flat East spine)
    crease_eff = crease * (1.0 - 0.72 * esw)

    # SW lobe (lobe 4, excluding its SE transition) has a sleeker Tier 1 profile (06.jpg, 11.jpg!)
    sw_flush = 0.0
    if lobe == 4:
        sw_flush = smoothstep(0.02, 0.16, t) * (1.0 - smoothstep(0.74, 0.96, t))

    if tier == 1:
        # Base belly tuck (y = 8.8 .. 18.5 m): dramatic upward bowl curve above North/West podium (04.jpg!)
        if y < 18.5:
            bt = clamp((y - 8.8) / (18.5 - 8.8), 0.0, 1.0)
            # Circular-elliptical bowl tuck inward by up to 4.2m at y=8.8m (less on East service core)
            belly_in = (1.0 - math.sqrt(max(0.0, 1.0 - (1.0 - bt) ** 2))) * (4.1 * (1.0 - 0.72 * esw))
        else:
            belly_in = 0.0

        # Mid-body slight outward pillowing (y = 18.5 .. b1_bot)
        mid_f = clamp((y - 18.5) / max(1.0, b1_bot - 18.5), 0.0, 1.0)
        swell = 0.55 * math.sin(math.pi * mid_f) * (1.0 - 0.65 * esw)

        # Tall lancet arcade shoulder curve inward (y = b1_bot .. b1_top): dramatic flower-bud closing!
        if y > b1_bot:
            st = clamp((y - b1_bot) / max(1.0, b1_top - b1_bot), 0.0, 1.0)
            shoulder_in = (st ** 1.85) * (2.65 * (1.0 - 0.55 * esw) * (1.0 - 0.45 * sw_flush))
        else:
            shoulder_in = 0.0

        # SW flush lobe is tucked slightly closer to Tier 2's plane so it reads as continuous (06.jpg, 11.jpg)
        base_off = (0.45 - 1.05 * sw_flush) * (1.0 - 0.55 * esw)
        radial_shift = base_off + swell - belly_in - shoulder_in - 0.38 * crease_eff

    elif tier == 2:
        # Layered petal setback from Tier 1 (~1.55m inward on NW/MidW/NE, ~0.65m on SW, ~0.45m on East core)
        setback = (1.55 - 0.85 * sw_flush) * (1.0 - 0.68 * esw)
        ft = clamp((y - b1_top) / max(1.0, b2_top - b1_top), 0.0, 1.0)
        # Organic billowing swell: pinched at base (ft=0), fullest around ft=0.66, curves inward over Band 2!
        if y <= b2_bot:
            mt = clamp((y - b1_top) / max(1.0, b2_bot - b1_top), 0.0, 1.0)
            swell = -0.45 * (1.0 - mt) ** 1.7 + 1.05 * math.sin(math.pi * (mt ** 0.85))
            shoulder_in = 0.0
        else:
            st = clamp((y - b2_bot) / max(1.0, b2_top - b2_bot), 0.0, 1.0)
            swell = 0.22 * (1.0 - st)
            shoulder_in = (st ** 1.75) * (1.55 * (1.0 - 0.58 * esw))
        waist_pinch = (0.45 + 0.65 * (1.0 - ft) ** 2.0) * crease_eff
        radial_shift = -setback + swell * (1.0 - 0.62 * esw) - shoulder_in - waist_pinch

    else:  # tier == 3
        # Iconic muscular Bauhinia bud emerging from pinched 22/F Sky Garden waist (06.jpg, 11.jpg, 22.jpg!)
        setback = (2.55 - 0.35 * sw_flush) * (1.0 - 0.65 * esw)
        ft = clamp((y - b2_top) / max(1.0, crown_top - b2_top), 0.0, 1.0)
        waist_in = 0.92 * ((1.0 - smoothstep(0.0, 0.38, ft)) ** 1.45) * (1.0 - 0.62 * esw)
        belly_out = 1.38 * math.sin(math.pi * smoothstep(0.06, 0.94, ft)) * (1.0 - 0.62 * esw)
        # Smooth rounded Cloud 39 dome shoulder curvature over the top 8.8 m of each lobe
        dome_start = crown_top - 8.8
        if y > dome_start:
            dt = clamp((y - dome_start) / 8.8, 0.0, 1.0)
            dome_in = (1.0 - math.sqrt(max(0.0, 1.0 - dt * dt))) * (2.65 * (1.0 - 0.55 * esw))
        else:
            dome_in = 0.0
        # Iconic diagonal V-taper crease pinch rising out of Band 2 (11.jpg!)
        crease_pinch = (0.55 + 1.18 * ((1.0 - smoothstep(0.0, 0.56, ft)) ** 1.6)) * crease_eff
        radial_shift = -setback - waist_in + belly_out - dome_in - crease_pinch

    eff = radial_shift + outset
    return bx + nx * eff, bz + nz * eff


def tier_surface_normal(tier, u, y):
    du = 0.0012
    x0, z0 = tier_surface_xy(tier, u - du, y, 0.0)
    x1, z1 = tier_surface_xy(tier, u + du, y, 0.0)
    tx, tz = x1 - x0, z1 - z0
    ln = math.hypot(tx, tz) or 1.0
    return -tz / ln, tx / ln


def cloud39_dome_y(x, z):
    """Height of the Cloud 39 sculpted triple-lobed curved glass skylight dome on the West half (x >= -1.2).
    Calibrated 1:1 to aerial_z19.png, 06.jpg, 11.jpg, 22.jpg:
      - NW lobe (z > +8.2): dome crest ~181.2 m
      - Mid-W lobe (-8.0 <= z <= +8.2): dome crest ~187.2 m
      - SW lobe (z < -8.0): dome crest ~190.0 m
    """
    # Smoothly compute base peak height along Z matching the 3 West lobes
    w_nw = smoothstep(6.2, 10.0, z)
    w_sw = smoothstep(-6.2, -10.0, z)
    h_peak = 187.2 * (1.0 - w_nw - w_sw) + 181.2 * w_nw + 190.0 * w_sw
    # Gentle barrel-arch camber across X (peaks around x = +6.5, curves smoothly down toward x = +15.0 & x = -1.5)
    dx = (x - 6.8) / 9.2
    arch_drop = 3.2 * (dx * dx)
    # Slight longitudinal lobe cushion drop near extreme north/south rims
    dz = max(0.0, abs(z) - 14.5) / 5.5
    end_drop = 2.4 * (dz * dz)
    # Shallow creases along z = +8.2 and z = -8.0 between the 3 barrel lobes
    c1 = math.exp(-((z - 8.2) / 1.4) ** 2) * 0.95
    c2 = math.exp(-((z + 8.0) / 1.4) ** 2) * 0.95
    return h_peak - arch_drop - end_drop - c1 - c2
