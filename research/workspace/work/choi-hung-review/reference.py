from PIL import Image,ImageDraw,ImageFont
import json,math
from pathlib import Path
from itertools import chain
S=5
baseLon,baseLat=114.206526,22.335055
baseW,baseZ=185,165
png=Image.open('topo20-ortho.jpg').convert('RGB')
font=ImageFont.truetype('/System/Library/Fonts/Helvetica.ttc',29)

def xy(v):
 lo,la=v[:2]
 return (((lo-baseLon)*103009.03+baseW)*S,((baseLat-la)*111195.75+baseZ)*S)
canvas=ImageDraw.Draw(png)
for f in json.loads(Path('buildings-full.geojson').read_text())['features']:
 p=f['properties'];g=f['geometry'];a=p['Shape_Area']
 if not p['BuildingNameEN'] and a<65:continue
 rings=[g['coordinates']] if g['type']=='Polygon' else g['coordinates']
 for poly in rings:
  outline=[xy(v) for v in poly[0]]
  mid=(sum(x for x,z in outline)/len(outline),sum(z for x,z in outline)/len(outline))
  canvas.line(outline,fill='#c1402c',width=3)
  canvas.text(mid,str(p['OBJECTID']),font=font,fill='white',stroke_width=3,stroke_fill='#2f3235')
png.resize((1550,1382)).save('id-map.jpg',quality=94)
for keys,name in [(list(Path().glob('gallery-*.jpg'))+list(Path().glob('sports-photos-*.jpg')),'courts-refs'),(list(Path().glob('street-*.jpg')),'street-refs')]:
 rows=[]
 for p in sorted(keys):
  try:
   i=Image.open(p).convert('RGB')
   if min(i.size)<130:continue
   rows.append((p,i))
  except: pass
 b=Image.new('RGB',(1250,math.ceil(len(rows)/4)*233),'#14202a')
 d=ImageDraw.Draw(b)
 for n,(p,im) in enumerate(rows):
  im.thumbnail((302,209))
  x=n%4*310;y=n//4*233
  b.paste(im,(x+(300-im.width)//2,y))
  d.text((x+6,y+211),p.name,fill='white')
 b.save(name+'.jpg',quality=91)
for n in ['landsd20','esri19','topo20']:
 im=Image.open(n+'-ortho.jpg')
 im.resize((1600,1427)).save(n+'-site.jpg',quality=92)
 Image.open(n+'-grid.jpg').crop((970,760,1760,1360)).save(n+'-court-grid.jpg',quality=94)
