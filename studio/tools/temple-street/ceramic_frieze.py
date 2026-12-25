"""blender -b --factory-startup --python-exit-code 1 -P studio/tools/temple-street/ceramic_frieze.py -- src/landmarks/temple-street/close/ceramic-frieze.js
Sculpted 3D high-relief Shiwan glazed ceramic frieze triad (廟街牌樓三幅石灣彩釉陶塑浮雕花板)
mounted beneath the central archway plaque and flanking bays on both south and north faces
(verified in 01.jpg, 03.jpg, 46.jpg).

Includes ALL THREE panels in one cohesive sculpted high-relief mesh:
  - Center panel (x in [-1.59, +1.59], y in [-0.39, +0.39]): 9-cell dark-gold filigree & jade-tile
    molded top/bottom rails enclosing high-relief sculpted bamboo grove, craggy blue-teal &
    terracotta-rust Taihu scholar rocks, perched polychrome birds, multi-layered peony blooms,
    and gnarled twisted plum-blossom boughs.
  - Left flank panel (x in [-2.74, -1.97], y in [-0.39, +0.39]): ornate asymmetric filigree/jade
    rails enclosing a 3D coiled golden imperial dragon facing an outstretched soaring phoenix.
  - Right flank panel (x in [+1.97, +2.74], y in [-0.39, +0.39]): mirrored dragon & phoenix relief.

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
CW = 3.18
CHW = CW * 0.5
SX0, SX1 = 1.97, 2.74
SW = SX1 - SX0


def relief_mound(cx, cy, rx, ry, h_max, z0=0.014, segs=8, rot=0.0, skew=0.0):
    """Add a sculpted 3D organic ceramic relief boss/petal/rock protruding toward +Z."""
    ca, sa = cos(rot), sin(rot)

    def pt(r_s, z_v, off_x=0.0, off_y=0.0):
        pts = []
        for i in range(segs):
            a = 2.0 * pi * i / segs
            lx = rx * r_s * cos(a)
            ly = ry * r_s * sin(a)
            # Subtle craggy irregularity when skew != 0
            jag = 1.0 + skew * (0.18 * sin(3.0 * a + cx * 7.0) + 0.12 * cos(5.0 * a + cy * 9.0))
            lx *= jag
            ly *= jag
            pts.append((cx + off_x + lx * ca - ly * sa, cy + off_y + lx * sa + ly * ca, z_v))
        return b.row(pts)

    r0 = pt(1.00, z0)
    r1 = pt(0.72, z0 + h_max * 0.72)
    r2 = pt(0.28, z0 + h_max)
    b.loft([r0, r1, r2], closed=False, cap_ends=True)


def relief_stem(pts_xy, rad, z0=0.024, segs=6):
    """Sweep a raised 3D ceramic relief branch, dragon coil, wing arc, or scroll rib."""
    if isinstance(rad, (int, float)):
        pts3 = [(x, y, z0) for x, y in pts_xy]
        b.poly_tube(pts3, float(rad), segs=segs, cap=True)
    else:
        pts3 = [(x, y, z0 + 0.008 * (i / max(1, len(pts_xy) - 1))) for i, (x, y) in enumerate(pts_xy)]
        b.poly_tube(pts3, rad, segs=segs, cap=True)


def filigree_cell(cx, ry, cell_w, cell_h):
    """Sculpt a deeply carved dark-bronze & gold scrolling foliage filigree medallion plaque."""
    # Recessed dark frame + raised outer bevel rim
    b.box(cx, ry, 0.020, cell_w - 0.012, cell_h, 0.024)
    hw, hh = cell_w * 0.42, cell_h * 0.40
    # Raised undulating outer gilded border frame
    frame_pts = [
        (cx - hw, ry - hh), (cx + hw, ry - hh),
        (cx + hw, ry + hh), (cx - hw, ry + hh), (cx - hw, ry - hh),
    ]
    relief_stem(frame_pts, 0.008, z0=0.034, segs=5)
    # Central raised sculpted lotus-rosette boss + flanking S-scroll tendrils
    relief_mound(cx, ry, min(0.044, cell_w * 0.14), 0.030, 0.022, z0=0.032, segs=7)
    for sx in (-1.0, 1.0):
        s_pts = [
            (cx + sx * cell_w * 0.10, ry),
            (cx + sx * cell_w * 0.22, ry + 0.030),
            (cx + sx * cell_w * 0.34, ry + 0.012),
            (cx + sx * cell_w * 0.30, ry - 0.024),
            (cx + sx * cell_w * 0.18, ry - 0.028),
        ]
        relief_stem(s_pts, 0.009, z0=0.036, segs=5)


def jade_tile_cell(cx, ry, cell_w, cell_h):
    """Sculpt a pillowed, beveled glossy emerald-jade glazed ceramic border brick."""
    b.box(cx, ry, 0.018, cell_w - 0.014, cell_h, 0.020)
    # Pillowed central glazed ceramic crown that catches crisp specular highlights
    hw, hh = (cell_w - 0.034) * 0.5, (cell_h - 0.026) * 0.5
    r0 = b.row([(cx - hw, ry - hh, 0.028), (cx + hw, ry - hh, 0.028), (cx + hw, ry + hh, 0.028), (cx - hw, ry + hh, 0.028)])
    r1 = b.row([(cx - hw * 0.78, ry - hh * 0.68, 0.040), (cx + hw * 0.78, ry - hh * 0.68, 0.040), (cx + hw * 0.78, ry + hh * 0.68, 0.040), (cx - hw * 0.78, ry + hh * 0.68, 0.040)])
    b.loft([r0, r1], closed=False, cap_ends=True)


def peony_rosette(cx, cy, rad, z0=0.026):
    """Sculpt a multi-tiered ruffled Shiwan ceramic peony blossom (outer petals + inner crown)."""
    for k in range(5):
        a = 2.0 * pi * k / 5.0 + cx * 3.0
        px, py = cx + cos(a) * rad * 0.52, cy + sin(a) * rad * 0.48
        relief_mound(px, py, rad * 0.48, rad * 0.38, 0.024, z0=z0, segs=6, rot=a)
    relief_mound(cx, cy, rad * 0.42, rad * 0.38, 0.032, z0=z0 + 0.010, segs=7)


def taihu_rock(cx, cy, w, h, z0=0.016, peaks=5):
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
# PART A: CENTRAL BIRD-AND-FLOWER SHIWAN CERAMIC RELIEF FRIEZE (3.18 x 0.78 m)
# ============================================================================
b.box(0.0, 0.0, 0.008, CW, H, 0.016)

# Top & bottom deeply molded rails: EXACT 9 alternating cells (5 gold filigree + 4 jade tiles — 01.jpg!)
for sy in (-1.0, 1.0):
    ry = sy * 0.304
    b.box(0.0, sy * 0.381, 0.024, CW, 0.018, 0.042)
    b.box(0.0, sy * 0.222, 0.024, CW, 0.018, 0.042)
    n_cells = 9
    cw = (CW - 0.036) / n_cells
    for i in range(n_cells):
        cx = -CHW + 0.018 + (i + 0.5) * cw
        if i % 2 == 0:
            filigree_cell(cx, ry, cw, 0.138)
        else:
            jade_tile_cell(cx, ry, cw, 0.132)

# Zone 1 (Left: x = -1.55 .. -0.78): Craggy blue-teal scholar rocks, delicate bamboo grove & pheasant bird
taihu_rock(-1.14, -0.155, 0.78, 0.115, z0=0.015, peaks=6)
for bx, lean in [(-1.49, 0.04), (-1.38, -0.03), (-1.27, 0.05), (-1.16, 0.02)]:
    relief_stem([(bx, -0.19), (bx + lean, 0.01), (bx + lean * 0.4, 0.19)], 0.010, z0=0.022, segs=5)
    # Delicate angled bamboo leaf blades arching diagonally (NOT a horizontal grid!)
    for ly, ang in [(-0.07, 0.42), (0.04, -0.38), (0.13, 0.32)]:
        for sgn in (-1.0, 1.0):
            relief_mound(bx + sgn * 0.052, ly, 0.050, 0.011, 0.014, z0=0.024, segs=5, rot=sgn * ang)

# Sculpted pheasant/magpie bird perched on left blue rock (x = -0.96, y = -0.02)
relief_mound(-0.96, -0.01, 0.088, 0.040, 0.038, z0=0.022, segs=8, rot=-0.22)
relief_mound(-0.98, 0.00, 0.068, 0.024, 0.022, z0=0.044, segs=6, rot=-0.30)  # raised wing
relief_mound(-0.87, 0.04, 0.030, 0.028, 0.034, z0=0.028, segs=6)              # head
relief_stem([(-1.04, -0.01), (-1.18, 0.06), (-1.32, 0.15)], [0.018, 0.013, 0.007], z0=0.028, segs=5)
relief_stem([(-1.03, -0.03), (-1.17, 0.01), (-1.28, 0.09)], [0.014, 0.010, 0.006], z0=0.026, segs=5)

# Zone 2 (Center: x = -0.74 .. +0.68): Craggy terracotta-rust Taihu mountain rockery, ruffled peonies & second bird
taihu_rock(-0.18, -0.105, 0.68, 0.175, z0=0.016, peaks=7)
taihu_rock(0.38, -0.145, 0.56, 0.110, z0=0.015, peaks=5)
# Multi-tiered ruffled Shiwan peony blooms & orchid stalks
for fx, fy, rad in [
    (-0.62, 0.04, 0.056), (-0.42, 0.11, 0.060), (-0.22, 0.09, 0.058),
    (-0.02, 0.11, 0.062), (0.14, 0.04, 0.054), (-0.34, -0.02, 0.050),
]:
    peony_rosette(fx, fy, rad, z0=0.026)
# Arching orchid / reed blades between the two rockeries
for ox, dx in [(0.16, -0.08), (0.24, 0.06), (0.34, -0.05), (0.46, 0.08)]:
    relief_stem([(ox, -0.16), (ox + dx * 0.5, 0.02), (ox + dx, 0.16)], [0.011, 0.009, 0.005], z0=0.024, segs=5)
# Second sculpted polychrome phoenix/crane bird on right-center blue rock (x = +0.52, y = -0.02)
relief_mound(0.54, -0.02, 0.078, 0.036, 0.036, z0=0.024, segs=8, rot=0.28)
relief_mound(0.46, 0.03, 0.028, 0.026, 0.032, z0=0.028, segs=6)
relief_stem([(0.60, -0.04), (0.72, 0.03), (0.80, 0.12)], [0.015, 0.011, 0.006], z0=0.028, segs=5)

# Zone 3 (Right: x = +0.76 .. +1.55): Gnarled twisted ancient plum-blossom boughs, blossoms & songbirds
relief_stem(
    [(1.54, -0.14), (1.36, -0.06), (1.24, 0.03), (1.06, 0.01), (0.92, 0.10), (0.78, 0.14)],
    [0.026, 0.022, 0.019, 0.016, 0.013, 0.009], z0=0.024, segs=6
)
relief_stem([(1.26, 0.02), (1.36, 0.11), (1.49, 0.15)], [0.015, 0.011, 0.007], z0=0.026, segs=5)
relief_stem([(1.08, 0.02), (0.98, -0.08), (0.84, -0.13)], [0.014, 0.011, 0.007], z0=0.026, segs=5)
relief_stem([(1.35, -0.05), (1.46, -0.01), (1.53, 0.06)], [0.012, 0.009, 0.006], z0=0.025, segs=5)
for bx, by in [
    (0.82, 0.14), (0.94, 0.11), (1.06, 0.08), (1.18, 0.14), (1.34, 0.13),
    (1.48, 0.12), (1.44, 0.03), (1.28, -0.03), (1.14, -0.07), (0.96, -0.10),
    (0.86, -0.04), (1.02, 0.03), (1.40, -0.11), (1.20, 0.04),
]:
    relief_mound(bx, by, 0.026, 0.024, 0.022, z0=0.028, segs=6)
# Twin perched songbirds among plum blossoms
relief_mound(1.02, 0.06, 0.052, 0.026, 0.032, z0=0.030, segs=7, rot=-0.20)
relief_mound(1.32, -0.08, 0.052, 0.026, 0.030, z0=0.030, segs=7, rot=0.22)


# ============================================================================
# PART B: LEFT & RIGHT FLANK DRAGON-AND-PHOENIX SHIWAN CERAMIC RELIEF PANELS
#         (x in [-2.74, -1.97] and [+1.97, +2.74], y in [-0.39, +0.39])
# ============================================================================
for side in (-1.0, 1.0):
    # Inner edge is side * SX0, outer edge is side * SX1, center is side * 2.355
    xc = side * (SX0 + SW * 0.5)
    b.box(xc, 0.0, 0.008, SW, H, 0.016)

    # Top & bottom deeply molded asymmetric rails matching 01.jpg & 46.jpg:
    # Outer 58% = ornate gold-filigree medallion plaque; inner 42% = glossy emerald jade tile!
    for sy in (-1.0, 1.0):
        ry = sy * 0.304
        b.box(xc, sy * 0.381, 0.024, SW, 0.018, 0.042)
        b.box(xc, sy * 0.222, 0.024, SW, 0.018, 0.042)
        w_fil = SW * 0.56
        w_jad = SW * 0.40
        x_fil = side * (SX1 - 0.012 - w_fil * 0.5)
        x_jad = side * (SX0 + 0.012 + w_jad * 0.5)
        filigree_cell(x_fil, ry, w_fil, 0.138)
        jade_tile_cell(x_jad, ry, w_jad, 0.132)

    # Helper mapping local flank coords u_loc in [-1 (outer), +1 (inner)] -> world x
    def fx(u_loc):
        # u_loc = -1 -> outer edge (side * SX1), u_loc = +1 -> inner edge (side * SX0)
        return side * (SX1 - (u_loc + 1.0) * 0.5 * SW)

    # 1. Outer side (u_loc in [-0.90 .. -0.04]): Smooth flowing 3D S-coiled Golden Imperial Dragon (龍) facing inward!
    dragon_spine = [
        (fx(-0.88), -0.06),
        (fx(-0.82),  0.04),
        (fx(-0.72),  0.10),
        (fx(-0.62),  0.06),
        (fx(-0.54), -0.04),
        (fx(-0.44), -0.08),
        (fx(-0.34), -0.02),
        (fx(-0.26),  0.07),
        (fx(-0.18),  0.08),
        (fx(-0.11),  0.04),
    ]
    relief_stem(dragon_spine, [0.014, 0.020, 0.026, 0.028, 0.028, 0.026, 0.026, 0.028, 0.028, 0.030], z0=0.026, segs=7)
    # Sculpted dragon head, snout, antlers & swirling mane
    relief_mound(fx(-0.08), 0.04, 0.048, 0.038, 0.040, z0=0.028, segs=7)
    relief_stem([(fx(-0.13), 0.08), (fx(-0.22), 0.15)], 0.009, z0=0.036, segs=5)
    # Dragon legs & sculpted auspicious cloud cushions filling the bay organically
    relief_stem([(fx(-0.58), -0.05), (fx(-0.66), -0.14), (fx(-0.54), -0.16)], 0.011, z0=0.026, segs=5)
    relief_stem([(fx(-0.34), -0.05), (fx(-0.26), -0.14), (fx(-0.14), -0.15)], 0.011, z0=0.026, segs=5)
    relief_mound(fx(-0.78), -0.13, 0.058, 0.024, 0.022, z0=0.020, segs=6)
    relief_mound(fx(-0.46),  0.13, 0.056, 0.022, 0.022, z0=0.020, segs=6)
    relief_mound(fx(-0.16), -0.14, 0.050, 0.022, 0.022, z0=0.020, segs=6)

    # 2. Inner side (u_loc in [+0.05 .. +0.92]): Sculpted 3D Soaring Polychrome Phoenix (鳳) facing dragon!
    relief_mound(fx(0.28), -0.01, 0.076, 0.040, 0.040, z0=0.026, segs=8, rot=-side * 0.25)
    relief_mound(fx(0.14),  0.05, 0.034, 0.030, 0.036, z0=0.030, segs=6)
    # Sweeping outstretched layered phoenix wings
    relief_stem([(fx(0.26), 0.02), (fx(0.42), 0.12), (fx(0.62), 0.15), (fx(0.80), 0.12), (fx(0.90), 0.06)], [0.022, 0.025, 0.022, 0.015, 0.009], z0=0.030, segs=6)
    relief_stem([(fx(0.32), 0.00), (fx(0.50), 0.06), (fx(0.70), 0.07), (fx(0.84), 0.03)], [0.018, 0.018, 0.014, 0.009], z0=0.028, segs=5)
    # Flowing multi-ribbon phoenix tail plumes trailing smoothly across lower inner corner
    relief_stem([(fx(0.40), -0.04), (fx(0.60), -0.10), (fx(0.80), -0.06), (fx(0.92), 0.01)], [0.017, 0.015, 0.012, 0.008], z0=0.026, segs=5)
    relief_stem([(fx(0.42), -0.07), (fx(0.64), -0.15), (fx(0.86), -0.14)], [0.015, 0.013, 0.009], z0=0.025, segs=5)
    relief_mound(fx(0.02), -0.05, 0.028, 0.028, 0.030, z0=0.028, segs=7)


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
