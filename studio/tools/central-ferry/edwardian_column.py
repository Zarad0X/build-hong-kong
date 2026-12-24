import sys
sys.dont_write_bytecode = True

"""Foot of the round columns of Central Piers 7 and 8: a heavy base ring, a drum that tapers slightly,
a second ring and a cone up to the shaft. Turned profile read from the 2019 and 2023 photographs.
Unit geometry for instancing: base at 0, 1.12 m high, for a shaft of 0.33 m radius.
"""
import math
from pathlib import Path
import bpy
import bmesh

TOOLS_DIR = Path(__file__).resolve().parent.parent
if str(TOOLS_DIR) not in sys.path:
    sys.path.insert(0, str(TOOLS_DIR))
from export_mesh import write_mesh

# (radius, height); groups are separate smooth bands with a crisp edge between them.
BANDS = [
    [(0.585, 0.00), (0.610, 0.03), (0.615, 0.08), (0.600, 0.13), (0.560, 0.155)],
    [(0.560, 0.155), (0.525, 0.175)],
    [(0.525, 0.175), (0.512, 0.40), (0.496, 0.70)],
    [(0.496, 0.70), (0.530, 0.725)],
    [(0.530, 0.725), (0.552, 0.76), (0.552, 0.80), (0.525, 0.835)],
    [(0.525, 0.835), (0.455, 0.865)],
    [(0.455, 0.865), (0.405, 0.97), (0.372, 1.07), (0.335, 1.12)],
]


def build_foot(segs=18):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bm = bmesh.new()
    for band in BANDS:
        rings = [[bm.verts.new((r * math.cos(2 * math.pi * j / segs), r * math.sin(2 * math.pi * j / segs), z))
                  for j in range(segs)] for r, z in band]
        for a, b in zip(rings, rings[1:]):
            for j in range(segs):
                k = (j + 1) % segs
                bm.faces.new((a[j], a[k], b[k], b[j]))
    mesh = bpy.data.meshes.new("CentralFerryColumnFoot")
    bm.to_mesh(mesh)
    bm.free()
    mesh.update()
    return mesh


def main():
    out = sys.argv[sys.argv.index("--") + 1]
    write_mesh(build_foot(), "makeCentralFerryColumnCapital", out,
               "Original Blender 5.2.3 LTS mesh: turned foot of the round pier columns.")


if __name__ == "__main__":
    main()
