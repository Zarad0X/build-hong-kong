from pathlib import Path
from urllib.request import Request,urlopen
from concurrent.futures import ThreadPoolExecutor
from urllib.parse import quote
assets={
'architect.html':'https://www.herzogdemeuron.com/projects/296-tai-kwun-centre-for-heritage-art/',
'architect-lightbox.html':'https://www.herzogdemeuron.com/projects/296-tai-kwun-centre-for-heritage-art/lightbox/71257/',
'government.html':'https://www.epd.gov.hk/eia/files/applications/en/pp_205/eia_1772/progress/action_157593/HTML/Executive%20Summary/0095646_Exec%20Sum_eng.htm',
'arup.html':'https://www.arup.com/en-us/projects/tai-kwun-centre-for-heritage-and-arts/',
'official-map.html':'https://www.taikwun.hk/en/map-and-directory',
'official-venues.html':'https://www.taikwun.hk/en/venues/venue-hire',
'hire.pdf':'https://www.taikwun.hk/assets/uploads/files/20220428_Tai_Kwun_Terms_and_Conditions_of_Hire_2023.pdf',
'plan.pdf':'https://www.taikwun.hk/assets/uploads/press_entries/oi0vCgyh2x.pdf',
'venue.pdf':'https://www.taikwun.hk/assets/filemanager/userfiles/2._Programme_-_Venue_Hire/2024/venue_hire/TK_venue_hire_brochure_2024_design_0115as.pdf',
'ar.pdf':'https://www.usmodernist.org/AR/AR-2018-08.pdf',
'osm.xml':'https://api.openstreetmap.org/api/0.6/map?bbox=114.15240,22.28028,114.15560,22.28212',
}
def fetch(asset):
 n,u=asset;p=Path(n)
 if p.exists() and p.stat().st_size>2000:return
 try:
  with urlopen(Request(u,headers={'User-Agent':'Mozilla/5.0'}),timeout=15) as r:
   result=r.read();p.write_bytes(result);print(n,len(result),flush=True)
 except Exception as e:print(n,type(e).__name__,e,flush=True)
with ThreadPoolExecutor(10) as ex:list(ex.map(fetch,assets.items()))
