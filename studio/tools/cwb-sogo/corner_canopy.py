"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/cwb-sogo/corner_canopy.py -- src/landmarks/cwb-sogo/close/corner-canopy.js
SOGO Causeway Bay iconic cantilevered sloped corrugated-aluminum SE corner flagship entrance canopy
wrapping continuously from Hennessy Road around the 45-deg SE chamfer onto East Point Road
(refs/05.jpg, 07.jpg, 33.jpg, 38.jpg, curated/02.jpg, curated/03.jpg).
Origin placed at the SE corner fascia knuckle (Three.js world [49.57, 4.55, 17.97]);
soffit sits at local y = 0.0, outer fascia lip at y = 0.0..0.30, sloped ribbed deck rises to y = 1.38.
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

# Exact OSM SE corner wall polyline shifted relative to SE knuckle (49.57, 17.97):
# P0: Hennessy Rd west start of SE corner box (39.69, 17.92) -> (-9.88, -0.05)
# P1: SE Hennessy knuckle (49.57, 17.97) -> (0.0, 0.0)
# P2: SE Chamfer east knuckle (51.38, 15.51) -> (1.81, -2.46)
# P3: East Point Rd north end of canopy (~46.75, 0.0) -> (-2.82, -17.97)
WALL_PTS = [
    (-10.10, -0.05),
    (  0.00,  0.00),
    (  1.81, -2.46),
    ( -2.85, -17.95),
]

OUTREACH = 2.65
H_SOFFIT = 0.00
H_LIP = 0.30
H_TOP = 1.38
INSET_BACK = -0.25  # Slightly embeds into wall fascia for zero light leak

def unit_normal(p0, p1):
    # Right-hand outward normal in Three.js XZ for polyline running W -> SE -> NNW:
    # P0->P1 is (+1, 0) => outward south is (0, +1) = (dz, -dx)? Wait: dx=+1, dz=0 -> (-dz, dx) = (0, +1)!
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
lip_top_pts = offset_polyline(WALL_PTS, OUTREACH - 0.14)

def V(x, y_three, z_three):
    return bm.verts.new((x, -z_three, y_three))

# Build main mitered prismatic canopy shell (cross-section swept cleanly along 4 polyline stations)
# Cross-section stations at each polyline vertex:
# 0: inner bottom soffit (inner_pts, H_SOFFIT)
# 1: outer bottom soffit edge (outer_pts, H_SOFFIT)
# 2: outer front fascia lip top (outer_pts, H_LIP)
# 3: outer roof slope toe (lip_top_pts, H_LIP + 0.04)
# 4: wall roof top ridge (wall_pts, H_TOP)
# 5: inner top back (inner_pts, H_TOP)
stations = []
for i in range(len(WALL_PTS)):
    s = [
        V(inner_pts[i][0],   H_SOFFIT,       inner_pts[i][1]),
        V(outer_pts[i][0],   H_SOFFIT,       outer_pts[i][1]),
        V(outer_pts[i][0],   H_LIP,          outer_pts[i][1]),
        V(lip_top_pts[i][0], H_LIP + 0.04,   lip_top_pts[i][1]),
        V(wall_pts[i][0],    H_TOP,          wall_pts[i][1]),
        V(inner_pts[i][0],   H_TOP,          inner_pts[i][1]),
    ]
    stations.append(s)

for k in range(len(stations) - 1):
    s0, s1 = stations[k], stations[k + 1]
    n = len(s0)
    for j in range(n):
        nj = (j + 1) % n
        bm.faces.new((s0[j], s1[j], s1[nj], s0[nj]))

# Cap both end faces cleanly
bm.faces.new(list(reversed(stations[0])))
bm.faces.new(stations[-1])

# Add crisp standing-seam aluminum roof ribs along all 3 sloped canopy segments (curated/03.jpg, 38.jpg)
RIB_SPACING = 0.42
RIB_W = 0.055
RIB_H = 0.065

for seg in range(len(WALL_PTS) - 1):
    w0, w1 = wall_pts[seg], wall_pts[seg + 1]
    l0, l1 = lip_top_pts[seg], lip_top_pts[seg + 1]
    seg_len = hypot(w1[0] - w0[0], w1[1] - w0[1])
    n_ribs = max(3, int(seg_len / RIB_SPACING))
    tx, tz = (w1[0] - w0[0]) / seg_len, (w1[1] - w0[1]) / seg_len
    for i in range(1, n_ribs):
        u = i / n_ribs
        # Interpolate cleanly along mitered roof edge & wall ridge
        ax = w0[0] + (w1[0] - w0[0]) * u
        az = w0[1] + (w1[1] - w0[1]) * u
        bx = l0[0] + (l1[0] - l0[0]) * u
        bz = l0[1] + (l1[1] - l0[1]) * u
        # Build narrow standing-seam fin from top (ax, H_TOP, az) down to toe (bx, H_LIP+0.04, bz)
        hw = RIB_W * 0.5
        a_l0 = V(ax - tx * hw, H_TOP - 0.01,       az - tz * hw)
        a_r0 = V(ax + tx * hw, H_TOP - 0.01,       az + tz * hw)
        a_r1 = V(ax + tx * hw, H_TOP + RIB_H,      az + tz * hw)
        a_l1 = V(ax - tx * hw, H_TOP + RIB_H,      az - tz * hw)

        b_l0 = V(bx - tx * hw, H_LIP + 0.03,       bz - tz * hw)
        b_r0 = V(bx + tx * hw, H_LIP + 0.03,       bz + tz * hw)
        b_r1 = V(bx + tx * hw, H_LIP + 0.04+RIB_H, bz + tz * hw)
        b_l1 = V(bx - tx * hw, H_LIP + 0.04+RIB_H, bz - tz * hw)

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
write_mesh(me, "sogoCornerCanopy", out, "SOGO Causeway Bay cantilevered sloped ribbed SE corner canopy (Blender 5.2).")
