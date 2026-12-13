from pathlib import Path
from PIL import Image,ImageDraw
from urllib.request import Request,urlopen
from concurrent.futures import ThreadPoolExecutor
import re
s=Path('buildings.html').read_text()
urls=re.findall(r'data-src="([^"]+/uploads/buildings/[^"]+)"',s)
ids=('01','02','03','04','06','07','08','09','10-13','11','12','14','15','17','19','20','21')
def fetch(p):
 u,n=p
 f=Path('blk'+n+'.jpg')
 try:
  if not f.exists():f.write_bytes(urlopen(Request(u,headers={'User-Agent':'Mozilla/5.0'}),timeout=12).read())
 except Exception as e:print(n,e)
with ThreadPoolExecutor(12) as run:list(run.map(fetch,zip(urls,ids)))
for start in [0,9]:
 o=Image.new('RGB',(1200,255*3),'#232323')
 for i,n in enumerate(ids[start:start+9]):
  try:
   im=Image.open('blk'+n+'.jpg').convert('RGB')
   im.thumbnail((392,230));x,y=i%3*400,i//3*255
   o.paste(im,(x+(400-im.width)//2,y))
   ImageDraw.Draw(o).text((x+10,y+235),n,fill='white')
  except:pass
 o.save(f'blocks-{start}.jpg',quality=93)
