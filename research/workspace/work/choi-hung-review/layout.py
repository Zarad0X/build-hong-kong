from pathlib import Path
from math import *
import json
from PIL import Image,ImageDraw,ImageFont
origin=(114.206526,22.335055)
heading=-33.17
c,s=cos(radians(heading)),sin(radians(heading))
lonScale=2*pi*6371008.8/360*cos(radians(origin[1]));latScale=2*pi*6371008.8/360
ref=6.1

def plane(lon,lat):
 east=(lon-origin[0])*lonScale
 south=(origin[1]-lat)*latScale
 return east,south

def local(lon,lat):
 x,z=plane(lon,lat)
 return c*x+s*z,-s*x+c*z

keys=[249530,249715,249721,246788,249723,138604,246962,173201,249719,246785,246961,172049,140924,179380,272073,138379,135893,135648]
features={f['properties']['OBJECTID']:f for f in json.loads(Path('buildings-full.geojson').read_text())['features']}
for key in keys:
 f=features[key];props=f['properties'];geom=f['geometry']
 if geom['type']=='MultiPolygon':assert len(geom['coordinates'])==1
 rings=geom['coordinates'] if geom['type']=='Polygon' else geom['coordinates'][0]
 poly=[local(*p[:2]) for p in rings[0][:-1]]
 xs,zs=zip(*poly)
 bounds=(min(xs),max(xs),min(zs),max(zs))
 print(key,props['BuildingNameEN'],props['BaseHeight'],props['TopHeight'],props['Storeys'],len(poly),tuple(round(k,2) for k in bounds))
 if key in keys[:12]:
  print('  ', [(round(x,2),round(z,2)) for x,z in poly])
def orthocrop(n,x0,x1,z0,z1,scale):
 im=Image.open(n+'-ortho.jpg')
 area=im.transform((round((x1-x0)*scale),round((z1-z0)*scale)),Image.Transform.AFFINE,(
   c*5/scale,-s*5/scale,5*(c*x0-s*z0+185),s*5/scale,c*5/scale,5*(s*x0+c*z0+165)),resample=Image.Resampling.BICUBIC)
 return area
for n in ['esri19','landsd20','topo20']:
 x0,x1,z0,z1=2,95,31,134;scale=9
 im=orthocrop(n,x0,x1,z0,z1,scale)
 d=ImageDraw.Draw(im)
 for x in range(5,95,5):
  X=(x-x0)*scale;d.line((X,0,X,im.height),fill='#90968a',width=1)
  for z in [35,60,90,120]:d.text((X+2,(z-z0)*scale+4),str(x),fill='white',stroke_width=1,stroke_fill='#252627')
 for z in range(35,132,5):
  Z=(z-z0)*scale;d.line((0,Z,im.width,Z),fill='#90968a',width=1)
  for x in [7,33,63,87]:d.text(((x-x0)*scale,Z+2),str(z),fill='#ecdb8d',stroke_width=1,stroke_fill='#222')
 im.save(n+'-deck-local.jpg',quality=95)
def clean(poly,eps=.085):
 def distance(p,a,b):
  return abs((b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0]))/(hypot(b[0]-a[0],b[1]-a[1]) or 1)
 pts=list(poly)
 stable=False
 while not stable:
  stable=True
  for i,p in enumerate(pts):
   if len(pts)>4 and distance(p,pts[i-1],pts[(i+1)%len(pts)])<eps:
    pts.pop(i);stable=False
    break
 return [[round(x,2),round(z,2)] for x,z in pts]

landmarks=[
 ('kam-wan',249530,'金雲樓','x',[-55.0,40.55,-287.72,-270.38],-1,0),
 ('hung-ngok',249715,'紅萼樓','z',[-239.92,-145.06,-66.22,-50.18],1,2),
 ('pik-hoi',249721,'碧海樓','z',[-237.92,-143.34,77.87,93.46],-1,1),
 ('chui-king',246788,'翠瓊樓','x',[-56.26,38.35,-97.03,-81.88],1,3),
 ('pak-suet',249723,'白雪樓','x',[20.78,115.72,-44.39,-27.52],1,4),
 ('tan-fung',138604,'丹鳳樓','z',[17.87,112.66,-91.02,-75.75],1,5),
 ('luk-ching',246962,'綠晶樓','z',[20.09,114.88,51.14,66.58],-1,6),
 ('chi-mei',173201,'紫薇樓','x',[-38.87,55.58,144.34,159.74],-1,7),
 ('kam-hon',249719,'金漢樓','low',None,0,0),
 ('kam-pik',246785,'金碧樓','low',None,0,0),
 ('kam-wah',246961,'金華樓','low',None,0,0),
 ('parking',172049,'彩虹邨停車場','parking',None,0,0),
 ('kei-wa',140924,'中華基督教會基華小學','school',None,0,0),
 ('catholic',179380,'彩虹邨天主教英文中學','school',None,0,0),
 ('st-benedicts',272073,'聖公會聖本德中學','school',None,0,0),
 ('ching-shan',138379,'聖公會靜山小學','school',None,0,0),
 ('ching-shan-wing',135893,'聖公會靜山小學','school',None,0,0),
 ('market',135648,'金碧街市','market',None,0,0)]
data=[]
for id,key,zh,kind,axes,court,pal in landmarks:
 f=features[key];p=f['properties'];g=f['geometry']
 rings=g['coordinates'] if g['type']=='Polygon' else g['coordinates'][0]
 polys=[clean([local(*v[:2]) for v in ring[:-1]]) for ring in rings]
 data.append(dict(id=id,name=zh,en=p['BuildingNameEN'],floors=p['Storeys'],base=round(p['BaseHeight']-ref,2),
  roof=round(p['TopHeight']-ref,2),outline=polys[0],holes=polys[1:],kind=kind,bounds=axes,front=court,palette=pal))
Path('measured.json').write_text(json.dumps({'coordinates':origin,'heading':heading,'hkpd':ref,'buildings':data},ensure_ascii=False,indent=2))
j=lambda p: json.dumps(p,ensure_ascii=False,separators=(',',':'))
Path('../build-hong-kong/dist/choi-hung-layout.js').write_text('// Lands Department Building polygons and roof/base levels, relative to 6.1 m HKPD.\nwindow.CHOI_HUNG_LAYOUT=[\n  '+',\n  '.join(j(entry) for entry in data)+'\n];\n')
