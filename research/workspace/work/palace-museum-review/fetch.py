from pathlib import Path
import urllib.request, concurrent.futures
p=Path(__file__).resolve().parent
resources={
'eia.pdf':'https://www.epd.gov.hk/eia/files/applications/en/pp_237/eia_1820/progress/action_170812/HKPM.pdf',
'official.html':'https://www.hkpm.org.hk/en/about/the-building',
'archdaily.html':'https://www.archdaily.com/993693/hong-kong-palace-museum-rocco-design-architects-associates',
'facade.html':'https://www.wahtungfacade.com/en/projects/%E6%95%85%E5%AE%AE%E6%96%87%E5%8C%96%E5%8D%9A%E7%89%A9%E9%A4%A8-',
'arup.html':'https://www.arup.com/projects/hong-kong-palace-museum/',
'osm.xml':'https://api.openstreetmap.org/api/0.6/map?bbox=114.15130,22.29980,114.15545,22.30315',
}
def get(data):
 name,url=data
 try:
  path=p/name
  if not path.exists():
   with urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'Mozilla/5.0 Landmark reconstruction'}),timeout=24) as r:path.write_bytes(r.read())
  return name,path.stat().st_size
 except Exception as e:return name,str(e)
with concurrent.futures.ThreadPoolExecutor(max_workers=8) as q:
 for v in q.map(get,resources.items()):print(v,flush=True)
