"""Shared parametric geometry math for PolyU Jockey Club Innovation Tower (polyu-jcit).
1:1 mathematical mirror of the spline & cantilever equations in src/landmarks/polyu-jcit/polyu-jcit.js.
Coordinates are Three.js local metres (X=ENE +70.43 deg, Y=Up, Z=SSE +160.43 deg),
origin at OSM way/232267287 centre [114.1793851, 22.305266], heading -19.57 deg.
Round 3 Zarad0X revision:
- Organic, non-repetitive Zaha Hadid louver profiles: explicit per-floor asymmetric S-kinks,
  varying band widths (0.16m knife fin <-> 1.52m bold spandrel), vertical y-shift undulations
  (±0.48m), staggered phase breaks, and physical bifurcating/merging webs (08.jpg, 09.jpg, 04.jpg, 11.jpg).
- Continuous broad white-paneled crown with deep narrow horizontal slits (no detached dark cap!).
- Flush West-end glass curtain-wall bridge bounds (u_n=0.632, u_s=0.315) so louvers wrap around
  corners and tuck cleanly into the glass with zero floating scraps (11.jpg).
- Expanded broad sweeping sculptural white South podium apron covering the exposed concrete
  under-wall with varying-length diagonal slits (08.jpg, 06.jpg, 10.jpg).
"""
import sys
sys.dont_write_bytecode = True
import math


def clamp(v, lo=0.0, hi=1.0):
    return lo if v < lo else hi if v > hi else v


def smoothstep(e0, e1, x):
    t = clamp((x - e0) / (e1 - e0), 0.0, 1.0)
    return t * t * (3.0 - 2.0 * t)


def catmull_rom_closed(pts, u):
    """Evaluate closed uniform Catmull-Rom spline at u in [0, 1)."""
    n = len(pts)
    u = u % 1.0
    s = u * n
    i = int(math.floor(s)) % n
    f = s - math.floor(s)
    f2 = f * f
    f3 = f2 * f
    p0 = pts[(i - 1) % n]
    p1 = pts[i]
    p2 = pts[(i + 1) % n]
    p3 = pts[(i + 2) % n]
    x = 0.5 * (
        2.0 * p1[0]
        + (-p0[0] + p2[0]) * f
        + (2.0 * p0[0] - 5.0 * p1[0] + 4.0 * p2[0] - p3[0]) * f2
        + (-p0[0] + 3.0 * p1[0] - 3.0 * p2[0] + p3[0]) * f3
    )
    z = 0.5 * (
        2.0 * p1[1]
        + (-p0[1] + p2[1]) * f
        + (2.0 * p0[1] - 5.0 * p1[1] + 4.0 * p2[1] - p3[1]) * f2
        + (-p0[1] + 3.0 * p1[1] - 3.0 * p2[1] + p3[1]) * f3
    )
    return x, z


def catmull_rom_open(pts, t):
    """Evaluate open Catmull-Rom spline of N-D points at t in [0, 1]."""
    n = len(pts)
    if n == 1:
        return list(pts[0])
    u = clamp(t, 0.0, 1.0) * (n - 1)
    i = min(int(math.floor(u)), n - 2)
    f = u - i
    f2 = f * f
    f3 = f2 * f
    p0 = pts[max(0, i - 1)]
    p1 = pts[i]
    p2 = pts[i + 1]
    p3 = pts[min(n - 1, i + 2)]
    out = []
    for k in range(len(p1)):
        v = 0.5 * (
            2.0 * p1[k]
            + (-p0[k] + p2[k]) * f
            + (2.0 * p0[k] - 5.0 * p1[k] + 4.0 * p2[k] - p3[k]) * f2
            + (-p0[k] + 3.0 * p1[k] - 3.0 * p2[k] + p3[k]) * f3
        )
        out.append(v)
    return out


