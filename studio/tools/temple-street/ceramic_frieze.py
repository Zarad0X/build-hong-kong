"""blender -b --factory-startup --python-exit-code 1 -P studio/tools/temple-street/ceramic_frieze.py -- src/landmarks/temple-street/close/ceramic-frieze.js
Sculpted 3D high-relief Shiwan glazed ceramic frieze triad (廟街牌樓三幅石灣彩釉陶塑浮雕花板)
mounted beneath the central archway plaque and flanking bays on both south and north faces
(verified in 01.jpg, 04.jpg, 46.jpg).

Includes ALL THREE panels as solid watertight half-beam slabs (z in [0.0, 0.156], relief to 0.190)
so mounting South at z=+0.002 and North at z=-0.002 forms a solid 0.316 m deep frieze crossbeam
recessed cleanly behind the prominent protruding red square columns (z = ±0.31 m):
  - Center panel (x in [-1.64, +1.64], y in [-0.39, +0.39]): continuous dark-jade ceramic top &
    bottom rails decorated edge-to-edge with raised warm terracotta-orange floral vine scrolls,
    diamond rosettes, and a continuous rounded-end orange ribbon molding (ZERO gold grid boxes!),
    enclosing high-relief sculpted bamboo grove, craggy Taihu scholar rocks, perched polychrome
    birds, multi-layered peony blooms, and gnarled twisted plum-blossom boughs.
  - Left flank panel (x in [-2.75, -1.95], y in [-0.39, +0.39]): continuous green-ground orange
    floral scrollwork & ribbon rails enclosing a 3D coiled golden imperial dragon facing a phoenix.
  - Right flank panel (x in [+1.95, +2.75], y in [-0.39, +0.39]): mirrored dragon & phoenix relief.

Clean non-overlapping UV atlas (mapped to a 2048x1024 Shiwan ceramic glaze color + normal + roughness set):
  - Center panel -> u in [0.004, 0.996], v in [0.506, 0.996]
  - Left flank   -> u in [0.004, 0.494], v in [0.004, 0.494]
  - Right flank  -> u in [0.506, 0.996], v in [0.004, 0.494]
"""
import sys

sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from mesh_util import MeshBuilder

b = MeshBuilder()

H = 0.78
HH = H * 0.5
CW = 3.28
CHW = CW * 0.5
SX0, SX1 = 1.95, 2.75
SW = SX1 - SX0
SLAB_D = 0.156       # watertight half-beam depth (front face at z = SLAB_D)
Z_FACE = SLAB_D


def relief_mound(cx, cy, rx, ry, h_max, z0=Z_FACE - 0.002, segs=8, rot=0.0, skew=0.0):
    """Add a sculpted 3D organic ceramic relief boss/petal/rock protruding toward +Z."""
    ca, sa = cos(rot), sin(rot)

    def pt(r_s, z_v, off_x=0.0, off_y=0.0):
        pts = []
        for i in range(segs):
            a = 2.0 * pi * i / segs
            lx = rx * r_s * cos(a)
            ly = ry * r_s * sin(a)
            jag = 1.0 + skew * (0.18 * sin(3.0 * a + cx * 7.0) + 0.12 * cos(5.0 * a + cy * 9.0))
            lx *= jag
            ly *= jag
            pts.append((cx + off_x + lx * ca - ly * sa, cy + off_y + lx * sa + ly * ca, z_v))
        return b.row(pts)

    r0 = pt(1.00, z0)
    r1 = pt(0.72, z0 + h_max * 0.72)
    r2 = pt(0.28, z0 + h_max)
    b.loft([r0, r1, r2], closed=False, cap_ends=True)


def relief_stem(pts_xy, rad, z0=Z_FACE + 0.008, segs=6):
    """Sweep a raised 3D ceramic relief branch, dragon coil, wing arc, or scroll rib."""
    if isinstance(rad, (int, float)):
        pts3 = [(x, y, z0) for x, y in pts_xy]
        b.poly_tube(pts3, float(rad), segs=segs, cap=True)
    else:
        pts3 = [(x, y, z0 + 0.008 * (i / max(1, len(pts_xy) - 1))) for i, (x, y) in enumerate(pts_xy)]
        b.poly_tube(pts3, rad, segs=segs, cap=True)


