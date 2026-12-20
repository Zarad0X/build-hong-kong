"""Profiles in metres on the window face, X across, Y up, Z out."""
from math import sin, cos, hypot, pi
from sections import strip


def stroke(points, radii, sides=8):
    """Sweep round stock, keeping the binormal on the façade normal."""
    rings = []
    for j, (x, y, z) in enumerate(points):
        a, b = points[max(0, j-1)], points[min(j+1, len(points)-1)]
        dx, dy = b[0]-a[0], b[1]-a[1]
        r = radii(j/(len(points)-1))/max(.0001, hypot(dx, dy))
        rings.append([(x-dy*r*cos(t*2*pi/sides), y+dx*r*cos(t*2*pi/sides),
                       z+r*hypot(dx,dy)*sin(t*2*pi/sides)) for t in range(sides)])
    strip(rings)


def leaf(root, tip, bow, width, depth, count=10):
    # Hollow back, lifted centre rib, folded edges. No coincident end faces.
    x, y, z = root
    dx, dy, dz = (b-a for a,b in zip(root,tip))
    scale = hypot(dx,dy)
    rows = []
    for i in range(count+1):
        t = i/count
        bulb = sin(pi*t)**.7
        w = width*(.052+bulb*(.52+t))
        lift = depth*(.1+.95*bulb)
        run = bow*4*t*(1-t)
        rows.append([(x+t*dx-(run+u*w)*dy/scale, y+t*dy+(run+u*w)*dx/scale,
                      z+t*dz+h*lift) for u,h in [(-1,.12),(-.64,.43),(-.3,.29),(0,1),
                                                 (.3,.29),(.64,.43),(1,.12),(.69,-.26),(-.69,-.26)]])
    strip(rows)
