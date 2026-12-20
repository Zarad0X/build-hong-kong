"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/cuhk/gate_of_wisdom.py -- src/landmarks/cuhk/close/gate-of-wisdom.js

Sculpt Ju Ming's bronze "Gate of Wisdom" (仲門, 1986; unveiled Dec 1987; renamed 2006/2007)
at CUHK University Forum. Local metres, origin at granite podium center:
  Blender +X -> Three.js +X (East, along University Mall)
  Blender +Y -> Three.js -Z (North)
  Blender +Z -> Three.js +Y (Up)
Walkthrough arch opens along +-X (width ~2.4 m clear, height ~2.55 m clear) between two
chiseled angular bronze Taiji monoliths separated by a ~0.14 m upper sky-slit.
"""
import sys
sys.dont_write_bytecode = True
import bpy
import bmesh
import math
from mathutils import Vector, Matrix
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)


def add_loft(bm, sections, close_ends=True):
    """Create a closed faceted prism loft through a sequence of quad/poly rings."""
    rings = []
    for ring_pts in sections:
        rings.append([bm.verts.new(Vector(p)) for p in ring_pts])
    n = len(rings[0])
    for i in range(len(rings) - 1):
        r0, r1 = rings[i], rings[i + 1]
        for j in range(n):
            jn = (j + 1) % n
            bm.faces.new((r0[j], r0[jn], r1[jn], r1[j]))
    if close_ends:
        bm.faces.new(list(reversed(rings[0])))
        bm.faces.new(rings[-1])


def ring_rect(cx, cy, cz, hx, hy, skew_x=0.0, skew_y=0.0, bevel=0.14):
    """Octagonal chamfered cross-section in XY at height cz."""
    b = min(bevel, hx * 0.45, hy * 0.45)
    pts = [
        (-hx + b, -hy), (hx - b, -hy),
        (hx, -hy + b), (hx, hy - b),
        (hx - b, hy), (-hx + b, hy),
        (-hx, hy - b), (-hx, -hy + b),
    ]
    return [(cx + x + skew_x * (y / max(hy, 0.1)), cy + y + skew_y * (x / max(hx, 0.1)), cz) for x, y in pts]


def ring_yz(cx, cy, cz, hx, hz, tilt=0.0, bevel=0.14):
    """Octagonal chamfered cross-section in XZ along Y axis (for horizontal lintels)."""
    b = min(bevel, hx * 0.45, hz * 0.45)
    pts = [
        (-hx + b, -hz), (hx - b, -hz),
        (hx, -hz + b), (hx, hz - b),
        (hx - b, hz), (-hx + b, hz),
        (-hx, hz - b), (-hx, -hz + b),
    ]
    return [(cx + x, cy + tilt * (z / max(hz, 0.1)), cz + z) for x, z in pts]


def chisel_displace(bm, seed_offset=0.0):
    """Apply deterministic Ju Ming foam-carved woodblock chisel facets & striations."""
    for v in bm.verts:
        x, y, z = v.co.x, v.co.y, v.co.z
        # Keep base flat on granite podium and preserve crisp vertical slit faces
        if z < 0.04:
            v.co.z = 0.0
            continue
        if -1.12 < y < -0.86 and z > 2.45:
            # Keep the iconic narrow sky-slit faces sharp and vertical
            continue
        # Horizontal/oblique chiseled grain lines + angular facet shifts
        k1 = math.sin(z * 11.3 + y * 2.1 + seed_offset) * 0.022
        k2 = math.cos(y * 6.7 - z * 3.8 + x * 4.2) * 0.028
        k3 = math.sin((y * 1.9 + z * 4.5) * 3.1) * 0.015
        # Subtle step-like facet modulation
        step = round((k1 + k2) * 14.0) / 14.0
        v.co.x += step * 0.85 + k3 * 0.5
        v.co.y += k2 * 0.45
        v.co.z += k3 * 0.55


bm = bmesh.new()

# -------------------------------------------------------------------------
# 1. NORTH MONOLITH (+Y side): pillar + jagged northern shoulder wing + long lintel
#    Walkthrough clearance stays completely open for Y in [-1.18, +1.18], Z < 2.58
# -------------------------------------------------------------------------

# 1a. Grounded North Pillar (Y: +1.22 .. +2.68, Z: 0 .. 2.38)
north_pillar = [
    ring_rect(0.02, 1.95, 0.00, 0.68, 0.72, skew_x=0.05, bevel=0.08),
    ring_rect(0.03, 1.96, 0.72, 0.69, 0.71, skew_x=-0.04, bevel=0.10),
    ring_rect(0.01, 1.98, 1.48, 0.74, 0.73, skew_x=0.06, bevel=0.11),
    ring_rect(-0.04, 2.08, 1.98, 0.82, 0.84, skew_x=-0.05, bevel=0.14),
    ring_rect(-0.02, 2.16, 2.42, 0.84, 0.90, skew_x=0.04, bevel=0.14),
]
add_loft(bm, north_pillar)

# 1b. Iconic jagged northern cantilevered shoulder / Taiji wing (Y: +2.00 .. +3.55, Z: 1.90 .. 3.65)
north_wing = [
    ring_yz(-0.02, 1.92, 2.74, 0.82, 0.76, tilt=0.05, bevel=0.12),
    ring_yz(-0.06, 2.48, 2.86, 0.86, 0.82, tilt=-0.08, bevel=0.14),
    ring_yz(-0.04, 2.98, 2.96, 0.78, 0.72, tilt=0.12, bevel=0.14),
    ring_yz(0.02, 3.38, 2.92, 0.56, 0.48, tilt=-0.10, bevel=0.10),
    ring_yz(0.04, 3.58, 2.86, 0.34, 0.24, tilt=0.0, bevel=0.06),
]
add_loft(bm, north_wing)

# Angular stepped upper crest block on the northern shoulder (visible in gate_wisdom.jpg)
north_crest = [
    ring_rect(-0.06, 2.66, 2.55, 0.70, 0.56, bevel=0.08),
    ring_rect(-0.02, 2.74, 3.18, 0.68, 0.54, skew_y=0.08, bevel=0.09),
    ring_rect(0.02, 2.82, 3.64, 0.54, 0.42, bevel=0.08),
]
add_loft(bm, north_crest)

# Lower rough overhanging ledge on outer north face (signature horizontal chiseled ridge)
north_ledge = [
    ring_rect(0.06, 2.38, 1.80, 0.78, 0.58, bevel=0.10),
    ring_rect(0.04, 2.56, 2.12, 0.82, 0.64, bevel=0.12),
    ring_rect(-0.02, 2.46, 2.46, 0.76, 0.52, bevel=0.10),
]
add_loft(bm, north_ledge)

# 1c. Monumental horizontal upward-sloping Taiji lintel beam spanning Y = +2.10 -> -0.92
#     Lower edge stays >= 2.58 m across the opening for full walkthrough clearance!
north_lintel = [
    ring_yz(-0.02, 2.18, 2.95, 0.78, 0.66, tilt=0.04, bevel=0.10),
    ring_yz(0.02, 1.48, 3.04, 0.74, 0.64, tilt=-0.06, bevel=0.10),
    ring_yz(0.04, 0.76, 3.14, 0.70, 0.60, tilt=0.05, bevel=0.09),
    ring_yz(0.01, 0.08, 3.24, 0.66, 0.58, tilt=-0.04, bevel=0.08),
    ring_yz(-0.01, -0.52, 3.34, 0.64, 0.59, tilt=0.02, bevel=0.07),
    ring_yz(-0.01, -0.92, 3.40, 0.62, 0.60, tilt=0.0, bevel=0.05),
]
add_loft(bm, north_lintel)

# Angular under-bracket gusset at the north haunch (Y: +0.65 .. +1.60, Z: 2.30 .. 2.95)
north_haunch = [
    ring_yz(0.04, 1.55, 2.52, 0.66, 0.42, bevel=0.08),
    ring_yz(0.08, 1.15, 2.66, 0.58, 0.34, bevel=0.08),
    ring_yz(0.04, 0.62, 2.86, 0.46, 0.24, bevel=0.06),
]
add_loft(bm, north_haunch)

# -------------------------------------------------------------------------
# 2. SOUTH MONOLITH (-Y side): carved torso pillar + bent elbow arch + vertical sky-slit face
#    Separated from north lintel by exact 0.14 m slit: Y in [-1.06, -0.92]
# -------------------------------------------------------------------------

# 2a. Grounded South Pillar Torso (Y: -2.62 .. -1.24, Z: 0 .. 2.32)
#     Includes an angular step-inward chisel recess on the lower outer flank
south_pillar = [
    ring_rect(0.02, -1.94, 0.00, 0.66, 0.64, skew_x=-0.04, bevel=0.08),
    ring_rect(0.05, -1.92, 0.68, 0.64, 0.68, skew_x=0.06, bevel=0.10),
    ring_rect(0.08, -1.88, 1.38, 0.68, 0.72, skew_x=-0.05, bevel=0.11),
    ring_rect(0.04, -1.82, 1.92, 0.62, 0.64, skew_x=0.04, bevel=0.10),
    ring_rect(0.00, -1.86, 2.34, 0.56, 0.56, skew_x=-0.03, bevel=0.09),
]
add_loft(bm, south_pillar)

# Faceted sculptural buttress wrapping the outer-west side of south pillar
# (leaves an authentic carved dark hollow on the east-south flank as seen in gate_wisdom.jpg)
south_flank = [
    ring_rect(-0.28, -2.26, 0.00, 0.42, 0.40, bevel=0.06),
    ring_rect(-0.26, -2.30, 0.85, 0.44, 0.44, bevel=0.08),
    ring_rect(-0.20, -2.18, 1.65, 0.46, 0.42, bevel=0.08),
    ring_rect(-0.10, -2.00, 2.24, 0.40, 0.36, bevel=0.07),
]
add_loft(bm, south_flank)

# 2b. Bent Taiji Elbow rising sharply out to Y = -2.76 and curving over to Z = 3.98
south_elbow = [
    ring_rect(0.00, -1.96, 2.08, 0.62, 0.58, bevel=0.09),
    ring_rect(0.02, -2.32, 2.48, 0.66, 0.64, skew_y=-0.06, bevel=0.10),
    ring_rect(0.00, -2.42, 3.04, 0.68, 0.66, skew_y=0.04, bevel=0.10),
    ring_rect(-0.02, -2.24, 3.58, 0.66, 0.62, bevel=0.09),
    ring_rect(-0.02, -1.96, 3.94, 0.62, 0.54, bevel=0.08),
]
add_loft(bm, south_elbow)

# 2c. South Upper Arch Arm reaching northward from Y = -2.15 to the crisp vertical slit at Y = -1.06
south_arm = [
    ring_yz(-0.02, -2.18, 3.44, 0.66, 0.54, tilt=0.05, bevel=0.09),
    ring_yz(-0.01, -1.62, 3.44, 0.64, 0.58, tilt=-0.03, bevel=0.08),
    ring_yz(-0.01, -1.06, 3.42, 0.62, 0.60, tilt=0.0, bevel=0.05),
]
add_loft(bm, south_arm)

# 2d. Recessed structural bronze tie-pin inside the narrow sky-slit (visible in gate_wisdom.jpg)
tie_pin = [
    ring_yz(0.0, -1.08, 3.62, 0.06, 0.08, bevel=0.02),
    ring_yz(0.0, -0.90, 3.62, 0.06, 0.08, bevel=0.02),
]
add_loft(bm, tie_pin)

# Subdivide once for authentic chiseled woodblock bronze texture, then apply deterministic chisel facets
bmesh.ops.subdivide_edges(bm, edges=list(bm.edges), cuts=1, use_grid_fill=True)
chisel_displace(bm, seed_offset=1.73)
bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

mesh = bpy.data.meshes.new("GateOfWisdom")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("GateOfWisdom", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

# Crisp chiseled edge split so faceted bronze planes catch sunlight sharply like cast foam-carved bronze
split = obj.modifiers.new("ChiselSplit", "EDGE_SPLIT")
split.split_angle = math.radians(32.0)
bpy.ops.object.modifier_apply(modifier=split.name)

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "makeCuhkGateOfWisdom",
    out_path,
    "Ju Ming Gate of Wisdom (仲門, 1986/1987) chiseled twin bronze Taiji arch, Blender 5.2, 0.1 mm units.",
)
