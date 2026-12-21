"""Shared 1:1 geometric math for Opus Hong Kong (傲璇, 53 Stubbs Road, 2012).
Calibrated directly to:
- OSM building footprint way/406440164 (102 nodes, origin [114.1742319, 22.2693189], heading 149.85 deg)
- HK LandsD Z20 orthophoto (tile 856844/457726)
- Swire Properties / Designboom official floor plans (G/F A/B, Levels 2-12) & exterior photography

Coordinate frame (Three.js Y-up metres; Blender conversion to_bl(x,y,z) = (x, -z, y)):
  +Z = 329.85 deg NNW (Victoria Harbour & front driveway straightaway)
  -Z = 149.85 deg SSE (Mount Cameron & arrival court / porte-cochere)
  +X = 239.85 deg WSW (West stepped quarry wing & Stubbs Rd entrance gate)
  -X =  59.85 deg ENE (East driveway hairpin & carpark portal)
"""
import sys
sys.dont_write_bytecode = True
import math

# =============================================================================
# 1. VERTICAL DATUM & STOREY SCHEDULE (12 residential levels = G/F, 1-3, 5-12)
# =============================================================================
GARDEN_Y = 4.20       # Garden duplex terrace / G/F finished slab above lower driveway datum y=0
FLOOR_H = 3.20        # Floor-to-floor height (12 storeys * 3.20 = 38.40m -> roof slab y=42.60m!)
N_STOREYS = 12        # k = 0..11 -> floor slab y = GARDEN_Y + k * FLOOR_H; roof slab k = 12 at y = 42.60m
ROOF_Y = GARDEN_Y + N_STOREYS * FLOOR_H  # 42.60 m


def level_y(k):
    """Return Y elevation (m) of storey index k (0=G/F .. 11=12/F, 12=roof)."""
    return GARDEN_Y + k * FLOOR_H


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
            2.0 * p1[c]
            + (-p0[c] + p2[c]) * f
            + (2.0 * p0[c] - 5.0 * p1[c] + 4.0 * p2[c] - p3[c]) * f2
            + (-p0[c] + 3.0 * p1[c] - 3.0 * p2[c] + p3[c]) * f3
        )
        for c in range(len(p1))
    ]


