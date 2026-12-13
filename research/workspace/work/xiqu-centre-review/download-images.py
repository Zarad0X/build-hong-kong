from pathlib import Path
from PIL import Image,ImageDraw,ImageFont
import re,urllib.request,concurrent.futures,io
p=Path(__file__).resolve().parent
a=p/'archdaily.html'
imgs={}
for url in re.findall(r'https://images\.adsttc\.com/[^"\s<>]+?/medium_jpg/[^"\s<>\'?]+\.jpg',a.read_text()):
 n=url.rsplit('/',1)[1].lower()
 if n.startswith(tuple(str(i) for i in [14,15,16,17,18,19,20,21,22,23])) or n.startswith(('02facade','37xiqu','reveryarch','feature_')):
  imgs[n]=url.replace('/medium_jpg/','/large_jpg/')
for url in re.findall(r'https://reveryarchitecture\.com/wp-content/uploads/[^"\s<>\']+\.jpg',(p/'revery.html').read_text()):
 n=url.rsplit('/',1)[1].lower()
 if not re.search(r'-\d+x\d+',n) and ('xiqu-' in n):imgs[n]=url
def get(item):
 name,url=item
 try:
  if not (p/name).exists():
   with urllib.request.urlopen(url,timeout=10) as r:data=r.read()
   im=Image.open(io.BytesIO(data)).convert('RGB');im.thumbnail((1900,1600));im.save(p/name,quality=93)
  return name
 except Exception as e:return None
with concurrent.futures.ThreadPoolExecutor(max_workers=9) as pool: found=[f for f in pool.map(get,sorted(imgs.items())) if f]
plans=[f for f in found if re.match(r'1[4-9]|2[0-3]',f)]
photos=[f for f in found if f not in plans]
for name,names,nc,nw,nh in [('architect-drawings',plans,2,570,323),('architect-photos',photos,4,280,185)]:
 ni=(len(names)+nc-1)//nc
 sheet=Image.new('RGB',(nc*nw,ni*nh),'#192836');d=ImageDraw.Draw(sheet)
 for i,f in enumerate(names):
  x=(i%nc)*nw;y=(i//nc)*nh
  d.text((x+5,y+2),f,fill='white')
  im=Image.open(p/f);im.thumbnail((nw-9,nh-22));sheet.paste(im,(x+(nw-im.width)//2,y+17))
 sheet.save(p/(name+'.jpg'),quality=90)
 print(name,names,flush=True)