def scroll_motif(cx, ry, span_w):
    """Sculpt flowing continuous ceramic vine-scroll relief directly on green ceramic bed (NO box frame!)."""
    relief_mound(cx, ry, min(0.044, span_w * 0.17), 0.030, 0.022, z0=Z_FACE + 0.006, segs=7)
    for sx in (-1.0, 1.0):
        s_pts = [
            (cx + sx * span_w * 0.09, ry),
            (cx + sx * span_w * 0.22, ry + 0.038),
            (cx + sx * span_w * 0.37, ry + 0.018),
            (cx + sx * span_w * 0.34, ry - 0.030),
            (cx + sx * span_w * 0.18, ry - 0.036),
        ]
        relief_stem(s_pts, 0.010, z0=Z_FACE + 0.011, segs=5)


def diamond_rosette(cx, ry, span_w):
    """Sculpt raised ceramic diamond floral medallion directly on green ceramic bed (01.jpg!)."""
    hw = span_w * 0.40
    hh = 0.056
    dia_pts = [
        (cx - hw, ry), (cx, ry + hh), (cx + hw, ry), (cx, ry - hh), (cx - hw, ry)
    ]
    relief_stem(dia_pts, 0.009, z0=Z_FACE + 0.012, segs=5)
    relief_mound(cx, ry, min(0.050, span_w * 0.19), 0.032, 0.024, z0=Z_FACE + 0.008, segs=7)


def continuous_ribbon_band(x0, x1, ry):
    """Sculpt ONE continuous curved-end raised orange ceramic ribbon on the smooth green ceramic bed."""
    xm = (x0 + x1) * 0.5
    w = x1 - x0
    # Smooth pillowed continuous green ceramic bed
    b.box(xm, ry, Z_FACE + 0.004, w, 0.132, 0.010)
    # Continuous rounded-end raised top & bottom ceramic ribbon (NO grid boxes!)
    pad = 0.04
    hh = 0.046
    top_pts = [
        (x0 + pad, ry - hh), (x0 + pad * 0.3, ry), (x0 + pad, ry + hh),
        (x1 - pad, ry + hh), (x1 - pad * 0.3, ry), (x1 - pad, ry - hh),
        (x0 + pad, ry - hh),
    ]
    relief_stem(top_pts, 0.008, z0=Z_FACE + 0.012, segs=5)


def peony_rosette(cx, cy, rad, z0=Z_FACE + 0.010):
    """Sculpt a multi-tiered ruffled Shiwan ceramic peony blossom (outer petals + inner crown)."""
    for k in range(5):
        a = 2.0 * pi * k / 5.0 + cx * 3.0
        px, py = cx + cos(a) * rad * 0.52, cy + sin(a) * rad * 0.48
        relief_mound(px, py, rad * 0.48, rad * 0.38, 0.024, z0=z0, segs=6, rot=a)
    relief_mound(cx, cy, rad * 0.42, rad * 0.38, 0.032, z0=z0 + 0.010, segs=7)


def taihu_rock(cx, cy, w, h, z0=Z_FACE, peaks=5):
    """Sculpt craggy faceted Lingnan Taihu scholar rockery (NEVER a smooth round dome!)."""
    for k in range(peaks):
        frac = (k / max(1, peaks - 1)) - 0.5
        px = cx + frac * w * 0.72
        py = cy + (0.35 - abs(frac) * 0.55) * h + (0.018 if k % 2 == 0 else -0.012)
        rx = w * (0.20 + 0.07 * (1.0 - abs(frac)))
        ry = h * (0.42 + 0.14 * (k % 2))
        hz = 0.030 + 0.018 * (1.0 - abs(frac))
        relief_mound(px, py, rx, ry, hz, z0=z0, segs=6, rot=frac * 0.6, skew=0.65)


# ============================================================================
# PART A: CENTRAL BIRD-AND-FLOWER SHIWAN CERAMIC RELIEF FRIEZE (3.28 x 0.78 m)
# ============================================================================
b.box(0.0, 0.0, SLAB_D * 0.5, CW, H, SLAB_D)

