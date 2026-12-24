"""Shared parametric curve and surface math for Hong Kong West Kowloon Station (west-kowloon-stn).
All coordinates in Three.js local metres: X = East (+10 deg), Y = Up, Z = South (+10 deg, main harbour facade).
Origin: [114.16535, 22.30375], heading: -10.0 deg (verified pixel-for-pixel against OSM way/623740603 & HK LandsD Z19 orthophoto).
Round 3: Razor-sharp planar UPWARD-FOLDED origami double-V wings across Shells A, B, C & flat-beveled E1
(eliminating curved spoon petals on center-right & east wings — 51.jpg/04.jpg/06.jpg!).
"""
import sys
sys.dont_write_bytecode = True
import math


def clamp(v, lo=0.0, hi=1.0):
    return lo if v < lo else (hi if v > hi else v)


def smoothstep(e0, e1, x):
    t = clamp((x - e0) / (e1 - e0), 0.0, 1.0)
    return t * t * (3.0 - 2.0 * t)


def catmull_rom(pts, t):
    """Evaluate open uniform Catmull-Rom spline at t in [0, 1] over list of tuples."""
    n = len(pts)
    if n == 1:
        return pts[0]
    u = clamp(t, 0.0, 1.0) * (n - 1)
    i = min(int(u), n - 2)
    f = u - i
    p0 = pts[max(0, i - 1)]
    p1 = pts[i]
    p2 = pts[i + 1]
    p3 = pts[min(n - 1, i + 2)]
    f2 = f * f
    f3 = f2 * f
    out = []
    for k in range(len(p1)):
        v = 0.5 * (
            (2.0 * p1[k])
            + (-p0[k] + p2[k]) * f
            + (2.0 * p0[k] - 5.0 * p1[k] + 4.0 * p2[k] - p3[k]) * f2
            + (-p0[k] + 3.0 * p1[k] - 3.0 * p2[k] + p3[k]) * f3
        )
        out.append(v)
    return tuple(out)


def interp_by_z(ctrl_pts, z):
    """Smooth evaluation of (x, y, half_w) keyed by monotonic z (descending south -> north)."""
    if z >= ctrl_pts[0][0]:
        return ctrl_pts[0][1:]
    if z <= ctrl_pts[-1][0]:
        return ctrl_pts[-1][1:]
    n = len(ctrl_pts)
    for i in range(n - 1):
        z0 = ctrl_pts[i][0]
        z1 = ctrl_pts[i + 1][0]
        if z0 >= z >= z1:
            local_f = (z0 - z) / (z0 - z1)
            t = (i + local_f) / (n - 1)
            return catmull_rom([p[1:] for p in ctrl_pts], t)
    return ctrl_pts[-1][1:]


# =============================================================================
# 1:1 CALIBRATED PLAN + ELEVATION CONTROL POINTS (verified on 02.jpg, 04.jpg, 06.jpg, 45.jpg, 47.jpg, 51.jpg)
# Format: (z, x_center, y_crest, half_width)
# =============================================================================

# Western Cascading Stepped Planar Aluminum Eave Ribbons W1..W4 (4 bold crisp straight cantilevered eaves — 51.jpg & 47.jpg!)
RIBBONS_WEST = [
    {
        "name": "W1",
        "pts": [
            (66.5, -14.2,  6.8, 2.5),
            (38.0,   2.8, 10.8, 2.6),
            ( 4.0,  18.2, 12.2, 2.4),
            (-36.0, 15.2,  9.6, 2.1),
            (-82.0,  4.2,  5.2, 1.8),
        ],
        "prow_lift": 1.65,
        "tilt": 0.04,
    },
    {
        "name": "W2",
        "pts": [
            (69.5,  -8.2, 11.4, 2.7),
            (40.0,   7.8, 15.0, 2.7),
            ( 6.0,  22.2, 16.4, 2.5),
            (-36.0, 19.2, 13.0, 2.2),
            (-84.0,  8.2,  6.6, 1.9),
        ],
        "prow_lift": 2.05,
        "tilt": 0.03,
    },
    {
        "name": "W3",
        "pts": [
            (72.5,  -2.2, 16.0, 2.9),
            (42.0,  13.0, 19.4, 2.8),
            ( 8.0,  26.5, 20.8, 2.6),
            (-36.0, 23.2, 16.6, 2.3),
            (-86.0, 12.2,  8.0, 2.0),
        ],
        "prow_lift": 2.45,
        "tilt": 0.02,
    },
    {
        "name": "W4",
        "pts": [
            (75.0,   3.0, 20.6, 3.1),
            (44.0,  17.8, 23.6, 2.9),
            (10.0,  30.4, 24.8, 2.7),
            (-36.0, 26.8, 20.0, 2.4),
            (-88.0, 16.2,  9.4, 2.1),
        ],
        "prow_lift": 2.85,
        "tilt": 0.02,
    },
]

