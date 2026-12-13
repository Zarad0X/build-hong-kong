from pathlib import Path
from urllib.request import Request,urlopen
from concurrent.futures import ThreadPoolExecutor
from PIL import Image,ImageDraw
import io,json,re
src={int(r.split(' ',1)[0]):r.split()[-1].replace('https://thumb.wikimedia.org','https://upload.wikimedia.org') for r in Path('commons-sources.txt').read_text().splitlines()}
ids=[0,1,8,12,13,14,16,18,19,20,23,24,26,33,36,38,40,48,50,57,60,61]
def fetch(i):
 u=src[i];p=Path(f'hku-{i}.jpg')
 try:
  if p.exists():return i,Image.open(p).convert('RGB')
  with urlopen(Request(u,headers={'User-Agent':'Mozilla/5.0'}),timeout=11) as res:
   a=Image.open(io.BytesIO(res.read())).convert('RGB');a.thumbnail((1800,1800));a.save(p,quality=91)
  return i,a
 except Exception as e:print(i,e,flush=True)
with ThreadPoolExecutor(11) as ex: photos=list(x for x in ex.map(fetch,ids) if x)
for start in range(0,len(photos),9):
 out=Image.new('RGB',(1200,274*((len(photos[start:start+9])+2)//3)),'#222')
 for j,(i,a) in enumerate(photos[start:start+9]):
  a.thumbnail((395,249));x,y=j%3*400,j//3*274
  out.paste(a,(x+(400-a.width)//2,y));ImageDraw.Draw(out).text((x+9,y+252),f'hku-{i}',fill='white')
 out.save(f'archive-ref-{start}.jpg',quality=93)
