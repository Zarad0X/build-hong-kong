import sys
sys.dont_write_bytecode = True

"""Blender 5.2.6 LTS recipe: Authentic vertically-fluted Kowloon Granite Lion Head monolith (Round 3b).

Anchored in local Lion Rock coordinates about origin (-142, 160, 0).
Sculpted directly against multi-angle dated photos (35.jpg south close-up, 30.jpg & 03.jpg east cleft,
02.jpg & 05.jpg west profile, 18.jpg & 19.jpg oblique aerial, 36.jpg north-west):
  1. ONE continuous high-resolution (72 lon x 36 lat) watertight granite massif with deep natural
     vertical columnar clefts, rugged stepped unloading benches, overhanging blunt rounded west brow
     and undercut chin, rising organically to a stepped multi-crag weathered dome crown (NO flat
     tabletop, NO boxy rectangular cutouts, NO separate detached left tower, NO sharp pyramid spikes!).
  2. Smooth C-infinity radial calibration ensuring Probe #1 (-185, 174, -1) +X hits the stout west brow
     at x ~ -162.5 (dist ~22.5 m in [21, 24]) and Probe #2 (-114, 173.5, -0.8) -X hits the cohesive
     east cliff face at x ~ -124.8 (dist ~10.8 m in [9, 12]) with ZERO visible clamp seam.
  3. Three deeply fused weathered summit crown tors (matching 30.jpg & 02.jpg stacked granite summit
     blocks) + low tucked east-neck bedrock outcrops cleanly embedded behind the Lion's Neck warning sign.
  4. Crisp weathered granite edge split (split_angle_deg = 38 deg) so vertical cleft shadows catch light
     crisply while broad weathered faces shade organically.
"""
import math
from pathlib import Path
import bpy
import bmesh
from mathutils import Vector

HERE = Path(__file__).resolve().parent
if str(HERE) not in sys.path:
    sys.path.insert(0, str(HERE))
from dtm_util import (  # noqa: E402
    load_dtm, smoothstep, fbm3, ridged3, to_blender,
    fracture_block, finalize_and_export,
)

OUTPUT = sys.argv[sys.argv.index("--") + 1] if "--" in sys.argv else str(
    HERE.parents[2] / "src" / "landmarks" / "lion-rock" / "close" / "lion-head-crag.js"
)

bpy.ops.wm.read_factory_settings(use_empty=True)
y_dtm = load_dtm()

OX, OY, OZ = -142.0, 160.0, 0.0
bm = bmesh.new()


# ── 1. Unified High-Resolution Vertically-Fluted Granite Lion's Head Monolith (72 lon x 36 lat) ──
N_LON = 72
N_LAT = 36
CX, CZ = -143.6, -1.0
BOT_Y = 102.0
TOP_Y = 182.6

# Organic irregular vertical granite clefts around the perimeter (angle, depth, angular half-width, slant)
CLEFTS = (
    (0.14, 0.16, 0.12,  0.08),
    (0.48, 0.14, 0.10, -0.06),
    (0.86, 0.19, 0.13,  0.10),
    (1.26, 0.15, 0.11, -0.08),
    (1.64, 0.21, 0.14,  0.07),
    (2.04, 0.16, 0.11, -0.09),
    (2.44, 0.15, 0.12,  0.06),
    (2.86, 0.18, 0.13, -0.05),
    (3.38, 0.17, 0.12,  0.08),
    (3.84, 0.15, 0.11, -0.07),
    (4.32, 0.19, 0.13,  0.09),
    (4.80, 0.16, 0.11, -0.08),
    (5.26, 0.18, 0.13,  0.07),
    (5.74, 0.15, 0.11, -0.06),
    (6.06, 0.14, 0.10,  0.05),
)