# =============================================================================
# 1. NORTH LOBE ("HIGH BLOCK", 76.2m peak at ENE prow, smooth S-curve shoulder to ~55m at WSW)
# =============================================================================
NORTH_CTRL_TOP = [
    (60.0, -22.5),
    (54.2, -26.5),
    (34.5, -26.8),
    (12.0, -26.8),
    (-4.5, -26.2),
    (-17.5, -18.5),
    (-29.5, -10.2),
    (-33.5, -2.5),
    (-30.0, 2.0),
    (-12.0, -1.2),
    (9.0, -5.5),
    (28.0, -10.8),
    (46.0, -16.8),
]

NORTH_CTRL_BASE = [
    (33.5, -19.0),
    (31.2, -23.4),
    (20.5, -24.6),
    (7.5, -24.8),
    (-4.5, -24.4),
    (-16.2, -17.0),
    (-26.5, -9.2),
    (-29.5, -2.5),
    (-26.8, 1.6),
    (-11.0, -1.6),
    (6.5, -5.6),
    (19.5, -10.0),
    (28.0, -14.8),
]


def north_cantilever_t(y):
    if y <= 0.0:
        return 0.0
    if y <= 14.0:
        u = y / 14.0
        return 0.45 * (u ** 1.06)
    if y <= 18.5:
        u = (y - 14.0) / 4.5
        return 0.45 + 0.13 * u
    u = clamp((y - 18.5) / 57.5, 0.0, 1.0)
    return 0.58 + 0.42 * (u ** 0.94)


def north_lobe_xy(u, y, outset=0.0):
    t = north_cantilever_t(y)
    xb, zb = catmull_rom_closed(NORTH_CTRL_BASE, u)
    xt, zt = catmull_rom_closed(NORTH_CTRL_TOP, u)
    x = xb + (xt - xb) * t
    z = zb + (zt - zb) * t
    if outset != 0.0:
        nx, nz = north_lobe_normal(u, y)
        x += nx * outset
        z += nz * outset
    return x, z


def north_lobe_normal(u, y):
    du = 0.002
    x0, z0 = north_lobe_xy(u - du, y, 0.0)
    x1, z1 = north_lobe_xy(u + du, y, 0.0)
    tx, tz = x1 - x0, z1 - z0
    ln = math.hypot(tx, tz) or 1.0
    return -tz / ln, tx / ln


def north_roof_y(x, z):
    if x >= 12.0:
        e_t = clamp((x - 12.0) / 48.0, 0.0, 1.0)
        return 74.6 + 1.6 * e_t - 0.09 * max(0.0, z + 20.0)
    w_t = clamp((12.0 - x) / 45.5, 0.0, 1.0)
    s = w_t * w_t * (3.0 - 2.0 * w_t)
    drop = 19.6 * (0.18 * w_t + 0.82 * s)
    z_camber = -0.08 * clamp((z + 18.0) / 18.0, 0.0, 1.0) * 4.8
    return 74.6 - drop + z_camber


# =============================================================================
# 2. UNIFIED SWEEPING SOUTH LOBE ("LOW BLOCK", tapering INWARD on SW as it rises,
#    sweeping continuously eastward into the 40-deg cantilevered East prow)
# =============================================================================
SOUTH_CTRL_BASE = [
    (38.0, -16.2),
    (22.0, -10.5),
    (0.0, -2.5),
    (-22.5, 4.0),
    (-35.5, 8.8),
    (-42.2, 16.5),
    (-34.2, 24.5),
    (-18.5, 27.6),
    (-4.0, 23.2),
    (11.0, 11.8),
    (25.2, -1.8),
]

SOUTH_CTRL_TOP = [
    (51.2, -20.2),
    (32.0, -13.2),
    (6.0, -4.2),
    (-19.0, 3.2),
    (-30.0, 7.6),
    (-34.2, 13.0),
    (-26.8, 18.8),
    (-12.5, 19.8),
    (0.5, 15.6),
    (16.0, 4.6),
    (34.5, -8.8),
]


def south_cantilever_t(y):
    if y <= 0.0:
        return 0.0
    if y <= 12.0:
        return 0.14 * (y / 12.0)
    u = clamp((y - 12.0) / 36.0, 0.0, 1.0)
    return 0.14 + 0.86 * (u ** 0.96)


