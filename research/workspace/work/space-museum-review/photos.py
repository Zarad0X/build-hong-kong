from PIL import Image,ImageDraw,ImageOps
from pathlib import Path
from urllib.parse import unquote,quote
import concurrent.futures,urllib.request,hashlib,io,json,re
p=Path('.')
rows=json.loads(Path('search-urls.json').read_text())
s=Path('wiki.html').read_text()
files=list(dict.fromkeys(re.findall(r'href="(/wiki/File:[^"]+)"',s)))
for i in [0,3,15,17,22,23,29,30,32]:
 n=unquote(files[i]).split('File:')[-1]
 h=hashlib.md5(n.encode()).hexdigest(); rows['wiki-'+str(i)]=f'https://upload.wikimedia.org/wikipedia/commons/{h[0]}/{h[:2]}/{quote(n,safe="!_()-.,")}'
def fetch(t):
 k,u=t;f=p/(k+'.jpg')
 if f.exists():return k
 try:
  with urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0'}),timeout=8) as r:
   im=ImageOps.exif_transpose(Image.open(io.BytesIO(r.read()))).convert('RGB')
  im.thumbnail((1750,1750),Image.Resampling.LANCZOS);im.save(f,quality=89);return k
 except Exception as e: print(k,e)
with concurrent.futures.ThreadPoolExecutor(max_workers=4) as ex: names=list(filter(None,ex.map(fetch,rows.items())))
for off in range(0,len(names),12):
 can=Image.new('RGB',(1136,840),'#172935');d=ImageDraw.Draw(can)
 for i,k in enumerate(names[off:off+12]):
  x,y=i%4*284,i//4*280
  a=ImageOps.contain(Image.open(k+'.jpg'),(280,255));can.paste(a,(x+(284-a.width)//2,y+18))
  d.text((x+5,y+3),k,fill='white')
 can.save(f'refs-{off//12}.jpg',quality=84)
