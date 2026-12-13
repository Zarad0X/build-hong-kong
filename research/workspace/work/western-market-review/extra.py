import urllib.request as u, re, json, html
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
from urllib.parse import urljoin
from hashlib import sha1
UA='Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36'
tasks=[]
hall=Path('hall.html').read_text()
links=list(dict.fromkeys(re.findall(r'(?:https://www\.clubone\.com\.hk)?(?:/assets/|/clubone_event/)[^"\s,<>?\']{2,230}(?:tgs|TGS)[^"\s,<>?\']{0,100}\.(?:jpg|png|jpeg)',hall)))
for i,url in enumerate(links):tasks.append((f'grand-{i:02d}.jpg',urljoin('https://www.clubone.com.hk/',url)))
files=[
 'HK Western Market cloth dealers 1st floor.jpg',
 'HKWesternMarket TheGrandStage 1.jpg','HK Western Market arts The Grand Stage 1.jpg',
 'HK 上環 Sheung Wan 西港城 Western Market January 2019 SSG floors sign Art, restaurant, Cloth shop.jpg',
 'HK Western Market 2009.jpg','Western Market 2005.jpg',
]
from urllib.parse import quote
for i,f in enumerate(files):
 f=f.replace(' ','_')
 # Exact file paths are calculated from the published Wikimedia filenames.
 from hashlib import md5
 key=md5(f.encode()).hexdigest()
 url=f'https://upload.wikimedia.org/wikipedia/commons/{key[0]}/{key[:2]}/{quote(f)}'
 tasks.append((f'commons-{i:02d}.jpg',url))
def get(t):
 name,url=t;p=Path(name)
 if p.exists():return
 for op in [u.build_opener(u.ProxyHandler({})),u.build_opener()]:
  try:
   with op.open(u.Request(url,headers={'User-Agent':UA}),timeout=12) as r:data=r.read()
   if len(data)>800:p.write_bytes(data);print(name,len(data),flush=True);return
  except Exception as e:err=str(e)
 print('FAILED',name,err,flush=True)
with ThreadPoolExecutor(max_workers=9) as pool:list(pool.map(get,tasks))
Path('extras.json').write_text(json.dumps(tasks,ensure_ascii=False,indent=2))
