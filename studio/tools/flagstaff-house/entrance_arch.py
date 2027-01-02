"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/flagstaff-house/entrance_arch.py -- src/landmarks/flagstaff-house/close/entrance-arch.js
South main entrance recessed slender semicircular radial fanlight, refined moulded dark-timber
transom cornice, and four sculpted weathered brown-grey S-scroll fluted acanthus-leaf corbel brackets
(verified in 2022 close-up photos 04.jpg & 07.jpg and 2026 South facade 11.jpg).
Local coords: origin at doorway threshold center (0, 0, 0), outward +d (+Z),
opening width 2.60 m (HALF_W = 1.30), transom bottom y = 3.02 m, semicircular arch radius 1.30 m.
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin, pi, radians
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import MeshBuilder

b = MeshBuilder()

HALF_W = 1.30     # doorway opening half-width (2.60 m clear opening)
Y_TRANS = 3.02    # horizontal transom bottom height above veranda deck
ARCH_R = 1.30     # recessed semicircular fanlight radius

# 1. Sleek dark varnished outer door jamb pilasters & sidelight mullions (z <= 0.09)
for sx in (-1.0, 1.0):
    b.box(sx * (HALF_W + 0.055), Y_TRANS / 2.0, 0.015, 0.11, Y_TRANS, 0.15)
    b.box(sx * (HALF_W + 0.095), Y_TRANS / 2.0, 0.065, 0.045, Y_TRANS + 0.04, 0.055)
    b.box(sx * 0.82, Y_TRANS / 2.0, 0.015, 0.085, Y_TRANS, 0.14)

# 2. Refined multi-stepped moulded horizontal transom cornice (04.jpg, 07.jpg)
b.box(0.0, 3.00, 0.045, HALF_W * 2.0 + 0.22, 0.065, 0.16)
b.box(0.0, 3.06, 0.075, HALF_W * 2.0 + 0.26, 0.055, 0.19)
b.box(0.0, 3.115, 0.095, HALF_W * 2.0 + 0.30, 0.055, 0.21)
b.box(0.0, 3.165, 0.11, HALF_W * 2.0 + 0.34, 0.045, 0.23)

# 3. Recessed slender semicircular fanlight frame tucked flush inside smooth white wall arch (04.jpg)
arch_segs = 22
arch_path = [
    ((ARCH_R - 0.02) * cos(pi * i / arch_segs), 3.17 + (ARCH_R - 0.02) * sin(pi * i / arch_segs))
    for i in range(arch_segs + 1)
]
arch_sec = [
    (-0.04, -0.025),
    (0.055, -0.025),
    (0.055, 0.030),
    (-0.04, 0.030),
]
b.sweep_uy(arch_path, arch_sec, closed=False)

# 4. Delicate slender concentric fanlight glazing rings + 7 radial spokes (04.jpg, 40.jpg)
spoke_sec = [(-0.014, -0.015), (0.014, -0.015), (0.014, 0.030), (-0.014, 0.030)]
inner_path = [(0.56 * cos(pi * i / 16), 3.18 + 0.56 * sin(pi * i / 16)) for i in range(17)]
b.sweep_uy(inner_path, spoke_sec, closed=False)

for k in range(1, 8):
    ang = pi * k / 8.0
    ca, sa = cos(ang), sin(ang)
    p0 = (0.14 * ca, 3.18 + 0.14 * sa)
    p1 = ((ARCH_R - 0.03) * ca, 3.18 + (ARCH_R - 0.03) * sa)
    b.sweep_uy([p0, p1], [(-0.012, -0.012), (0.012, -0.012), (0.012, 0.028), (-0.012, 0.028)], closed=False)

hub_path = [(0.14 * cos(pi * i / 10), 3.18 + 0.14 * sin(pi * i / 10)) for i in range(11)]
b.sweep_uy(hub_path, [(-0.020, -0.015), (0.020, -0.015), (0.020, 0.038), (-0.020, 0.038)], closed=False)


