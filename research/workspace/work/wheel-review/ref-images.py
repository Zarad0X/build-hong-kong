from pathlib import Path
from urllib.request import urlopen,Request
from urllib.parse import urljoin,urlsplit,parse_qs
from concurrent.futures import ThreadPoolExecutor
from html.parser import HTMLParser
from PIL import Image,ImageDraw
from pypdf import PdfReader
import io,re
assets={
 'current-gondola.jpg':'https://cdn-imgix.headout.com/media/images/2971981d049d74084309e0619770d98d-5.jpg',
 'current-deck.jpg':'https://blog-imgs-184.fc2.com/k/a/m/kamakurajun/hk55.jpg',
 'current-queue.jpg':'https://www.pelago.com/img/products/HK-Hong%20Kong%20SAR%2C%20China/hong-kong-observation-wheel-at-aia-vitality-park/1714c5c7-0ee1-4dfd-b1c7-9e7ea7886707_hong-kong-observation-wheel-at-aia-vitality-park.jpg',
 'current-night.jpg':'https://image.kkday.com/v2/image/get/s1.kkday.com/product_147025/20230714101812_PFaA5/jpg',
 'central-day.jpg':'https://dw-media.wenweipo.com/dams/share/image/202207/15/5f7814ffe4b01f39e7e8e9c6.jpg',
 'crystal.jpg':'https://www.aia.com.hk/content/dam/hk-wise/images/photos/aia-alta/private-crystal-gondola-banner.jpg',
}
class P(HTMLParser):
 def handle_starttag(self,t,a):
  a=dict(a);u=a.get('src','');alt=a.get('alt','')
  if t!='img' or not u:return
  if u.startswith('/_next/image') and alt.startswith('Hong Kong'):
   n=alt.lower().replace(' ','-')+'.jpg'
   assets[n]=urljoin('https://www.dutchwheels.com',parse_qs(urlsplit(u).query)['url'][0])
  if alt.startswith('Zoomed Image') and 'grande-roue-hong-kong' in u:
   assets['poma-'+alt.split()[-1]+'.jpg']=u
for n in ['dutch','manufacturer']:
 p=P();p.feed(Path(n+'.html').read_text())
def fetch(pair):
 n,u=pair;p=Path(n)
 try:
  if not p.exists():
   with urlopen(Request(u,headers={'User-Agent':'Mozilla/5.0'}),timeout=12) as r:
    a=Image.open(io.BytesIO(r.read())).convert('RGB')
    a.thumbnail((1800,1500));a.save(p,quality=92)
  return n,Image.open(p).convert('RGB')
 except Exception as e:print(n,e,flush=True)
with ThreadPoolExecutor(11) as ex:photos=[entry for entry in ex.map(fetch,assets.items()) if entry]
for start in range(0,len(photos),9):
 o=Image.new('RGB',(1200,275*((len(photos[start:start+9])+2)//3)),'#252525')
 for j,(n,a) in enumerate(photos[start:start+9]):
  a.thumbnail((395,249));x,y=j%3*400,j//3*275;o.paste(a,(x+(400-a.width)//2,y));ImageDraw.Draw(o).text((x+8,y+254),n,fill='white')
 o.save(f'photomontage-{start}.jpg',quality=92)
p=PdfReader('original.pdf').pages[8]
for i,f in enumerate(p.images):
 a=f.image
 print(i,a.size)
 a.convert('RGB').save('source-engineering-'+str(i)+'.png')
