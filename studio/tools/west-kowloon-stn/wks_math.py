"""Shared parametric curve and surface math for Hong Kong West Kowloon Station (west-kowloon-stn).
All coordinates in Three.js local metres: X = East (+10 deg), Y = Up, Z = South (+10 deg, main harbour facade).
Origin: [114.16535, 22.30375], heading: -10.0 deg (verified pixel-for-pixel against OSM way/623740603 & HK LandsD Z19 orthophoto).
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
# 1:1 CALIBRATED PLAN + ELEVATION CONTROL POINTS (verified on HK LandsD Z19 + ref_01..16)
# Format: (z, x_center, y_crest, half_width)
# =============================================================================

# Western Cascading Stepped Aluminum Ribbons W1..W4 (4 distinct cantilevered wing blades stepping up W -> E!)
RIBBONS_WEST = [
    {
        "name": "W1",
        "pts": [
            (66.5, -14.2,  6.2, 2.3),
            (38.0,   2.8, 10.6, 2.5),
            ( 4.0,  18.2, 12.0, 2.3),
            (-36.0, 15.2,  9.4, 2.0),
            (-76.0,  3.0,  4.4, 1.6),
        ],
        "prow_lift": 0.70,
        "tilt": 0.10,
    },
    {
        "name": "W2",
        "pts": [
            (69.0,  -8.2, 10.4, 2.5),
            (40.0,   7.8, 14.8, 2.6),
            ( 6.0,  22.2, 16.2, 2.4),
            (-36.0, 19.2, 12.8, 2.1),
            (-80.0,  7.0,  5.8, 1.7),
        ],
        "prow_lift": 1.05,
        "tilt": 0.09,
    },
    {
        "name": "W3",
        "pts": [
            (71.5,  -2.2, 14.6, 2.7),
            (42.0,  13.0, 19.2, 2.7),
            ( 8.0,  26.5, 20.6, 2.5),
            (-36.0, 23.2, 16.4, 2.2),
            (-84.0, 11.0,  7.2, 1.8),
        ],
        "prow_lift": 1.35,
        "tilt": 0.08,
    },
    {
        "name": "W4",
        "pts": [
            (74.0,   3.2, 19.0, 2.9),
            (44.0,  17.8, 23.2, 2.8),
            (10.0,  30.4, 24.6, 2.6),
            (-36.0, 26.8, 19.8, 2.3),
            (-88.0, 15.0,  8.6, 1.9),
        ],
        "prow_lift": 1.70,
        "tilt": 0.07,
    },
]

# HERO SHELL A: Main West Crest & Razor-Sharp Origami Folded V-Prow (calibrated to compare-south & ref_16!)
SHELL_A_PTS = [
    (77.5,  11.0, 18.2, 1.8),   # Crisp V-prow apex crease
    (68.5,  14.4, 20.6, 8.4),   # Soaring asymmetric origami wings (~25.0m peak, below 28.5m roof crest!)
    (50.0,  21.4, 26.2, 7.6),   # Western green roof teardrop terrace
    (12.0,  32.8, 28.5, 6.2),   # Roof summit / Sky Corridor west ridge
    (-36.0, 29.6, 22.0, 5.4),   # North downward sweep
    (-88.0, 17.0, 11.0, 4.4),   # North tail
]

# CENTER RIB B: Sleek Stepped Diagonal Folded Eave recessed neatly between Hero Shells A & C
SHELL_B_PTS = [
    (69.5,  28.2, 18.0, 4.4),   # Recessed diagonal stepped eave so A & C dominate silhouette!
    (48.0,  33.6, 23.4, 4.6),   # Mid arched skylight band
    (12.0,  40.8, 26.8, 4.4),   # Beneath Sky Corridor Sightseeing Deck
    (-36.0, 37.6, 20.8, 4.0),
    (-88.0, 25.8, 10.6, 3.6),
]

# HERO SHELL C: Main East Crest & Dramatic Butterfly/Gull-Wing V-Prow above Exit H (ref_01 & ref_16!)
SHELL_C_PTS = [
    (75.5,  43.2, 15.8, 1.8),   # Sharp butterfly V-prow crease
    (66.5,  45.2, 18.6, 8.4),   # Crisp left & right gull wings (~23.4m east wingtip!)
    (44.0,  47.6, 25.2, 7.4),   # Oval green rooftop garden crest
    ( 8.0,  49.6, 27.4, 6.0),   # Sky Corridor east crest / Elevator deck
    (-36.0, 45.2, 20.6, 5.2),   # North sweep
    (-88.0, 34.4, 10.2, 4.2),   # North tail
]

# OUTER EAST SWEEPING SILVER SHELL E1 (ends cleanly above Exit H upper canopy — ZERO clip!)
SHELL_E1_PTS = [
    (65.5,  58.8, 13.8, 1.4),   # Cleanly above Exit H canopy (y=11.6m)
    (56.0,  59.8, 16.2, 4.4),   # Sweeping down along east flank
    (34.0,  60.8, 19.6, 4.4),   # Above SE sloped green roof wedge
    ( 6.0,  60.8, 21.8, 4.0),   # East crest arch
    (-36.0, 55.8, 16.4, 3.6),
    (-84.0, 44.6,  8.4, 3.0),
]

# EAST TWIN TRANSLUCENT BACKLIT RIBBONS E2a & E2b along Wui Man Road (ref_03 & ref_10)
SHELL_E2_PTS = [
    (62.0,  71.2,  3.2, 3.5),   # SE corner landing
    (36.0,  73.0, 12.2, 3.7),   # Rising bold arch over SE planter
    ( 4.0,  73.8, 16.8, 3.6),   # Tall sweeping arch above Exit J
    (-32.0, 70.4, 13.2, 3.4),   # Arching over north east entrance
    (-68.0, 62.5,  3.8, 3.0),   # Landing northward
]


def south_curtain_z(x, y):
    """Compound-curved concave south glass curtain wall Z(x, y) for x in [-13, +56]."""
    xn = (x - 20.0) / 36.0
    z_base = 65.5 - 3.4 * xn * xn - 0.6 * xn
    yn = clamp(y / 24.5, 0.0, 1.0)
    z_lean = -1.5 * math.sin(math.pi * clamp(yn * 1.45, 0.0, 1.0)) + 7.2 * (yn ** 2.15)
    return z_base + z_lean


def south_curtain_top_y(x):
    """Upper skyline profile Y_top(x) where the concave south glass curtain wall meets the prow soffits."""
    pts = [
        (-13.0,  5.8),
        ( -7.0,  9.8),
        ( -1.0, 14.0),
        (  4.5, 18.8),
        (  8.0, 22.6),   # Under Shell A left wing
        ( 12.5, 18.4),   # Under Shell A central V-valley
        ( 18.8, 21.4),   # Under Shell A right shoulder
        ( 27.0, 17.8),   # Under Center Rib B diagonal step
        ( 35.0, 16.2),   # Central-east low step
        ( 39.2, 19.4),   # Under Shell C left wing
        ( 44.0, 15.6),   # Under Shell C central V-valley
        ( 51.0, 19.8),   # Under Shell C right soaring wing
        ( 55.5, 13.6),   # Drop to Exit H entrance box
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
    Uses sharp linear V-crease origami wings at the south cantilever (ref_16_east_2021.jpg!)
    smoothly blending into the broad crowned roof arches along the station spine.
    """
    if shell_id == "A":
        xc, yc, hw = interp_by_z(SHELL_A_PTS, z)
        prow = smoothstep(42.0, 70.0, z)
        # Sharp crisp linear origami V-fold tuned to ref_01/ref_16 (left wingtip ~25.0m, below 28.5m roof crest!)
        v_left = max(0.0, -u)
        v_right = max(0.0, u)
        v_fold = prow * (4.4 * v_left + 2.8 * v_right - 0.7 * (1.0 - abs(u)))
        arch_crown = (1.0 - prow) * (0.85 * (1.0 - u * u))
        return xc + u * hw, yc + v_fold + arch_crown

    elif shell_id == "C":
        xc, yc, hw = interp_by_z(SHELL_C_PTS, z)
        prow = smoothstep(44.0, 69.0, z)
        v_left = max(0.0, -u)
        v_right = max(0.0, u)
        # Sharp crisp butterfly gull-wing V-prow tuned to ref_01/ref_16 (~23.4m east wingtip!)
        v_fold = prow * (4.2 * v_left + 5.0 * v_right - 0.7 * (1.0 - abs(u)))
        arch_crown = (1.0 - prow) * (0.90 * (1.0 - u * u))
        return xc + u * hw, yc + v_fold + arch_crown

    elif shell_id == "B":
        xc, yc, hw = interp_by_z(SHELL_B_PTS, z)
        prow = smoothstep(46.0, 69.5, z)
        slope = prow * (-2.4 * u + 0.5 * abs(u))
        arch_crown = (1.0 - prow) * (0.50 * (1.0 - u * u))
        return xc + u * hw, yc + slope + arch_crown

    elif shell_id == "E1":
        xc, yc, hw = interp_by_z(SHELL_E1_PTS, z)
        prow = smoothstep(42.0, 65.5, z)
        cross = -1.5 * u - 0.35 * (u * u) + prow * (1.5 * max(0.0, -u))
        return xc + u * hw, yc + cross

    raise ValueError(f"Unknown shell_id: {shell_id}")
