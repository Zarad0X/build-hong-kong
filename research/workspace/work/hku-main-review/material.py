from urllib.request import urlopen,Request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from PIL import Image,ImageDraw
import re,html
assets={
'official-front.jpg':'https://www.estates.hku.hk/application/files/4114/4231/2226/002a_Main_Building.jpg',
'court.jpg':'https://www.estates.hku.hk/newmap/photos/5000421.jpg',
'hall-now.jpg':'https://caes.hku.hk/conference2026/files/2026/05/LYH-1024x768.jpeg',
'hall-old.jpg':'https://arthistory.hku.hk/HKinTransition/files/photo/v3/1440w/201503/201503337.JPG',
'hall-estate.jpg':'https://www.estates.hku.hk/application/files/6214/4231/2238/002b_Loke_Yew_Hall.jpg',
'front-news.jpg':'https://dw-media.tkww.hk/epaper/wwp/20250721/TXT_JPG/a14a2.jpg',
'learn.jpg':'https://learning.hku.hk/ccch9051/group-41/files/fullsize/0cac42ae560280c62be12b10b2f2de8c.jpg',
'front-atlas.jpg':'https://hkatlas.co/drawings/plate-045-hku-main-building.jpg',
'hall-2015.jpg':'https://arthistory.hku.hk/HKinTransition/files/photo/v3/1440w/201503/201503326.JPG',
'estate.html':'https://www.estates.hku.hk/newmap/mb.html',
'east-1.webp':'https://lead.hku.hk/media/f5ogli4x/0001.webp',
'east-2.webp':'https://lead.hku.hk/media/1mabwuoz/0003.webp',
}
for n in ['present-1','present-4','present-5','present-6','present-7','present-8','img-where-we-started']:
 assets[n+'.jpg']='https://100.hku.hk/v1/uploads/images/wherewestart/source/'+n+'.jpg'
def fetch(a):
 n,u=a;p=Path(n)
 if p.exists():return
 try:
  p.write_bytes(urlopen(Request(html.unescape(u),headers={'User-Agent':'Mozilla/5.0'}),timeout=14).read())
  print(n,p.stat().st_size,flush=True)
 except Exception as e:print(n,e,flush=True)
with ThreadPoolExecutor(12) as ex:list(ex.map(fetch,assets.items()))
images=[]
for n in assets:
 try: im=Image.open(n).convert("RGB")
 except: continue
 images.append((n,im))
for start in range(0,len(images),8):
 batch=images[start:start+8]
 plate=Image.new("RGB",(1224,284*((len(batch)+2)//3)),"#222")
 for i,(n,im) in enumerate(batch):
  im.thumbnail((399,255));x=i%3*408;y=i//3*284
  plate.paste(im,(x+(408-im.width)//2,y))
  ImageDraw.Draw(plate).text((x+11,y+261),n,fill="white")
 plate.save(f"envelope-{start}.jpg",quality=93)
