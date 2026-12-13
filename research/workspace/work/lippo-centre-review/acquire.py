from pathlib import Path
import urllib.request as u, concurrent.futures, json, re
from urllib.parse import unquote,urlsplit,urljoin,urlencode
from html import unescape
from html.parser import HTMLParser
from PIL import Image,ImageOps,ImageDraw

URLS={
 'authority.html':'https://www.wongouyang.com/projects/lippo-centre/',
 'foundation.html':'https://paulrudolph.org/project/lippo-center/',
 'operator.html':'https://www.lippocentre.com.hk/html/home.php',
 'operator-plans.html':'https://www.lippocentre.com.hk/html/home.php?_screen=Introduction+And+Building+History&_title=Building+Profile',
 'archives.html':'https://www.mplus.org.hk/en/collection/archives/drawings-bond-centre-now-lippo-centre-19841988-queensway-admiralty-hong-kong-ca8-7-1/',
 'floor4.html':'https://www.mplus.org.hk/en/collection/objects/fourth-floor-plan-bond-centre-now-lippo-centre-19841988-queensway-admiralty-hong-kong-ca16-7-10/',
 'floor1.html':'https://www.mplus.org.hk/en/collection/objects/first-floor-plan-bond-centre-now-lippo-centre-19841988-queensway-admiralty-hong-kong-ca16-7-5/',
 't1floor8.html':'https://www.mplus.org.hk/en/collection/objects/seventh-to-tenth-floor-plan-tower-one-bond-centre-now-lippo-centre-19841988-queensway-admiralty-hong-kong-ca16-7-12/',
 't1floor22.html':'https://www.mplus.org.hk/en/collection/objects/twenty-first-to-twenty-third-floor-plan-tower-one-bond-centre-now-lippo-centre-19841988-queensway-admiralty-hong-kong-ca16-7-16/',
 't2floor8.html':'https://www.mplus.org.hk/en/collection/objects/eight-floor-plan-tower-two-bond-centre-now-lippo-centre-19841988-queensway-admiralty-hong-kong-ca16-7-24/',
 't2floor24.html':'https://www.mplus.org.hk/en/collection/objects/twenty-second-to-twenty-fifth-floor-plan-tower-two-bond-centre-now-lippo-centre-19841988-queensway-admiralty-hong-kong-ca16-7-29/',
 'brochure.html':'https://www.mplus.org.hk/en/collection/objects/promotional-brochure-bond-centre-now-lippo-centre-19841988-queensway-admiralty-hong-kong-ca16-7-42/',
 'lobby-plan.html':'https://www.mplus.org.hk/en/collection/objects/floor-plan-main-lobby-bond-centre-now-lippo-centre-19841988-queensway-admiralty-hong-kong-ca8-7-1-65/',
 'archive-story.html':'https://www.mplus.org.hk/en/magazine/exploring-the-hong-kong-architecture-archives-of-wong-ouyang/',
 'loc.json':'https://www.loc.gov/item/2012646468/?fo=json',
 'admiralty.pdf':'https://www.pland.gov.hk/file/resources/approved_pb/others/pdf/Planning_and_DesignBrief_theRedevelopment_of_QueenswayPlaza_Admiralty.pdf'}
UA='Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36'
def fetch(job):
 name,url=job;p=Path(name)
 if p.exists():return
 for o in [u.build_opener(u.ProxyHandler({})),u.build_opener()]:
  try:
   with o.open(u.Request(url,headers={'User-Agent':UA}),timeout=15) as resp:data=resp.read()
   if len(data)<300:continue
   p.write_bytes(data);print(name,len(data),flush=True);return
  except Exception as e:msg=str(e)
 print('FAIL',name,msg,flush=True)
def batch(tasks):
 with concurrent.futures.ThreadPoolExecutor(max_workers=12) as pool:list(pool.map(fetch,tasks))
batch(URLS.items())
class Grab(HTMLParser):
 def __init__(self):super().__init__();self.links=[]
 def handle_starttag(self,tag,attrs):
  attrs=dict(attrs)
  if tag=='img' or tag=='figure':
   path=attrs.get('data-image') or attrs.get('data-src') or attrs.get('src') or attrs.get('data-image-url')
   if path:self.links.append((path,attrs.get('alt','')))
  if tag=='meta' and attrs.get('property')=='og:image':
   self.links.append((attrs['content'],'OG'))
  if tag=='link' and attrs.get('as')=='image':
   self.links.append((attrs.get('href',''),''))
groups={}
for name in ['institute.html',*URLS]:
 p=Path(name)
 if not p.exists() or p.suffix!='.html':continue
 h=p.read_text(errors='replace'); g=Grab();g.feed(h)
 base=URLS.get(name,'https://www.paulrudolph.institute/198406-lippo')
 links={}
 for url,caption in g.links:
  url=unescape(urljoin(base,url))
  if not url.startswith('https://'):continue
  if name=='institute.html':
   if 'squarespace' not in url and 'static1' not in url:continue
   if not any(k in url.lower() for k in ('lippo','bond','hk_','pr_lippo')):continue
   url=url.split('?')[0]+'?format=1600w'
  elif name=='authority.html':
   if not any(k in (url+' '+caption).lower() for k in ('lippo','bond')):continue
  elif name=='foundation.html':
   if not any(k in (url+' '+caption).lower() for k in ('lippo','bond')):continue
  elif name.startswith('operator'):
   if 'menus' in url or '/pic' not in url and '/images' not in url:continue
  else:
   if 'webmedia' not in url and 'mplus' not in url:continue
   if any(k in url for k in ('logo','favicon','default','icon','w600','od7Iq')):continue
  links.setdefault(url,caption)
 groups[name]=list(links.items())
 jobs=[]
 for i,(url,caption) in enumerate(links.items()):
  ext=Path(urlsplit(url).path).suffix
  if len(ext)>6 or ext.lower() not in ('.jpg','.jpeg','.png','.tif','.webp'):ext='.jpg'
  jobs.append((f'{p.stem}-{i:02d}{ext}',url))
 batch(jobs[:64])
Path('source-assets.json').write_text(json.dumps(groups,indent=2,ensure_ascii=False))