def south_lobe_xy(u, y, outset=0.0):
    t = south_cantilever_t(y)
    xb, zb = catmull_rom_closed(SOUTH_CTRL_BASE, u)
    xt, zt = catmull_rom_closed(SOUTH_CTRL_TOP, u)
    x = xb + (xt - xb) * t
    z = zb + (zt - zb) * t
    if outset != 0.0:
        nx, nz = south_lobe_normal(u, y)
        x += nx * outset
        z += nz * outset
    return x, z


def south_lobe_normal(u, y):
    du = 0.002
    x0, z0 = south_lobe_xy(u - du, y, 0.0)
    x1, z1 = south_lobe_xy(u + du, y, 0.0)
    tx, tz = x1 - x0, z1 - z0
    ln = math.hypot(tx, tz) or 1.0
    return -tz / ln, tx / ln


def south_roof_y(x, z):
    w_t = clamp((4.0 - x) / 40.0, 0.0, 1.0)
    e_t = clamp((x - 4.0) / 48.0, 0.0, 1.0)
    west_drop = 12.8 * (0.18 * w_t + 0.82 * (w_t ** 1.55))
    east_climb = 4.2 * (e_t ** 1.15)
    z_spine = 5.5 - 0.44 * (x + 4.0)
    dz = z - z_spine
    camber = 0.014 * (dz * dz) + 0.09 * max(0.0, dz)
    return 49.0 - west_drop + east_climb - camber


# =============================================================================
# 3. ORGANIC ZAHA HADID LOUVER MODULATION: VARYING WIDTHS, SHARP S-KINKS,
#    STAGGERS, VERTICAL UNDULATIONS (y_shift) & BROAD WHITE CROWN PANELS!
# Calibrated directly against 08.jpg (2018-10), 09.jpg (2018-09), 04.jpg (2019-06),
# 11.jpg (2016-11), 06.jpg (2019-05), and 16.jpg (2013-08)!
# Returns (fascia_h, out_proj, y_shift).
# =============================================================================
def _eval_kinks(u, start_m, start_dy, kinks):
    """Evaluate piecewise crisp S-kink step transitions along u.
    Each kink is (u_center, half_width, next_m, next_dy).
    """
    m = start_m
    dy = start_dy
    for (uc, hw, nm, ndy) in kinks:
        s = smoothstep(uc - hw, uc + hw, u)
        m = m + (nm - m) * s
        dy = dy + (ndy - dy) * s
    return m, dy