# Continuous top & bottom green-ground orange-floral ceramic rails (01.jpg & 04.jpg — 25% top / 50% center / 25% bottom!)
for sy in (-1.0, 1.0):
    ry = sy * 0.292
    # Continuous top & bottom raised ceramic edge moldings running unbroken edge-to-edge
    b.box(0.0, sy * 0.381, Z_FACE + 0.008, CW, 0.018, 0.022)
    b.box(0.0, sy * 0.200, Z_FACE + 0.008, CW, 0.018, 0.022)
    # Continuous smooth green ceramic rail bed across full central bay
    b.box(0.0, ry, Z_FACE + 0.003, CW, 0.164, 0.008)
    # Left & right continuous floral-scroll clusters: [scroll] [diamond rosette] [scroll]
    span = 0.312
    for side_x in (-1.0, 1.0):
        scroll_motif(side_x * 1.46, ry, span)
        diamond_rosette(side_x * 1.15, ry, span)
        scroll_motif(side_x * 0.84, ry, span)
    # Middle continuous jade-green band bordered by ONE unbroken curved-end orange ceramic ribbon
    continuous_ribbon_band(-0.68, 0.68, ry)

# Zone 1 (Left: x = -1.58 .. -0.78): Craggy blue-teal scholar rocks, delicate bamboo grove & pheasant bird
taihu_rock(-1.16, -0.155, 0.78, 0.115, z0=Z_FACE - 0.001, peaks=6)
for bx, lean in [(-1.52, 0.04), (-1.40, -0.03), (-1.28, 0.05), (-1.16, 0.02)]:
    relief_stem([(bx, -0.19), (bx + lean, 0.01), (bx + lean * 0.4, 0.19)], 0.010, z0=Z_FACE + 0.006, segs=5)
    for ly, ang in [(-0.07, 0.42), (0.04, -0.38), (0.13, 0.32)]:
        for sgn in (-1.0, 1.0):
            relief_mound(bx + sgn * 0.052, ly, 0.050, 0.011, 0.014, z0=Z_FACE + 0.008, segs=5, rot=sgn * ang)

# Sculpted pheasant/magpie bird perched on left blue rock (x = -0.96, y = -0.02)
relief_mound(-0.96, -0.01, 0.088, 0.040, 0.038, z0=Z_FACE + 0.006, segs=8, rot=-0.22)
relief_mound(-0.98, 0.00, 0.068, 0.024, 0.022, z0=Z_FACE + 0.028, segs=6, rot=-0.30)
relief_mound(-0.87, 0.04, 0.030, 0.028, 0.034, z0=Z_FACE + 0.012, segs=6)
relief_stem([(-1.04, -0.01), (-1.18, 0.06), (-1.32, 0.15)], [0.018, 0.013, 0.007], z0=Z_FACE + 0.012, segs=5)
relief_stem([(-1.03, -0.03), (-1.17, 0.01), (-1.28, 0.09)], [0.014, 0.010, 0.006], z0=Z_FACE + 0.010, segs=5)

# Zone 2 (Center: x = -0.74 .. +0.68): Craggy terracotta-rust Taihu mountain rockery, ruffled peonies & second bird
taihu_rock(-0.18, -0.105, 0.68, 0.175, z0=Z_FACE, peaks=7)
taihu_rock(0.38, -0.145, 0.56, 0.110, z0=Z_FACE - 0.001, peaks=5)
for fx, fy, rad in [
    (-0.62, 0.04, 0.056), (-0.42, 0.11, 0.060), (-0.22, 0.09, 0.058),
    (-0.02, 0.11, 0.062), (0.14, 0.04, 0.054), (-0.34, -0.02, 0.050),
]:
    peony_rosette(fx, fy, rad, z0=Z_FACE + 0.010)
for ox, dx in [(0.16, -0.08), (0.24, 0.06), (0.34, -0.05), (0.46, 0.08)]:
    relief_stem([(ox, -0.16), (ox + dx * 0.5, 0.02), (ox + dx, 0.16)], [0.011, 0.009, 0.005], z0=Z_FACE + 0.008, segs=5)
