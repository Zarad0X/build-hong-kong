"""Shared parametric geometry math for PolyU Jockey Club Innovation Tower (polyu-jcit).
1:1 mathematical mirror of the spline & cantilever equations in src/landmarks/polyu-jcit/polyu-jcit.js.
Coordinates are Three.js local metres (X=ENE +70.43 deg, Y=Up, Z=SSE +160.43 deg),
origin at OSM way/232267287 centre [114.1793851, 22.305266], heading -19.57 deg.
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
# 1. NORTH LOBE ("HIGH BLOCK", 76.0m peak at ENE prow, sweeping down to ~55m at WSW)
# Calibrated 1:1 to HK LandsD Z19 orthophoto & OSM way/232267287.
# =============================================================================
NORTH_CTRL_TOP = [
    (57.8, -22.5),
    (53.0, -26.4),
    (34.0, -26.8),
    (12.0, -26.8),
    (-3.0, -26.5),
    (-16.5, -18.5),
    (-29.5, -10.0),
    (-33.5, -2.5),
    (-30.5, 2.2),
    (-12.0, -1.5),
    (8.0, -5.8),
    (25.0, -10.5),
    (43.5, -16.6),
]

NORTH_CTRL_BASE = [
    (39.0, -19.5),
    (36.0, -23.6),
    (22.0, -24.5),
    (8.0, -24.8),
    (-4.0, -24.5),
    (-16.0, -17.0),
    (-26.5, -9.2),
    (-29.5, -2.5),
    (-27.2, 1.8),
    (-11.0, -1.8),
    (6.0, -5.8),
    (20.0, -10.2),
    (31.5, -15.0),
]


def north_cantilever_t(y):
    """Nonlinear cantilever curve from y=0 (0.0) to y=76.0 (1.0):
    Rapid concrete keel & boat-hull overhang from y=0..18.0m, followed by
    steady progressive forward lean across storeys 1..15 to y=76.0m.
    Calibrated against ref_01, ref_04, ref_24!
    """
    if y <= 0.0:
        return 0.0
    if y <= 13.5:
        u = y / 13.5
        return 0.36 * (u ** 1.15)
    if y <= 18.0:
        u = (y - 13.5) / 4.5
        return 0.36 + 0.19 * u
    u = clamp((y - 18.0) / 58.0, 0.0, 1.0)
    return 0.55 + 0.45 * (u ** 0.92)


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
    """Top roofline elevation of the North Lobe (76.0m at East prow,
    sweeping gracefully down across the West half from x=+10 down to x=-34 -> ~55.0m).
    """
    if x >= 10.0:
        e_t = clamp((x - 10.0) / 48.0, 0.0, 1.0)
        return 74.6 + 1.4 * e_t - 0.10 * max(0.0, z + 20.0)
    w_t = clamp((10.0 - x) / 44.0, 0.0, 1.0)
    drop = 19.8 * (0.26 * w_t + 0.74 * (w_t ** 1.85))
    z_camber = -0.10 * clamp((z + 18.0) / 18.0, 0.0, 1.0) * 5.8
    return 74.6 - drop + z_camber


# =============================================================================
# 2. SOUTH LOBE ("LOW BLOCK", ~52.0m sculpted white wave dome peak, swooping down to ~36m at West nose)
# =============================================================================
SOUTH_CTRL_TOP = [
    (30.5, -10.0),
    (16.0, -5.2),
    (-3.0, -0.5),
    (-26.5, 4.5),
    (-37.5, 8.8),
    (-42.8, 16.4),
    (-35.2, 24.0),
    (-19.5, 26.8),
    (-5.5, 23.0),
    (8.5, 12.8),
    (20.5, 2.0),
]

SOUTH_CTRL_BASE = [
    (25.5, -9.2),
    (13.0, -5.0),
    (-3.0, -0.8),
    (-24.0, 4.2),
    (-33.5, 8.6),
    (-37.8, 15.8),
    (-31.8, 22.4),
    (-18.0, 24.8),
    (-5.5, 21.4),
    (7.0, 12.2),
    (17.5, 1.5),
]


def south_cantilever_t(y):
    if y <= 0.0:
        return 0.0
    if y <= 12.0:
        return 0.42 * ((y / 12.0) ** 1.05)
    u = clamp((y - 12.0) / 36.0, 0.0, 1.0)
    return 0.42 + 0.58 * (u ** 0.85)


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
    """Sculpted domed white wave roof cowl of the South Lobe (calibrated to ref_02, ref_04, ref_19!):
    Peaks ~52.0m near (-6, +8), swoops dramatically down toward far-West nose (-42.8, +16.4 -> ~36.2m),
    curves gently down toward South belly (+27 -> ~44.5m), and terminates in a crisp East wing (~47.5m).
    """
    w_t = clamp((-6.0 - x) / 37.0, 0.0, 1.0)
    e_t = clamp((x + 6.0) / 37.5, 0.0, 1.0)
    west_drop = 15.8 * (0.20 * w_t + 0.80 * (w_t ** 1.65))
    east_drop = 4.6 * (e_t ** 1.35)
    z_spine = 6.8 - 0.42 * (x + 6.0)
    dz = z - z_spine
    dome_drop = 0.025 * (dz * dz) + 0.14 * max(0.0, dz)
    return 52.0 - west_drop - east_drop - dome_drop


# =============================================================================
# 3. ZAHA HADID MODULATED HORIZONTAL LOUVER WAVE FUNCTION (Calibrated to compare overlays!)
# Sleek, crisp vertical-faced ribbons (0.24..0.86m tall, 0.40..0.90m projection, 1.08m at prow tips)
# so wide, dark blue-grey reflective curtain glass shines clearly between every white ribbon!
# =============================================================================
def louver_modulation(lobe, u, level_idx):
    if lobe == "north":
        if level_idx >= 11:
            thick = 0.78 - 0.12 * smoothstep(0.32, 0.58, u)
            proj = 0.90 - 0.18 * smoothstep(0.32, 0.58, u)
            prow_b = max(1.0 - smoothstep(0.0, 0.08, u), smoothstep(0.92, 1.0, u))
            return thick, proj + 0.18 * prow_b
        # North facade diagonal wave (ref_01): thick on East (low u), transitioning cleanly down-right to West!
        u_diag_n = 0.44 - 0.026 * level_idx
        if u < 0.62:
            wave = 1.0 - smoothstep(u_diag_n - 0.042, u_diag_n + 0.042, u)
            west_wrap = 0.65 * smoothstep(0.47, 0.54, u) * (1.0 - smoothstep(0.58, 0.64, u))
            m = clamp(max(wave, west_wrap), 0.0, 1.0)
        else:
            u_diag_s = 0.75 + 0.015 * (level_idx % 5)
            m = smoothstep(u_diag_s - 0.045, u_diag_s + 0.045, u)
        prow_boost = max(1.0 - smoothstep(0.0, 0.08, u), smoothstep(0.92, 1.0, u))
        m = clamp(max(m, prow_boost * 0.95), 0.0, 1.0)
        fascia_h = 0.24 + 0.62 * m      # 0.24m sleek ribbon -> 0.86m bold white spandrel
        out_proj = 0.40 + 0.46 * m + 0.22 * prow_boost  # 0.40..0.86m facade, up to 1.08m around sharp prow nose!
        return fascia_h, out_proj
    else:
        # South Lobe (levels 0..9): twin sweeping diagonal S-curve waves (ref_02, ref_10, ref_19, ref_21)
        w1_center = 0.54 + 0.020 * level_idx
        w2_center = 0.78 + 0.014 * level_idx
        s1 = smoothstep(w1_center - 0.038, w1_center + 0.038, u)
        s2 = smoothstep(w1_center + 0.085, w1_center + 0.155, u)
        s3 = smoothstep(w2_center - 0.038, w2_center + 0.038, u)
        m = clamp((1.0 - s1) * 0.90 + (s1 - s2) * 0.15 + (s2 - s3) * 0.92 + s3 * 0.26, 0.0, 1.0)
        west_nose = smoothstep(0.37, 0.45, u) * (1.0 - smoothstep(0.50, 0.56, u))
        m = clamp(max(m, west_nose * 0.95), 0.0, 1.0)
        if u < 0.32:
            cleft_fade = smoothstep(0.05, 0.28, u)
            return 0.24, 0.26 * (1.0 - 0.4 * math.sin(cleft_fade * math.pi))
        fascia_h = 0.24 + 0.64 * m      # 0.24m -> 0.88m
        out_proj = 0.38 + 0.46 * m + 0.22 * west_nose  # 0.38..0.84m facade, up to 1.06m around West rounded nose!
        return fascia_h, out_proj


# =============================================================================
# 4. FLOOR ELEVATION SCHEDULES (Calibrated to compare-north2018 & ref_04!)
# =============================================================================
# North Lobe: Ribbon 0 at y=18.0m -> 10 glazed floors (4.15m each) to 59.5m + 5 dark crown slots (3.22m each) to 75.6m!
NORTH_RIBBON_YS = [18.0 + i * 4.15 for i in range(11)] + [62.72, 65.94, 69.16, 72.38, 75.60]
# South Lobe: 10 ribbons (y=12.0..48.0m, 9 glazed floors)
SOUTH_RIBBON_YS = [12.0 + i * 4.00 for i in range(10)]


# =============================================================================
# 5. SOUTH PODIUM GLACIER SHELL / CAMPUS RAMP WING (z = +20 .. +54.6)
# =============================================================================
SOUTH_WING_STATIONS = [
    (-27.0, 21.5,  -4.0, 20.5, 16.4, 13.8, 12.6),
    (-22.5, 27.2,  -7.0, 25.0, 15.2, 12.2, 11.4),
    (-15.5, 34.8,  -1.8, 32.0, 12.6,  9.8,  9.5),
    ( -6.2, 43.5,   3.5, 40.5, 10.2,  8.0,  8.0),
    (  1.5, 51.4,   7.8, 48.8,  8.5,  7.4,  7.4),
    (  4.0, 54.6,   8.2, 51.4,  8.0,  7.2,  7.2),
]


def south_wing_station(t):
    return catmull_rom_open(SOUTH_WING_STATIONS, t)


# =============================================================================
# 6. WEST SCULPTED PEDESTRIAN RAMP & TERRACED PLAZA
# =============================================================================
WEST_RAMP_CENTER = [
    (-53.0, -17.0, 1.2),
    (-48.5,  -1.5, 2.3),
    (-45.5,  15.5, 3.4),
    (-37.5,  29.5, 4.3),
    (-21.5,  41.5, 4.6),
    ( -4.0,  50.5, 4.6),
]
