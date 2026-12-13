from urllib.request import Request,urlopen
from urllib.parse import quote,unquote
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
from PIL import Image,ImageDraw
from html.parser import HTMLParser
import re
class Images(HTMLParser):
 def handle_starttag(self,t,a):
  a=dict(a)
  if t=='img' and 'wikimedia' in a.get('src',''):
   src=a['src']
   if '/thumb/' not in src:return
   if src.startswith('//'):src='https:'+src
   name=unquote(src.split('/')[-2])
   if any(q in name for q in ('HKU','Loke_Yew','Main_Building','main_building','mainbuilding','Px3','PFL')):
    if name not in assets:assets[name]=re.sub(r'/[^/]+$', '',src).replace('/thumb/','/')
categories=['Exterior_of_Main_Building_of_HKU','Interiors_of_Loke_Yew_Hall,_HKU','Main_Building_of_the_University_of_Hong_Kong','Clock_tower_of_Main_Building_of_HKU']
assets={}
def get(url):
 with urlopen(Request(url,headers={'User-Agent':'BuildHK architecture reference review (local; Wikimedia Commons imagery)'}),timeout=10) as response:return response.read()
for cat in categories:
 try:
  p=Path('wiki-'+cat+'.html')
  if not p.exists():p.write_bytes(get('https://commons.wikimedia.org/wiki/Category:'+quote(cat)))
  Images().feed(p.read_text())
 except Exception as e:print(cat,e)
def download(item):
 i,(name,url)=item
 f=Path(f'photo-{i:02d}.jpg')
 if not f.exists():
  try:f.write_bytes(get(url))
  except Exception as e:print(i,e,flush=True)
with ThreadPoolExecutor(12) as ex:list(ex.map(download,enumerate(assets.items())))
for start in range(0,len(assets),12):
 o=Image.new('RGB',(1125,251*4),'#222')
 for j,name in enumerate(list(assets)[start:start+12]):
  f=Path(f'photo-{start+j:02d}.jpg')
  try:a=Image.open(f).convert('RGB')
  except:continue
  a.thumbnail((372,225));x,y=j%3*375,j//3*251
  o.paste(a,(x+(375-a.width)//2,y))
  ImageDraw.Draw(o).text((x+7,y+228),f.stem+' '+name.encode('ascii','ignore').decode()[:34],fill='white')
 o.save(f'wiki-index-{start}.jpg',quality=93)
Path('commons-sources.txt').write_text('\n'.join(f'{i} {k} {v}' for i,(k,v) in enumerate(assets.items())))
