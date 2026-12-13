from pathlib import Path
from PIL import Image,ImageDraw
import math,urllib.request,io,concurrent.futures,json
p=Path(__file__).parent
center=(114.2637196,22.30117605)
heading=math.atan2((22.3014946-22.3008575)*110757,(114.2643504-114.2630888)*103012)
def local(lon,lat):
 x=(lon-center[0])*103012;z=(center[1]-lat)*110757
 return (round(x*math.cos(heading)+z*math.sin(heading),2),round(-x*math.sin(heading)+z*math.cos(heading),2))
all=json.loads((p/'osm.json').read_text())['elements']; ns={w['id']:w for w in all if w['type']=='node'}
zoom=19;s=4; lx,lz=-153,-176;W130,H120=296,250
f=2**zoom;sx=(center[0]+180)/360*f;sy=(1-math.asinh(math.tan(math.radians(center[1])))/math.pi)*f/2
xx,yy=int(sx)-3,int(sy)-3
m=2**(zoom+8)/(40075017*math.cos(math.radians(center[1])))
cs,sn=math.cos(heading)*m/s,math.sin(heading)*m/s

def tile(ij):
 i,j=ij
 u=f'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{zoom}/{yy+j}/{xx+i}'
 try:
  data=urllib.request.urlopen(u,timeout=7).read();return i,j,Image.open(io.BytesIO(data)).convert('RGB')
 except Exception as e: print(e);return i,j,Image.new('RGB',(256,256))
sat=Image.new('RGB',(256*6,256*6))
with concurrent.futures.ThreadPoolExecutor(max_workers=13) as ex:
 for i,j,img in ex.map(tile,[(i,j) for i in range(6) for j in range(6)]):sat.paste(img,(i*256,j*256))
x=(sx-xx)*256;y=(sy-yy)*256
sat=sat.transform((W130*s,H120*s),Image.Transform.AFFINE,(cs,-sn,x+cs*lx*s-sn*lz*s,sn,cs,y+sn*lx*s+cs*lz*s),Image.Resampling.BICUBIC)
sat.save(p/'tile.png');d=ImageDraw.Draw(sat)
for u in range(-150,140,10):
 a=(u-lx)*s;d.line((a,0,a,H120*s),fill='#b5bcbc');d.text((a+1,4),str(u),fill='white',stroke_width=1,stroke_fill='black')
for u in range(-170,70,10):
 a=(u-lz)*s;d.line((0,a,W130*s,a),fill='#b5bcbc');d.text((3,a+2),str(u),fill='white',stroke_width=1,stroke_fill='black')
sat.save(p/'geo-grid.png')
print('heading',math.degrees(heading))
lines=[]
for w in all:
 if w['type']!='way':continue
 t=w.get('tags',{}); coords=[local(ns[x]['lon'],ns[x]['lat']) for x in w['nodes'] if x in ns]
 if w['id'] in [1068263998,1068263999] or (any(-150<x<140 and -175<z<76 for x,z in coords) and (t.get('highway') in ('footway','pedestrian','cycleway','steps','path') or t.get('natural') in ['coastline'] or t.get('man_made') in ['seawall','groyne','pier'] or 'waterfront' in str(t).lower())):
  lines.append(f"{w['id']} {[f'{k}: {v}' for k,v in t.items() if k in ('highway','natural','leisure','name:en','surface','layer','bridge','man_made','incline')] } {coords}")
(p/'layout.txt').write_text('\n'.join(lines)+'\n')