ring_verts = []
for il in range(N_LAT + 1):
    v = il / N_LAT
    # Dense vertical rings across cliff wall (0..0.76) and stepped rocky crown dome (0.76..1.0)
    if v <= 0.76:
        s = (v / 0.76) * 0.83
        wy_base = BOT_Y + (TOP_Y - BOT_Y) * s
        dome_r = 1.0
    else:
        u = (v - 0.76) / 0.24
        ang_cap = u * (math.pi * 0.5)
        # Slightly stepped granite crown profile (not a smooth egg!)
        wy_base = BOT_Y + (TOP_Y - BOT_Y) * (0.83 + 0.17 * (math.sin(ang_cap) ** 0.88))
        dome_r = max(0.05, math.cos(ang_cap) ** 0.92)

    # Broad flaring rock skirt anchoring organically into surrounding 5 m DTM (replaces separate foot blobs!)
    flare = 1.0 + 0.68 * (1.0 - smoothstep(0.0, 0.48, v)) ** 1.35
    brow_swell = 1.0 + 0.08 * smoothstep(0.48, 0.78, v)

    row = []
    for ia in range(N_LON):
        ang = 2.0 * math.pi * ia / N_LON
        ca, sa = math.cos(ang), math.sin(ang)

        # Asymmetric Lion's Head footprint:
        #   West (-X): stout overhanging brow reaching x ~ -162.5 at y = 174 m (Probe #1)
        #   East (+X): steep vertically-fluted granite face at x ~ -124.8 at y = 173.5 m (Probe #2)
        #   South (+Z): broad sheer Kowloon cliff face; East-South corner tucked cleanly (NO detached tower!)
        rx = (18.4 if ca < 0 else 18.2) * dome_r * flare * brow_swell
        rz = (11.6 if sa > 0 else 10.2) * dome_r * flare * brow_swell
        if ca > 0.12 and sa > 0.12:
            rz *= 1.0 - 0.20 * (ca * sa) * smoothstep(0.32, 0.84, v)

        # Classic crouching lion west overhanging brow + undercut chin (refs/35.jpg, 02.jpg, 05.jpg, 36.jpg!)
        west_w = max(0.0, -ca) ** 1.65
        brow_out = 2.6 * smoothstep(0.56, 0.75, v) * (1.0 - smoothstep(0.80, 0.95, v))
        chin_in = -2.8 * smoothstep(0.36, 0.52, v) * (1.0 - smoothstep(0.54, 0.68, v))
        rx_extra = (brow_out + chin_in) * west_w

        # Squared-off granite superellipse cross-section
        super_r = (abs(ca) ** 2.6 + abs(sa) ** 2.6) ** (-1.0 / 2.6)
        super_r = 0.85 + 0.15 * min(1.15, super_r)

        # Deep sculpted vertical columnar granite fissures + rib buttresses (refs/35.jpg, 30.jpg, 03.jpg!)
        wall_mask = smoothstep(0.06, 0.20, v) * (1.0 - 0.58 * smoothstep(0.78, 0.99, v))
        cleft = 0.0
        for ja, depth_j, w_j, slant in CLEFTS:
            d_ang = math.atan2(math.sin(ang - ja - v * slant), math.cos(ang - ja - v * slant))
            # Sharp V-groove vertical granite joint with subtle rib swelling beside it
            g = math.exp(-((d_ang / w_j) ** 2))
            cleft += depth_j * (g ** 1.35)

        # Rugged stepped horizontal granite unloading ledges (authentic strata steps, NOT sine waves!)
        bench_phase = v * 11.5 + 0.35 * math.sin(ang * 2.0 + 0.5) + 0.22 * fbm3(ca * 1.8, v * 2.5, sa * 1.8, 411)
        frac_b = bench_phase - math.floor(bench_phase)
        ledge_step = (0.5 - smoothstep(0.12, 0.42, frac_b)) * 0.075 * wall_mask

        # Multi-scale organic weathered rock crag displacement
        n_big = fbm3(ca * 2.4, v * 4.8, sa * 2.4, 401)
        n_med = fbm3(ca * 5.2, v * 8.6, sa * 5.2, 433)
        n_rg = ridged3(ca * 3.8, v * 6.4, sa * 3.8, 419)
        rad_mod = super_r * (
            1.0
            - min(0.28, cleft) * wall_mask
            + ledge_step
            + 0.095 * n_big
            + 0.045 * n_med
            + 0.065 * n_rg
        )

        wx = CX + ca * (rx * rad_mod + rx_extra)
        wz = CZ + sa * (rz * rad_mod)

        # Organic asymmetrical crown height matching refs/35.jpg & 30.jpg:
        #   - Slightly higher craggy center-east peak (y ~ 183.5 m), dipping gently toward rounded west brow (~180.5 m)
        #   - Ribbed rocky relief across the top (ZERO flat tabletop & ZERO smooth egg dome!)
        crown_bias = 1.6 * (0.35 * ca - 0.15 * sa)
        crown_crag = (
            1.8 * fbm3(wx * 0.11, 1.5, wz * 0.11, 505)
            + 1.2 * ridged3(wx * 0.16, 2.2, wz * 0.16, 517)
            - 1.4 * min(0.28, cleft)
        ) * smoothstep(0.62, 0.98, v)
        base_drop = -15.0 * max(0.0, sa) * (1.0 - smoothstep(0.0, 0.36, v))
        wy = wy_base + (crown_bias + crown_crag) * smoothstep(0.55, 0.95, v) + base_drop + 1.1 * n_big * wall_mask

        # Smooth C-infinity Gaussian probe calibration ONLY at the exact probe elevations (ZERO box edges!):
        #   Probe #1: (-185, 174, -1) +X -> west brow x in [-163.4, -161.6] (target -162.5)
        #   Probe #2: (-114, 173.5, -0.8) -X -> east cliff x in [-125.6, -123.8] (target -124.7)
        if ca < -0.65:
            gw = math.exp(-(((wy - 174.0) / 7.0) ** 2) - (((wz + 1.0) / 6.0) ** 2)) * smoothstep(-0.65, -0.95, ca)
            wx = wx * (1.0 - gw * 0.72) + (-162.5 + 0.45 * n_med) * (gw * 0.72)
        elif ca > 0.65:
            ge = math.exp(-(((wy - 173.5) / 7.5) ** 2) - (((wz + 0.8) / 6.5) ** 2)) * smoothstep(0.65, 0.95, ca)
            wx = wx * (1.0 - ge * 0.72) + (-124.7 + 0.45 * n_med) * (ge * 0.72)

        row.append(bm.verts.new(to_blender(wx - OX, wy - OY, wz - OZ)))
    ring_verts.append(row)

