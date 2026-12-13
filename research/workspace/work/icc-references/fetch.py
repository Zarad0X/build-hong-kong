from pathlib import Path
import urllib.request,concurrent.futures
d=Path(__file__).resolve().parent
refs={
  'architect.html':'https://www.kpf.com/project/international-commerce-centre',
  'arup.html':'https://www.arup.com/en-us/projects/international-commerce-center/',
  'record.html':'https://www.architecturalrecord.com/articles/7887-international-commerce-centre',
  'record-detail.html':'https://www.architecturalrecord.com/articles/7886-from-the-ground-up',
  'museum.html':'https://old.skyscraper.org/EXHIBITIONS/SUPERTALL/icc.php',
  'ctbuh-reprint.html':'https://studyres.com/doc/6332896/case-study--hong-kong-international-commerce-centre',
  'building-journal.pdf':'https://www.building.com.hk/feature/2011_0517icc.pdf',
  'technical-compilation.pdf':'https://users.metu.edu.tr/archstr/BS536/documents/Projects/International%20Commerce%20Centre%20-%20Meysam%20Farhoudi.pdf',
  'osm-wide.xml':'https://api.openstreetmap.org/api/0.6/map?bbox=114.15510,22.30023,114.16148,22.30543',
}
def get(item):
 k,u=item
 try:
  p=d/k
  if not p.exists():
   with urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0 Architecture research'}),timeout=22) as r:body=r.read()
   p.write_bytes(body)
  return k,p.stat().st_size
 except Exception as e:return k,str(e)
with concurrent.futures.ThreadPoolExecutor(max_workers=9) as pool:
 for v in pool.map(get,refs.items()):print(v,flush=True)
