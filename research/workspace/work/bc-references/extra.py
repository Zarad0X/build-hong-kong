from pathlib import Path
from PIL import Image, ImageOps, ImageDraw
import re, math, urllib.request, io, html
root=Path(__file__).parent
urls={}
for name in ('IMG_1109','11189','11186'): urls[name] = f'https://shroffed.com/wp-content/uploads/2026/10/{name}.webp'
source=(root/'commons.html').read_text()
for name in ('Broadway_Cinematheque_2013.JPG','Broadway_Cinematheque.jpg','night_March_2023_Px3_07.jpg','night_March_2023_Px3_04.jpg','night_March_2023_Px3_05.jpg','Broadway_Cinematheque_night_March_2023_Px3_01_CLOSE','service_counter_January_2026'):
 for url in re.findall(r'<img\b[^>]*\bsrc="([^"]+)"',source):
  if name in url:
   urls[name]=re.sub(r'/[0-9]+px-([^?]+).*',r'/960px-\1',html.unescape(url));break
lat,lon,zoom=22.310665,114.168981,19
xx=(lon+180)/360*2**zoom
yy=(1-math.asinh(math.tan(math.radians(lat)))/math.pi)/2*2**zoom
for i in range(-1,2):
 for j in range(-1,2):
  x,y=int(xx)+i,int(yy)+j
  urls[f'aerial19-{i}-{j}']=f'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{zoom}/{y}/{x}'
def save(pair):
 name,url=pair
 p=root/(name+'.jpg')
 try:
  if not p.exists():
   request=urllib.request.Request(url,headers={'User-Agent':'ArchitecturalReferenceReview/1.0 (+desktop research)'})
   data=urllib.request.urlopen(request,timeout=10).read()
   Image.open(io.BytesIO(data)).convert('RGB').save(p,quality=93)
  return p
 except Exception as e:print(name,e)
from concurrent.futures import ThreadPoolExecutor
with ThreadPoolExecutor(5) as ex: files=[p for p in ex.map(save,urls.items()) if p]
aerial=Image.new('RGB',(768,768),'#d3d3d3')
for i in range(-1,2):
 for j in range(-1,2):
  p=root/(f'aerial19-{i}-{j}.jpg')
  if p.exists():aerial.paste(Image.open(p),((i+1)*256,(j+1)*256))
px,py=((xx-int(xx)+1)*256,(yy-int(yy)+1)*256)
draw=ImageDraw.Draw(aerial)
draw.ellipse((px-3,py-3,px+3,py+3),fill='red')
aerial.save(root/'aerial-review.jpg')
files=[p for p in files if not p.name.startswith('aerial')]
canvas=Image.new('RGB',(1320,350*((len(files)+2)//3)),'#dededb')
d=ImageDraw.Draw(canvas)
for i,p in enumerate(files):
 im=ImageOps.contain(Image.open(p),(436,324))
 x=i%3*440
 y=i//3*350
 canvas.paste(im,(x+(440-im.width)//2,y))
 d.text((x+5,y+326),p.stem,fill='#202020')
canvas.save(root/'extra.jpg')
