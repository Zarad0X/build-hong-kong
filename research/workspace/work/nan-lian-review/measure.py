from pathlib import Path
from PIL import Image, ImageDraw
from pyproj import Transformer
from math import cos,radians,floor,ceil
from zipfile import ZipFile
from sources import origin, extent, download
from itertools import islice
import json,re

project=Transformer.from_crs(4326,2326,always_xy=True).transform
east_unit=111319.49*cos(radians(origin[1]))
def project_m(x,z):
    return project(origin[0]+x/east_unit,origin[1]-z/111319.49)

with ZipFile('../tian-tan-buddha-review/dtm.zip') as archive,archive.open('Whole_HK_DTM_5m.asc') as stream:
    meta={line.split()[0].decode():float(line.split()[1]) for line in islice(stream,6)}
    xs,ns=zip(*(project_m(x,z) for x in (-260,260) for z in (-235,175)))
    cell=meta['cellsize']
    x0=meta['xllcorner']+.5*cell
    N=meta['yllcorner']+(meta['nrows']-.5)*cell
    E0,E1=floor((min(xs)-x0)/cell),ceil((max(xs)-x0)/cell)
    N0,N1=floor((N-max(ns))/cell),ceil((N-min(ns))/cell)
    rows=[[float(v) for v in line.split()[E0:E1+1]] for _,line in enumerate(islice(stream,N0,N1+1))]

def height(x,z):
    e,n=project_m(x,z)
    X=(e-x0)/cell-E0
    Z=(N-n)/cell-N0
    a,b=floor(X),floor(Z)
    l,r=rows[b][a:a+2]
    L,R=rows[b+1][a:a+2]
    A,B=X-a,Z-b
    return (l*(1-A)+r*A)*(1-B)+(L*(1-A)+R*A)*B

markers={'pavilion':(-7,21.8),'northBridge':(0,9.3),'southBridge':(-13.4,32.1),'openNorthBank':(6.5,.4),'openSouthBank':(-16,36.8),'hallInner':(23,79.1),'orchard':(54,63.7),
'pondWest':(3,22),'pondEast':(79,55),'pondMill':(153,45),'millBase':(155,30.5),'LongManLou':(161,57.5),
'westGate':(-55,-26),'northOverpass':(28,-40),'FungTakRoad':(31,-54),'monasteryEntry':(38,-66),
'overpassLowerLanding':(16,-23),'teaHouseInner':(88,34),'platform':(11,-8),'pines':(47,27),'southHill':(35,60),'northHill':(64,-5),'eastPondPavilion':(121,54.6),'timberMuseum':(-19,-37.2)}
for name,(x,z) in markers.items():
    print(name,round(x,1),round(z,1),round(height(x,z),2),'neighbors',[round(height(x+a,z+b),1) for a,b in ((-5,0),(0,-5),(5,0),(0,5))])
box=(-90,-105,195,125)
l,t,r,b=box
step=5
v=[[round(height(x,z),2) for x in range(l,r+1,step)] for z in range(t,b+1,step)]
Path('terrain-input.json').write_text(json.dumps({'bounds':box,'step':step,'terrain':v,'markers':markers}))
# Transparent contour labels on the orthophoto for comparison with visible site grades.
im=Image.open('ortho.jpg').convert('RGB')
d=ImageDraw.Draw(im)
for z in range(t,b+1,10):
    for x in range(l,r+1,10):
        h=round(height(x,z))
        d.text(((x-extent[0])*3.5,(z-extent[1])*3.5),str(h),fill='#f6db8f',stroke_width=1,stroke_fill='#243232')
im.save('grades.jpg',quality=94)
