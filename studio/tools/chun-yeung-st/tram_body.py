"""blender -b --factory-startup --python-exit-code 1 -P studio/tools/chun-yeung-st/tram_body.py -- src/landmarks/chun-yeung-st/close/tram-body.js
Sculpted Hong Kong Tramways No. 120 classic 1949-style double-decker tram coachwork shell:
rounded bullnose corner posts, tapered bow/stern waist panels, lower & upper deck true open
window bays with bevelled mullions, moulded waist rub-rails, vaulted double-cambered clerestory
roof, streamlined illuminated "120" route number boxes, ventilated rooftop resistor cowl,
and interior upper/lower decks with longitudinal wooden bench seating.
Real dimensions: Length 8.89 m (d in [-4.445, +4.445]), Width 1.98 m (u in [-0.99, +0.99]),
Roof height 4.57 m (route box top 4.88 m), rail top at y = 0.0.
"""
import sys

sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from mesh_util import MeshBuilder

b = MeshBuilder()

HW = 0.99       # half-width (total 1.98 m)
HL = 4.445      # half-length (total 8.89 m)
CR = 0.28       # gentle rounded bullnose corner radius at front/rear (34.jpg!)


def rounded_rect_loop(hw, hl, cr, y, n_corner=5):
    """Counter-clockwise perimeter points in (u, y, d) with smooth rounded corners."""
    pts = []
    # 4 corner centers: (+u,+d), (-u,+d), (-u,-d), (+u,-d)
    corners = [
        (hw - cr, hl - cr, 0.0, pi / 2.0),
        (-(hw - cr), hl - cr, pi / 2.0, pi),
        (-(hw - cr), -(hl - cr), pi, 1.5 * pi),
        (hw - cr, -(hl - cr), 1.5 * pi, 2.0 * pi),
    ]
    for cu, cd, a0, a1 in corners:
        for i in range(n_corner + 1):
            a = a0 + (a1 - a0) * i / n_corner
            pts.append((cu + cr * cos(a), y, cd + cr * sin(a)))
    return pts


def hollow_band(y0, y1, hw_out0, hl_out0, hw_out1, hl_out1, wall_t=0.075, cr=0.22):
    """Closed hollow coachwork ring band between y0 and y1 with real wall thickness."""
    o0 = b.row(rounded_rect_loop(hw_out0, hl_out0, cr, y0))
    o1 = b.row(rounded_rect_loop(hw_out1, hl_out1, cr, y1))
    i1 = b.row(rounded_rect_loop(hw_out1 - wall_t, hl_out1 - wall_t, max(0.08, cr - wall_t), y1))
    i0 = b.row(rounded_rect_loop(hw_out0 - wall_t, hl_out0 - wall_t, max(0.08, cr - wall_t), y0))
    b.loft([o0, o1, i1, i0], closed=True, cap_ends=False)


def moulding_strip(y0, y1, hw, hl, cr=0.22, out=0.028):
    """Projecting decorative rub-rail / drip cornice wrapping smoothly around all 4 rounded corners."""
    r0 = b.row(rounded_rect_loop(hw - 0.01, hl - 0.01, cr, y0))
    r1 = b.row(rounded_rect_loop(hw + out, hl + out, cr + out * 0.6, y0 + (y1 - y0) * 0.25))
    r2 = b.row(rounded_rect_loop(hw + out, hl + out, cr + out * 0.6, y0 + (y1 - y0) * 0.75))
    r3 = b.row(rounded_rect_loop(hw - 0.01, hl - 0.01, cr, y1))
    b.loft([r0, r1, r2, r3], closed=True, cap_ends=False)


# 1. Underframe skirt & lower boarding step sills (y = 0.48 .. 0.68 m)
hollow_band(0.48, 0.68, HW - 0.055, HL - 0.06, HW - 0.025, HL - 0.02, wall_t=0.09, cr=0.20)
# Lower deck solid floor slab & front/rear entry step plates
b.box(0.0, 0.64, 0.0, (HW - 0.08) * 2.0, 0.09, (HL - 0.14) * 2.0)

