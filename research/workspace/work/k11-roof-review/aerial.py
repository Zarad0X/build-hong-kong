from pathlib import Path
from PIL import Image,ImageDraw,ImageOps
import math,urllib.request,io,concurrent.futures,itertools
ox,oz=114.1747875,22.2944025; theta=math.radians(-3)
zoom=19
width,height=213,132
ulx,ulz=-109,-62
scale=6
n=2**zoom
fx=(ox+180)/360*n;fy=(1-math.asinh(math.tan(math.radians(oz)))/math.pi)*n*.5
m=2**(zoom+8)/(40075017*math.cos(math.radians(oz)))
cos,sin=math.cos(theta),math.sin(theta)
corners=[(fx+m/256*(cos*x-sin*z),fy+m/256*(sin*x+cos*z)) for x,z in itertools.product((ulx,ulx+width),(ulz,ulz+height))]
x0,x1=math.floor(min(p[0] for p in corners)),math.floor(max(p[0] for p in corners))
y0,y1=math.floor(min(p[1] for p in corners)),math.floor(max(p[1] for p in corners))
for name,api in [
 ('lands','https://mapapi.hkmapservice.gov.hk/gs/api/v1.0.0/xyz/imagery/WGS84/{zoom}/{x}/{y}.png'),
 ('esri','https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{zoom}/{y}/{x}'),
]:
 def tile(coords):
  x,y=coords
  file=Path(f'{name}-{x}-{y}.png')
  try:
   if not file.exists():
    url=api.format(zoom=zoom,x=x,y=y)
    with urllib.request.urlopen(url,timeout=7) as response:
     Image.open(io.BytesIO(response.read())).convert('RGB').save(file)
   return x,y,Image.open(file).convert('RGB')
  except Exception as e: print(name,coords,e)
 data=Image.new('RGB',(256*(x1-x0+1),256*(y1-y0+1)))
 with concurrent.futures.ThreadPoolExecutor(max_workers=3) as pool:
  for t in pool.map(tile,itertools.product(range(x0,x1+1),range(y0,y1+1))):
   if t:
    x,y,im=t;data.paste(im,((x-x0)*256,(y-y0)*256))
 vm=m/scale
 data=data.transform((width*scale,height*scale),Image.Transform.AFFINE,
  (vm*cos,-vm*sin,(fx-x0)*256+m*(cos*ulx-sin*ulz),vm*sin,vm*cos,(fy-y0)*256+m*(sin*ulx+cos*ulz)),
  Image.Resampling.BICUBIC)
 data.save(f'{name}-roof.jpg',quality=91)
 grid=Image.new('RGBA',data.size)
 d=ImageDraw.Draw(grid)
 for v in range(-100,101,10):
  x=(v-ulx)*scale;d.line((x,0,x,data.height),fill='#ffffff67',width=1);d.text((x+2,3),str(v),fill='white',stroke_width=1,stroke_fill='black')
 for v in range(-60,71,10):
  y=(v-ulz)*scale;d.line((0,y,data.width,y),fill='#ffffff67',width=1);d.text((3,y+2),str(v),fill='white',stroke_width=1,stroke_fill='black')
 Image.alpha_composite(data.convert('RGBA'),grid).convert('RGB').save(f'{name}-grid.jpg',quality=90)