# =============================================================================
# 2. FIVE CURVED GLASS PETALS (calibrated 1:1 to OSM way/406440164 + L2..L12 plans)
# Each petal is parameterized around center (cx, cz) with radius R(theta)
# spanning angle range [a0, a1] (radians, standard atan2(z - cz, x - cx)),
# plus a helically gliding cantilevered rectangular "boat-deck" prow!
#
# Petal 1: East / ENE (-X)             center (-11.6,  1.2)
# Petal 2: NE Harbour (-X, +Z)         center ( -4.8,  7.4)
# Petal 3: NW Harbour (+X, +Z)         center (  6.1,  6.1)  [starts at k=2 above round pier!]
# Petal 4: West / WSW (+X)             center ( 13.6,  1.6)
# Petal 6: South Mount Cameron (0, -Z) center (  0.9, -6.6)
# =============================================================================
PETALS = [
    {
        "id": "east",
        "cx": -11.90, "cz": 1.35,
        "rx": 5.12, "rz": 5.02,
        "a0": math.radians(114.0), "a1": math.radians(244.0),
        "start_k": 0,
        "scallop_amp": 0.42, "scallop_phase": 0.35,
        "prow_a_lo": math.radians(146.0), "prow_a_hi": math.radians(204.0),
        "prow_w": 3.55, "prow_d": 2.05, "prow_twist": 0.14,
        "balc_pad": 1.28,
        "root_a": (-8.0, 3.6), "root_b": (-11.2, -3.2),
        # 4 reed columns sweeping along Petal 1
        "reeds": [
            (math.radians(125.0), math.radians(144.0),  0.18, 1.55),
            (math.radians(156.0), math.radians(177.0), -0.22, 1.85),
            (math.radians(188.0), math.radians(212.0),  0.25, 1.40),
            (math.radians(222.0), math.radians(238.0), -0.15, 1.25),
        ],
    },
    {
        "id": "ne_harbour",
        "cx": -4.95, "cz": 7.45,
        "rx": 4.65, "rz": 4.75,
        "a0": math.radians(20.0), "a1": math.radians(164.0),
        "start_k": 0,
        "scallop_amp": 0.45, "scallop_phase": 0.10,
        "prow_a_lo": math.radians(128.0), "prow_a_hi": math.radians(78.0),
        "prow_w": 3.60, "prow_d": 2.10, "prow_twist": -0.18,
        "balc_pad": 1.32,
        "root_a": (-0.6, 5.4), "root_b": (-7.8, 4.2),
        # 5 reed columns sweeping along Petal 2
        "reeds": [
            (math.radians(28.0),  math.radians(46.0),  -0.18, 1.35),
            (math.radians(58.0),  math.radians(74.0),   0.22, 1.80),
            (math.radians(88.0),  math.radians(108.0), -0.24, 1.95),
            (math.radians(118.0), math.radians(136.0),  0.20, 1.65),
            (math.radians(146.0), math.radians(160.0), -0.16, 1.30),
        ],
    },
    {
        "id": "nw_harbour",
        "cx": 6.25, "cz": 6.00,
        "rx": 4.55, "rz": 4.45,
        "a0": math.radians(14.0), "a1": math.radians(156.0),
        "start_k": 2,  # Cantilevered above G/F + 1/F open double-height porch & huge round stone pier!
        "scallop_amp": 0.44, "scallop_phase": -0.15,
        "prow_a_lo": math.radians(122.0), "prow_a_hi": math.radians(66.0),
        "prow_w": 3.55, "prow_d": 2.05, "prow_twist": 0.16,
        "balc_pad": 1.30,
        "root_a": (8.8, 3.8), "root_b": (1.8, 5.2),
        # 5 reed columns starting at transfer slab k=2 (y=10.60m)!
        "reeds": [
            (math.radians(22.0),  math.radians(42.0),   0.18, 1.45),
            (math.radians(52.0),  math.radians(72.0),  -0.25, 1.90),
            (math.radians(84.0),  math.radians(106.0),  0.24, 1.80),
            (math.radians(116.0), math.radians(134.0), -0.20, 1.55),
            (math.radians(144.0), math.radians(155.0),  0.14, 1.25),
        ],
    },
    {
        "id": "west",
        "cx": 13.75, "cz": 1.85,
        "rx": 4.95, "rz": 4.65,
        "a0": math.radians(-68.0), "a1": math.radians(74.0),
        "start_k": 0,
        "scallop_amp": 0.40, "scallop_phase": 0.25,
        "prow_a_lo": math.radians(44.0), "prow_a_hi": math.radians(-14.0),
        "prow_w": 3.45, "prow_d": 2.00, "prow_twist": -0.16,
        "balc_pad": 1.28,
        "root_a": (12.2, -2.0), "root_b": (10.5, 3.6),
        # 4 reed columns sweeping along Petal 4
        "reeds": [
            (math.radians(-56.0), math.radians(-36.0), -0.18, 1.35),
            (math.radians(-22.0), math.radians(  0.0),  0.22, 1.75),
            (math.radians( 12.0), math.radians( 34.0), -0.24, 1.85),
            (math.radians( 46.0), math.radians( 64.0),  0.16, 1.45),
        ],
    },
    {
        "id": "south",
        "cx": 0.90, "cz": -6.30,
        "rx": 4.15, "rz": 4.15,
        "a0": math.radians(-156.0), "a1": math.radians(-22.0),
        "start_k": 0,
        "scallop_amp": 0.36, "scallop_phase": 0.0,
        "prow_a_lo": math.radians(-66.0), "prow_a_hi": math.radians(-116.0),
        "prow_w": 2.75, "prow_d": 1.45, "prow_twist": 0.12,
        "balc_pad": 1.05,
        "root_a": (-2.8, -5.8), "root_b": (5.1, -5.2),
        # 3 reed columns sweeping along Petal 6 (visible center in opus04.jpg!)
        "reeds": [
            (math.radians(-140.0), math.radians(-124.0),  0.16, 1.40),
            (math.radians( -98.0), math.radians( -82.0), -0.20, 1.75),
            (math.radians( -56.0), math.radians( -40.0),  0.15, 1.35),
        ],
    },
]