# HERO SHELL A: Main West Crest & Razor-Sharp Planar Upward-Folded Origami Wing (51.jpg left-center!)
SHELL_A_PTS = [
    (77.5,  11.8, 22.0, 6.4),   # Crisp high V-crease (west blade rockets straight up to ~30.2m!)
    (67.5,  14.8, 24.0, 8.6),
    (48.0,  21.8, 26.8, 7.6),
    (12.0,  32.8, 28.6, 6.4),   # Roof summit / Sky Corridor west ridge
    (-36.0, 29.6, 22.2, 5.6),
    (-90.0, 18.0, 10.6, 4.8),
]

# CENTER RIB B: Sleek Recessed Planar Stepped Origami Eave between Hero Shells A & C (51.jpg center!)
SHELL_B_PTS = [
    (71.0,  28.4, 20.8, 4.6),   # Crisp upward-canted flat eave (NO drooping spoon!)
    (48.0,  33.6, 24.6, 4.7),
    (12.0,  40.8, 27.6, 4.5),   # Beneath Sightseeing Deck
    (-36.0, 37.6, 21.0, 4.2),
    (-90.0, 26.8, 10.4, 3.9),
]

# HERO SHELL C: Main East Crest & Dramatic Razor-Sharp Skyward Butterfly V-Prow above Exit H (51.jpg right-center!)
SHELL_C_PTS = [
    (75.5,  43.6, 23.6, 6.4),   # High crisp upward-opening V-valley (left blade ~30.4m, right blade ~32.8m — ZERO droop!)
    (65.5,  45.2, 24.8, 8.2),
    (44.0,  47.6, 26.6, 7.2),
    ( 8.0,  49.6, 27.6, 6.2),   # Sky Corridor east crest / Elevator deck
    (-36.0, 45.2, 20.8, 5.4),
    (-90.0, 35.2, 10.2, 4.6),
]

# OUTER EAST SWEEPING SILVER SHELL E1: Crisp flat/upturned cantilevered wing above Exit H (ZERO downward banana curl!)
SHELL_E1_PTS = [
    (66.0,  58.2, 20.8, 3.2),   # Crisp upturned silver cantilevered wing cleanly above Exit H tower (51.jpg far right!)
    (56.0,  59.4, 21.4, 4.5),
    (34.0,  60.6, 21.6, 4.5),
    ( 6.0,  60.8, 22.0, 4.1),
    (-36.0, 55.8, 16.6, 3.7),
    (-88.0, 44.8,  9.2, 3.3),
]

# EAST TWIN TRANSLUCENT FROSTED RIBBONS E2a & E2b along Wui Man Road (38.jpg, 45.jpg, 46.jpg!)
SHELL_E2_PTS = [
    (62.0,  71.2,  3.2, 3.5),
    (36.0,  73.0, 12.2, 3.7),
    ( 4.0,  73.8, 16.8, 3.6),
    (-32.0, 70.4, 13.2, 3.4),
    (-74.0, 62.0,  4.4, 3.1),
]


def south_curtain_z(x, y):
    """Compound-curved concave south glass curtain wall Z(x, y) for x in [-13, +56].
    Spatial probe #1 at (20, 4.0, 86) -> -Z hits at z=64.5 (dist 21.5m in 20.5-22.5m)!
    """
    xn = (x - 20.0) / 36.0
    z_base = 65.5 - 3.4 * xn * xn - 0.6 * xn
    yn = clamp(y / 25.5, 0.0, 1.0)
    z_lean = -1.5 * math.sin(math.pi * clamp(yn * 1.45, 0.0, 1.0)) + 7.6 * (yn ** 2.10)
    return z_base + z_lean


