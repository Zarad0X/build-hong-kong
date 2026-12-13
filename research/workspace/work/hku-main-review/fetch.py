from pathlib import Path
from urllib.request import urlopen,Request
from concurrent.futures import ThreadPoolExecutor
assets={
'official.pdf':'https://www.amo.gov.hk/filemanager/amo/en/content_659/HKU_SS_20221110.pdf',
'monuments.pdf':'https://www.amo.gov.hk/filemanager/amo/common/download-area/pamphlet/DMs_in_the_HKU.pdf',
'archives-plan.pdf':'https://hub.hku.hk/bitstream/10722/54785/7/1965-66_prospectus.pdf',
'plan.pdf':'https://www.civil.hku.hk/cpd/laram/Innotech_Forum_Venue_New.pdf',
'amo.html':'https://www.amo.gov.hk/en/heritage-trails/hku-heritage-sights-and-sites/hku-heritage/index.html',
'monument.html':'https://www.amo.gov.hk/en/historic-buildings/monuments/hong-kong-island/monuments_27/index.html',
'library.html':'https://digitalrepository.lib.hku.hk/catalog/s1784s36h',
'giving.html':'https://www.giving.hku.hk/named-building/main-building',
'osm.xml':'https://api.openstreetmap.org/api/0.6/map?bbox=114.13594,22.28175,114.14183,22.28595',
}
def run(a):
 n,u=a;p=Path(n)
 if p.exists() and p.stat().st_size>1000:return
 try:
  p.write_bytes(urlopen(Request(u,headers={'User-Agent':'Mozilla/5.0'}),timeout=13).read())
  print(n,p.stat().st_size,flush=True)
 except Exception as e:print(n,e,flush=True)
with ThreadPoolExecutor(11) as p:list(p.map(run,assets.items()))