def petal_arc_pt(petal, u, k_float, offset=0.0):
    """Point (x, z) along a petal's curved double-scallop arc for u in [0, 1] at storey k_float.
    offset=0 gives the outer curved balcony slab edge; offset=-balc_pad gives the inner curved glass wall.
    """
    a0, a1 = petal["a0"], petal["a1"]
    a = a0 + (a1 - a0) * u
    # Subtle helical breathing & wave modulation per storey
    kf = clamp(k_float / float(N_STOREYS), 0.0, 1.0)
    # Twin-scallop organic Gehry curvature (matches OSM way/406440164 & plan_l2..l12)
    wave = petal["scallop_amp"] * math.sin(2.0 * math.pi * u + petal["scallop_phase"] + 0.85 * kf)
    # Slight gentle swell in upper-mid levels
    swell = 0.22 * math.sin(math.pi * kf)
    rx = petal["rx"] + wave + swell + offset
    rz = petal["rz"] + wave + swell + offset
    # Subtle floor-by-floor petal center drift (~0.45m spiral)
    dx = 0.38 * math.sin(kf * math.pi + petal["scallop_phase"])
    dz = 0.28 * math.cos(kf * math.pi * 0.9 + petal["scallop_phase"])
    x = petal["cx"] + dx + rx * math.cos(a)
    z = petal["cz"] + dz + rz * math.sin(a)
    return x, z


def petal_prow_quad(petal, k):
    """Compute the 4 corners (inner-L, outer-L, outer-R, inner-R) of the cantilevered
    angular rectangular 'boat-deck' balcony projection at integer storey k (0..11).
    Returns None if this storey is below start_k or on ground floor (k==0).
    """
    if k < petal["start_k"] or k == 0:
        return None
    kf = clamp((k - 1) / float(N_STOREYS - 1), 0.0, 1.0)
    # Helical sweep + subtle architectural stagger (visible in OPUS-9581 & opus07!)
    stagger = 0.045 * math.sin(k * 1.35)
    a_mid = petal["prow_a_lo"] + (petal["prow_a_hi"] - petal["prow_a_lo"]) * kf + stagger
    u_mid = clamp((a_mid - petal["a0"]) / (petal["a1"] - petal["a0"]), 0.14, 0.86)
    cx, cz = petal_arc_pt(petal, u_mid, k, offset=-0.35)
    # Outward radial direction tilted slightly for crisp Gehry angularity
    ang = a_mid + petal["prow_twist"] * (0.5 - kf)
    nx, nz = math.cos(ang), math.sin(ang)
    tx, tz = -nz, nx
    hw = petal["prow_w"] * 0.5 * (0.94 + 0.12 * math.sin(k * 0.9))
    d_out = petal["prow_d"] * (0.92 + 0.16 * math.cos(k * 0.7))
    d_in = 1.65  # solidly embedded into the curved petal slab
    il = (cx - nx * d_in - tx * hw, cz - nz * d_in - tz * hw)
    ol = (cx + nx * d_out - tx * hw, cz + nz * d_out - tz * hw)
    or_ = (cx + nx * d_out + tx * hw, cz + nz * d_out + tz * hw)
    ir = (cx - nx * d_in + tx * hw, cz - nz * d_in + tz * hw)
    return [il, ol, or_, ir]


