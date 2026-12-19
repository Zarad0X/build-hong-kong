"""Export an original, evaluated Blender mesh as a synchronous Three.js factory.

Apply object transforms and modifiers first. Coordinates are local metres about
the chosen attachment point. This position/index format smooths shared vertices.
Split sharp edges before exporting. It carries no UVs, skin or material slots.
"""
import json
from pathlib import Path
import re


def write_mesh(mesh, factory, output, comment="Original Blender geometry, 0.1 mm units."):
    if not re.fullmatch(r"[a-zA-Z_$][a-zA-Z0-9_$]*", factory) or len(comment.splitlines()) != 1:
        raise ValueError("Use a JavaScript identifier and a one-line comment")
    mesh.calc_loop_triangles()
    # Right-handed Z-up -> right-handed Y-up, with no winding reversal.
    pos = [round(t * 10000) for v in mesh.vertices for t in (v.co.x, v.co.z, -v.co.y)]
    idx = [i for tri in mesh.loop_triangles for i in tri.vertices]
    if not idx or min(idx) < 0 or max(idx) >= len(pos) // 3:
        raise ValueError("Empty or invalid triangulation")
    def pack(values):
        return json.dumps(values, separators=(",", ":"))
    text = f"""// {comment}
window.{factory}=T=>{{
  const g=new T.BufferGeometry();
  g.setAttribute("position",new T.Float32BufferAttribute({pack(pos)},3));
  g.setIndex({pack(idx)});
  g.scale(.0001,.0001,.0001);
  g.computeVertexNormals();return g;
}};
"""
    if len(text.encode()) > 400 * 1024:
        raise ValueError("Above the repository limit. Simplify the mesh or split independent parts.")
    Path(output).write_text(text, encoding="utf8", newline="\n")
    print(factory, "vertices", len(pos) // 3, "triangles", len(idx) // 3)