relief_mound(0.54, -0.02, 0.078, 0.036, 0.036, z0=Z_FACE + 0.008, segs=8, rot=0.28)
relief_mound(0.46, 0.03, 0.028, 0.026, 0.032, z0=Z_FACE + 0.012, segs=6)
relief_stem([(0.60, -0.04), (0.72, 0.03), (0.80, 0.12)], [0.015, 0.011, 0.006], z0=Z_FACE + 0.012, segs=5)

# Zone 3 (Right: x = +0.76 .. +1.58): Gnarled twisted ancient plum-blossom boughs, blossoms & songbirds
relief_stem(
    [(1.56, -0.14), (1.38, -0.06), (1.25, 0.03), (1.06, 0.01), (0.92, 0.10), (0.78, 0.14)],
    [0.026, 0.022, 0.019, 0.016, 0.013, 0.009], z0=Z_FACE + 0.008, segs=6
)
relief_stem([(1.26, 0.02), (1.36, 0.11), (1.50, 0.15)], [0.015, 0.011, 0.007], z0=Z_FACE + 0.010, segs=5)
relief_stem([(1.08, 0.02), (0.98, -0.08), (0.84, -0.13)], [0.014, 0.011, 0.007], z0=Z_FACE + 0.010, segs=5)
relief_stem([(1.35, -0.05), (1.46, -0.01), (1.54, 0.06)], [0.012, 0.009, 0.006], z0=Z_FACE + 0.009, segs=5)
for bx, by in [
    (0.82, 0.14), (0.94, 0.11), (1.06, 0.08), (1.18, 0.14), (1.34, 0.13),
    (1.48, 0.12), (1.44, 0.03), (1.28, -0.03), (1.14, -0.07), (0.96, -0.10),
    (0.86, -0.04), (1.02, 0.03), (1.40, -0.11), (1.20, 0.04),
]:
    relief_mound(bx, by, 0.026, 0.024, 0.022, z0=Z_FACE + 0.012, segs=6)
relief_mound(1.02, 0.06, 0.052, 0.026, 0.032, z0=Z_FACE + 0.014, segs=7, rot=-0.20)
relief_mound(1.32, -0.08, 0.052, 0.026, 0.030, z0=Z_FACE + 0.014, segs=7, rot=0.22)


