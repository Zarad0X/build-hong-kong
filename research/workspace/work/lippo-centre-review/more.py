import re,urllib.request as u,concurrent.futures,sys
from urllib.parse import urljoin,quote,urlencode
from pathlib import Path
root=Path('.')
h=Path('institute.html').read_text()
assets={p.rsplit('/',1)[-1]:p for p in list(dict.fromkeys(x.split('?')[0] for x in re.findall(r'https://images\.squarespace-cdn\.com/[^"<>\s]+',h))) if re.search(r'1984\.06-\d{2}\.',p)}
jobs=[]
for name,url in assets.items():
 if len(sys.argv)>1:
  if name.lower() not in {x.lower() for x in sys.argv[1:]}:continue
  jobs.append(('large-'+name.rsplit('.',1)[0]+'.jpg',url+'?format=2000w'))
 else:
  if re.search('1984.06-(01\.01|01\.02|02\.0[234])',name):jobs.append((name.rsplit('.',1)[0]+'.jpg',url+'?format=300w'))
def get(job):
 name,url=job;p=root/name
 if p.exists():return
 for opener in [u.build_opener(u.ProxyHandler({})),u.build_opener()]:
  try:
   with opener.open(u.Request(url,headers={'User-Agent':'Mozilla/5.0 Chrome/131.0.0.0 Safari/537.36'}),timeout=10) as r:
    p.write_bytes(r.read())
   return
  except Exception as err:reason=str(err)
 print(name,reason)
with concurrent.futures.ThreadPoolExecutor(max_workers=10) as t:list(t.map(get,jobs))
