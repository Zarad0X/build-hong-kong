from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.request import Request,urlopen
import urllib.parse
import math
import subprocess

root='https://www.lcsd.gov.hk/en/hkc/common/images/HKC Photos/Photo Gallery/LowRES_Photo Gallery_'
suffix=' (14&16&17&18)/'
refs={}
for folder, pictures in {
    'HKC': {'day':'IMG_0588','facade':'130919-1338-D3S_1562','plaza':'130919-1324-D3S_1534','foyer':'GZ3A0662'},
    ' Piazza':{'plaza-back':'IMG_0785','green':'3brothers_2139','blue':'YonexPiazza_2346'},
    'Historical Photos':{'build-start':'Construction 02','build-roof':'Construction 01','build-interior':'Construction 07','build-finish':'Construction 04'},
}.items():
  for label, name in pictures.items(): refs[label+'.jpg']=root+folder+suffix+name+'(14).jpg'
for i in (1,2,4,6,7,8): refs[f'gohk-{i}.jpg']=f'https://www.gohk.gov.hk/uploads/photo/large/9_YTM_5_香港體育館_{i}.jpg'
for i in 'abc': refs[f'film-{i}.jpg']=f'https://fpf.ccidahk.gov.hk/common/images/location/00034/00034{i}.jpg'
for n, link in [('historic','https://www.lcsd.gov.hk/tc/hkc/aboutus/photogallery/historicalphotos.html'),('location','https://www.lcsd.gov.hk/en/hkc/aboutus/locationmap.html'),('lexicon','https://visuallexicon.wordpress.com/2017/10/10/hong-kong-coliseum/'),('industrial','https://industrialhistoryhk.org/kowloon-canton-railway-british-section-kowloon-station-relocation/'),('seating','https://www.lcsd.gov.hk/en/hkc/common/form/hkc_center_stage.pdf')]:
  refs[n+('.pdf' if n=='seating' else '.html')]=link

def fetch(job):
  name, url=job
  if Path(name).is_file(): return
  try:
    url=urllib.parse.quote(url,safe=':/%?=')
    body=subprocess.check_output(['curl','--noproxy','*','-kfLsS','--max-time','10',url]);
    if len(body)>1000:
      Path(name).write_bytes(body)
      print(name, len(body))
  except Exception as e: print(name,e)

with ThreadPoolExecutor(max_workers=12) as pool: list(pool.map(fetch,refs.items()))
