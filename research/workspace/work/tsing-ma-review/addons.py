from acquire import batch
images={
 'pier-water.jpg':'https://upload.wikimedia.org/wikipedia/commons/0/0a/Tsing_Ma_Bridge-2.JPG',
 'tower-water.jpg':'https://upload.wikimedia.org/wikipedia/commons/b/b1/Tsing_Ma_Bridge.JPG',
 'underdeck.jpg':'https://cdn3.am730.com.hk/s3fs-public/styles/article_image/public/news_image/1544134351_UR.jpg',
 'cross.png':'https://media.springernature.com/lw685/springer-static/image/art%3A10.1007%2Fs13349-025-00936-8/MediaObjects/13349_2025_936_Fig1_HTML.png',
 'tunnel.html':'https://www.checkerboardhill.com/2017/03/driving-through-tsing-ma-bridge-lantau-link-lower-deck/',
 'paper-deck.html':'https://academic.hep.com.cn/fsce/article/2011/2095-2430/1990'
}
batch(images.items())
from acquire import parse
from pathlib import Path
if Path('tunnel.html').exists():
 p=parse(Path('tunnel.html'));L=[]
 for s,d,c,a in p.images:
  for u in [d,s]:
   if 'uploads' in u and ('bridge' in u.lower() or 'tsing' in u.lower()):
    L.append(u);break
 batch([(f'tunnel-{i:02d}.jpg',u) for i,u in enumerate(dict.fromkeys(L))])
