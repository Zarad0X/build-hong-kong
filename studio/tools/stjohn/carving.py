"""Stonework in the local elevation (u, height, projection), metres.
The projection is positive out of the wall. Convert to Blender Z-up at creation.
"""
from math import cos, sin, pi, hypot, acos
from pathlib import Path
import sys
import bpy
import bmesh

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from export_mesh import write_mesh

vertices, faces = [], []


def row(points):
    start = len(vertices)
    vertices.extend((u, -d, y) for u, y, d in points)
    return list(range(start, len(vertices)))


def loft(rows, closed=False):
    if not closed:
        faces.extend([rows[0][::-1], rows[-1]])
    for a, b in zip(rows, rows[1:] + rows[:int(closed)]):
        for i in range(len(a)):
            faces.append([a[i-1], a[i], b[i], b[i-1]])


def polygon(points, back, front):
    loft([row((x, y, d) for x, y in points) for d in (back, front)])


def shaft(x, d, profile, count=8, phase=pi/8):
    loft([row((x+r*cos(phase+i*2*pi/count), y, d+r*sin(phase+i*2*pi/count))
              for i in range(count)) for y, r in profile])


def sweep(points, profile, closed=False):
    """Sweep a section around the curve, joining shoulders with a mitre."""
    rows = []
    for i, (x, y) in enumerate(points):
        a = points[i-1] if i or closed else points[0]
        b = points[(i+1) % len(points)] if closed else points[min(i+1, len(points)-1)]
        l = hypot(b[0]-a[0], b[1]-a[1])
        nx, ny = (b[1]-a[1])/l, (a[0]-b[0])/l
        rows.append(row((x+nx*t, y+ny*t, d) for t, d in profile))
    loft(rows, closed)


def roll(points, radius, depth, closed=False, sides=6):
    sweep(points, [(radius*cos(i*2*pi/sides), depth+radius*sin(i*2*pi/sides))
                   for i in range(sides)], closed)


def pointed(x, bottom, spring, r, steps=16):
    # Same two centres as the window openings in stjohn.js.
    def branch(s, i):
        a = acos(.36)*i/steps
        return x+s*r*(cos(a)-.36)/.64, spring+r*sin(a)/.64
    arc = [branch(-1, i) for i in range(steps)] + [branch(1, i) for i in range(steps, -1, -1)]
    return [(x-r, bottom), *arc, (x+r, bottom)] if bottom < spring else arc


def export(name, bevel=0):
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(vertices, [], faces)
    bm = bmesh.new()
    bm.from_mesh(mesh)
    bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    if bevel:
        mod = obj.modifiers.new("Chamfered arrises", "BEVEL")
        mod.width, mod.segments, mod.angle_limit = bevel, 2, .58
        obj = obj.evaluated_get(bpy.context.evaluated_depsgraph_get())
    write_mesh(obj.data, "stJohn"+name, sys.argv[sys.argv.index("--")+1],
               "St John's Cathedral. Original geometry from studio/tools/stjohn/"+name.lower()+".py")
