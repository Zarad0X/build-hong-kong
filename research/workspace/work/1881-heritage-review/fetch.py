from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
import urllib.request as net
import re
from urllib.parse import urljoin

sources = {
 'aerial.jpg':'https://hk.ulifestyle.com.hk/cms/images/event/1024/201609/20160926152941_0_bg_photo_about2.jpg',
 'aerial2.jpg':'https://www.hotel-icon.com/public/images/9_YTM_1_1881_1.jpeg',
 'floorplan.html':'https://www.1881heritage.com/floorplan.php?lang=en',
 'about.html':'https://www.1881heritage.com/about.php?lang=en',
 'film.html':'https://fpf.ccidahk.gov.hk/en/location/detail.php?id=1546',
 'amo.html':'https://www.amo.gov.hk/en/heritage-trails/maritime-silk-road-trail/theme-2/former-marine-police-headquarters-compound/index.html',
 'studio.html':'https://www.studioscenic.com/project/1881-heritage-tsim-sha-tsui/',
 'hotel.html':'https://www.fwdhouse1881.com/overview.html',
 'declared.html':'https://www.amo.gov.hk/en/historic-buildings/monuments/kowloon/monuments_51/index.html',
 'operator-wallpaper.html':'https://www.1881heritage.com/download.php?lang=en',
 'plan.pdf':'https://www.tpb.gov.hk/en/plan_application/A_K1_270/Planning_Statement_1.pdf',
 'annex.pdf':'https://www.tourism.gov.hk/resources/english/paperreport_doc/legco/2002-07-03/peannexb.pdf',
 'old-profile.pdf':'https://www.epd.gov.hk/eia/files/applications/en/pp_457/dir_914/profile/chp01.pdf',
 'site.osm':'https://api.openstreetmap.org/api/0.6/map?bbox=114.16870,22.29444,114.17157,22.29672',
 'commons.html':'https://commons.wikimedia.org/wiki/Category:1881_Heritage',
 'court.html':'https://commons.wikimedia.org/wiki/Category:Courtyard_at_1881_Heritage',
 'tower.html':'https://commons.wikimedia.org/wiki/Category:Former_Time_Ball_Tower_at_1881_Heritage'
}
useragent='Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'
def download(it):
 name,url=it
 path=Path(name)
 if path.exists():return
 for opener in [net.build_opener(),net.build_opener(net.ProxyHandler({}))]:
  try:
   with opener.open(net.Request(url,headers={'User-Agent':useragent}),timeout=16) as f:data=f.read()
   if name.endswith('.pdf') and not data.startswith(b'%PDF'):continue
   path.write_bytes(data)
   print(name,len(data),flush=True)
   return
  except Exception as e:error=str(e)
 print('FAILED',name,error,flush=True)
with ThreadPoolExecutor(max_workers=12) as pool:list(pool.map(download,sources.items()))
for name,rx in {
 'floorplan.html':r'[^\s"\']*(?:FloorPlan|floorplan|floor_plan|floor-plan|/lv|/floor|/map)[^\s"\']*\.(?:png|jpg|pdf)',
 'about.html':r'[^\s"\']*(?:about|memory|moment)[^\s"\']*\.(?:png|jpg|pdf)',
 'film.html':r'[^\s"\']*(?:/file/|/files/|/locations/|/1546|/photo/|photo\d)[^\s"\']*\.(?:png|jpg)',
 'amo.html':r'[^\s"\']+/[^\s"\']*\.(?:jpg|jpeg|png)',
 'studio.html':r'[^\s"\']*1881[^\s"\']*\.(?:jpg|jpeg|png|webp)',
 'operator-wallpaper.html':r'[^\s"\']*(?:wallpaper|/download/)[^\s"\']*\.(?:jpg|jpeg|png|webp)',
 'hotel.html':r'[^\s"\']*(?:1881|overview|landing)[^\s"\']*\.(?:jpg|jpeg|png|webp)',
 }.items():
 p=Path(name)
 if not p.exists():continue
 urls=[urljoin(sources[name],x.replace('&amp;','&')) for x in dict.fromkeys(re.findall(rx,p.read_text(errors='replace'),re.I)) if not x.startswith('&')]
 print(name,urls,flush=True)
 with ThreadPoolExecutor(max_workers=12) as pool:list(pool.map(download,[(f'{p.stem}-{i:02d}.{url.rsplit(".",1)[1]}',url) for i,url in enumerate(urls[:24])]))
