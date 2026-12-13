from pathlib import Path
from PIL import Image,ImageDraw
import math,urllib.request,io,concurrent.futures,json
p=Path.cwd()
center=(114.15941,22.28194)
heading=math.radians(16.18)
dx=103030;dy=110758
def local(lon,lat):
 x=(lon-center[0])*dx;z=(center[1]-lat)*dy
 return (round(x*math.cos(heading)+z*math.sin(heading),2),round(-x*math.sin(heading)+z*math.cos(heading),2))
all=json.loads((p/'osm.json').read_text())['elements']; ns={w['id']:w for w in all if w['type']=='node'}
zoom=19;s=7; lx,lz=-65,-52;ww,hh=133,108
f=2**zoom;sx=(center[0]+180)/360*f;sy=(1-math.asinh(math.tan(math.radians(center[1])))/math.pi)*f/2
xx,yy=int(sx)-2,int(sy)-2
m=2**(zoom+8)/(40075017*math.cos(math.radians(center[1])))
cs,sn=math.cos(heading)*m/s,math.sin(heading)*m/s
def tile(ij):
 i,j=ij
 for z in [zoom]:
  u=f'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{yy+j}/{xx+i}'
  try: return i,j,Image.open(io.BytesIO(urllib.request.urlopen(u,timeout=6).read())).convert('RGB')
  except Exception as e: print(e)
 return i,j,Image.new('RGB',(256,256))
sat=Image.new('RGB',(256*4,256*4))
with concurrent.futures.ThreadPoolExecutor(max_workers=8) as ex:
 for i,j,img in ex.map(tile,[(i,j) for i in range(4) for j in range(4)]):sat.paste(img,(i*256,j*256))
x=(sx-xx)*256;y=(sy-yy)*256
sat=sat.transform((ww*s,hh*s),Image.Transform.AFFINE,(cs,-sn,x+cs*lx*s-sn*lz*s,sn,cs,y+sn*lx*s+cs*lz*s),Image.Resampling.BICUBIC)
sat.save(p/'roof-plain.jpg',quality=87);d=ImageDraw.Draw(sat)
def pix(x,z): return (round((x-lx)*s),round((z-lz)*s))
for u in range(-60,65,10):
 a,c=pix(u,lz);d.line((a,0,a,hh*s),fill='#aaa');d.text((a+1,3),str(u),fill='white',stroke_width=1,stroke_fill='black')
for u in range(-50,55,10):
 a,c=pix(lx,u);d.line((0,c,ww*s,c),fill='#aaa');d.text((2,c+1),str(u),fill='white',stroke_width=1,stroke_fill='black')
for w in all:
 if w['type']!='way':continue
 t=w.get('tags',{}); coords=[local(ns[x]['lon'],ns[x]['lat']) for x in w['nodes'] if x in ns]
 if not coords or not any(abs(x)<58 and abs(z)<42 for x,z in coords): continue
 if (w['id']==42293822 or t.get('bridge') or t.get('building') or 'building:part' in t) and len(coords)<50:
  print(w['id'], t.get('name',''),t.get('bridge'),t.get('layer'),t.get('building:part'),t.get('height'), coords)
  if w['id']==42293822 or t.get('bridge'):
   d.line([pix(x,z) for x,z in coords],fill='yellow' if w['id']==42293822 else '#54e3e1',width=2)
sat.save(p/'roof-grid.jpg',quality=86)