# 2. Lower Deck solid waist coachwork (y = 0.68 .. 1.40 m) with subtle heritage tumblehome curve
hollow_band(0.68, 1.40, HW - 0.025, HL - 0.02, HW, HL, wall_t=0.08, cr=CR)
moulding_strip(0.66, 0.73, HW - 0.02, HL - 0.02, CR, out=0.026)
moulding_strip(1.36, 1.42, HW, HL, CR, out=0.026)

# 3. Lower Deck window pillars (y = 1.40 .. 2.24 m) -> leaves TRUE open windows on sides + front/rear!
# Smooth rounded bullnose corner posts following CR = 0.28 curve at all 4 corners
for su in (-1.0, 1.0):
    for sd in (-1.0, 1.0):
        c_pts = []
        for k in range(5):
            a = k * (pi / 2.0) / 4.0
            u = su * ((HW - CR) + CR * cos(a))
            d = sd * ((HL - CR) + CR * sin(a))
            c_pts.append((u, d))
        for k in range(4):
            u0, d0 = c_pts[k]
            u1, d1 = c_pts[k + 1]
            b.tube(((u0 + u1) * 0.5, 1.38, (d0 + d1) * 0.5),
                   ((u0 + u1) * 0.5, 2.26, (d0 + d1) * 0.5), 0.055, 0.055, segs=6)

# Side lower deck window mullions (5 passenger windows + end boarding bay portals on each side)
side_posts_d = [-3.35, -2.55, -1.53, -0.51, 0.51, 1.53, 2.55, 3.35]
for su in (-1.0, 1.0):
    for pd in side_posts_d:
        pw = 0.11 if abs(pd) > 3.0 else 0.085
        b.box(su * (HW - 0.045), 1.82, pd, 0.09, 0.86, pw)
    # Recessed boarding platform step & vertical entrance door jambs near rear/front ends
    for sd in (-1.0, 1.0):
        b.box(su * (HW - 0.12), 0.52, sd * 3.82, 0.22, 0.06, 0.86)

# Front & Rear lower windshield mullions: authentic WIDE center pane + narrower side panes (34.jpg!)
for sd in (-1.0, 1.0):
    for pu in (-0.46, 0.46):
        b.box(pu, 1.82, sd * (HL - 0.045), 0.080, 0.86, 0.085)

# 4. Mid-Deck belt fascia & Upper Deck waist panel (y = 2.24 .. 3.16 m)
hollow_band(2.24, 2.54, HW, HL, HW + 0.008, HL + 0.008, wall_t=0.085, cr=CR)
moulding_strip(2.24, 2.31, HW, HL, CR, out=0.032)
moulding_strip(2.50, 2.56, HW + 0.008, HL + 0.008, CR, out=0.028)
hollow_band(2.54, 3.16, HW + 0.008, HL + 0.008, HW, HL, wall_t=0.08, cr=CR)
moulding_strip(3.12, 3.18, HW, HL, CR, out=0.026)

# Upper deck interior wooden floor slab (y = 2.46 m)
b.box(0.0, 2.46, 0.0, (HW - 0.08) * 2.0, 0.08, (HL - 0.14) * 2.0)

# 5. Upper Deck panoramic window pillars (y = 3.16 .. 4.08 m) -> TRUE open 7-bay upper deck!
for su in (-1.0, 1.0):
    for sd in (-1.0, 1.0):
        c_pts = []
        for k in range(5):
            a = k * (pi / 2.0) / 4.0
            u = su * ((HW - CR) + CR * cos(a))
            d = sd * ((HL - CR) + CR * sin(a))
            c_pts.append((u, d))
        for k in range(4):
            u0, d0 = c_pts[k]
            u1, d1 = c_pts[k + 1]
            b.tube(((u0 + u1) * 0.5, 3.14, (d0 + d1) * 0.5),
                   ((u0 + u1) * 0.5, 4.10, (d0 + d1) * 0.5), 0.052, 0.052, segs=6)

upper_posts_d = [-3.30, -2.20, -1.10, 0.0, 1.10, 2.20, 3.30]
for su in (-1.0, 1.0):
    for pd in upper_posts_d:
        b.box(su * (HW - 0.045), 3.62, pd, 0.085, 0.94, 0.085)

# Front & Rear upper deck mullions: authentic WIDE center window + narrower flanks (34.jpg!)
for sd in (-1.0, 1.0):
    for pu in (-0.48, 0.48):
        b.box(pu, 3.62, sd * (HL - 0.045), 0.080, 0.94, 0.085)