# Explicit per-floor asymmetric North-face kink tables (09.jpg: diagonal East-to-West slash,
# varied wide/narrow ribbons, smooth long-wave S-transitions & staggered West swells — ZERO stacked saucers & ZERO sharp Z-bars!)
NORTH_FLOOR_PROFILES = [
    # lvl 0 (y=18.0): broad East hull transition -> smooth S-drop to slim mid -> gentle West swell
    (0.92,  0.04, [(0.34, 0.026, 0.14, -0.18), (0.47, 0.028, 0.46,  0.10), (0.56, 0.026, 0.84, -0.14)]),
    # lvl 1 (y=22.05): bold East -> smooth UP S-wave -> long thin run -> West wrap
    (0.86, -0.04, [(0.24, 0.026, 0.10,  0.26), (0.43, 0.028, 0.72, -0.14), (0.53, 0.026, 0.28,  0.28), (0.59, 0.024, 0.88, -0.08)]),
    # lvl 2 (y=26.10): bold East -> smooth drop -> thick West shelf (09.jpg lower-right!)
    (0.96,  0.08, [(0.29, 0.026, 0.14, -0.24), (0.39, 0.028, 0.86,  0.14), (0.52, 0.026, 0.22, -0.24), (0.58, 0.024, 0.82,  0.18)]),
    # lvl 3 (y=30.15): medium East -> thin center -> smooth wide rise on West
    (0.58, -0.04, [(0.21, 0.026, 0.08, -0.14), (0.41, 0.030, 0.92,  0.34), (0.51, 0.028, 0.76,  0.14), (0.59, 0.024, 0.30, -0.26)]),
    # lvl 4 (y=34.20): thick East -> smooth step down -> dips gently toward lvl 3 on West
    (0.98,  0.10, [(0.23, 0.026, 0.10, -0.22), (0.37, 0.030, 0.84, -0.32), (0.49, 0.028, 0.22,  0.24), (0.56, 0.026, 0.92, -0.14)]),
    # lvl 5 (y=38.25): medium-broad East -> long thin blade across center -> West swell
    (0.76, -0.04, [(0.19, 0.026, 0.06,  0.18), (0.45, 0.028, 0.68,  0.22), (0.54, 0.026, 0.90, -0.20)]),
    # lvl 6 (y=42.30): long dramatic thick East band -> smooth S-drop -> bold thick West ribbon
    (0.95,  0.06, [(0.27, 0.026, 0.08, -0.20), (0.34, 0.030, 0.96,  0.32), (0.47, 0.028, 0.34, -0.14), (0.55, 0.026, 0.84,  0.22)]),
    # lvl 7 (y=46.35): slim East-mid -> dips gently toward lvl 6 -> bold thick West sweep
    (0.46,  0.02, [(0.14, 0.026, 0.08,  0.14), (0.33, 0.030, 0.88, -0.32), (0.45, 0.028, 0.80,  0.18), (0.55, 0.024, 0.24, -0.22)]),
    # lvl 8 (y=50.40): bold East -> smooth diagonal S-kink -> thin mid -> swells thick at West shoulder
    (0.98,  0.10, [(0.19, 0.026, 0.10, -0.20), (0.38, 0.030, 0.92,  0.22), (0.52, 0.028, 0.64, -0.14)]),
    # lvl 9 (y=54.45): thick East -> smooth dip -> sweeps wide & high into West white crown sheet
    (0.92, -0.04, [(0.16, 0.026, 0.12, -0.16), (0.31, 0.030, 0.96,  0.30), (0.46, 0.030, 0.90,  0.14)]),
    # lvl 10 (y=58.50): upper glass transition — thick sweeping white belt merging upward into crown
    (0.88,  0.06, [(0.13, 0.026, 0.34, -0.10), (0.25, 0.030, 1.00,  0.30)]),
]

# Explicit per-floor asymmetric South/SE flank profiles for North Tower (u in 0.63..1.00, 04.jpg, 08.jpg top-right!)
NORTH_SOUTHFLANK_PROFILES = [
    (0.32,  0.00, [(0.74, 0.020, 0.88,  0.24), (0.85, 0.018, 0.20, -0.22), (0.93, 0.018, 0.96,  0.10)]),
    (0.24,  0.10, [(0.70, 0.018, 0.14, -0.24), (0.80, 0.018, 0.94,  0.32), (0.91, 0.016, 0.56, -0.08)]),
    (0.82, -0.12, [(0.76, 0.018, 0.18,  0.26), (0.88, 0.018, 0.92, -0.18)]),
    (0.18,  0.18, [(0.72, 0.018, 0.92,  0.36), (0.83, 0.018, 0.24, -0.28), (0.92, 0.016, 0.88,  0.12)]),
    (0.86, -0.16, [(0.74, 0.018, 0.80, -0.34), (0.84, 0.016, 0.12,  0.22), (0.91, 0.016, 0.96, -0.06)]),
    (0.28,  0.04, [(0.69, 0.018, 0.86,  0.26), (0.79, 0.016, 0.16, -0.22), (0.89, 0.018, 0.90,  0.18)]),
    (0.90,  0.12, [(0.75, 0.018, 0.22, -0.30), (0.83, 0.016, 0.96,  0.38), (0.93, 0.016, 0.72, -0.10)]),
    (0.22, -0.08, [(0.71, 0.018, 0.78, -0.34), (0.81, 0.016, 0.94,  0.24), (0.90, 0.016, 0.34, -0.16)]),
    (0.88,  0.16, [(0.73, 0.018, 0.26, -0.24), (0.80, 0.018, 0.98,  0.42), (0.91, 0.016, 0.92,  0.08)]),
    (0.94,  0.06, [(0.72, 0.020, 0.96, -0.32), (0.83, 0.018, 0.42,  0.22), (0.90, 0.016, 0.98,  0.10)]),
    (0.96,  0.14, [(0.74, 0.020, 0.98,  0.26), (0.86, 0.018, 0.86, -0.12)]),
]

