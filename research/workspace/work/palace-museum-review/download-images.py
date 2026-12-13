from pathlib import Path
from PIL import Image,ImageDraw,ImageFont
import re,urllib.request,concurrent.futures,io
p=Path(__file__).resolve().parent
imgs={}
for url in re.findall(r'https://images\.adsttc\.com/[^"\s<>]+?/medium_jpg/[^"\s<>\'?]+\.jpg',(p/'archdaily.html').read_text()):
 n=url.rsplit('/',1)[1].lower()
 if n.startswith('not-ready'):
  ident=url.split('/media/images/')[1].split('/medium_jpg/')[0].replace('/','')
  n=n.replace('not-ready-hong-kong-palace-museum-rocco-design-architects-associates','photo-'+ident[4:12])
 imgs[n]=url.replace('/medium_jpg/','/large_jpg/')
imgs.update({
 'drone-east.jpg':'https://newsstatic.rthk.hk/images/mfile_1721143_1_L_20231002221212.jpg',
 'drone-north.jpg':'https://www.jjckb.cn/1310742461_16953413931291n.jpg',
 'drone-west.jpg':'https://hkcna.hk/picpath/photo/small/2025/09/30/202509309088a64b7039.jpeg',
 'installed-front.jpg':'https://www.news.cn/gangao/2022-07/03/1128800074_16568365467381n.jpg',
 'construction.jpg':'https://constructionmanagement.co.uk/wp-content/uploads/2022/06/HK-Palace-Museum-Top-Pic-CM.jpeg'
})
def get(item):
 name,url=item
 try:
  if not (p/name).exists():
   with urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'Mozilla/5.0'}),timeout=12) as r:data=r.read()
   im=Image.open(io.BytesIO(data)).convert('RGB');im.thumbnail((2050,1760));im.save(p/name,quality=94)
  return name
 except Exception as e:return None
with concurrent.futures.ThreadPoolExecutor(max_workers=10) as pool: found=[f for f in pool.map(get,sorted(imgs.items())) if f]
drawings=[f for f in found if not f.startswith(('photo','drone','construction','installed'))]
photos=[f for f in found if f not in drawings]
for name,files,w,h,cols in [('plans-atlas',drawings,480,342,3),('as-built-atlas',photos,326,235,4)]:
 board=Image.new('RGB',(cols*w,((len(files)+cols-1)//cols)*h),'#21313f');draw=ImageDraw.Draw(board)
 for i,n in enumerate(files):
  x=i%cols*w;y=i//cols*h
  im=Image.open(p/n);im.thumbnail((w-10,h-24))
  board.paste(im,(x+(w-im.width)//2,y+18));draw.text((x+8,y+2),n,fill='white')
 board.save(p/(name+'.jpg'),quality=89)
print('drawings',drawings,'photos',photos,flush=True)
