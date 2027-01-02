"""blender -b --factory-startup --python-exit-code 1 -P studio/tools/chun-yeung-st/tram_hardware.py -- src/landmarks/chun-yeung-st/close/tram-hardware.js
Sculpted cast-steel & chrome mechanical hardware for Hong Kong Tramways No. 120:
- Curved slatted steel cowcatcher life-guard fender scoops at front & rear (y = 0.14 .. 0.38 m)
- 4-wheel Brill-style cast-steel bogie truck frame, coil springs, brake shoes & flanged steel wheels
  matching the exact 1,067 mm (3 ft 6 in) Hong Kong Tramways track gauge (u = +/-0.5335 m, wheel bottom y = 0.0!)
- Rooftop spring-loaded trolley base + angled tapered steel trolley pole + brass collector harp/wheel
  rising from roof center (y = 4.62 m) up to kiss the overhead catenary contact wire at y = 5.65 m!
- Front & rear round chrome headlamp bezels, twin tail-lamp housings, boarding door grab rails & wing mirrors.
"""
import sys

sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from mesh_util import MeshBuilder

b = MeshBuilder()

HW = 0.99
HL = 4.445
HALF_GAUGE = 0.5335  # 1,067 mm exact Hong Kong Tramways track gauge!


# 1. Curved Slatted Steel Cowcatcher Life-Guard Fender Grates (front & rear, verified 04_tram_120_2018.jpg!)
for sd in (-1.0, 1.0):
    # Outer curved perimeter U-bar sweeping out past bumper at y = 0.15 m
    hoop_pts = []
    nh = 14
    for i in range(nh + 1):
        a = -pi * 0.48 + pi * 0.96 * i / nh
        u = 0.80 * sin(a)
        d = sd * (HL - 0.18 + 0.34 * cos(a))
        hoop_pts.append((u, 0.155, d))
    b.poly_tube(hoop_pts, 0.022, segs=8, cap=True)
    # Rear crossbar & upper hinge beam under tram apron
    b.tube((-0.78, 0.155, sd * (HL - 0.18)), (0.78, 0.155, sd * (HL - 0.18)), 0.022, 0.022, segs=8)
    b.tube((-0.72, 0.44, sd * (HL - 0.28)), (0.72, 0.44, sd * (HL - 0.28)), 0.024, 0.024, segs=8)
    # 7 curved cradle slats & support struts
    for k in range(-3, 4):
        uu = k * 0.23
        c_ang = max(0.0, 1.0 - (uu / 0.82) ** 2) ** 0.5
        d_tip = sd * (HL - 0.18 + 0.33 * c_ang)
        d_mid = sd * (HL - 0.20)
        d_top = sd * (HL - 0.30)
        b.poly_tube([(uu, 0.155, d_tip), (uu, 0.165, d_mid), (uu, 0.44, d_top)], 0.014, segs=6, cap=True)
    # Front/rear heavy steel bumper skirt strip
    b.box(0.0, 0.48, sd * (HL + 0.01), 1.62, 0.09, 0.06)

# 2. Underbody 4-Wheel Brill-Style Cast-Steel Bogie Truck & Flanged Steel Wheels (resting on y = 0.0!)
WHEEL_R = 0.34
AXLE_Y = WHEEL_R
for wd in (-1.28, 1.28):
    # Solid steel axle shaft
    b.tube((-HALF_GAUGE - 0.16, AXLE_Y, wd), (HALF_GAUGE + 0.16, AXLE_Y, wd), 0.055, 0.055, segs=10)
    for su in (-1.0, 1.0):
        wu = su * HALF_GAUGE
        # Flanged tram wheel tread + inner flange (axis along X!)
        # Build wheel as lofted rings along u
        wheel_prof = [
            (wu - su * 0.06, 0.34),
            (wu - su * 0.04, 0.34),
            (wu - su * 0.03, 0.365),  # inner rail flange
            (wu - su * 0.01, 0.365),
            (wu + su * 0.005, 0.34),
            (wu + su * 0.055, 0.335),
        ]
        rows = []
        for uu, rr in wheel_prof:
            ring = []
            for j in range(18):
                a = 2.0 * pi * j / 18
                ring.append((uu, AXLE_Y + rr * cos(a), wd + rr * sin(a)))
            rows.append(b.row(ring))
        b.loft(rows, closed=False, cap_ends=True)
        # Axle journal box & coil spring housing outside each wheel
        b.box(su * (HALF_GAUGE + 0.15), AXLE_Y + 0.06, wd, 0.16, 0.24, 0.24)
        b.tube((su * (HALF_GAUGE + 0.15), AXLE_Y + 0.16, wd), (su * (HALF_GAUGE + 0.15), 0.56, wd), 0.065, 0.065, segs=8)

