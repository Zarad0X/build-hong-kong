"""Shared parametric geometry math for PolyU Jockey Club Innovation Tower (polyu-jcit).
1:1 mathematical mirror of the spline & cantilever equations in src/landmarks/polyu-jcit/polyu-jcit.js.
Coordinates are Three.js local metres (X=ENE +70.43 deg, Y=Up, Z=SSE +160.43 deg),
origin at OSM way/232267287 centre [114.1793851, 22.305266], heading -19.57 deg.
Round 2 overhaul:
- Unified sweeping double-lobe loft: South lobe tapers noticeably inward as it rises on SW (08.jpg, 10.jpg)
  while its lower-mid storeys sweep continuously eastward into the sharp ~40-deg cantilevered East prow
  merging smoothly into the taller North tower (16.jpg, 02.jpg-04.jpg).
- Dramatic Zaha Hadid wave-varying louvers (0.18m razor-thin fin <-> 1.42m deep vertical spandrel) with
  crisp diagonal phase shifts across floors (09.jpg, 07.jpg, 06.jpg, 08.jpg, 11.jpg, 16.jpg).
- Tight 6-band North crown with smooth S-curve West roof shoulder (09.jpg, 07.jpg).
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
# Dramatic ~40.4 deg outward-cantilevering concrete keel (x=33.5 -> 45.4 over y=0..14m)
# continuing seamlessly into 15-storey soaring East prow (x=60.0 at y=76m).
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
    """Nonlinear cantilever curve from y=0 (0.0) to y=76.0 (1.0):
    Dramatic ~40-deg outward concrete ship's keel (y=0..14.0m), boat-hull flare (14..18.5m),
    and steady progressive forward lean across storeys 1..15 to y=76.0m (16.jpg, 09.jpg).
    """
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
    """Smooth continuous S-curve North roofline (09.jpg, 07.jpg):
    Peaks ~76.2m at East prow (x=+60), glides smoothly across x=+12 (74.6m) with ZERO sharp kink,
    and descends in a generous S-curve shoulder down to ~55.0m at West tip (x=-33.5).
    """
    if x >= 12.0:
        e_t = clamp((x - 12.0) / 48.0, 0.0, 1.0)
        return 74.6 + 1.6 * e_t - 0.09 * max(0.0, z + 20.0)
    w_t = clamp((12.0 - x) / 45.5, 0.0, 1.0)
    # Smooth S-curve shoulder (derivative 0 at x=12, gentle glide into West curve!)
    s = w_t * w_t * (3.0 - 2.0 * w_t)
    drop = 19.6 * (0.18 * w_t + 0.82 * s)
    z_camber = -0.08 * clamp((z + 18.0) / 18.0, 0.0, 1.0) * 4.8
    return 74.6 - drop + z_camber


# =============================================================================
# 2. UNIFIED SWEEPING SOUTH LOBE ("LOW BLOCK", tapering INWARD on SW as it rises,
#    while sweeping CONTINUOUSLY eastward into the 40-deg cantilevered East prow!)
# Eliminates the vertical split between South drum and North tower (16.jpg, 02-04.jpg, 08.jpg, 10.jpg)!
# =============================================================================
SOUTH_CTRL_BASE = [
    (38.0, -16.2),   # East prow merge root (sweeps into North keel/hull!)
    (22.0, -10.5),
    (0.0, -2.5),
    (-22.5, 4.0),
    (-35.5, 8.8),
    (-42.2, 16.5),   # Wide lower SW rounded nose
    (-34.2, 24.5),
    (-18.5, 27.6),   # Wide lower South belly
    (-4.0, 23.2),
    (11.0, 11.8),
    (25.2, -1.8),    # Continuous SE sweep toward East prow
]

SOUTH_CTRL_TOP = [
    (51.2, -20.2),   # Sweeps forward along unified 40-deg East prow, merging right into North tower!
    (32.0, -13.2),
    (6.0, -4.2),
    (-19.0, 3.2),
    (-30.0, 7.6),
    (-34.2, 13.0),   # 8m inward terraced setback on SW nose (08.jpg, 10.jpg!)
    (-26.8, 18.8),   # Dramatic inward setback on SW belly
    (-12.5, 19.8),   # 7.8m inward setback on South facade
    (0.5, 15.6),
    (16.0, 4.6),     # Graceful SE sweep climbing directly into East prow
    (34.5, -8.8),
]


def south_cantilever_t(y):
    """Smooth progressive morph from wide grounded base (y=0..12) to terraced-back SW / forward-swept East top (y=48)."""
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
    """Aerodynamic sleek low-profile roof line of the South Lobe (16.jpg, 08.jpg, 12.jpg):
    Rises smoothly from far-West nose (~37.5m) up across the mid-terrace (~48.2m) and climbs
    eastward to merge seamlessly into the North tower flanks (~51.8m) — zero bulbous dome!
    """
    w_t = clamp((4.0 - x) / 40.0, 0.0, 1.0)
    e_t = clamp((x - 4.0) / 48.0, 0.0, 1.0)
    west_drop = 12.8 * (0.18 * w_t + 0.82 * (w_t ** 1.55))
    east_climb = 4.2 * (e_t ** 1.15)
    z_spine = 5.5 - 0.44 * (x + 4.0)
    dz = z - z_spine
    camber = 0.014 * (dz * dz) + 0.09 * max(0.0, dz)
    return 49.0 - west_drop + east_climb - camber


# =============================================================================
# 3. DRAMATIC ZAHA HADID WAVE-VARYING WHITE ALUMINUM LOUVER MODULATION
# Swells cleanly from razor-thin 0.18m horizontal knife-edge blade through a fluid S-curve
# into a bold 1.42m vertical aluminum spandrel fascia, phase-shifted diagonally across floors!
# Calibrated directly against 09.jpg, 07.jpg, 06.jpg, 08.jpg, 11.jpg, 16.jpg!
# =============================================================================
def louver_modulation(lobe, u, level_idx):
    if lobe == "north":
        if level_idx >= 11:
            # 6 tight sleek white horizontal crown bands (09.jpg, 07.jpg!)
            thick = 0.68 - 0.14 * smoothstep(0.30, 0.60, u)
            proj = 0.96 - 0.16 * smoothstep(0.30, 0.60, u)
            prow_b = max(1.0 - smoothstep(0.0, 0.08, u), smoothstep(0.92, 1.0, u))
            return thick, proj + 0.24 * prow_b

        # North facade signature diagonal wave (09.jpg, 07.jpg!):
        # Sweeping diagonal ridge running from upper-East (u ~ 0.14 at lvl 10) down-right to lower-West (u ~ 0.36 at lvl 0).
        # East of ridge: thick bold vertical spandrel (1.38m); center-west: razor-thin blade (0.18m)
        # swelling again in an undulating wave on far-West nose (u ~ 0.46..0.58) and East prow!
        u_diag_n = 0.36 - 0.021 * level_idx
        if u < 0.62:
            east_thick = 1.0 - smoothstep(u_diag_n - 0.030, u_diag_n + 0.030, u)
            # Secondary West-shoulder undulating thick wave (visible on right half of 09.jpg!)
            u_west_wave = 0.46 - 0.012 * level_idx
            west_swell = smoothstep(u_west_wave - 0.032, u_west_wave + 0.028, u) * (1.0 - smoothstep(0.57, 0.63, u))
            # Subtle alternating rhythm so adjacent floors interlock cleanly like 09.jpg
            west_amp = 0.78 if (level_idx % 2 == 0) else 0.48
            m = clamp(max(east_thick, west_swell * west_amp), 0.0, 1.0)
        else:
            # South/SE flank of North tower above South roof (02.jpg, 16.jpg!): sweeping diagonal bands toward East prow
            u_diag_s = 0.78 + 0.016 * (level_idx % 6)
            m = smoothstep(u_diag_s - 0.032, u_diag_s + 0.032, u)

        prow_boost = max(1.0 - smoothstep(0.0, 0.075, u), smoothstep(0.925, 1.0, u))
        m = clamp(max(m, prow_boost * 0.96), 0.0, 1.0)
        fascia_h = 0.18 + 1.24 * m          # 0.18m razor-thin fin -> 1.42m bold vertical spandrel!
        out_proj = 0.56 + 0.54 * m + 0.32 * prow_boost  # 0.56..1.10m facade, up to 1.42m at razor prow!
        return fascia_h, out_proj
    else:
        # South Lobe (levels 0..9): bold twin sweeping diagonal S-curve waves (06.jpg, 08.jpg, 10.jpg, 11.jpg, 16.jpg!)
        if u < 0.30:
            # Inner north cleft side tucked cleanly inside atrium
            return 0.22, 0.24
        # Wave 1 sweeps diagonally across West nose -> SW belly; Wave 2 sweeps diagonally across South -> SE -> East prow!
        w1 = 0.48 + 0.019 * level_idx
        w2 = 0.72 + 0.017 * level_idx
        # Thick band -> sharp S-drop -> thin blade -> sharp S-rise -> thick band -> thin -> East prow swell
        s1 = smoothstep(w1 - 0.028, w1 + 0.028, u)
        s2 = smoothstep(w1 + 0.085, w1 + 0.140, u)
        s3 = smoothstep(w2 - 0.028, w2 + 0.028, u)
        s4 = smoothstep(w2 + 0.090, w2 + 0.145, u)
        m = clamp((1.0 - s1) * 0.95 + (s1 - s2) * 0.05 + (s2 - s3) * 0.98 + (s3 - s4) * 0.08 + s4 * 0.92, 0.0, 1.0)
        # West cleft rounded nose dramatic S-curve undulation (11.jpg!)
        west_nose = smoothstep(0.35, 0.43, u) * (1.0 - smoothstep(0.49, 0.55, u))
        west_rhythm = 0.95 if (level_idx % 3 != 1) else 0.22
        m = clamp(max(m, west_nose * west_rhythm), 0.0, 1.0)
        # East prow merge swell (16.jpg!)
        east_merge = smoothstep(0.88, 0.96, u)
        m = clamp(max(m, east_merge * 0.88), 0.0, 1.0)

        fascia_h = 0.18 + 1.22 * m          # 0.18m razor-thin blade -> 1.40m deep white aluminum spandrel!
        out_proj = 0.54 + 0.56 * m + 0.28 * max(west_nose, east_merge)
        return fascia_h, out_proj


# =============================================================================
# 4. FLOOR ELEVATION SCHEDULES (Calibrated to 09.jpg, 07.jpg, 16.jpg!)
# =============================================================================
# North Lobe: 10 glazed storeys (y=18.0..58.5m, 4.05m floor-to-floor) + 6 TIGHT crown louvers (2.85m pitch -> 75.6m)!
NORTH_RIBBON_YS = [18.0 + i * 4.05 for i in range(11)] + [61.35, 64.20, 67.05, 69.90, 72.75, 75.60]
# South Lobe: 10 ribbons (y=12.0..48.0m, 9 glazed storeys)
SOUTH_RIBBON_YS = [12.0 + i * 4.00 for i in range(10)]


# =============================================================================
# 5. SUBSTANTIAL SCULPTURAL WHITE DIAMOND-GRID SOUTH WING (z = +18 .. +52.6)
# Seamless sculptural architectural volume (NOT a thin surfboard!), thick 1.75m cantilevered
# entrance canopy soffit over open South deck (05.jpg, 06.jpg, 08.jpg, 10.jpg).
# Columns: (xw, zw, xe, ze, y_top_ridge, y_eave_w, y_eave_e, y_soffit_bot)
# =============================================================================
SOUTH_WING_STATIONS = [
    (-29.5, 19.5,   4.0, 17.0, 16.2, 13.8, 13.2,  8.6),
    (-25.0, 26.0,   1.5, 24.0, 15.2, 12.6, 12.2,  8.3),
    (-17.8, 34.0,   2.8, 31.5, 13.4, 10.8, 10.6,  7.9),
    ( -8.5, 42.5,   5.2, 40.0, 11.4,  9.4,  9.3,  7.7),
    ( -0.5, 49.5,   7.5, 47.0,  9.8,  8.7,  8.7,  7.65),
    (  2.8, 52.8,   8.0, 50.0,  9.2,  8.5,  8.5,  7.65),
]


def south_wing_station(t):
    return catmull_rom_open(SOUTH_WING_STATIONS, t)


# =============================================================================
# 6. TRIMMED WEST SCULPTED PEDESTRIAN RAMP (cleanly within site lot — ZERO hanging cliff!)
# =============================================================================
WEST_RAMP_CENTER = [
    (-36.0,  -3.5, 0.0),
    (-39.2,   6.0, 1.4),
    (-39.5,  17.5, 2.7),
    (-33.0,  29.5, 3.8),
    (-19.5,  40.5, 4.45),
    ( -4.8,  48.2, 4.45),
]
