from pathlib import Path
from urllib.parse import unquote,quote,urlsplit
import re,json,html,urllib.request,concurrent.futures,hashlib
from PIL import Image,ImageOps,ImageDraw
import io
s=Path('street.html').read_text()
files=list(dict.fromkeys(re.findall(r'href="(/wiki/File:[^"]+)"',s)))
rows={}
for i in [0,7,8,9,10,14,18,20,21,22,24,26,28,29,30,36,42,44,50,55,58,61,63,64,65,67,71,72]:
 n=unquote(files[i]).split('File:')[-1]
 h=hashlib.md5(n.encode()).hexdigest(); rows[str(i)]=f'https://upload.wikimedia.org/wikipedia/commons/{h[0]}/{h[:2]}/{quote(n,safe="!_()-.,")}'
raw=html.unescape(Path('gallery.html').read_text())
for i,src in enumerate(dict.fromkeys(re.findall(r'Mandarin Oriental, Hong Kong Exterior","ImageSrc":"(https?[^"]+)',raw))):
 rows['official-'+str(i)]=src
def fetch(item):
 name,url=item
 try:
    path=Path(name+'.jpg')
    if not path.exists():
      req=urllib.request.Request(url,headers={'User-Agent':'BuildHK architecture reference QA/1.0'})
      with urllib.request.urlopen(req,timeout=13) as res: im=ImageOps.exif_transpose(Image.open(io.BytesIO(res.read()))).convert('RGB')
      im.thumbnail((1750,1750),Image.Resampling.LANCZOS)
      im.save(path,quality=89)
    return name
 except Exception as e: print(name,type(e).__name__,e)
with concurrent.futures.ThreadPoolExecutor(max_workers=6) as ex:
 names=list(filter(None,ex.map(fetch,rows.items())))
for offset in range(0,len(names),12):
 sheet=Image.new('RGB',(1050,800),'#182830')
 d=ImageDraw.Draw(sheet)
 for i,name in enumerate(names[offset:offset+12]):
  x=i%4*262;y=i//4*266
  im=ImageOps.contain(Image.open(name+'.jpg'),(257,242))
  sheet.paste(im,(x+(260-im.width)//2,y+19))
  d.text((x+6,y+4),name,fill='white')
 sheet.save(f'references-{offset//12}.jpg',quality=83)
Path('photos.json').write_text(json.dumps(rows,ensure_ascii=False,indent=2))