# Cast-steel truck longitudinal side-frames & traction motor casing
for su in (-1.0, 1.0):
    fu = su * (HALF_GAUGE + 0.15)
    b.box(fu, 0.42, 0.0, 0.10, 0.18, 3.36)
    b.box(fu, 0.26, 0.0, 0.08, 0.10, 2.20)
    # 4 mid-frame coil springs
    for sd in (-0.52, 0.52):
        b.tube((fu, 0.30, sd), (fu, 0.56, sd), 0.058, 0.058, segs=8)
b.box(0.0, 0.38, 0.0, 0.96, 0.26, 2.35)  # Central underfloor traction motor / air tank housing

# 3. Sculpted Rooftop Spring Trolley Base + Angled Steel Trolley Pole + Brass Collector Wheel
# Contacts overhead catenary wire cleanly at y = 5.65 m!
b.box(0.0, 4.61, -0.45, 0.46, 0.10, 0.64)  # Base insulated plank
b.tube((0.0, 4.66, -0.45), (0.0, 4.82, -0.45), 0.13, 0.11, segs=12)  # Swivel turret
# Twin coil tension springs on turret
for su in (-0.12, 0.12):
    b.tube((su, 4.74, -0.22), (su, 4.82, -0.68), 0.036, 0.036, segs=8)
# Tapered steel trolley pole sweeping backward & upward from turret (0, 4.78, -0.48) to wire (0, 5.65, -2.62)!
pole_pts = [
    (0.0, 4.78, -0.48),
    (0.0, 5.02, -1.02),
    (0.0, 5.26, -1.56),
    (0.0, 5.48, -2.10),
    (0.0, 5.63, -2.58),
]
b.poly_tube(pole_pts, [0.032, 0.027, 0.023, 0.019, 0.015], segs=8, cap=True)
# Trolley harp yoke & collector wheel kissing overhead wire at y = 5.65 m
b.tube((0.0, 5.61, -2.56), (0.0, 5.67, -2.68), 0.022, 0.018, segs=6)
b.tube((-0.05, 5.645, -2.64), (0.05, 5.645, -2.64), 0.052, 0.052, segs=12)
# Trolley retriever rope curving gently down to rear roof hook
rope_pts = [
    (0.0, 5.60, -2.58),
    (0.02, 5.20, -3.10),
    (0.02, 4.88, -3.65),
    (0.0, 4.62, -4.18),
]
b.poly_tube(rope_pts, 0.008, segs=5, cap=True)

# 4. Chrome Round Headlamp Bezels, Twin Red-Amber Tail-Lamp Housings, Door Grab Rails & Wing Mirrors (34.jpg!)
for sd in (-1.0, 1.0):
    # Centered classic round headlamp chrome bezel (y = 0.94 m, prominent projecting collar per 34.jpg!)
    hl_ring = []
    for k in range(3):
        dd = sd * (HL - 0.01 + k * 0.040)
        rr = 0.165 if k < 2 else 0.150
        ring = []
        for j in range(16):
            a = 2.0 * pi * j / 16
            ring.append((rr * cos(a), 0.94 + rr * sin(a), dd))
        hl_ring.append(b.row(ring))
    b.loft(hl_ring, closed=False, cap_ends=True)
    # TWIN side-by-side lower signal/tail lamp pods on BOTH left & right (red + amber per 34.jpg!)
    for su in (-0.79, -0.66, 0.66, 0.79):
        b.tube((su, 0.78, sd * (HL - 0.02)), (su, 0.78, sd * (HL + 0.045)), 0.042, 0.036, segs=10)
    # Distinct side wing mirrors mounted on angled brackets outside front/rear driver cabs (34.jpg!)
    for su in (-1.0, 1.0):
        b.tube((su * (HW - 0.02), 2.18, sd * (HL - 0.42)), (su * (HW + 0.22), 2.14, sd * (HL - 0.30)), 0.014, 0.014, segs=6)
        b.tube((su * (HW - 0.02), 1.92, sd * (HL - 0.42)), (su * (HW + 0.22), 1.94, sd * (HL - 0.30)), 0.012, 0.012, segs=6)
        b.box(su * (HW + 0.23), 2.04, sd * (HL - 0.30), 0.045, 0.28, 0.13)
    # Vertical chrome boarding doorway grab rails
    for su in (-1.0, 1.0):
        b.tube((su * (HW - 0.05), 0.68, sd * 3.44), (su * (HW - 0.05), 2.16, sd * 3.44), 0.016, 0.016, segs=6)
        b.tube((su * (HW - 0.05), 0.68, sd * 4.10), (su * (HW - 0.05), 2.16, sd * 4.10), 0.016, 0.016, segs=6)

b.export("HKTram120Hardware", "cyTramHardware", bevel=0.0, split_angle=0.58)