# Explicit per-floor asymmetric South Lobe kink tables (u in 0.315..1.00: West cleft -> SW -> South -> SE -> East!)
# Directly matches 08.jpg (2018-10), 06.jpg (2019-05), 04.jpg (2019-06), 11.jpg (2016-11)!
# NO repeating identical saucers — each floor has distinct kinks, varying widths, vertical S-jogs & merge zones!
SOUTH_FLOOR_PROFILES = [
    # lvl 0 (y=12.0): thick West wrap -> merges into South wing -> crisp SE step
    (0.92,  0.12, [(0.44, 0.016, 0.20, -0.26), (0.56, 0.018, 0.94,  0.14), (0.76, 0.016, 0.22, -0.20), (0.87, 0.016, 0.90,  0.16)]),
    # lvl 1 (y=16.0): slim West kink -> rises sharply to merge with lvl 2 at center-SW -> long thick SE!
    (0.24, -0.22, [(0.41, 0.015, 0.92,  0.34), (0.53, 0.016, 0.96,  0.48), (0.64, 0.016, 0.14, -0.24), (0.78, 0.016, 0.92,  0.22), (0.89, 0.016, 0.30, -0.18)]),
    # lvl 2 (y=20.0): bold West wrap -> dips down to pinch/merge with lvl 1 -> thin mid -> broad East!
    (0.96,  0.24, [(0.46, 0.016, 0.32, -0.14), (0.54, 0.016, 0.94, -0.44), (0.67, 0.016, 0.10,  0.26), (0.75, 0.016, 0.88, -0.18), (0.86, 0.016, 0.96,  0.22)]),
    # lvl 3 (y=24.0): bold sweeping West-to-SW band -> crisp mid-South kink -> rises toward lvl 4 on SE!
    (0.88, -0.10, [(0.43, 0.016, 0.14,  0.28), (0.51, 0.016, 0.98, -0.16), (0.66, 0.016, 0.36,  0.32), (0.74, 0.016, 0.94,  0.46), (0.86, 0.016, 0.18, -0.22), (0.93, 0.015, 0.90,  0.12)]),
    # lvl 4 (y=28.0): slim West -> thick center-left -> drops sharply to merge with lvl 3 on SE!
    (0.18,  0.26, [(0.39, 0.015, 0.86, -0.24), (0.49, 0.016, 0.12,  0.22), (0.60, 0.016, 0.92,  0.10), (0.73, 0.016, 0.96, -0.42), (0.84, 0.016, 0.24,  0.28), (0.91, 0.015, 0.88, -0.10)]),
    # lvl 5 (y=32.0): dramatic West S-wave -> long bold ribbon across SW/South -> rises sharply at SE!
    (0.94, -0.18, [(0.42, 0.016, 0.96,  0.32), (0.55, 0.016, 0.16, -0.28), (0.63, 0.016, 0.94,  0.44), (0.77, 0.016, 0.18, -0.20), (0.85, 0.016, 0.96,  0.28)]),
    # lvl 6 (y=36.0): slim West corner -> dips to pinch lvl 5 -> bold thick upper ribbon across SE!
    (0.28,  0.22, [(0.44, 0.016, 0.84, -0.22), (0.56, 0.016, 0.22,  0.24), (0.64, 0.016, 0.96, -0.42), (0.75, 0.016, 0.88,  0.26), (0.88, 0.016, 0.34, -0.18), (0.94, 0.015, 0.94,  0.18)]),
    # lvl 7 (y=40.0): upper transition into broad white South crown — thick sweeping ribbons + deep slits!
    (0.92,  0.16, [(0.48, 0.018, 0.34, -0.20), (0.58, 0.018, 1.00,  0.40), (0.72, 0.018, 0.86,  0.18), (0.83, 0.016, 0.28, -0.24), (0.90, 0.016, 0.98,  0.30)]),
    # lvl 8 (y=44.0): broad continuous white crown apron merging smoothly into South roof shell (08.jpg top-center!)
    (0.98,  0.22, [(0.52, 0.020, 1.04, -0.28), (0.68, 0.020, 1.06,  0.34), (0.84, 0.018, 0.96,  0.16)]),
    # lvl 9 (y=48.0): sculpted white crown rim seamlessly uniting with South roof shell (08.jpg top-center!)
    (1.06,  0.10, [(0.58, 0.022, 1.08,  0.18), (0.78, 0.022, 1.04, -0.06)]),
]


