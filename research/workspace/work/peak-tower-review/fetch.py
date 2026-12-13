from pathlib import Path
import urllib.request,concurrent.futures
p=Path(__file__).resolve().parent
sources={
 'architect.html':'https://farrells.com/project/peak-tower/',
 'architect-alt.html':'https://farrells.com/project-details/peak-tower',
 'official.html':'https://www.thepeak.com.hk/en/heritage/history-of-the-peak-tower',
 'engineer.html':'https://www.hkengineer.org.hk/issue/vol34-oct2006/cover_story/',
 'construction.pdf':'https://www.building.hk/feature/2007_0618peaktower.pdf',
 'hktdc.pdf':'https://beltandroad.hktdc.com/sites/default/files/2021-11/TFP%20Farrells%20Project%20Presentations_English%20Version_0.pdf',
 'enclosure.pdf':'https://pd1.hk/Onrush17/BUILDING%20ENCLOSURE%20IN%20HONG%20KONG.pdf',
 'osm.xml':'https://api.openstreetmap.org/api/0.6/map?bbox=114.1463,22.2674,114.1525,22.2721',
}
def get(item):
 key,url=item
 try:
  path=p/key
  if not path.exists():
   with urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'Mozilla/5.0 Architecture research'}),timeout=24) as r:data=r.read()
   path.write_bytes(data)
  return key,path.stat().st_size
 except Exception as e:return key,str(e)
with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool:
 for r in pool.map(get,sources.items()):print(r,flush=True)
