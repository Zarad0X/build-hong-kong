from pathlib import Path
import urllib.request, concurrent.futures
d=Path(__file__).resolve().parent
links={
 'revery.html':'https://reveryarchitecture.com/projects/xiqu-centre/',
 'rlp.html':'https://rlp.asia/en/project/xiqu-centre/',
 'archdaily.html':'https://www.archdaily.com/912940/xiqu-centre-revery-architecture',
 'arch2o.html':'https://www.arch2o.com/xiqu-centre-revery-architecture-rlp/',
 'engineer.html':'https://www.arup.com/projects/xiqu-centre/',
 'atrium-plan.pdf':'https://webmedia.westkowloon.hk/documents/xc_atrium_floorplan_202408.pdf',
 'architectural-record.pdf':'https://www.usmodernist.org/AJ/A-2019-05.pdf',
 'osm.xml':'https://api.openstreetmap.org/api/0.6/map?bbox=114.16360,22.30155,114.16726,22.30455',
}
def get(item):
 k,u=item; dst=d/k
 try:
  if dst.exists(): return k,dst.stat().st_size
  with urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0 Landmark geometry research'}),timeout=19) as f:data=f.read()
  dst.write_bytes(data);return k,len(data)
 except Exception as e:return k,str(e)
with concurrent.futures.ThreadPoolExecutor(max_workers=8) as ex:
 for result in ex.map(get,links.items()):print(result,flush=True)
