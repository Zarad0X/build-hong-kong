from html.parser import HTMLParser
import json,re
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
from urllib.request import urlopen,Request
from PIL import Image,ImageDraw,ImageOps
class P(HTMLParser):
 def handle_starttag(self,t,a):
  a=dict(a)
  alt=a.get('alt','')
  if t=='img' and 'data-lightbox-info' in a and alt.startswith('296_'):
   if re.search(r'296_(CP_|.*CPS_(PLANS|section)|.*MAIN-PASSAGEWAY|MU_14|.*FCDUNIT|CO_170505|CO_160417)',alt):
    doc=json.loads(a['data-lightbox-info'])
    assets[alt]=doc['src']
assets={}
p=P();p.feed(Path('architect.html').read_text())
assets['aab-2024.pdf']='https://www.aab.gov.hk/filemanager/aab/common/206meeting/aab_35_2023-24-annex-en.pdf'
assets['aab-2026.pdf']='https://www.aab.gov.hk/filemanager/aab/common/212meeting/aab_17_2025-26-a-en.pdf'
assets['heritage.pdf']='https://www.taikwun.hk/assets/filemanager/userfiles/2._Programme_-_Marcom/2025/Heritage_Map/TaiKwun_Heritage_Map_Leaflet_OnlinePreview_V2.pdf'
assets['buildings.html']='https://app.taikwun.hk/en/about/heritage-conservation/buildings'
def fetch(a):
 name,url=a;p=Path(name if not name.startswith('296') else name+'.jpg')
 if not p.exists():
  try:p.write_bytes(urlopen(Request(url,headers={'User-Agent':'Mozilla/5.0'}),timeout=14).read())
  except Exception as e:print(p,e)
with ThreadPoolExecutor(12) as pool: list(pool.map(fetch,assets.items()))
Path('architect-images.json').write_text(json.dumps(assets,indent=2))
for key in ['CP','CO','DR','MU']:
 ims=[]
 for f in sorted(Path().glob('296_'+key+'*.jpg')):
  try:
   a=Image.open(f).convert('RGB');a.thumbnail((392,255));ims.append((f,a))
  except:continue
 if not ims:continue
 out=Image.new('RGB',(1200,279*((len(ims)+2)//3)),'#292929')
 for i,(f,a) in enumerate(ims):
  x,y=i%3*400,i//3*279
  out.paste(a,(x+(400-a.width)//2,y))
  ImageDraw.Draw(out).text((x+12,y+258),f.stem,fill='white')
 out.save(key+'-index.jpg',quality=90)
