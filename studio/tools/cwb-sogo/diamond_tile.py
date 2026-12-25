"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/cwb-sogo/diamond_tile.py -- src/landmarks/cwb-sogo/close/diamond-tile.js
SOGO Causeway Bay / East Point Centre (2017+ facade recladding) signature 3D shallow folded origami
diamond aluminum cladding module (verified from 04.jpg 2026-04, 09.jpg 2022-06, 15.jpg 2021-06, 17.jpg 2019-10).
Unit tile: 3.40 m wide (X) x 3.40 m tall (Y in Three.js), wall plane z = 0, shallow clean folded
diamond relief projects +0.095 m along +Z with fine crisp architectural panel seams.
"""
import sys

sys.dont_write_bytecode = True

from math import radians
from pathlib import Path
import bpy
import bmesh

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)

W = 3.40
H = 3.40
HW = W * 0.5
HH = H * 0.5
GAP = 0.024      # Fine crisp 24 mm perimeter shadow joint
BASE_D = 0.022   # Backing flange thickness in front of wall plane
MID_D = 0.048    # Gentle folded diamond perimeter ridge
PEAK_D = 0.098   # Subtle shallow origami center peak (04.jpg, 09.jpg — clean warm-white, never spiky!)

bm = bmesh.new()

# Blender coords: X -> Three.js X, Z -> Three.js Y (up), -Y -> Three.js +Z (outward front)
def pt(x, y_three, z_three):
    return bm.verts.new((x, -z_three, y_three))

ox = HW - GAP
oy = HH - GAP

c_bl_0 = pt(-ox, -oy, 0.0)
c_br_0 = pt( ox, -oy, 0.0)
c_tr_0 = pt( ox,  oy, 0.0)
c_tl_0 = pt(-ox,  oy, 0.0)

c_bl = pt(-ox, -oy, BASE_D)
c_br = pt( ox, -oy, BASE_D)
c_tr = pt( ox,  oy, BASE_D)
c_tl = pt(-ox,  oy, BASE_D)

m_b = pt(0.0, -oy, MID_D)
m_r = pt( ox, 0.0, MID_D)
m_t = pt(0.0,  oy, MID_D)
m_l = pt(-ox, 0.0, MID_D)

# Shallow central folded diamond peak (subtle clean architectural relief)
peak = pt(0.0, 0.02, PEAK_D)

bm.faces.new((m_b, m_r, peak))
bm.faces.new((m_r, m_t, peak))
bm.faces.new((m_t, m_l, peak))
bm.faces.new((m_l, m_b, peak))

# Shallow recessed corner triangles (gentle fold matching 04.jpg & 09.jpg)
c_bl_in = pt(-ox * 0.68, -oy * 0.68, BASE_D + 0.032)
c_br_in = pt( ox * 0.68, -oy * 0.68, BASE_D + 0.032)
c_tr_in = pt( ox * 0.68,  oy * 0.68, BASE_D + 0.032)
c_tl_in = pt(-ox * 0.68,  oy * 0.68, BASE_D + 0.032)

bm.faces.new((c_bl, m_b, c_bl_in))
bm.faces.new((m_b, m_l, c_bl_in))
bm.faces.new((m_l, c_bl, c_bl_in))

bm.faces.new((c_br, m_r, c_br_in))
bm.faces.new((m_r, m_b, c_br_in))
bm.faces.new((m_b, c_br, c_br_in))

bm.faces.new((c_tr, m_t, c_tr_in))
bm.faces.new((m_t, m_r, c_tr_in))
bm.faces.new((m_r, c_tr, c_tr_in))

bm.faces.new((c_tl, m_l, c_tl_in))
bm.faces.new((m_l, m_t, c_tl_in))
bm.faces.new((m_t, c_tl, c_tl_in))

# Side returns back to wall plane z=0
bm.faces.new((c_bl_0, c_br_0, m_b, c_bl))
bm.faces.new((c_br_0, c_br, m_b))
bm.faces.new((c_br_0, c_tr_0, m_r, c_br))
bm.faces.new((c_tr_0, c_tr, m_r))
bm.faces.new((c_tr_0, c_tl_0, m_t, c_tr))
bm.faces.new((c_tl_0, c_tl, m_t))
bm.faces.new((c_tl_0, c_bl_0, m_l, c_tl))
bm.faces.new((c_bl_0, c_bl, m_l))

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
bmesh.ops.split_edges(bm, edges=list(bm.edges))
bmesh.ops.triangulate(bm, faces=bm.faces)

me = bpy.data.meshes.new("SogoDiamondTile")
bm.to_mesh(me)
bm.free()

out = sys.argv[sys.argv.index("--") + 1]
write_mesh(me, "sogoDiamondTile", out, "SOGO Causeway Bay 3D shallow folded origami diamond cladding tile (Blender 5.2).")
