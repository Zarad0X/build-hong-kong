from pathlib import Path
from PIL import Image,ImageDraw,ImageEnhance
import math, urllib.request, io, concurrent.futures, itertools, json
d=json.loads(Path('registered-context.json').read_text())
lon,lat=d['coordinates']; th=math.radians(d['heading'])
zoom=19; width,height=221,216; ulx,ulz=-68,-86; scale=6
n=2**zoom;fx=(lon+180)/360*n;fy=(1-math.asinh(math.tan(math.radians(lat)))/math.pi)*n*.5
m=2**(zoom+8)/(40075017*math.cos(math.radians(lat))); c,s=math.cos(th),math.sin(th)
points=[(fx+m/256*(c*x-s*z),fy+m/256*(s*x+c*z)) for x,z in itertools.product((ulx,ulx+width),(ulz,ulz+height))]
x0,x1=math.floor(min(a for a,b in points)),math.floor(max(a for a,b in points))
y0,y1=math.floor(min(b for a,b in points)),math.floor(max(b for a,b in points))
def tile(q):
 x,y=q
 f=Path(f'aerial-{zoom}-{x}-{y}.jpg')
 try:
  if not f.exists():
   with urllib.request.urlopen(f'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{zoom}/{y}/{x}',timeout=8) as res:
    Image.open(io.BytesIO(res.read())).convert('RGB').save(f,quality=93)
  return x,y,Image.open(f).convert('RGB')
 except Exception as e:
  print(q,type(e).__name__,e)
im=Image.new('RGB',(256*(x1-x0+1),256*(y1-y0+1)))
with concurrent.futures.ThreadPoolExecutor(max_workers=7) as ex:
 for t in ex.map(tile,itertools.product(range(x0,x1+1),range(y0,y1+1))):
  if t:
   x,y,i=t;im.paste(i,((x-x0)*256,(y-y0)*256))
v=m/scale
im=im.transform((width*scale,height*scale),Image.Transform.AFFINE,
 (v*c,-v*s,(fx-x0)*256+m*(c*ulx-s*ulz),v*s,v*c,(fy-y0)*256+m*(s*ulx+c*ulz)),Image.Resampling.BICUBIC)
im.save('aerial-registered.jpg',quality=92)
grid=ImageDraw.Draw(im)
def px(x,z):return ((x-ulx)*scale,(z-ulz)*scale)
for x in range(-65,152,5):
 for z in range(-85,129,5):
  a,b=px(x,z)
  grid.line((a-2,b,a+2,b),fill='#e0d7a8')
  grid.line((a,b-2,a,b+2),fill='#e0d7a8')
  if x%10==0 and z%10==0:grid.text((a+2,b+2),f'{x},{z}',fill='#fff3c3',stroke_width=1,stroke_fill='#232621')
for key,way in d['features'].items():
 path=way['xz']
 col='#ffcd5b' if key=='264463013' else '#83e7d4' if way['en'] in ['Wong Tai Sin Temple','Good Wish Garden'] else '#f0c599'
 grid.line([px(x,z) for x,z in path],fill=col,width=2)
 cx,cz=(sum(k)/len(path) for k in zip(*path))
 grid.text(px(cx,cz),key[-3:],fill=col,stroke_width=1,stroke_fill='#171b21')
im.save('aerial-grid.jpg',quality=92)
