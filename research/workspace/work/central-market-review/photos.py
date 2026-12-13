import re,ssl,io
from pathlib import Path
from urllib.request import Request,urlopen
from concurrent.futures import ThreadPoolExecutor
from PIL import Image,ImageDraw,ImageOps
jobs=[]
for tag,start in [('ura','ura.html'),('project','ura-project.html'),('shadow','shadow.html')]:
    s=Path(start).read_text()
    if tag=='shadow':
        found=list(dict.fromkeys(re.findall(r'[a-f0-9]{6}_[a-f0-9]{32}~mv2\.jpe?g',s)))
        files=['https://static.wixstatic.com/media/'+u+'/v1/fill/w_1280,h_840,fit_max/'+u for u in found]
    elif tag=='ura':files=['https://www.ura.org.hk/f/media/4779/Photo%20'+str(i)+'.jpg' for i in range(1,7)]
    else:
        found=list(dict.fromkeys(re.findall(r'/f/project/297/800p800/[^"<>\s]*?\.(?:jpg|JPG|png)',s)))
        files=['https://www.ura.org.hk'+u.replace('/800p800','') for u in found]
    jobs.extend((f'{tag}-{i+1:02}.jpg',url) for i,url in enumerate(files))
jobs+= [
  ('chinachem-dvrc.jpg','https://www.chinachemgroup.com/media/y2yp2fbq/selected-one_cm-photo.jpg'),
  ('iva-architects.jpg','https://www.ura.org.hk/f/project/297/Picture2_1508205057.png'),
  ('ura-site.jpg','https://www.ura.org.hk/f/project/297/central_market_site_plan.jpg')
]
def get(record):
    file,url=record
    if not Path(file).exists():
        try:
            req=Request(url,headers={'User-Agent':'Mozilla/5.0'})
            im=Image.open(io.BytesIO(urlopen(req,timeout=12).read())).convert('RGB')
            im.thumbnail((2000,1400))
            im.save(file,quality=94)
        except Exception as e:print(file,str(e));return
    return file
with ThreadPoolExecutor(max_workers=8) as pool: files=[f for f in pool.map(get,jobs) if f]
canvas=Image.new('RGB',(1410,((len(files)+4)//5)*192),'#152630')
draw=ImageDraw.Draw(canvas)
for j,f in enumerate(files):
    x=j%5*282;y=j//5*192
    im=Image.open(f)
    patch=ImageOps.contain(im,(279,167),Image.Resampling.LANCZOS)
    canvas.paste(patch,(x,y+19))
    draw.text((x+4,y+3),f,fill='white')
canvas.save('photo-contacts.jpg',quality=89)
