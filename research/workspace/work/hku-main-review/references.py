from urllib.request import urlopen,Request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from PIL import Image,ImageDraw
import re,html
giving=Path('giving.html').read_text()
matches=re.findall(r'<img[^>]+src="([^"]+static\.wixstatic\.com[^"]+)"',giving)
assets={f'g{i}.jpg':x.split('/v1/')[0]+'/v1/fit/w_1400,h_1400,q_86/ref.jpg' for i,x in enumerate(matches[:12])}
assets.update({
'drawing.pdf':'https://www.alumni.hku.hk/gwhk/ch2.pdf',
'route.pdf':'https://www.cedars.hku.hk/registration-and-induction/files/Registration_Route.pdf',
'campus.pdf':'https://www.estates.hku.hk/download_file/view_inline/2072',
'legacy.html':'https://100.hku.hk/v1/indexc4f7.html?p=7',
'east.html':'https://lead.hku.hk/en/article/2025/03/hku-reopens-east-gate-with-renovations-and-preserved-heritage/',
'learn.html':'https://learning.hku.hk/ccch9051/group-41/items/show/22',
'atlas.html':'https://www.hk-atlas.com/buildings/hku-main-building',
'hall.html':'https://www.summerinstitute.hku.hk/hkusi-gallery',
'3d.html':'https://digitalrepository.lib.hku.hk/catalog/mc87vz628',
'amo2.pdf':'https://amo.gov.hk/filemanager/amo/en/content_659/HKU_SS_20221110.pdf',
})
def fetch(a):
 n,u=a;p=Path(n)
 if p.exists():return
 try:
  p.write_bytes(urlopen(Request(html.unescape(u),headers={'User-Agent':'Mozilla/5.0'}),timeout=14).read())
  print(n,p.stat().st_size,flush=True)
 except Exception as e:print(n,e,flush=True)
with ThreadPoolExecutor(12) as ex:list(ex.map(fetch,assets.items()))
im=Image.new('RGB',(1176,302*4),'#222')
for i in range(12):
 f=Path(f'g{i}.jpg')
 try:a=Image.open(f).convert('RGB')
 except:continue
 a.thumbnail((389,276));x,y=i%3*392,i//3*302
 im.paste(a,(x+(392-a.width)//2,y))
 ImageDraw.Draw(im).text((x+7,y+280),f.name,fill='white')
im.save('hku-photos.jpg',quality=93)
