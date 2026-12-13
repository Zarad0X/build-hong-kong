from pathlib import Path
from PIL import Image,ImageDraw,ImageEnhance
import math,urllib.request,io,concurrent.futures,itertools,json
ox,oz=114.171859,22.294258;theta=math.radians(-4.15)
zoom=20;width,height=120,100;ulx,ulz=-62,-50;scale=8
n=2**zoom
fx=(ox+180)/360*n;fy=(1-math.asinh(math.tan(math.radians(oz)))/math.pi)*n*.5
m=2**(zoom+8)/(40075017*math.cos(math.radians(oz)))
cs,sn=math.cos(theta),math.sin(theta)
def local(x,y):
 u=(x-ox)*103038; v=(oz-y)*110758
 return [round(cs*u+sn*v,2),round(cs*v-sn*u,2)]
corners=[(fx+m/256*(cs*x-sn*z),fy+m/256*(sn*x+cs*z)) for x,z in itertools.product((ulx,ulx+width),(ulz,ulz+height))]
x0,x1=math.floor(min(p[0] for p in corners)),math.floor(max(p[0] for p in corners))
y0,y1=math.floor(min(p[1] for p in corners)),math.floor(max(p[1] for p in corners))
def tile(coords):
 x,y=coords;f=Path(f'aerial-{x}-{y}.png')
 try:
  if not f.exists():
   with urllib.request.urlopen(f'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{zoom}/{y}/{x}',timeout=9) as res:
    Image.open(io.BytesIO(res.read())).convert('RGB').save(f)
  return x,y,Image.open(f).convert('RGB')
 except Exception as e:print(coords,type(e).__name__,e)
data=Image.new('RGB',(256*(x1-x0+1),256*(y1-y0+1)))
with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
 for out in pool.map(tile,itertools.product(range(x0,x1+1),range(y0,y1+1))):
  if out:
   x,y,im=out;data.paste(im,((x-x0)*256,(y-y0)*256))
vm=m/scale
data=data.transform((width*scale,height*scale),Image.Transform.AFFINE,
 (vm*cs,-vm*sn,(fx-x0)*256+m*(cs*ulx-sn*ulz),vm*sn,vm*cs,(fy-y0)*256+m*(sn*ulx+cs*ulz)),Image.Resampling.BICUBIC)
data.save('aerial.jpg',quality=91)
lines=json.loads(Path('osm.json').read_text())['elements']
nodes={n['id']:n for n in lines if n['type']=='node'}
outline=dict()
for l in lines:
 if l['type']!='way': continue
 t=l.get('tags',{})
 if not all(k in nodes for k in l['nodes']):continue
 path=[local(nodes[k]['lon'],nodes[k]['lat']) for k in l['nodes']]
 if l['id'] in [37664428,184731572,184731574]: outline[l['id']]=path
 if not any(-55<x<48 and -35<z<47 for x,z in path): continue
 if 'landuse' in t or 'natural' in t or 'surface' in t or 'building' in t or 'name' in t and 'highway' in t:
  if 'Space Museum' in str(t) or 'Salisbury' in str(t) or len(path)<22:
   print(l['id'],t.get('name:en',t.get('name')),t.get('building'),t.get('highway'),t.get('natural'),path)
im=ImageEnhance.Brightness(data).enhance(1.15)
d=ImageDraw.Draw(im)
def pix(x,z):return ((x-ulx)*scale,(z-ulz)*scale)
for x in range(-60,59,5):
 for z in range(-50,50,5):
  a,b=pix(x,z);d.line((a-3,b,a+3,b),fill='#ffcc67');d.line((a,b-3,a,b+3),fill='#ffcc67')
  if x%10==0 and z%10==0: d.text((a+3,b+3),f'{x},{z}',fill='#ffdb9c',stroke_width=1,stroke_fill='#251503')
for key,col in [(37664428,'#53e0e5'),(184731572,'#feda73'),(184731574,'#dd9fc4')]:
 d.line([pix(x,z) for x,z in outline[key]],fill=col,width=2)
im.save('aerial-grid.jpg',quality=90)
Path('measured.json').write_text(json.dumps(outline,indent=2))
