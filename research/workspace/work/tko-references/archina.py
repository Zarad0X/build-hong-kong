import re,urllib.request,concurrent.futures,ssl,html
from pathlib import Path
from PIL import Image,ImageDraw
from io import BytesIO
p=Path(__file__).parent
s=(p/'article.html').read_text()
urls=re.findall(r'http://www\.archina\.com/uploadWX/20250808/(?:[a-f0-9]+)\.(?:jpeg|png)',s)
urls=list(dict.fromkeys(urls)); print(len(urls))
context=ssl._create_unverified_context()
def get(item):
 i,u=item
 try:
  r=urllib.request.urlopen(urllib.request.Request(u.replace('http:','https:'),headers={'User-Agent':'Mozilla/5.0'}),context=context,timeout=12).read()
  im=Image.open(BytesIO(r)).convert('RGB'); im.thumbnail((1600,1400)); im.save(p/f'design-{i:02d}.jpg',quality=91);return i,len(r)
 except Exception as e: return i,str(e)
with concurrent.futures.ThreadPoolExecutor(max_workers=8) as ex:
 for x in ex.map(get,enumerate(urls[:33])): print(*x)
sheet=Image.new('RGB',(1440,1420),'#12252f');d=ImageDraw.Draw(sheet)
for i in range(len(urls[:33])):
 f=p/f'design-{i:02d}.jpg';x=i%6*240;y=i//6*232
 if not f.exists():continue
 im=Image.open(f);im.thumbnail((235,204));sheet.paste(im,(x,y+19));d.text((x+6,y+4),str(i),fill='white')
sheet.save(p/'design-sheet.jpg',quality=91)
