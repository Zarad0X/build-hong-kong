"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/chungking/ac_rack.py -- src/landmarks/chungking/close/ac-rack.js
Sculpted Hong Kong cantilevered steel AC condenser bracket rack with paired louvered outdoor AC units
(circular recessed fan shrouds, curved fan blades, safety grille rings) and a 90-degree curved galvanized
exhaust duct elbow (verified in north alley photo 2013-08-07-chungking-mansion-10.jpg).
Local coords: u along alley wall (+X, -1.35..+1.35 m), y vertical (+Y, -0.75..+1.25 m), d outward (+Z, 0..+1.15 m).
"""
from math import cos, sin, pi
from pathlib import Path
import sys
import bpy

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
from geom import Builder

b = Builder()

# 1. Cantilevered welded steel frame bracket supporting 2 outdoor AC condenser units (u = -1.25..+1.25, d = 0..0.82)
for u in (-1.15, 0.0, +1.15):
    b.strut((u, 0.0, 0.02), (u, 0.0, 0.84), 0.026, segs=6)      # horizontal cantilever arm
    b.strut((u, -0.72, 0.02), (u, 0.0, 0.78), 0.024, segs=6)    # diagonal knee brace
    b.strut((u, -0.75, 0.02), (u, 0.88, 0.02), 0.026, segs=6)   # wall vertical angle post
b.strut((-1.22, 0.0, 0.14), (+1.22, 0.0, 0.14), 0.024, segs=6)  # rear rail
b.strut((-1.22, 0.0, 0.74), (+1.22, 0.0, 0.74), 0.024, segs=6)  # front rail

# 2. Paired detailed outdoor AC condenser units mounted on the rack (left & right)
for cu in (-0.58, +0.58):
    # Main casing (0.86 w x 0.66 h x 0.38 d) seated at y = 0.03..0.69, d = 0.28..0.66
    b.box(cu, 0.36, 0.44, 0.86, 0.64, 0.36)
    # Recessed circular fan shroud ring & concentric safety grille on front face (d = 0.63)
    fu, fy, fd = cu - 0.14, 0.36, 0.63
    b.ring_tube(fu, fy, fd, 0.23, 0.195, 0.04, axis="d", segs=16)
    b.ring_tube(fu, fy, fd + 0.015, 0.13, 0.115, 0.016, axis="d", segs=14)
    # 4 pitched fan blades inside the shroud
    for k in range(4):
        ang = pi * 0.25 + k * pi / 2.0
        ca, sa = cos(ang), sin(ang)
        b.strut((fu, fy, fd - 0.01), (fu + 0.18 * ca, fy + 0.18 * sa, fd + 0.01), 0.024, segs=6)
    # Side service valve box & curved insulated refrigerant pipe looping back into wall
    b.box(cu + 0.32, 0.24, 0.44, 0.20, 0.36, 0.38)
    b.strut((cu + 0.44, 0.18, 0.44), (cu + 0.48, 0.14, 0.22), 0.022, segs=6)
    b.strut((cu + 0.48, 0.14, 0.22), (cu + 0.44, 0.18, 0.02), 0.022, segs=6)

# 3. Sculpted curved 90-degree galvanized kitchen/commercial exhaust duct elbow overhanging above rack
# (Directly inspired by the curved sheet-metal exhaust duct in 2013-08-07-chungking-mansion-10.jpg!)
# Sweeps a 0.46 m x 0.34 m rectangular duct along a smooth 90-deg curve from wall (+d) turning upward (+y)
DU_H, DY_H = 0.22, 0.16
u_duct = -0.78
elbow_rows = []
N_ARC = 7
R_CURVE = 0.48
# Start stub exiting wall (d = 0..0.46 at y = 0.94)
for dd in (0.0, 0.36):
    elbow_rows.append(b.row([
        (u_duct - DU_H, 0.94 - DY_H, dd),
        (u_duct + DU_H, 0.94 - DY_H, dd),
        (u_duct + DU_H, 0.94 + DY_H, dd),
        (u_duct - DU_H, 0.94 + DY_H, dd),
    ]))
# Smooth 90-degree sweep curving toward +u (along alley)
for i in range(1, N_ARC + 1):
    ang = (pi / 2.0) * (i / N_ARC)
    # Center of bend at (u_duct + R_CURVE, 0.94, 0.36)
    ca, sa = cos(ang), sin(ang)
    cu_c = u_duct + R_CURVE * (1.0 - ca)
    cd_c = 0.36 + R_CURVE * sa
    # Radial normal vector in (u, d): (-ca, sa)
    nu, nd = -ca, sa
    elbow_rows.append(b.row([
        (cu_c + nu * DU_H, 0.94 - DY_H, cd_c + nd * DU_H),
        (cu_c - nu * DU_H, 0.94 - DY_H, cd_c - nd * DU_H),
        (cu_c - nu * DU_H, 0.94 + DY_H, cd_c - nd * DU_H),
        (cu_c + nu * DU_H, 0.94 + DY_H, cd_c + nd * DU_H),
    ]))
# Straight extension along alley (+u) with flanged exhaust outlet collar
for eu in (u_duct + R_CURVE + 0.35, u_duct + R_CURVE + 0.95):
    elbow_rows.append(b.row([
        (eu, 0.94 - DY_H, 0.36 + R_CURVE + DU_H),
        (eu, 0.94 - DY_H, 0.36 + R_CURVE - DU_H),
        (eu, 0.94 + DY_H, 0.36 + R_CURVE - DU_H),
        (eu, 0.94 + DY_H, 0.36 + R_CURVE + DU_H),
    ]))
b.loft(elbow_rows, closed=False, cap_ends=True)

# Bolted flange collar rings along duct
b.box(u_duct, 0.94, 0.36, 0.52, 0.40, 0.04)
b.box(u_duct + R_CURVE + 0.92, 0.94, 0.36 + R_CURVE, 0.05, 0.42, 0.52)

# Overhead pipe hanger straps holding duct to wall
b.strut((u_duct + R_CURVE + 0.40, 1.24, 0.02), (u_duct + R_CURVE + 0.40, 1.12, 0.36 + R_CURVE), 0.018, segs=6)

b.export("ChungkingAcRack", "ckAcRack", bevel=0.0, split_angle=0.58)
