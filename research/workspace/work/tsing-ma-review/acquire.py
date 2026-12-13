from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urljoin
from urllib.request import build_opener, Request, ProxyHandler
import json,re,concurrent.futures

landing={
 'hyd.pdf':'https://www.hyd.gov.hk/en/information_corner/hyd_factsheets/doc/e_Tsing_Ma_Bridge.pdf',
 'hyd-tc.pdf':'https://www.hyd.gov.hk/tc/information_corner/hyd_factsheets/doc/C_Tsing_Ma_Bridge.pdf',
 'design-evolution.pdf':'https://www.e-periodica.ch/cntmng?pid=bse-re-003%3A1991%3A64%3A%3A104',
 'deck.pdf':'https://www.ieindia.org/webui/ajax/Downloads/WebUI_PDF/Publication/Dr_AN_Khosla_Memorial_Lecture.pdf?v.20210203.1=',
 'original.pdf':'https://www.wcu.edu/pmi/1997/97CO02.PDF',
 'build.pdf':'https://const-infobank.org/wp-content/uploads/2016/12/Airport-Core-Project-in-1990s.pdf',
 'yee.html':'https://yee.co.uk/tsing-ma-bridge-hong-kong/',
 'conference.pdf':'https://onlinepubs.trb.org/Onlinepubs/conf/1995/cp7/cp7v1-029.pdf',
 'archive.html':'https://thebridgeeng.com/learn/tsing-ma-bridge-construction-record',
 'tower-paper.html':'https://paperzz.com/doc/8030206/modal-analysis-of-tower-cable-system-of-tsing-ma-long',
 'monitoring.html':'https://link.springer.com/article/10.1007/s13349-024-00842-5'
}

def get(t):
 name,url=t;p=Path(name)
 if p.exists():return p
 err=None
 for opener in [build_opener(),build_opener(ProxyHandler({}))]:
  try:
   req=Request(url,headers={'User-Agent':'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36'})
   data=opener.open(req,timeout=17).read()
   if name.endswith('.pdf') and not data.startswith(b'%PDF'):
    raise ValueError(f'{name} not PDF')
   p.write_bytes(data);return p
  except Exception as e:err=e
 print('FAILED',name,str(err),flush=True)

def batch(items):
 with concurrent.futures.ThreadPoolExecutor(max_workers=10) as p:return list(p.map(get,items))
class Html(HTMLParser):
 def __init__(self):super().__init__();self.images=[];self.links=[]
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  if tag=='img':self.images.append((a.get('src',''),a.get('data-src',''),a.get('class',''),a.get('alt','')))
  if tag=='a' and a.get('href'):self.links.append(a['href'])
def parse(p):
 parser=Html();parser.feed(p.read_text(errors='replace'));return parser

if __name__=='__main__':
 batch(landing.items())
 assets={}
 for n in ['yee.html','archive.html','monitoring.html']:
  p=Path(n)
  if not p.exists():continue
  doc=parse(p)
  for k,(url,alt,cls,caption) in enumerate(doc.images):
   url=alt or url
   if not url or not any(x in url for x in ['yee.co.uk','cloudfront','wp-content','springernature','thebridgeeng','/assets','/uploads','bridge-photo']):continue
   if 'logo' in url or 'avatar' in url or url.startswith('data:'):continue
   assets[f'{p.stem}-{k:02d}.jpg']=urljoin(landing[n],url)
  for k,l in enumerate(doc.links):
   if n=='archive.html' and 'pdf' in l.lower():assets[f'construction-{k}.pdf']=urljoin(landing[n],l)
 batch(assets.items())
 Path('sources.json').write_text(json.dumps({**landing,**assets},ensure_ascii=False,indent=2))
