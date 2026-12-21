"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/murray-house/mh_railing.py -- src/landmarks/murray-house/close/mh-railing.js
Murray House 1/F & 2/F geometric openwork wrought-iron & timber veranda railing panel.
Matches the exact historic pattern in 2025/2026 photos: central framed St Andrew's X-cross
with boss medallion flanked by diagonal diamond latticework grilles under a timber handrail.
Origin at bottom center (0, 0, 0); unit span 3.00 m (-1.50..+1.50), height 1.10 m (+Y).
"""
import sys
sys.dont_write_bytecode = True

from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import MeshBuilder

b = MeshBuilder()

SPAN = 3.00
H = 1.10
Y_BOT = 0.09
Y_TOP = 0.96
Y_MID = (Y_BOT + Y_TOP) / 2.0
PANEL_H = Y_TOP - Y_BOT

# Moulded dark timber top handrail + iron sub-rail + lower sill rail
b.box(0.0, H - 0.032, 0.0, SPAN, 0.064, 0.115)
b.box(0.0, Y_TOP, 0.0, SPAN, 0.044, 0.068)
b.box(0.0, Y_BOT, 0.0, SPAN, 0.044, 0.068)

# Main vertical frame stiles (end stiles + two central divider stiles creating 3 bays)
cx = 0.52  # center X-panel half-width
for u in (-SPAN / 2.0 + 0.025, -cx, cx, SPAN / 2.0 - 0.025):
    b.box(u, H / 2.0 - 0.02, 0.0, 0.052, H - 0.04, 0.064)

# Short deck feet under bottom rail
for u in (-1.00, 0.0, 1.00):
    b.box(u, Y_BOT / 2.0, 0.0, 0.042, Y_BOT, 0.050)

# Central framed St Andrew's X-cross + vertical/horizontal crossbars + central sculpted ring medallion
b.strut_uy(-cx, Y_BOT, cx, Y_TOP, 0.048, 0.046)
b.strut_uy(-cx, Y_TOP, cx, Y_BOT, 0.048, 0.046)
b.box(0.0, Y_MID, 0.0, 0.036, PANEL_H, 0.040)
b.box(0.0, Y_MID, 0.0, cx * 2.0, 0.036, 0.040)
b.ring_uy(0.0, Y_MID, 0.105, 0.155, 0.052, segs=16)
b.ring_uy(0.0, Y_MID, 0.015, 0.055, 0.058, segs=12)

# Flanking left & right diagonal diamond lattice panels (openwork crisp 45° diagonals)
def add_diamond_panel(u0, u1):
    # Inner trim rail
    w = u1 - u0
    n_diag = 4
    step_u = w / n_diag
    # Rising diagonals (bottom-left to top-right) & falling diagonals
    for k in range(-2, n_diag + 2):
        # Line u(y) = u0 + k * step_u + (y - Y_BOT) * (step_u * 1.15 / PANEL_H) * 2.2
        slope = 1.05  # ~45 deg
        # Positive slope: u = u_start + (y - Y_BOT) * slope
        ua = u0 + k * step_u
        ub = ua + PANEL_H * slope
        ya, yb = Y_BOT, Y_TOP
        if ua < u0:
            ya = Y_BOT + (u0 - ua) / slope
            ua = u0
        if ub > u1:
            yb = Y_BOT + (u1 - (u0 + k * step_u)) / slope
            ub = u1
        if yb > ya + 0.05 and u0 - 1e-4 <= ua <= u1 + 1e-4 and u0 - 1e-4 <= ub <= u1 + 1e-4:
            b.strut_uy(ua, ya, ub, yb, 0.024, 0.032)

        # Negative slope: u = u_start - (y - Y_BOT) * slope
        ua2 = u0 + (k + 1) * step_u
        ub2 = ua2 - PANEL_H * slope
        ya2, yb2 = Y_BOT, Y_TOP
        if ua2 > u1:
            ya2 = Y_BOT + (ua2 - u1) / slope
            ua2 = u1
        if ub2 < u0:
            yb2 = Y_BOT + ((u0 + (k + 1) * step_u) - u0) / slope
            ub2 = u0
        if yb2 > ya2 + 0.05 and u0 - 1e-4 <= ua2 <= u1 + 1e-4 and u0 - 1e-4 <= ub2 <= u1 + 1e-4:
            b.strut_uy(ua2, ya2, ub2, yb2, 0.024, 0.032)

add_diamond_panel(-SPAN / 2.0 + 0.05, -cx - 0.025)
add_diamond_panel(cx + 0.025, SPAN / 2.0 - 0.05)

b.export("MurrayVerandaRailing", "mhRailing", bevel=0.0, split_angle=0.58)
