"""Façade profiles in (along, up, outward) metres. Keep planar faces sharp."""
import sys
from math import pi, sin, cos
from pathlib import Path
import bpy
import bmesh

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from export_mesh import write_mesh

vertices, faces = [], []


def strip(rows, closed=False):
    # A closed section, sampled normal to a horizontal curve or through a reveal.
    indices = []
    for row in rows:
        start = len(vertices)
        vertices.extend((x, -z, y) for x, y, z in row)
        indices.append(list(range(start, len(vertices))))
    if not closed:
        faces.extend([indices[0][::-1], indices[-1]])
    for a,b in zip(indices, indices[1:] + indices[:int(closed)]):
        for i in range(len(a)):
            faces.append((a[i-1],a[i],b[i],b[i-1]))


def curved(profile,n,ribs):
    strip([[(r*cos(t*pi/(2*n)),y,r*sin(t*pi/(2*n))) for r,y in profile]
           for t in range(n+1)])
    # Recessed rebates between adjacent quarter-turn glazing panels.
    for i in range(1,ribs):
        a=i*pi/(2*ribs)
        strip([[(r*cos(a)-x*sin(a),y,r*sin(a)+x*cos(a))
                for r,x in [(0.979,-.023),(1.037,-.023),(1.051,-.014),
                            (1.051,.014),(1.037,.023),(.979,.023)]]
               for y in [.02,3.82]])


def export(factory):
    mesh = bpy.data.meshes.new(factory)
    mesh.from_pydata(vertices, [], faces)
    bm = bmesh.new()
    bm.from_mesh(mesh)
    bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))
    bmesh.ops.split_edges(bm,edges=[e for e in bm.edges if e.is_manifold and e.calc_face_angle()>.27])
    # The large split may allocate its duplicates on multiple workers.
    # Keep the order of older, smaller recipes unchanged.
    if factory == "PedderConsole":
        bm.faces.index_update()
        order = sorted(bm.verts, key=lambda v: (*v.co, *sorted(f.index for f in v.link_faces)))
        rank = {v: i for i, v in enumerate(order)}
        bm.verts.sort(key=rank.get)
        bm.verts.index_update()
    bm.to_mesh(mesh)
    bm.free()
    write_mesh(mesh,factory,sys.argv[sys.argv.index("--")+1],
               "Original model, rebuild with studio/tools/pedder/ in Blender.")
