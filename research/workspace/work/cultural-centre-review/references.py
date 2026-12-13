from pathlib import Path
from PIL import Image,ImageDraw,ImageOps
from concurrent.futures import ThreadPoolExecutor
import urllib.request,json,io
p=Path('.')
urls=json.loads(Path('urls.json').read_text())
urls.update({
 'route.pdf':'https://cdn.nolimits.hk/wp-content/uploads/2019/02/25162708/hkcc-accessible-route-web.pdf',
 'booklet.pdf':'https://www.aiaf.hk/media/AIAF_booklet_rev.pdf',
 'concert-hall.pdf':'https://www2.lcsd.gov.hk/en/tech/common/venue_drawing/hkcc-ch-dwg.pdf',
 'grand-theatre.pdf':'https://www2.lcsd.gov.hk/en/tech/common/venue_drawing/hkcc-gt-dwg.pdf',
 'site-map.pdf':'https://www2.lcsd.gov.hk/en/hkcc/common/b5/hiring/files/HKCC%20Site%20Map%20%28Jun%202024%29.pdf',
 'concert-hall-information.pdf':'https://www2.lcsd.gov.hk/en/tech/common/pdf/b5/hkcc-ch-lfc.pdf',
 'gallery.html':'https://www2.lcsd.gov.hk/en/hkcc/aboutus/asketchofthecentre.html',
})
def get(t):
 n,u=t;f=p/(n if '.' in n else (n+'.jpg'))
 if f.exists():return n
 try:
  rq=urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0'})
  with urllib.request.urlopen(rq,timeout=10) as res:b=res.read()
  if '.' not in n:
   im=ImageOps.exif_transpose(Image.open(io.BytesIO(b))).convert('RGB')
   im.thumbnail((1800,1800),Image.Resampling.LANCZOS);im.save(f,quality=89)
  elif not n.endswith('.pdf') or b.startswith(b'%PDF'): f.write_bytes(b)
  print(n,len(b),flush=True)
  return n
 except Exception as e: print(n,e,flush=True)
with ThreadPoolExecutor(max_workers=5) as ex:got=list(filter(None,ex.map(get,urls.items())))
names=[q for q in got if '.' not in q and Path(q+'.jpg').exists()]
canvas=Image.new('RGB',(1136,817),'#172c37');d=ImageDraw.Draw(canvas)
for i,q in enumerate(names[:12]):
 x,y=i%4*284,i//4*272
 im=ImageOps.contain(Image.open(q+'.jpg'),(278,246))
 canvas.paste(im,(x+(284-im.width)//2,y+20));d.text((x+7,y+3),q,fill='white')
canvas.save('facades.jpg',quality=84)