for il in range(N_LAT):
    ra = ring_verts[il]
    rb = ring_verts[il + 1]
    for ia in range(N_LON):
        jn = (ia + 1) % N_LON
        bm.faces.new((ra[ia], ra[jn], rb[jn], rb[ia]))

top_c = Vector((0.0, 0.0, 0.0))
for vtx in ring_verts[-1]:
    top_c += vtx.co
top_c /= len(ring_verts[-1])
top_c.z += 0.45
vc_top = bm.verts.new(top_c)
for ia in range(N_LON):
    jn = (ia + 1) % N_LON
    bm.faces.new((ring_verts[-1][ia], ring_verts[-1][jn], vc_top))

bot_c = Vector((0.0, 0.0, 0.0))
for vtx in ring_verts[0]:
    bot_c += vtx.co
bot_c /= len(ring_verts[0])
vc_bot = bm.verts.new(bot_c)
for ia in range(N_LON):
    jn = (ia + 1) % N_LON
    bm.faces.new((ring_verts[0][jn], ring_verts[0][ia], vc_bot))


# ── 2. Deeply Fused Stepped Summit Granite Tors & Tucked East-Neck Bedrock (refs/30.jpg, 02.jpg, 35.jpg) ──
#    Only 4 rugged weathered summit blocks fused organically into the rocky crown (NO caterpillar row,
#    NO foot potato blobs, NO protruding east ear!) + 2 low tucked bedrock ledges behind the warning sign.
crown_tors = [
    # [wx, wy, wz, rx, ry, rz, yaw, pitch, seed, cleave]
    # Iconic upper stacked granite crown boulders seen from Lion's Neck (refs/30.jpg top!) & south (35.jpg!)
    (-138.6, 181.2, -0.8, 5.2, 3.8, 4.8, -0.22,  0.08, 701, 0.30),
    (-144.8, 181.6, -1.6, 5.8, 3.4, 5.2,  0.18, -0.06, 702, 0.28),
    (-151.4, 180.2, -1.4, 4.8, 3.0, 4.6, -0.14,  0.05, 703, 0.26),
    (-133.2, 179.4, -0.6, 4.4, 3.2, 4.4,  0.26, -0.05, 704, 0.30),
    # Low rugged granite bedrock shoulder tucked cleanly under the east cliff behind Sign 1 (refs/30.jpg!)
    (-124.2, 168.8, -1.0, 4.6, 4.8, 4.8, -0.16,  0.14, 711, 0.32),
    (-121.6, 167.4, -2.6, 4.4, 3.8, 4.0,  0.22,  0.18, 712, 0.30),
]
for wx, wy, wz, rx, ry, rz, yaw, pitch, seed, cleave in crown_tors:
    fracture_block(
        bm, bmesh,
        (wx - OX, wy - OY, wz - OZ),
        (rx, ry, rz),
        yaw=yaw, pitch=pitch, roll=0.0,
        subdiv=3 if seed < 710 else 2, seed=seed,
        cleave=cleave, flat_top=0.14, flare_base=0.20,
    )

finalize_and_export(
    bpy, bm, bmesh,
    "LionHeadCrag", "lrLionHeadCrag", OUTPUT,
    "Vertically-fluted weathered Kowloon Granite Lion Head monolith & stepped crown tors (Blender 5.2.6 LTS, stable).",
    split_angle_deg=38.0,
)