def louver_modulation(lobe, u, level_idx):
    """Return (fascia_h, out_proj, y_shift) with organic Zaha Hadid kinks, staggers & broad white crown!"""
    if lobe == "north":
        if level_idx >= 11:
            # BROAD CONTINUOUS WHITE-PANELED CROWN WITH DEEP NARROW SLITS (Fix #3 — 08.jpg, 09.jpg, 04.jpg!)
            # Replaces detached dark striped block with sweeping broad white aluminum bands (1.55..2.65m)
            # merging into solid white cladding on West/South crown ridge, leaving deep crisp recessed dark slits!
            c_idx = level_idx - 11  # 0..5 for y = 61.35, 64.20, 67.05, 69.90, 72.75, 75.60
            # Keep 2nd crown slot (between c_idx=3 y=69.90 and c_idx=4 y=72.75, u=0.07..0.28) cleanly open for crown sign!
            sign_zone = smoothstep(0.06, 0.10, u) * (1.0 - smoothstep(0.25, 0.30, u))
            # Broad continuous white aluminum crown shell across West/top-crest shoulder (u=0.28..0.68 — 08.jpg top-center, 09.jpg top-right!),
            # opening into crisp deep recessed dark horizontal slits (0.95–1.15m grooves) toward the East prow (u>0.72 and u<0.24 — 08.jpg top-right, 04.jpg, 16.jpg!)
            west_merge = smoothstep(0.27, 0.40, u) * (1.0 - smoothstep(0.64, 0.76, u))
            south_prow = smoothstep(0.70, 0.80, u) * (1.0 - smoothstep(0.95, 1.00, u))
            kink_u = 0.74 + (c_idx % 3 - 1) * 0.045
            kink_s = smoothstep(kink_u - 0.022, kink_u + 0.022, u)
            if c_idx == 5:
                # Top crown cap: broad sweeping white shell rim all around!
                thick = 1.85 + 0.55 * west_merge
                dy = 0.04
            elif c_idx == 4:
                thick = 1.48 + 1.05 * west_merge - 0.22 * south_prow * kink_s
                thick = thick * (1.0 - 0.36 * sign_zone) + 1.06 * (0.36 * sign_zone)
                dy = 0.24 * sign_zone + 0.14 * south_prow * (kink_s - 0.5)
            elif c_idx == 3:
                thick = 1.44 + 1.08 * west_merge - 0.20 * south_prow * (1.0 - kink_s)
                thick = thick * (1.0 - 0.46 * sign_zone) + 0.92 * (0.46 * sign_zone)
                dy = -0.26 * sign_zone - 0.16 * south_prow * (kink_s - 0.5)
            elif c_idx == 2:
                thick = 1.50 + 0.95 * west_merge - 0.24 * south_prow * kink_s
                dy = 0.18 * (kink_s - 0.5) * south_prow
            elif c_idx == 1:
                thick = 1.44 + 0.96 * west_merge - 0.22 * south_prow * (1.0 - kink_s)
                dy = -0.16 * (kink_s - 0.5) * south_prow
            else:
                thick = 1.50 + 0.90 * west_merge
                dy = 0.12 * west_merge

            prow_b = max(1.0 - smoothstep(0.0, 0.08, u), smoothstep(0.92, 1.0, u))
            proj = 0.98 + 0.18 * west_merge + 0.26 * prow_b
            return thick, proj, dy

        if u <= 0.635:
            st_m, st_dy, kinks = NORTH_FLOOR_PROFILES[level_idx]
            m, dy = _eval_kinks(u, st_m, st_dy, kinks)
        else:
            st_m, st_dy, kinks = NORTH_SOUTHFLANK_PROFILES[level_idx]
            m, dy = _eval_kinks(u, st_m, st_dy, kinks)

        prow_boost = max(1.0 - smoothstep(0.0, 0.065, u), smoothstep(0.935, 1.0, u))
        m = clamp(max(m, prow_boost * 0.94), 0.0, 1.05)
        dy = dy * (1.0 - 0.70 * prow_boost)
        fascia_h = 0.17 + 1.32 * m
        if level_idx == 10 and u > 0.24:
            # Seamlessly widens into broad white crown on West/South top of glazed zone (Fix #3!)
            fascia_h += 0.55 * smoothstep(0.24, 0.40, u)
        out_proj = 0.54 + 0.58 * clamp(m, 0.0, 1.0) + 0.30 * prow_boost
        return fascia_h, out_proj, dy
    else:
        st_m, st_dy, kinks = SOUTH_FLOOR_PROFILES[level_idx]
        m, dy = _eval_kinks(u, st_m, st_dy, kinks)
        east_merge = smoothstep(0.90, 0.98, u)
        m = clamp(max(m, east_merge * 0.88), 0.0, 1.12)
        dy = dy * (1.0 - 0.65 * east_merge)
        # Upper South levels (7, 8, 9) progressively broaden into continuous white roof apron (Fix #3!)
        crown_widen = 0.0
        if level_idx == 7:
            crown_widen = 0.28 * smoothstep(0.55, 0.80, u)
        elif level_idx == 8:
            crown_widen = 0.95 * smoothstep(0.45, 0.86, u)
        elif level_idx == 9:
            crown_widen = 1.15
        fascia_h = 0.17 + 1.32 * m + crown_widen
        west_b = smoothstep(0.32, 0.42, u) * (1.0 - smoothstep(0.49, 0.56, u))
        out_proj = 0.54 + 0.58 * clamp(m, 0.0, 1.0) + 0.26 * max(west_b, east_merge)
        return fascia_h, out_proj, dy


