from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.request import Request,build_opener,ProxyHandler
from urllib.parse import urlsplit,urljoin
import re,json
from html import unescape
from html.parser import HTMLParser

urls={
 'ura.html':'https://www.ura.org.hk/en/project/heritage-preservation-and-revitalisation/western-market',
 'amo.html':'https://www.amo.gov.hk/en/historic-buildings/monuments/hong-kong-island/monuments_42/index.html',
 'monument.pdf':'https://www.amo.gov.hk/filemanager/amo/common/form/plan/plan_42.pdf',
 'operator.html':'https://www.westernmarket.com.hk/eng/read_content.php-id%3D10.htm',
 'operator-home.html':'https://www.westernmarket.com.hk/eng/main.htm',
 'hall.html':'https://www.clubone.com.hk/tgs.html',
 'hall-venue.html':'https://www.venuerific.com/hk/venues/clubone-the-grand-stage',
 'archive.html':'https://digitalrepository.lib.hku.hk/catalog/j098zh154',
 'cache.html':'https://cache.org.hk/blog/heritage100_024/',
 'history.html':'https://industrialhistoryhk.org/the-construction-of-western-market/',
 'story.html':'https://www.ourchinastory.com/en/15293',
 'brochure.pdf':'https://www.ura.org.hk/f/publication/8640/Operating%20Review.pdf',
 'mtr.pdf':'https://www.mtr.com.hk/archive/ch/services/maps/shw.pdf',
 'site.osm':'https://api.openstreetmap.org/api/0.6/way/26599372/full'
}
ua='Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36'
def fetch(t):
 f,u=t;p=Path(f)
 if p.exists():return
 for op in [build_opener(ProxyHandler({})),build_opener()]:
  try:
   with op.open(Request(u,headers={'User-Agent':ua}),timeout=14) as r:
    data=r.read()
   if len(data)<100:continue
   if f.endswith('pdf') and not data.startswith(b'%PDF'):continue
   p.write_bytes(data);print(f,len(data),flush=True);return
  except Exception as e:error=str(e)
 print('FAILED',f,error,flush=True)
def batch(tasks):
 with ThreadPoolExecutor(max_workers=11) as ex:list(ex.map(fetch,tasks))
batch(urls.items())
class Images(HTMLParser):
 def __init__(self):super().__init__();self.items=[]
 def handle_starttag(self,tag,attrs):
  attrs=dict(attrs)
  if tag=='img':
   url=attrs.get('data-src') or attrs.get('data-lazy-src') or attrs.get('src')
   if url:self.items.append((url,attrs.get('alt','')))
  elif tag=='a':
   url=attrs.get('href','')
   if re.search(r'\.(jpg|png|jpeg|webp)(\?|$)',url,re.I):self.items.append((url,''))
  elif tag=='meta' and attrs.get('property')=='og:image':
   if attrs.get('content'):self.items.append((attrs['content'],'OG'))
manifest={}
for name,start in urls.items():
 p=Path(name)
 if p.suffix!='.html' or not p.exists():continue
 raw=p.read_text(errors='replace');h=Images();h.feed(raw)
 matches={}
 for url,alt in h.items:
  u=unescape(urljoin(start,url));key=urlsplit(u).path
  if not u.startswith('https://'):continue
  if len(key)<4 or any(c in key.lower() for c in ['logo','icon','wp-emoji','avatar','footer','header','banner','arrow','separator','flag','qr','social','thumbnail','brand','blank','pix.gif','whatsapp']):continue
  if 'clubone' in start and not (any(c in key.lower() for c in ['tgs','grand','gallery','stage','garden','venue','western','carousel','wm','allvenues'])):continue
  if 'venuerific' in start and 'cdn' not in u and 'cloudfront' not in u:continue
  matches.setdefault(key,(u,alt))
 out=[]
 for i,(url,alt) in enumerate(list(matches.values())[:42]):
  suf=Path(urlsplit(url).path).suffix
  if suf.lower() not in ['.jpg','.jpeg','.png','.tif','.webp']:suf='.jpg'
  fn=f'{p.stem}-{i:02d}{suf}'
  out.append([fn,url,alt])
 batch([(x,u) for x,u,_ in out]);manifest[name]=out
Path('sources.json').write_text(json.dumps(manifest,indent=2,ensure_ascii=False))
