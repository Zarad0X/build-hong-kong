import concurrent.futures, json, re
from pathlib import Path
import urllib.request as net
from urllib.parse import urljoin, urlencode
from html import unescape
from html.parser import HTMLParser

mplus='https://www.mplus.org.hk'
root=mplus+'/en/collection/archives/drawings-and-photographic-materials-choi-hung-estate-19591964-clear-water-bay-road-wong-tai-sin-hong-kong-ca71-2/'
commons='https://commons.wikimedia.org/wiki/'
rest='https://portal.csdi.gov.hk/server/rest/services/common/landsd_rcd_1637211194312_35158/MapServer'
sources={
 'archive.html':root,
 'mplus-story.html':mplus+'/en/magazine/hong-kong-urban-housing-design/',
 'photo-index.html':mplus+'/en/collection/archives/photographic-materials-choi-hung-estate-19591964-clear-water-bay-road-wong-tai-sin-hong-kong-ca71-2-2/',
 'estate-photos.html':commons+'Category:Choi_Hung_Estate',
 'courts.html':commons+'Category:Sports_ground_at_Choi_Hung_Estate_Car_Park',
 'carpark.html':commons+'Category:Choi_Hung_Estate_Multi-storey_Car_Park',
 'sports-photos.html':'https://www.explorest.com/places/hong-kong/ngau-chi-wan/choi-hung-estate-basketball-courts-look-down',
 'street.html':'https://tyr-jour.hkbu.edu.hk/2023/12/12/a-glimpse-inside-hong-kongs-iconic-choi-hung-estate-amidst-redevelopment-talks/',
 'tph.pdf':'https://www.tpb.gov.hk/uploads/page/meetings/MPC/A_K12_44/A_K12_44_Plans.pdf',
 'parkplan.pdf':'https://www.tpb.gov.hk/en/papers/MPC/K/A_K_18/A_K_18_plans.pdf',
 'gazette.pdf':'https://www.tlb.gov.hk/eng/publications/transport/gazette/SGMTS-EK-L01.pdf',
 'phase1.pdf':'https://www.housingauthority.gov.hk/tc/common/pdf/about-us/housing-authority/ha-paper-library/CPC13-24-SHC32-24TC.pdf',
 'layout.pdf':'https://www.housingauthority.gov.hk/hdw/content/static/file/b5/residential/plans/estate/Choi%20Hung%20Estate.pdf',
 'building-layers.json':rest+'?f=pjson'
}

def get(item):
 name,url=item
 p=Path(name)
 if p.is_file(): return p
 for opener in [net.build_opener(),net.build_opener(net.ProxyHandler({}))]:
  try:
   req=net.Request(url,headers={'User-Agent':'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36'})
   data=opener.open(req,timeout=15).read()
   p.write_bytes(data)
   return p
  except Exception as e: error=str(e)
 print('FAILED',name,error,flush=True)

def parallel(items):
 with concurrent.futures.ThreadPoolExecutor(12) as pool:return list(pool.map(get,items))

class Html(HTMLParser):
 def __init__(self):
  super().__init__(); self.links=[];self.images=[];self.og=[]; self.text=[]
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  if tag=='a' and a.get('href'): self.links.append(a['href'])
  if tag=='img':self.images.append((a.get('src') or a.get('data-src') or '',a.get('alt',''),a.get('srcset','')))
  if tag=='meta' and a.get('property')=='og:image': self.og.append(a.get('content',''))
 def handle_data(self,data): self.text.append(data.strip())

def parse(p):
 h=Html();h.feed(p.read_text(errors='replace'));return h

def write_data():
 parallel(sources.items())
 h=parse(Path('archive.html'))
 archive={}
 for link in h.links:
  if 'choi-hung-estate' in link:
   key=link.rstrip('/').split('-ca71-')[-1]
   if not re.fullmatch(r'[\d-]+',key): continue
   if key.startswith(('2-1-1-','2-1-2-','2-1-9-','2-1-8-','2-2-')) or key in ('2-1-3-1','2-1-3-5','2-1-3-11'):
    key='pandt-'+key
    archive[key]=urljoin(mplus,link)
 pages=parallel([(key+'.html',url) for key,url in archive.items()])
 imgs={}
 for page in filter(None,pages):
  p=parse(page);key=page.stem
  img=next((url for url in p.og if 'webmedia' in url),None)
  if img:
   img=re.sub(r'([?&](?:width|w)=)\d+',r'\g<1>1920',img)
   imgs[key+'.jpg']=img
 for name in ['mplus-story.html','sports-photos.html','street.html','courts.html','estate-photos.html','carpark.html']:
  if not Path(name).exists():continue
  p=parse(Path(name))
  i=0
  for raw,alt,srcset in p.images:
   if raw.startswith('data:'): continue
   if 'wikimedia.org/wikipedia/commons/thumb/' in raw:
    raw=re.sub(r'/\d+px-', '/1024px-', raw)
   elif name in ('courts.html','estate-photos.html','carpark.html'):continue
   if not raw or any(x in raw for x in ['logo','icon','author','avatar','profile','powered-','footer','qrcode']): continue
   dom=sources[name]
   imgs[f'{Path(name).stem}-{i:02d}.jpg']=urljoin(dom,raw)
   i+=1
 parallel(imgs.items())
 Path('sources.json').write_text(json.dumps({**sources,**archive,**imgs},ensure_ascii=False,indent=2))
 # ArcGIS, WGS84 download filtered to surveyed estate extent.
 layers=json.loads(Path('building-layers.json').read_text()).get('layers',[])
 for layer in layers:
  args=dict(f='geojson',where='1=1',geometry='114.2045,22.33335,114.20848,22.3367',
    geometryType='esriGeometryEnvelope',inSR=4326,outSR=4326,outFields='*',returnGeometry='true')
  get((f"buildings-{layer['id']}.geojson",f"{rest}/{layer['id']}/query?"+urlencode(args)))

if __name__=='__main__':write_data()