# 6. Upper Deck cant-rail & eaves header (y = 4.08 .. 4.34 m)
hollow_band(4.08, 4.34, HW, HL, HW - 0.015, HL - 0.02, wall_t=0.08, cr=CR)
moulding_strip(4.28, 4.35, HW - 0.01, HL - 0.015, CR, out=0.045)  # Roof rain gutter lip

# 7. Sculpted Double-Cambered Vaulted Roof (y = 4.33 .. 4.57 m)
# Longitudinal loft with smooth rounded front/rear dome tapering and arched cross-section!
n_d = 18
n_u = 12
roof_rows = []
for idp in range(n_d + 1):
    fd = -1.0 + 2.0 * idp / n_d
    # Smooth end-dome compression near |fd| -> 1
    d_pos = fd * (HL - 0.04)
    end_t = max(0.0, (abs(fd) - 0.80) / 0.20)
    w_scale = (1.0 - 0.22 * end_t * end_t)
    crown_scale = (1.0 - 0.55 * end_t * end_t)
    top_pts = []
    bot_pts = []
    for iu in range(n_u + 1):
        fu = -1.0 + 2.0 * iu / n_u
        u_pos = fu * (HW + 0.01) * w_scale
        # Smooth circular-parabolic roof crown arch (0.24 m crown rise)
        arch = max(0.0, 1.0 - fu * fu) ** 0.72
        y_top = 4.34 + 0.23 * arch * crown_scale
        top_pts.append((u_pos, y_top, d_pos))
        bot_pts.append((u_pos, y_top - 0.06, d_pos))
    roof_rows.append(b.row(top_pts + bot_pts[::-1]))
b.loft(roof_rows, closed=False, cap_ends=True)

# 8. Streamlined Illuminated Roof Route Number Boxes ("120" pods + side louvered vent cowlings at BOTH ends, 34.jpg!)
for sd in (-1.0, 1.0):
    d_fr = sd * (HL - 0.34)
    d_bk = sd * (HL - 1.32)
    r_fr = b.row([
        (-0.38, 4.54, d_fr),
        (0.38, 4.54, d_fr),
        (0.33, 4.88, d_fr - sd * 0.06),
        (-0.33, 4.88, d_fr - sd * 0.06),
    ])
    r_bk = b.row([
        (-0.42, 4.52, d_bk),
        (0.42, 4.52, d_bk),
        (0.36, 4.84, d_bk + sd * 0.05),
        (-0.36, 4.84, d_bk + sd * 0.05),
    ])
    if sd > 0:
        b.loft([r_bk, r_fr], closed=False, cap_ends=True)
    else:
        b.loft([r_fr, r_bk], closed=False, cap_ends=True)
    # 9 prominent angled ventilation louver ribs along BOTH sides of the 120 roof cowl (verified 34.jpg!)
    for su in (-1.0, 1.0):
        for k in range(9):
            dl = d_fr - sd * (0.14 + k * 0.095)
            b.box(su * 0.39, 4.70, dl, 0.045, 0.25, 0.028)

# Rooftop ventilated electrical resistance box & louvre fins (y = 4.56 .. 4.74 m)
b.box(0.0, 4.64, 0.35, 0.62, 0.16, 2.05)
for k in range(-4, 5):
    b.box(0.0, 4.65, 0.35 + k * 0.20, 0.68, 0.11, 0.03)

# 9. Interior Bench Seats & Driver Consoles (visible through true open glazed windows!)
for su in (-1.0, 1.0):
    # Upper-deck longitudinal wooden bench seats along both walls
    b.box(su * 0.68, 2.90, 0.0, 0.36, 0.08, 6.40)
    b.box(su * 0.84, 3.16, 0.0, 0.07, 0.44, 6.40)
    # Lower-deck side longitudinal benches
    b.box(su * 0.68, 1.12, 0.0, 0.34, 0.08, 5.20)
# Front & rear motorman controller pedestals
for sd in (-1.0, 1.0):
    b.box(0.0, 1.08, sd * 3.85, 0.42, 0.78, 0.34)

b.export("HKTram120Body", "cyTramBody", bevel=0.0, split_angle=0.58)