# 5. FOUR sculpted weathered brown-grey carved timber S-scroll acanthus-leaf corbel brackets (07.jpg!)
def add_spiral_volute(u_flank, y_c, z_c, r_outer, thick, flip_y=1.0):
    """Tightly curled carved 1.3-turn spiral volute relief nested on the side cheek of the S-scroll."""
    steps = 14
    rows = []
    for i in range(steps + 1):
        t = i / steps
        ang = t * 2.65 * pi
        rad = r_outer * (1.0 - 0.72 * t)
        w_rib = 0.012 * (1.0 - 0.45 * t)
        cy = y_c + flip_y * rad * sin(ang)
        cz = z_c + rad * cos(ang)
        ny = flip_y * sin(ang)
        nz = cos(ang)
        u0 = u_flank
        u1 = u_flank + thick * (1.0 - 0.25 * t)
        pts = [
            (u0, cy - ny * w_rib, cz - nz * w_rib),
            (u1, cy - ny * w_rib * 0.7, cz - nz * w_rib * 0.7),
            (u1, cy + ny * w_rib * 0.7, cz + nz * w_rib * 0.7),
            (u0, cy + ny * w_rib, cz + nz * w_rib),
        ]
        if thick < 0:
            pts.reverse()
        rows.append(b.row(pts))
    b.loft(rows, closed=True, cap_ends=True)


def add_acanthus_frond(u0, y0, z_base, angle_deg, length, half_w, z_peak, droop=0.0):
    """Sculpt ONE broad classical carved acanthus leaf frond matching 07.jpg:
    broad scalloped lobes curving gracefully downward (not spiky starbursts!), bold central midrib vein,
    concave leaf flutes, carved side vein ribs, and crisp recessed margins for deep carved wood shadow."""
    ang = radians(angle_deg)
    du, dy = sin(ang), -cos(ang)
    pu, py = cos(ang), sin(ang)

    # 7 stations along the frond: broad scalloped classical acanthus profile tapering to a neat leaf point
    stations = [
        (0.00, 0.45, 0.36),
        (0.20, 0.92, 0.80),
        (0.36, 0.78, 0.88),  # soft acanthus scallop notch 1
        (0.54, 1.00, 1.00),  # broad full middle acanthus lobe
        (0.72, 0.76, 0.86),  # soft acanthus scallop notch 2
        (0.86, 0.64, 0.66),  # rounded upper tip lobe
        (1.00, 0.14, 0.30),  # neat classical carved tip
    ]

    rows = []
    for t, wf, hf in stations:
        # Gentle downward droop along outer splayed leaves so the cluster hugs a classic shield/heart outline (07.jpg!)
        cx = u0 + du * length * t * (1.0 - 0.14 * droop * t)
        cy = y0 + dy * length * t - droop * 0.032 * t * t
        w = half_w * wf
        z_arch = z_base + (z_peak - z_base) * hf + 0.015 * sin(pi * t)
        z_rib = z_arch + 0.010 * (1.0 - 0.50 * t)       # carved central vein ridge
        z_chl = z_arch - 0.006 * (1.0 - 0.40 * t)       # concave leaf channel beside vein
        z_sub = z_arch + 0.003 * (1.0 - 0.45 * t)       # raised outer scalloped leaf margin
        z_bk = z_base - 0.010                           # recessed carved groove separating adjacent leaves

        rows.append(b.row([
            (cx - pu * w * 0.86, cy - py * w * 0.86, z_bk),
            (cx + pu * w * 0.86, cy + py * w * 0.86, z_bk),
            (cx + pu * w,        cy + py * w,        z_sub),
            (cx + pu * w * 0.50, cy + py * w * 0.50, z_chl),
            (cx,                 cy,                 z_rib),
            (cx - pu * w * 0.50, cy - py * w * 0.50, z_chl),
            (cx - pu * w,        cy - py * w,        z_sub),
        ]))
    b.loft(rows, closed=False, cap_ends=True)