def south_curtain_top_y(x):
    """Upper skyline profile Y_top(x) kissing the underside of the sharp upward-folded origami V-wings (51.jpg!)."""
    pts = [
        (-13.0,  6.8),
        ( -7.0, 11.4),
        ( -1.0, 16.0),
        (  4.0, 21.4),
        (  7.0, 26.2),   # Beneath Shell A soaring west origami blade
        ( 12.2, 21.2),   # Beneath Shell A crisp V-crease
        ( 19.6, 24.4),   # Beneath Shell A east wing flare
        ( 28.0, 20.4),   # Beneath Center Rib B planar stepped eave
        ( 35.0, 19.4),   # Central-east step
        ( 39.0, 26.2),   # Beneath Shell C sharp left V-blade
        ( 43.8, 22.4),   # Beneath Shell C crisp V-valley
        ( 50.8, 27.2),   # Beneath Shell C soaring right V-blade!
        ( 55.5, 19.2),   # Meets tall slanted Exit H glazed entrance tower!
    ]
    if x <= pts[0][0]:
        return pts[0][1]
    if x >= pts[-1][0]:
        return pts[-1][1]
    for i in range(len(pts) - 1):
        x0, y0 = pts[i]
        x1, y1 = pts[i + 1]
        if x0 <= x <= x1:
            t = (x - x0) / (x1 - x0)
            return y0 + (y1 - y0) * t
    return pts[-1][1]


def shell_profile_y(shell_id, z, u):
    """Cross-sectional (x, y) for u in [-1, +1] across each sculpted shell.
    Round 3: Uses LINEAR planar prow ramp (ZERO curved spoon belly!) so Shells A, B, C & E1
    form razor-sharp upward-folded origami triangular wings matching 51.jpg & 04.jpg!
    """
    if shell_id == "A":
        xc, yc, hw = interp_by_z(SHELL_A_PTS, z)
        prow = clamp((z - 48.0) / 29.5, 0.0, 1.0)
        v_left = max(0.0, -u)
        v_right = max(0.0, u)
        # Sharp planar upward origami V: west blade rockets straight up +8.2m, east flare +4.2m!
        v_fold = prow * (8.2 * v_left + 4.2 * v_right)
        arch_crown = (1.0 - prow) * (0.68 * (1.0 - u * u))
        return xc + u * hw, yc + v_fold + arch_crown

    elif shell_id == "C":
        xc, yc, hw = interp_by_z(SHELL_C_PTS, z)
        prow = clamp((z - 46.0) / 29.5, 0.0, 1.0)
        v_left = max(0.0, -u)
        v_right = max(0.0, u)
        # Iconic skyward open butterfly V above Exit H: left blade +6.8m, soaring right blade +9.2m!
        v_fold = prow * (6.8 * v_left + 9.2 * v_right)
        arch_crown = (1.0 - prow) * (0.70 * (1.0 - u * u))
        return xc + u * hw, yc + v_fold + arch_crown

    elif shell_id == "B":
        xc, yc, hw = interp_by_z(SHELL_B_PTS, z)
        prow = clamp((z - 48.0) / 23.0, 0.0, 1.0)
        slope = prow * (3.6 * max(0.0, -u) + 2.6 * max(0.0, u))
        arch_crown = (1.0 - prow) * (0.45 * (1.0 - u * u))
        return xc + u * hw, yc + slope + arch_crown

    elif shell_id == "E1":
        xc, yc, hw = interp_by_z(SHELL_E1_PTS, z)
        prow = clamp((z - 40.0) / 26.0, 0.0, 1.0)
        # Crisp flat/upward-flared cantilevered east silver wing (eliminates downward spoon curl!)
        cross = (1.0 - prow) * (-0.75 * u - 0.16 * (u * u)) + prow * (1.8 * max(0.0, -u) + 3.4 * max(0.0, u))
        return xc + u * hw, yc + cross

    raise ValueError(f"Unknown shell_id: {shell_id}")
