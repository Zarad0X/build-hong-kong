from pathlib import Path
from urllib.request import Request,urlopen
from concurrent.futures import ThreadPoolExecutor
assets={
'original.pdf':'https://www.hfc.org.hk/filemanager/files/TFHK_20140519_ppt_item4.pdf',
'planning.pdf':'https://www.districtcouncils.gov.hk/central/doc/2012_2015/en/working_groups_doc/harbourfront/969/20140514-WGCWDH-Paper-5-2014.pdf',
'current.html':'https://www.hkow.hk/zh-hk',
'manufacturer.html':'https://www.poma.net/en/work/hong-kong-wheel/',
'essentials.html':'https://www.discoverhongkong.com/eng/place-to-go/travel.guide-the-hong-kong-observation-wheel.html',
'osm.xml':'https://api.openstreetmap.org/api/0.6/map?bbox=114.1593,22.2833,114.1648,22.2875',
}
def fetch(a):
 n,u=a;p=Path(n)
 if p.exists() and p.stat().st_size>2000:return
 try:
  with urlopen(Request(u,headers={'User-Agent':'Mozilla/5.0'}),timeout=15) as r:
   result=r.read();p.write_bytes(result);print(n,len(result),flush=True)
 except Exception as e:print(n,type(e).__name__,e,flush=True)
with ThreadPoolExecutor(10) as ex:list(ex.map(fetch,assets.items()))
