from pathlib import Path
from PIL import Image,ImageDraw,ImageEnhance
import math,urllib.request,io,concurrent.futures,itertools,json
ox,oz=114.14998585,22.2712551;theta=math.radians(5.5)
zoom=19;width,height=224,135;ulx,ulz=-60,-64;scale=5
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
from xml.etree import ElementTree as E
root=E.parse('osm.xml').getroot()
nodes={n.get('id'):(float(n.get('lon')),float(n.get('lat'))) for n in root.findall('node')}
outline={}
for l in root.findall('way'):
 t={p.get('k'):p.get('v') for p in l.findall('tag')}
 if l.get('id') in ['143716612','156335591','4338940','1117280223','300497950'] or 'highway' in t and t['highway'] in ('path','footway','pedestrian','steps'):
  coords=[local(*nodes[n.get('ref')]) for n in l.findall('nd')]
  if any(ulx<x<ulx+width and ulz<z<ulz+height for x,z in coords):
   outline[int(l.get('id'))]=coords
im=ImageEnhance.Brightness(data).enhance(1.15)
d=ImageDraw.Draw(im)
def pix(x,z):return ((x-ulx)*scale,(z-ulz)*scale)
for x in range(-60,164,5):
 for z in range(-64,71,5):
  a,b=pix(x,z);d.line((a-3,b,a+3,b),fill='#ffcc67');d.line((a,b-3,a,b+3),fill='#ffcc67')
  if x%10==0 and z%10==0: d.text((a+3,b+3),f'{x},{z}',fill='#ffdb9c',stroke_width=1,stroke_fill='#251503')
for key,path in outline.items():
 col='#f9dc56' if key==143716612 else '#7be6de' if key in [1117280223,4338940,300497950] else '#c6b7cba0'
 d.line([pix(x,z) for x,z in path],fill=col,width=2 if key in [143716612,809557082,184574181] else 1)
 if key in [143716612,809557082,184574181]: d.text(pix(*path[0]),str(key),fill=col,stroke_width=1,stroke_fill='#333333')
im.save('aerial-grid.jpg',quality=90)
Path('measured.json').write_text(json.dumps(outline,indent=2))
