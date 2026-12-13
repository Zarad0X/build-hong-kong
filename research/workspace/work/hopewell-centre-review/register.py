from pathlib import Path
from PIL import Image, ImageDraw
from math import sin,cos,radians,hypot,floor,ceil
from itertools import islice
from zipfile import ZipFile
from pyproj import Transformer
import json

origin=(114.1715879,22.2746705)
heading=29.45
a=radians(heading); c,s=cos(a),sin(a)
mLon=111319.49*cos(radians(origin[1])); mLat=110735.0
def metres(lon,lat):
    e,n=(lon-origin[0])*mLon,(origin[1]-lat)*mLat
    return [round(c*e+s*n,2),round(-s*e+c*n,2)]
def geo(x,z):return (origin[0]+(c*x-s*z)/mLon,origin[1]-(s*x+c*z)/mLat)
size=(-87,-65,82,93)
factor=8
lon0,lat0=(114.171600,22.274514)
E=111319.49*cos(radians(lat0))
X0=(origin[0]-lon0)*E
Z0=(lat0-origin[1])*111319.49
left,top,right,bottom=size
for name in ('topo','ortho','esri'):
    im=Image.open(name+'.jpg').convert('RGB')
    w,h=round((right-left)*factor),round((bottom-top)*factor)
    X,Z=c*left-s*top,s*left+c*top
    im=im.transform((w,h),Image.Transform.AFFINE,
      (6*c/factor,-6*s/factor,6*(120+X0+X),6*s/factor,6*c/factor,6*(119+Z0+Z)),
      Image.Resampling.BICUBIC)
    im.save('local-'+name+'.jpg',quality=95)
    d=ImageDraw.Draw(im)
    for x in range(-80,81,5):
        p=(x-left)*factor
        d.line((p,0,p,h), fill='#92979a',width=1)
        if x%10==0:
            for z in (-60,-20,20,60):d.text((p+2,(z-top)*factor+2),str(x),fill='#fff0c1',stroke_width=1,stroke_fill='#273232')
    for z in range(-65,91,5):
        p=(z-top)*factor
        d.line((0,p,w,p),fill='#92979a',width=1)
        if z%10==0:
            for x in (-82,-42,18,68):d.text(((x-left)*factor+2,p+2),str(z),fill='white',stroke_width=1,stroke_fill='#28343b')
    im.save('local-'+name+'-grid.jpg',quality=94)

data=json.loads(Path('osm.json').read_text())
vertices={x['id']:metres(x['lon'],x['lat']) for x in data['elements'] if x['type']=='node'}
ids=[88391069,1381061198,12419988600,12784120406]
geom={x['id']:[vertices[v] for v in x['nodes']] if x['type']=='way' else vertices[x['id']]
    for x in data['elements'] if x['id'] in ids}
for x in data['elements']:
    if x['type']=='way' and x.get('tags',{}).get('name:en') in ("Queen's Road East","Kennedy Road","Spring Garden Lane"):
        seq=[vertices[v] for v in x['nodes']]
        if any(abs(a)<80 and abs(b)<99 for a,b in seq): print(x['id'],x['tags']['name:en'],seq)
print(json.dumps(geom,ensure_ascii=False))
print('radii', min(hypot(*p) for p in geom[88391069]),max(hypot(*p) for p in geom[88391069]))

project=Transformer.from_crs(4326,2326,always_xy=True).transform
def grid(x,z):return project(*geo(x,z))
with ZipFile('../tian-tan-buddha-review/dtm.zip') as archive,archive.open('Whole_HK_DTM_5m.asc') as stream:
  meta={t.split()[0].decode().lower():float(t.split()[1]) for t in islice(stream,6)}
  es,ns=zip(*(grid(x,z) for x in (-105,105) for z in (-88,120)))
  cell=meta['cellsize']
  start=meta['xllcorner']+.5*cell
  north=meta['yllcorner']+(meta['nrows']-.5)*cell
  E0,E1=floor((min(es)-start)/cell),ceil((max(es)-start)/cell)
  N0,N1=floor((north-max(ns))/cell),ceil((north-min(ns))/cell)
  rows=[[float(v) for v in line.split()[E0:E1+1]] for line in islice(stream,N0,N1+1)]
def height(x,z):
    e,n=grid(x,z);X=(e-start)/cell-E0;Z=(north-n)/cell-N0
    i,j=floor(X),floor(Z);u,v=X-i,Z-j
    return (rows[j][i]*(1-u)+rows[j][i+1]*u)*(1-v)+(rows[j+1][i]*(1-u)+rows[j+1][i+1]*u)*v
for key in [12419988600,12784120406]:
    x,z=geom[key]
    print('entrance',key,x,z,[round(height(x+da,z+db),2) for da,db in ((0,0),(0,2),(0,-2),(4,0),(-4,0))])
for z in range(-55,91,10): print(z,[round(height(x,z),1) for x in range(-65,66,10)])
scan=(-75,-55,75,85,5)
l,t,r,b,step=scan
heights=[[round(height(x,z),1) for x in range(l,r+1,step)] for z in range(t,b+1,step)]
Path('measured.json').write_text(json.dumps(dict(origin=origin,heading=heading,geometry=geom,grid=scan,heights=heights),indent=2))