def reed_column_pt(petal, reed_spec, t):
    """3D point (x, y, z) along one swaying external reed column for t in [0, 1].
    Column starts at y_start = level_y(petal['start_k']) and rises to ROOF_Y + top_ext.
    Stays cleanly outboard of the curved balcony slab edge (offset = +0.52m).
    """
    a_bot, a_top, sway_amp, top_ext = reed_spec
    y0 = level_y(petal["start_k"]) - (0.35 if petal["start_k"] == 2 else 0.25)
    y1 = ROOF_Y + top_ext
    y = y0 + (y1 - y0) * t
    k_float = (y - GARDEN_Y) / FLOOR_H
    # Smooth helical + organic S-curve sway ("reeds swaying in the wind")
    a = a_bot + (a_top - a_bot) * (t ** 0.96) + sway_amp * 0.12 * math.sin(math.pi * t * 1.15)
    u = (a - petal["a0"]) / (petal["a1"] - petal["a0"])
    # Place reed jacket center 0.54m outboard of balcony slab edge (clear of teak rail!)
    radial_sway = 0.54 + 0.14 * math.sin(math.pi * t)
    x, z = petal_arc_pt(petal, u, clamp(k_float, 0.0, float(N_STOREYS)), offset=radial_sway)
    return x, y, z


# =============================================================================
# 3. TWO STEPPED TWISTING AMBER-STONE TOWERS (Petals 5 SW & 7 SE) + CORE BULKHEADS
# Calibrated 1:1 to OSM way/406440164 (verts 31..39 and 57..67) + opus04/OPUS-9894!
# Each stone tower consists of two adjoined twisted rectangular blocks that step
# and rotate incrementally floor-by-floor.
# =============================================================================
# Format: (cx, cz, w, d, base_ang_deg, top_y, twist_deg_total, shift_amp, win_faces)
# win_faces: list of side indices (0=+local_z, 1=-local_z, 2=+local_x, 3=-local_x) carrying projecting silver windows
STONE_SHAFTS = [
    # Petal 7A (SE outer stone shaft — vertices 31..34)
    {
        "id": "se_outer", "cx": -10.85, "cz": -8.15, "w": 4.45, "d": 5.15,
        "ang0": -28.0, "top_y": 44.8, "twist": 9.5, "shift": 0.38,
        "win_faces": [1, 3],
    },
    # Petal 7B (SE inner tall stone shaft — vertices 35..38, tallest corner crown in opus01a/full_view!)
    {
        "id": "se_inner", "cx": -6.75, "cz": -9.45, "w": 4.35, "d": 4.85,
        "ang0": -8.0, "top_y": 46.2, "twist": -8.5, "shift": 0.34,
        "win_faces": [1, 3],
    },
    # Petal 5A (SW inner stone shaft — vertices 59..62)
    {
        "id": "sw_inner", "cx": 8.65, "cz": -7.55, "w": 4.10, "d": 5.05,
        "ang0": 16.0, "top_y": 45.4, "twist": 8.0, "shift": 0.35,
        "win_faces": [1, 2],
    },
    # Petal 5B (SW outer stone shaft — vertices 63..66)
    {
        "id": "sw_outer", "cx": 11.75, "cz": -5.95, "w": 4.15, "d": 4.55,
        "ang0": 36.0, "top_y": 44.3, "twist": -9.0, "shift": 0.36,
        "win_faces": [1, 2],
    },
]