# ============================================================================
# PART B: LEFT & RIGHT FLANK DRAGON-AND-PHOENIX SHIWAN CERAMIC RELIEF PANELS
#         (x in [-2.75, -1.95] and [+1.95, +2.75], y in [-0.39, +0.39])
# ============================================================================
for side in (-1.0, 1.0):
    xc = side * (SX0 + SW * 0.5)
    b.box(xc, 0.0, SLAB_D * 0.5, SW, H, SLAB_D)

    # Continuous green-ground orange-floral ceramic top & bottom rails (01.jpg & 46.jpg!)
    for sy in (-1.0, 1.0):
        ry = sy * 0.292
        b.box(xc, sy * 0.381, Z_FACE + 0.008, SW, 0.018, 0.022)
        b.box(xc, sy * 0.200, Z_FACE + 0.008, SW, 0.018, 0.022)
        b.box(xc, ry, Z_FACE + 0.003, SW, 0.164, 0.008)
        # Outer 64% = continuous scrolling floral relief; inner 36% = continuous jade ribbon strip!
        scroll_motif(side * (SX1 - SW * 0.17), ry, SW * 0.31)
        scroll_motif(side * (SX1 - SW * 0.47), ry, SW * 0.31)
        x_in_a = side * (SX0 + 0.02)
        x_in_b = side * (SX0 + SW * 0.35)
        continuous_ribbon_band(min(x_in_a, x_in_b), max(x_in_a, x_in_b), ry)

    def fx(u_loc):
        return side * (SX1 - (u_loc + 1.0) * 0.5 * SW)

    # 1. Outer side: Smooth flowing 3D S-coiled Golden Imperial Dragon (龍) facing inward!
    dragon_spine = [
        (fx(-0.88), -0.06), (fx(-0.82),  0.04), (fx(-0.72),  0.10),
        (fx(-0.62),  0.06), (fx(-0.54), -0.04), (fx(-0.44), -0.08),
        (fx(-0.34), -0.02), (fx(-0.26),  0.07), (fx(-0.18),  0.08),
        (fx(-0.11),  0.04),
    ]
    relief_stem(dragon_spine, [0.014, 0.020, 0.026, 0.028, 0.028, 0.026, 0.026, 0.028, 0.028, 0.030], z0=Z_FACE + 0.010, segs=7)
    relief_mound(fx(-0.08), 0.04, 0.048, 0.038, 0.040, z0=Z_FACE + 0.012, segs=7)
    relief_stem([(fx(-0.13), 0.08), (fx(-0.22), 0.15)], 0.009, z0=Z_FACE + 0.020, segs=5)
    relief_stem([(fx(-0.58), -0.05), (fx(-0.66), -0.14), (fx(-0.54), -0.16)], 0.011, z0=Z_FACE + 0.010, segs=5)
    relief_stem([(fx(-0.34), -0.05), (fx(-0.26), -0.14), (fx(-0.14), -0.15)], 0.011, z0=Z_FACE + 0.010, segs=5)
    relief_mound(fx(-0.78), -0.13, 0.058, 0.024, 0.022, z0=Z_FACE + 0.004, segs=6)
    relief_mound(fx(-0.46),  0.13, 0.056, 0.022, 0.022, z0=Z_FACE + 0.004, segs=6)
    relief_mound(fx(-0.16), -0.14, 0.050, 0.022, 0.022, z0=Z_FACE + 0.004, segs=6)

    # 2. Inner side: Sculpted 3D Soaring Polychrome Phoenix (鳳) facing dragon!
    relief_mound(fx(0.28), -0.01, 0.076, 0.040, 0.040, z0=Z_FACE + 0.010, segs=8, rot=-side * 0.25)
    relief_mound(fx(0.14),  0.05, 0.034, 0.030, 0.036, z0=Z_FACE + 0.014, segs=6)
    relief_stem([(fx(0.26), 0.02), (fx(0.42), 0.12), (fx(0.62), 0.15), (fx(0.80), 0.12), (fx(0.90), 0.06)], [0.022, 0.025, 0.022, 0.015, 0.009], z0=Z_FACE + 0.014, segs=6)
    relief_stem([(fx(0.32), 0.00), (fx(0.50), 0.06), (fx(0.70), 0.07), (fx(0.84), 0.03)], [0.018, 0.018, 0.014, 0.009], z0=Z_FACE + 0.012, segs=5)
    relief_stem([(fx(0.40), -0.04), (fx(0.60), -0.10), (fx(0.80), -0.06), (fx(0.92), 0.01)], [0.017, 0.015, 0.012, 0.008], z0=Z_FACE + 0.010, segs=5)
    relief_stem([(fx(0.42), -0.07), (fx(0.64), -0.15), (fx(0.86), -0.14)], [0.015, 0.013, 0.009], z0=Z_FACE + 0.009, segs=5)
    relief_mound(fx(0.02), -0.05, 0.028, 0.028, 0.030, z0=Z_FACE + 0.012, segs=7)


def uv_frieze(x, y, z):
    # mesh_util.py converts Blender coords back to architectural (u=x, height=y, depth=z)!
    v_norm = max(0.0, min(1.0, (y + HH) / H))
    if abs(x) <= CHW + 0.05:
        u_norm = max(0.0, min(1.0, (x + CHW) / CW))
        return (0.004 + 0.992 * u_norm, 0.506 + 0.490 * v_norm)
    elif x < 0.0:
        u_norm = max(0.0, min(1.0, (x + SX1) / SW))
        return (0.004 + 0.490 * u_norm, 0.004 + 0.490 * v_norm)
    else:
        u_norm = max(0.0, min(1.0, (x - SX0) / SW))
        return (0.506 + 0.490 * u_norm, 0.004 + 0.490 * v_norm)


b.export("TempleStreetCeramicFrieze", "tsCeramicFrieze", bevel=0.0, split_angle=0.88, uv_fn=uv_frieze)