# =============================================================================
# 4. FLOOR ELEVATION SCHEDULES & UNIFIED SOUTH->NORTH EAST-PROW LOUVER BRIDGE
# =============================================================================
NORTH_RIBBON_YS = [18.0 + i * 4.05 for i in range(11)] + [61.35, 64.20, 67.05, 69.90, 72.75, 75.60]
SOUTH_RIBBON_YS = [12.0 + i * 4.00 for i in range(10)]


def south_east_join_u(n_idx):
    """Exact North u where South louver lvl_idx = n_idx + 1 meets North louver n_idx tangentially at the East prow."""
    return 0.939 + 0.0033 * n_idx


def south_ribbon_sample(lvl_idx, u):
    """Unified continuous South->East-prow ribbon sample (x, z, nx, nz, y, fh, pr).
    - West end (u=0.336..0.382): smooth wrap-and-tuck into West atrium glass curtain wall (11.jpg).
    - East end (lvl_idx 1..9): sweeps continuously across the ENTIRE SE glass facade with full projection
      and joins North louver n_idx = lvl_idx - 1 vertex-for-vertex at u_n = south_east_join_u(n_idx)
      (ZERO bare SE glass gap, ZERO blocky cut-off plank ends in 16.jpg, 03.jpg, 04.jpg, viewer.png!).
    - Bottom band (lvl_idx 0, y=12m): tucks smoothly into the white diamond prow keel at u=0.82..0.91.
    """
    fh, pr, dy = louver_modulation("south", u, lvl_idx)
    if u <= 0.382:
        tuck = 1.0 - smoothstep(0.336, 0.382, u)
        pr = pr * (1.0 - 0.84 * tuck)
    y = SOUTH_RIBBON_YS[lvl_idx] + dy
    if lvl_idx == 0:
        b0 = smoothstep(0.82, 0.91, u)
        x, z = south_lobe_xy(u, y, -0.75 * b0)
        nx, nz = south_lobe_normal(u, y)
        pr = pr * (1.0 - 0.85 * b0)
        return x, z, nx, nz, y, fh, pr

    n_idx = lvl_idx - 1
    u_n = south_east_join_u(n_idx)
    fh_n, pr_n, dy_n = louver_modulation("north", u_n, n_idx)
    y_n = NORTH_RIBBON_YS[n_idx] + dy_n
    by = smoothstep(0.72, 0.975, u)
    y = y * (1.0 - by) + y_n * by
    xs, zs = south_lobe_xy(u, y, 0.0)
    nxs, nzs = south_lobe_normal(u, y)
    bf = smoothstep(0.82, 0.975, u)
    fh = fh * (1.0 - bf) + fh_n * bf
    pr = pr * (1.0 - bf) + pr_n * bf
    # Smooth strictly-monotonic blend into North prow join (u=0.85..0.975 -> ZERO overshoot/foldback!)
    bg = smoothstep(0.85, 0.975, u)
    if bg > 0.0:
        xn, zn = north_lobe_xy(u_n, y_n, 0.0)
        nxn, nzn = north_lobe_normal(u_n, y_n)
        x = xs * (1.0 - bg) + xn * bg
        z = zs * (1.0 - bg) + zn * bg
        nx = nxs * (1.0 - bg) + nxn * bg
        nz = nzs * (1.0 - bg) + nzn * bg
        ln = math.hypot(nx, nz) or 1.0
        nx, nz = nx / ln, nz / ln
    else:
        x, z, nx, nz = xs, zs, nxs, nzs
    return x, z, nx, nz, y, fh, pr


