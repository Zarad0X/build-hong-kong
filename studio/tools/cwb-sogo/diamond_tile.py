"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/cwb-sogo/diamond_tile.py -- src/landmarks/cwb-sogo/close/diamond-tile.js
SOGO Causeway Bay / East Point Centre (2017+ facade recladding) signature 3D faceted origami
diamond-pyramid aluminum cladding module (refs/37.jpg, 34.jpg, 07.jpg, 08.jpg, 36.jpg).
Unit tile: 3.40 m wide (X) x 3.40 m tall (Y in Three.js), wall plane z = 0, sculpted diamond
facets project +0.26 m along +Z with crisp chamfered shadow joints and beveled corner triangles.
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
GAP = 0.035      # Crisp 35 mm perimeter shadow reveal
BASE_D = 0.045   # Backing flange thickness in front of wall plane
MID_D = 0.090    # Mid-edge bevel shoulder
PEAK_D = 0.275   # Central raised origami diamond peak

bm = bmesh.new()

# Blender coords: X -> Three.js X, Z -> Three.js Y (up), -Y -> Three.js +Z (outward front)
def pt(x, y_three, z_three):
    return bm.verts.new((x, -z_three, y_three))

# Outer perimeter backing vertices (square with small shadow joint inset)
ox = HW - GAP
oy = HH - GAP

# Corner outer verts (wall plane & base lip)
c_bl_0 = pt(-ox, -oy, 0.0)
c_br_0 = pt( ox, -oy, 0.0)
c_tr_0 = pt( ox,  oy, 0.0)
c_tl_0 = pt(-ox,  oy, 0.0)

c_bl = pt(-ox, -oy, BASE_D)
c_br = pt( ox, -oy, BASE_D)
c_tr = pt( ox,  oy, BASE_D)
c_tl = pt(-ox,  oy, BASE_D)

# Midpoints along the 4 edges (outer diamond vertices, beveled out to MID_D)
m_b = pt(0.0, -oy, MID_D)
m_r = pt( ox, 0.0, MID_D)
m_t = pt(0.0,  oy, MID_D)
m_l = pt(-ox, 0.0, MID_D)

# Secondary inner-diamond ridge points (gives subtle architectural crease & depth)
rx = ox * 0.48
ry = oy * 0.48
# Raised central diamond peak (slightly asymmetric upward crease catches sun/sky just like 37.jpg)
peak = pt(0.0, 0.06, PEAK_D)

# 4 main raised origami pyramid facets of the central diamond
bm.faces.new((m_b, m_r, peak))
bm.faces.new((m_r, m_t, peak))
bm.faces.new((m_t, m_l, peak))
bm.faces.new((m_l, m_b, peak))

# 4 corner recessed triangular facets (sloping slightly inward toward corners, creating
# the checkerboard light/dark triangle contrast around every raised diamond in 37.jpg & 08.jpg)
c_bl_in = pt(-ox * 0.68, -oy * 0.68, BASE_D + 0.085)
c_br_in = pt( ox * 0.68, -oy * 0.68, BASE_D + 0.085)
c_tr_in = pt( ox * 0.68,  oy * 0.68, BASE_D + 0.085)
c_tl_in = pt(-ox * 0.68,  oy * 0.68, BASE_D + 0.085)

# Bottom-left corner triangle split into 3 subtle faceted sub-triangles
bm.faces.new((c_bl, m_b, c_bl_in))
bm.faces.new((m_b, m_l, c_bl_in))
bm.faces.new((m_l, c_bl, c_bl_in))

# Bottom-right corner
bm.faces.new((c_br, m_r, c_br_in))
bm.faces.new((m_r, m_b, c_br_in))
bm.faces.new((m_b, c_br, c_br_in))

# Top-right corner
bm.faces.new((c_tr, m_t, c_tr_in))
bm.faces.new((m_t, m_r, c_tr_in))
bm.faces.new((m_r, c_tr, c_tr_in))

# Top-left corner
bm.faces.new((c_tl, m_l, c_tl_in))
bm.faces.new((m_l, m_t, c_tl_in))
bm.faces.new((m_t, c_tl, c_tl_in))

# Side returns back to wall plane z=0 so panel edges read crisp in raking side light
bm.faces.new((c_bl_0, c_br_0, m_b, c_bl))
bm.faces.new((c_br_0, c_br, m_b))
bm.faces.new((c_br_0, c_tr_0, m_r, c_br))
bm.faces.new((c_tr_0, c_tr, m_r))
bm.faces.new((c_tr_0, c_tl_0, m_t, c_tr))
bm.faces.new((c_tl_0, c_tl, m_t))
bm.faces.new((c_tl_0, c_bl_0, m_l, c_tl))
bm.faces.new((c_bl_0, c_bl, m_l))

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
# Split ALL edges cleanly so every origami facet has crisp flat normals in Three.js!
bmesh.ops.split_edges(bm, edges=list(bm.edges))
bmesh.ops.triangulate(bm, faces=bm.faces)

me = bpy.data.meshes.new("SogoDiamondTile")
bm.to_mesh(me)
bm.free()

out = sys.argv[sys.argv.index("--") + 1]
write_mesh(me, "sogoDiamondTile", out, "SOGO Causeway Bay 3D faceted origami diamond cladding tile (Blender 5.2).")
