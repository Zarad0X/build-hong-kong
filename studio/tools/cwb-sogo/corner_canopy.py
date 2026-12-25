"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/cwb-sogo/corner_canopy.py -- src/landmarks/cwb-sogo/close/corner-canopy.js
SOGO Causeway Bay iconic cantilevered steeply sloped trapezoidal metal SE corner flagship canopy
wrapping continuously from Hennessy Road around the 45-deg SE chamfer onto East Point Road
(verified from 01.jpg 2026-08, 07.jpg 2024-03, 09.jpg 2022-06, 16.jpg 2020-11).
Origin placed at the SE corner fascia knuckle (Three.js world [49.57, Y.canopyBot, 17.97]);
soffit sits at local y = 0.0, bold outer fascia lip at y = 0.0..0.44, steeply sloped smooth metal
mansard rises cleanly to y = 2.08 with fine sleek panel standing seams (NO chunky boxy ribs!).
"""
import sys

sys.dont_write_bytecode = True

from math import hypot, radians
from pathlib import Path
import bpy
import bmesh

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)

bm = bmesh.new()

WALL_PTS = [
    (-10.10, -0.05),
    (  0.00,  0.00),
    (  1.81, -2.46),
    ( -2.85, -17.95),
]

OUTREACH = 2.85
H_SOFFIT = 0.00
H_LIP = 0.42
H_TOP = 2.08
INSET_BACK = -0.25

def unit_normal(p0, p1):
    dx, dz = p1[0] - p0[0], p1[1] - p0[1]
    L = hypot(dx, dz)
    return (-dz / L, dx / L)

def offset_polyline(pts, dist):
    normals = [unit_normal(pts[i], pts[i + 1]) for i in range(len(pts) - 1)]
    out = []
    for i, (px, pz) in enumerate(pts):
        if i == 0:
            nx, nz = normals[0]
            out.append((px + nx * dist, pz + nz * dist))
        elif i == len(pts) - 1:
            nx, nz = normals[-1]
            out.append((px + nx * dist, pz + nz * dist))
        else:
            n0, n1 = normals[i - 1], normals[i]
            bx, bz = n0[0] + n1[0], n0[1] + n1[1]
            bL = hypot(bx, bz)
            bx, bz = bx / bL, bz / bL
            dot = bx * n0[0] + bz * n0[1]
            miter = dist / max(dot, 0.5)
            out.append((px + bx * miter, pz + bz * miter))
    return out

inner_pts = offset_polyline(WALL_PTS, INSET_BACK)
wall_pts = WALL_PTS
outer_pts = offset_polyline(WALL_PTS, OUTREACH)
lip_top_pts = offset_polyline(WALL_PTS, OUTREACH - 0.10)
ridge_pts = offset_polyline(WALL_PTS, 0.22)

def V(x, y_three, z_three):
    return bm.verts.new((x, -z_three, y_three))

# Build thick steeply sloped trapezoidal sheet-metal mansard canopy shell (matches 07.jpg, 09.jpg, 01.jpg!)
stations = []
for i in range(len(WALL_PTS)):
    s = [
        V(inner_pts[i][0],   H_SOFFIT,       inner_pts[i][1]),
        V(outer_pts[i][0],   H_SOFFIT,       outer_pts[i][1]),
        V(outer_pts[i][0],   H_LIP,          outer_pts[i][1]),
        V(lip_top_pts[i][0], H_LIP + 0.04,   lip_top_pts[i][1]),
        V(ridge_pts[i][0],   H_TOP,          ridge_pts[i][1]),
        V(inner_pts[i][0],   H_TOP,          inner_pts[i][1]),
    ]
    stations.append(s)

for k in range(len(stations) - 1):
    s0, s1 = stations[k], stations[k + 1]
    n = len(s0)
    for j in range(n):
        nj = (j + 1) % n
        bm.faces.new((s0[j], s1[j], s1[nj], s0[nj]))

bm.faces.new(list(reversed(stations[0])))
bm.faces.new(stations[-1])

# Fine subtle architectural standing seams along the sloped metal sheets (sleek 20 mm x 16 mm, NOT boxy fins!)
RIB_SPACING = 0.62
RIB_W = 0.022
RIB_H = 0.016

for seg in range(len(WALL_PTS) - 1):
    w0, w1 = ridge_pts[seg], ridge_pts[seg + 1]
    l0, l1 = lip_top_pts[seg], lip_top_pts[seg + 1]
    seg_len = hypot(w1[0] - w0[0], w1[1] - w0[1])
    n_ribs = max(3, int(seg_len / RIB_SPACING))
    tx, tz = (w1[0] - w0[0]) / seg_len, (w1[1] - w0[1]) / seg_len
    for i in range(1, n_ribs):
        u = i / n_ribs
        ax = w0[0] + (w1[0] - w0[0]) * u
        az = w0[1] + (w1[1] - w0[1]) * u
        bx = l0[0] + (l1[0] - l0[0]) * u
        bz = l0[1] + (l1[1] - l0[1]) * u
        hw = RIB_W * 0.5
        a_l0 = V(ax - tx * hw, H_TOP - 0.005,       az - tz * hw)
        a_r0 = V(ax + tx * hw, H_TOP - 0.005,       az + tz * hw)
        a_r1 = V(ax + tx * hw, H_TOP + RIB_H,       az + tz * hw)
        a_l1 = V(ax - tx * hw, H_TOP + RIB_H,       az - tz * hw)

        b_l0 = V(bx - tx * hw, H_LIP + 0.035,       bz - tz * hw)
        b_r0 = V(bx + tx * hw, H_LIP + 0.035,       bz + tz * hw)
        b_r1 = V(bx + tx * hw, H_LIP + 0.04 + RIB_H, bz + tz * hw)
        b_l1 = V(bx - tx * hw, H_LIP + 0.04 + RIB_H, bz - tz * hw)

        bm.faces.new((a_l1, a_r1, b_r1, b_l1))
        bm.faces.new((a_r0, a_r1, b_r1, b_r0))
        bm.faces.new((a_l0, b_l0, b_l1, a_l1))
        bm.faces.new((b_l0, b_r0, b_r1, b_l1))

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
sharp = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0.0) > radians(28.0)]
bmesh.ops.split_edges(bm, edges=sharp)
bmesh.ops.triangulate(bm, faces=bm.faces)

me = bpy.data.meshes.new("SogoCornerCanopy")
bm.to_mesh(me)
bm.free()

out = sys.argv[sys.argv.index("--") + 1]
write_mesh(me, "sogoCornerCanopy", out, "SOGO Causeway Bay cantilevered steeply sloped SE corner metal canopy (Blender 5.2).")
