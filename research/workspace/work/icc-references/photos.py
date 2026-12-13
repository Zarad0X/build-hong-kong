from pathlib import Path
from PIL import Image,ImageDraw
import urllib.request,concurrent.futures,io,re
p=Path(__file__).resolve().parent
base='https://www.architecturalrecord.com/ext/resources/archives/projects/portfolio/2012/05/images/International-Commerce-Centre-'
refs={f'record-{n:02d}.jpg':base+str(n)+'.webp' for n in range(1,25)}
refs.update({
'kpf-a.jpg':'https://e1.nmcdn.io/assets/kpf2024/wp-content/uploads/imported-files/International-Commerce-Centre_P1-1440x984.webp',
'kpf-b.jpg':'https://e1.nmcdn.io/assets/kpf2024/wp-content/uploads/imported-files/International-Commerce-Centre_P2L-1440x1996.webp',
'kpf-c.jpg':'https://e1.nmcdn.io/assets/kpf2024/wp-content/uploads/imported-files/International-Commerce-Centre_P2R-1440x1999.webp',
'local-architect.jpg':'https://www.wongouyang.com/inc/uploads/2019/11/Kowloon-Station-03-ICC.png',
'arup-01.jpg':'https://www.arup.com/globalassets/images/projects/i/international-commerce-center/icc_cover_zhou_ruogu_architecture_photography.webp',
'arup-02.jpg':'https://www.arup.com/globalassets/images/projects/i/international-commerce-center/icc_facade_night_marcel_lam_photography.jpg',
'arup-03.jpg':'https://www.arup.com/globalassets/images/projects/i/international-commerce-center/icc_west_kowloon_cultural_district_marcel_lam_photography.webp',
'ritz-drone.jpg':'https://www.uniqhotels.com/media/hotels/5e/1.%20hotel%20exterior%20%285%29.jpg'
})
def get(item):
 k,u=item
 try:
  if not (p/k).exists():
   with urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0'}),timeout=12) as r:b=r.read()
   im=Image.open(io.BytesIO(b)).convert('RGB');im.thumbnail((1820,1750));im.save(p/k,quality=93)
  return k
 except Exception as e:return None
with concurrent.futures.ThreadPoolExecutor(max_workers=10) as pool: actual=[f for f in pool.map(get,sorted(refs.items())) if f]
for name,files in [('photos',actual[:22]),('plans-and-photos',actual[22:])]:
 w,h,cols=270,202,4
 b=Image.new('RGB',(w*cols,h*((len(files)+cols-1)//cols)),'#20313f');d=ImageDraw.Draw(b)
 for i,n in enumerate(files):
  x=i%cols*w;y=i//cols*h;im=Image.open(p/n);im.thumbnail((w-8,h-23));b.paste(im,(x+(w-im.width)//2,y+18));d.text((x+7,y+1),n,fill='white')
 b.save(p/(name+'.jpg'),quality=90)
print(actual)