# =============================================================================
# 5. BROAD SWEEPING SCULPTURAL WHITE DIAMOND-GRID SOUTH PODIUM APRON (Fix #5!)
# Expanded wider West (-38.2m -> +10.2m) & sweeping much lower over the SW concrete wall
# so white diamond-paneled massing dominates with varying-length diagonal slits (08.jpg, 06.jpg, 10.jpg),
# while keeping open South entrance canopy soffit cleanly at y=7.65m (05.jpg & Probe 1!)
# and vaulted escalator atrium cavity cleanly open inside (14.jpg untouched!).
# Columns: (xw, zw, xe, ze, y_top_ridge, y_eave_w, y_eave_e, y_soffit_bot)
# =============================================================================
SOUTH_WING_STATIONS = [
    (-38.2, 16.5,   3.2, 16.5, 17.6, 13.4, 13.4,  6.4),
    (-33.5, 24.5,   1.4, 23.6, 16.4, 11.5, 12.6,  7.4),
    (-24.8, 33.5,   2.8, 31.2, 14.4,  9.9, 11.5,  8.72),
    (-12.6, 42.8,   5.2, 39.8, 12.3,  9.8, 10.4,  8.72),
    ( -1.8, 49.4,   7.2, 46.8, 10.8,  9.75, 9.75, 8.72),
    (  2.6, 51.8,   7.8, 49.2, 10.2,  9.65, 9.65, 8.72),
]


def south_wing_station(t):
    return catmull_rom_open(SOUTH_WING_STATIONS, t)


# =============================================================================
# 6. TRIMMED WEST SCULPTED PEDESTRIAN RAMP (cleanly within site lot)
# =============================================================================
WEST_RAMP_CENTER = [
    (-36.0,  -3.5, 0.0),
    (-39.2,   6.0, 1.3),
    (-39.5,  17.5, 2.5),
    (-33.0,  29.5, 3.6),
    (-19.5,  40.5, 4.15),
    ( -4.8,  48.2, 4.45),
]
