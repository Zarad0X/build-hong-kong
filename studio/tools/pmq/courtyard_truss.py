"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/pmq/courtyard_truss.py -- src/landmarks/pmq/close/courtyard-truss.js
Arched 3-chord tubular steel lattice truss spanning PMQ's open-air central Courtyard (18.62 m span)
between Staunton Block (-X) and Hollywood Block (+X), supporting the translucent UV glass canopy.
Ref: Glass_ceiling.jpg, HK_SW_Staunton_Street_PMQ_void_May_2022_Px3_10.jpg, PMQ_building_in_Sheung_Wan.jpg.
Local coords: u in [-9.31 .. +9.31] (clear span across courtyard), y = 0 at springings rising to
y = +1.72 at mid-span, d = 0 centered along truss axis.
"""
import sys

sys.dont_write_bytecode = True

from math import cos, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from craft import Craft

c = Craft()

HALF_SPAN = 9.31
CAMBER = 1.68
DEPTH_MID = 0.88
DEPTH_END = 0.34
TOP_HALF_D = 0.36
N_BAYS = 12


def arch_y(u):
    t = u / HALF_SPAN
    return CAMBER * (1.0 - t * t)


def truss_depth(u):
    t = abs(u / HALF_SPAN)
    return DEPTH_END + (DEPTH_MID - DEPTH_END) * (1.0 - t * t * 0.78)


# 1. Twin arched upper tubular chords (carrying the glass canopy purlin brackets)
u_samples = [-HALF_SPAN + 2.0 * HALF_SPAN * i / 24 for i in range(25)]
for sd in (-1, 1):
    top_pts = [(u, arch_y(u), sd * TOP_HALF_D) for u in u_samples]
    c.tube_path(top_pts, 0.068, segs=8, cap_ends=True)

# 2. Single arched lower tension chord centered at d = 0
bot_pts = [(u, arch_y(u) - truss_depth(u), 0.0) for u in u_samples]
c.tube_path(bot_pts, 0.076, segs=8, cap_ends=True)

# 3. Triangular 3D tubular web diagonals & top transverse struts across 12 bays
bay_us = [-HALF_SPAN + 2.0 * HALF_SPAN * i / N_BAYS for i in range(N_BAYS + 1)]
for i in range(N_BAYS):
    u0, u1 = bay_us[i], bay_us[i + 1]
    um = 0.5 * (u0 + u1)
    yt0, yt1 = arch_y(u0), arch_y(u1)
    yb_m = arch_y(um) - truss_depth(um)
    # Transverse tie connecting the two upper chords at each bay node
    c.tube_path([(u0, yt0, -TOP_HALF_D), (u0, yt0, TOP_HALF_D)], 0.042, segs=6, cap_ends=True)
    # Four diagonal tubular web struts forming a triangular Warren space-frame cell
    for sd in (-1, 1):
        c.tube_path([(u0, yt0, sd * TOP_HALF_D), (um, yb_m, 0.0)], 0.036, segs=6, cap_ends=True)
        c.tube_path([(um, yb_m, 0.0), (u1, yt1, sd * TOP_HALF_D)], 0.036, segs=6, cap_ends=True)
    # Upright glass-support standoffs above upper chords
    for sd in (-1, 1):
        c.tube_path([(u0, yt0, sd * TOP_HALF_D), (u0, yt0 + 0.16, sd * TOP_HALF_D)], 0.026, segs=6, cap_ends=True)

# Final transverse tie at +HALF_SPAN
c.tube_path([(HALF_SPAN, 0.0, -TOP_HALF_D), (HALF_SPAN, 0.0, TOP_HALF_D)], 0.042, segs=6, cap_ends=True)

# 4. Cast-steel pinned wall anchor shoes at both Staunton (-u) and Hollywood (+u) ends
for su in (-1, 1):
    ux = su * HALF_SPAN
    # Steel wall backing plate anchored into historic concrete beam
    c.box(ux + su * 0.04, -0.18, 0.0, 0.08, 0.68, 0.94)
    # Tapered gusset cheeks holding upper & lower chord pins
    for sd in (-1, 1):
        c.box(ux - su * 0.14, -0.02, sd * TOP_HALF_D, 0.34, 0.18, 0.12)
    c.box(ux - su * 0.16, -DEPTH_END, 0.0, 0.38, 0.20, 0.16)
    # Cylindrical shear pin bosses
    c.tube_path([(ux - su * 0.20, -DEPTH_END, -0.13), (ux - su * 0.20, -DEPTH_END, 0.13)], 0.055, segs=8, cap_ends=True)

c.export("CourtyardTruss", "pmqCourtyardTruss", bevel=0.0, split_angle=0.62)