for u_corbel in (-1.23, -0.82, 0.82, 1.23):
    # A. Graceful S-scroll 3-reed fluted body (y = 2.33 .. 3.01)
    s_curve = [
        (3.01, 0.248, 0.148),
        (2.96, 0.290, 0.152),
        (2.87, 0.270, 0.146),
        (2.74, 0.214, 0.136),
        (2.60, 0.186, 0.132),
        (2.50, 0.234, 0.142),
        (2.42, 0.292, 0.156),
        (2.36, 0.270, 0.150),
        (2.32, 0.216, 0.138),
    ]
    rows = []
    for y, d_front, w_c in s_curve:
        hw = w_c / 2.0
        rows.append(b.row([
            (u_corbel - hw, y, 0.088),
            (u_corbel + hw, y, 0.088),
            (u_corbel + hw, y, d_front - 0.014),
            (u_corbel + hw * 0.86, y, d_front + 0.004),
            (u_corbel + hw * 0.68, y, d_front + 0.012),
            (u_corbel + hw * 0.48, y, d_front + 0.002),
            (u_corbel + hw * 0.34, y, d_front - 0.011),
            (u_corbel + hw * 0.18, y, d_front + 0.004),
            (u_corbel, y, d_front + 0.014),
            (u_corbel - hw * 0.18, y, d_front + 0.004),
            (u_corbel - hw * 0.34, y, d_front - 0.011),
            (u_corbel - hw * 0.48, y, d_front + 0.002),
            (u_corbel - hw * 0.68, y, d_front + 0.012),
            (u_corbel - hw * 0.86, y, d_front + 0.004),
            (u_corbel - hw, y, d_front - 0.014),
        ]))
    b.loft(rows, closed=False, cap_ends=True)

    # B. Tightly curled spiral volute relief ribbons on both scroll cheeks (07.jpg)
    for sx in (-1.0, 1.0):
        add_spiral_volute(u_corbel + sx * 0.072, 2.91, 0.202, 0.052, sx * 0.017, flip_y=1.0)
        add_spiral_volute(u_corbel + sx * 0.074, 2.41, 0.212, 0.060, sx * 0.019, flip_y=-1.0)

    # C. Recessed dark-carved wooden backing cushion hugging the classic heart/shield rosette outline
    bed_rows = []
    for t, bw, bd in (
        (0.00, 0.140, 0.128),
        (0.28, 0.188, 0.136),
        (0.64, 0.168, 0.132),
        (0.88, 0.110, 0.122),
        (1.00, 0.048, 0.112),
    ):
        yy = 2.34 - 0.40 * t
        bed_rows.append(b.row([
            (u_corbel - bw / 2.0, yy, 0.088),
            (u_corbel + bw / 2.0, yy, 0.088),
            (u_corbel + bw * 0.45, yy, bd),
            (u_corbel - bw * 0.45, yy, bd),
        ]))
    b.loft(bed_rows, closed=False, cap_ends=True)

    # D. UPPER LAYER: 5 broad overlapping scalloped acanthus leaf fronds radiating tightly below the scroll (07.jpg!)
    upper_fan = [
        (-58.0, 0.132, 0.030, 0.205, 0.8),
        (-30.0, 0.156, 0.034, 0.228, 0.4),
        (  0.0, 0.168, 0.036, 0.242, 0.0),
        ( 30.0, 0.156, 0.034, 0.228, 0.4),
        ( 58.0, 0.132, 0.030, 0.205, 0.8),
    ]
    for ang_d, l_len, hw, zp, drp in upper_fan:
        add_acanthus_frond(u_corbel, 2.348, 0.134, ang_d, l_len, hw, zp, droop=drp)

    # E. SLEEK SCALLOPED CURLED-OVER CENTRAL ACANTHUS FOLD (graceful wavy lip, NOT a chunky brick! 07.jpg)
    curl_rows = []
    for t, cy, cz, cw in (
        (0.00, 2.212, 0.220, 0.072),
        (0.32, 2.196, 0.258, 0.094),
        (0.66, 2.178, 0.262, 0.092),
        (1.00, 2.164, 0.214, 0.062),
    ):
        chw = cw / 2.0
        curl_rows.append(b.row([
            (u_corbel - chw,        cy, 0.150),
            (u_corbel + chw,        cy, 0.150),
            (u_corbel + chw,        cy, cz - 0.014),
            (u_corbel + chw * 0.56, cy, cz + 0.004),
            (u_corbel + chw * 0.22, cy, cz - 0.005),
            (u_corbel,              cy, cz + 0.007),
            (u_corbel - chw * 0.22, cy, cz - 0.005),
            (u_corbel - chw * 0.56, cy, cz + 0.004),
            (u_corbel - chw,        cy, cz - 0.014),
        ]))
    b.loft(curl_rows, closed=False, cap_ends=True)

    # F. LOWER LAYER: 7 broad overlapping classical acanthus fronds in a neat shield/heart pendant (07.jpg!)
    #    Outer fronds droop gently downward so silhouette matches the real rounded carved acanthus cluster!
    lower_fan = [
        (-62.0, 0.128, 0.028, 0.188, 1.0),
        (-42.0, 0.168, 0.032, 0.210, 0.7),
        (-21.0, 0.204, 0.035, 0.228, 0.3),
        (  0.0, 0.236, 0.040, 0.244, 0.0),
        ( 21.0, 0.204, 0.035, 0.228, 0.3),
        ( 42.0, 0.168, 0.032, 0.210, 0.7),
        ( 62.0, 0.128, 0.028, 0.188, 1.0),
    ]
    for ang_d, l_len, hw, zp, drp in lower_fan:
        add_acanthus_frond(u_corbel, 2.180, 0.122, ang_d, l_len, hw, zp, droop=drp)

b.export("FlagstaffEntranceArch", "fhEntranceArch", bevel=0.0, split_angle=0.86)
