from urllib.request import urlopen,Request
from urllib.parse import urlencode
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageDraw, ImageOps
import re
url='https://tiles.arcgis.com/tiles/6j1KwZfY2fZrfNMR/arcgis/rest/services/HK_DTM/ImageServer'
refs={
'modern.jpg':'https://www.thepeak.com.hk/sites/peak/files/2026-07/DJI_20240515075851_0293_D.jpg',
'modern2.jpg':'https://www.thepeak.com.hk/sites/peak/files/2018-08/_GU76771.jpg',
'tram.pdf':'https://oitaf2024.com/wp-content/uploads/2024/07/OITAF-Congress-2024_Samuel-LEE_presentation-powerpoint-LOW.pdf',
'tram-maker.pdf':'https://www.doppelmayr.com/wp-content/uploads/2022/11/MM_210-FUL_Peak-Tram_EN.pdf',
'terrain.json':url+'?f=pjson',
'terrain.tiff':url+'/exportImage?'+urlencode(dict(bbox='114.14895,22.27022,114.15197,22.27217',bboxSR=4326,imageSR=4326,size='63,48',format='tiff',pixelType='F32',f='image')),
}
for i,s in enumerate(dict.fromkeys(re.findall(r'https://cdn[^" <>]+peak-tower--[^" <>]+\.webp',Path('architect.html').read_text()))):
 refs[f'arch-{i}.webp']=s
for i,s in enumerate(re.findall(r'https://www.hkengineer.org.hk/cache/img/[^" <>]+',Path('engineer.html').read_text())[-6:]):
 refs[f'eng-{i}.jpg']=s
def fetch(pair):
 n,u=pair
 try:
  p=Path(n)
  if not p.exists(): p.write_bytes(urlopen(Request(u,headers={'User-Agent':'Mozilla/5.0'}),timeout=13).read())
  print(n,p.stat().st_size)
 except Exception as err: print(n,err)
with ThreadPoolExecutor(10) as run: list(run.map(fetch,refs.items()))
imgs=[]
for stem in ['modern','arch-','eng-','section-','detail-','tram-']:
 for p in sorted(Path().glob(stem+'*')):
  try: im=Image.open(p).convert('RGB')
  except: continue
  imgs.append((p.name,im))
for batch in range(0,len(imgs),8):
 segment=imgs[batch:batch+8]
 out=Image.new('RGB',(1140,320*((len(segment)+2)//3)),'#202020')
 d=ImageDraw.Draw(out)
 for j,(n,im) in enumerate(segment):
  x,y=j%3*380,j//3*320
  im.thumbnail((372,290))
  out.paste(im,(x+(380-im.width)//2,y+(290-im.height)//2))
  d.text((x+10,y+296),n,fill='white')
 out.save(f'refs-{batch//8}.jpg')