# Central concrete/amber-stone core & stair/lift rooftop bulkheads (matching local_frame_plan.png & opus02a.jpg)
CORE_BULKHEADS = [
    # Main West-center stair/lift core
    {"cx": -6.2, "cz": -1.8, "w": 6.4, "d": 5.2, "ang": 21.0, "y0": 0.0, "y1": 45.8},
    # Main East-center lift/stair core
    {"cx": 3.4, "cz": -1.6, "w": 5.8, "d": 4.8, "ang": 18.0, "y0": 0.0, "y1": 46.4},
    # Connecting central spine
    {"cx": -1.4, "cz": -0.6, "w": 7.5, "d": 5.8, "ang": 19.0, "y0": 0.0, "y1": 44.0},
    # Harbor-side inner core neck (links Petals 1,2,3,4 smoothly to central core)
    {"cx": -1.6, "cz": 3.2, "w": 9.8, "d": 4.8, "ang": 4.0, "y0": 4.2, "y1": 42.6},
]


def stone_shaft_box(shaft, k):
    """Return (cx, cz, w, d, ang_rad) for storey k of a stepped amber-stone tower shaft."""
    kf = clamp(k / float(N_STOREYS), 0.0, 1.0)
    # Stepped Gehry organic block displacement & slight rotation per floor (matches opus04 & OPUS-9894!)
    ang = math.radians(shaft["ang0"] + shaft["twist"] * (kf - 0.35) + 2.4 * math.sin(k * 1.15))
    sx = shaft["shift"] * math.sin(k * 0.85 + (0.0 if shaft["cx"] < 0 else 1.7))
    sz = shaft["shift"] * 0.85 * math.cos(k * 0.95 + (0.5 if shaft["cx"] < 0 else 2.2))
    # Subtle step-in/out of width/depth for crisp Gehry shadow reveals
    dw = 0.22 * math.sin(k * 1.4)
    dd = 0.22 * math.cos(k * 1.25)
    return shaft["cx"] + sx, shaft["cz"] + sz, shaft["w"] + dw, shaft["d"] + dd, ang


# =============================================================================
# 4. SPANISH-STONE "QUARRY" PODIUM, 3-BOX SW WING, GARDEN POOLS & DRIVEWAY
# Calibrated 1:1 to local_frame_plan.png, opus01a.jpg, opus02a.jpg, opus12.jpg, opus15a.jpg
# =============================================================================
# Monumental cylindrical limestone transfer pier supporting cantilevered Petal 3 (opus01a & opus15a left!)
TRANSFER_PIER = {"cx": 5.4, "cz": 6.2, "r": 1.32, "y0": 4.0, "y1": 10.65}

# Exact OSM driveway centerline way/260314533 in local metres (trimmed to site loop + Stubbs Rd gate)
DRIVEWAY_PTS = [
    (52.6, -24.3, 0.2),
    (49.2, -22.8, 0.2),
    (45.5, -19.5, 0.15),
    (43.3, -15.7, 0.1),
    (41.3, -10.4, 0.08),
    (40.2, -3.2, 0.08),
    (40.3, 12.0, 0.08),
    (39.1, 16.8, 0.08),
    (35.1, 21.6, 0.08),
    (30.0, 22.7, 0.08),
    (15.0, 22.4, 0.08),
    (0.45, 22.2, 0.08),
    (-12.7, 22.6, 0.08),
    (-17.8, 21.8, 0.15),
    (-22.2, 18.0, 0.45),
    (-24.3, 12.4, 0.95),
    (-26.8, 2.5, 1.55),
    (-29.3, -6.6, 2.15),
    (-28.4, -11.2, 2.60),
    (-25.5, -14.7, 2.95),
    (-20.0, -16.4, 3.15),
    (-8.5, -18.2, 3.25),
    (0.0, -18.5, 3.30),
    (4.44, -17.5, 3.30),
]

# East and West garden duplex infinity swimming pools (local_frame_plan.png & opus02a.jpg)
EAST_POOL_POLY = [
    (-18.4, 11.8), (-14.2, 17.5), (-9.2, 16.0), (-11.0, 11.2), (-15.5, 9.8)
]
WEST_POOL_POLY = [
    (17.8, 10.6), (22.6, 15.6), (27.6, 11.2), (23.2, 6.8), (18.4, 7.8)
]
