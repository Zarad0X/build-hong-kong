import re, html, concurrent.futures, pathlib, urllib.request, urllib.parse
from PIL import Image, ImageOps, ImageDraw
root = pathlib.Path(__file__).parent
headers={'User-Agent':'ArchitecturalReferenceReview/1.0 (+desktop research; Python urllib)'}
def read(url):
    return urllib.request.urlopen(urllib.request.Request(url, headers=headers), timeout=16).read()
category=read('https://commons.wikimedia.org/wiki/Category:Broadway_Cinematheque').decode()
def photo_url(s):
    return html.unescape(s).replace('thumb.wikimedia.org','upload.wikimedia.org').replace('/thumb/', '/').rsplit('/',1)[0]
from_pages={}
for suffix in ['Broadway_Cinematheque_2020.jpg','January_2026_N13P_01.jpg','January_2026_N13P_02.jpg','January_2026_N13P_11.jpg','January_2026_N13P_12.jpg','glass_door_January_2026_N13P.jpg','main_lobby_January_2026_N13P_09.jpg','name_sign_January_2026_N13P_07.jpg','night_March_2023_Px3_03.jpg','Kubrick_bookshop_library_cafe_facade.jpg','cafe_shop_night_March_2023_Px3.jpg','Broadway_Cinematheque_entrance.jpg','August_2021_SS2.jpg']:
    sources=re.findall(r'<img\b[^>]*\bsrc="([^"]+)"',category)
    match=next((u for u in sources if suffix in u and 'wikimedia.org' in u and '/thumb/' in u and not ('McDonald' in u or 'bcinephile' in u)),None)
    if not match: print('missing',suffix);continue
    from_pages[suffix]=re.sub(r'/[0-9]+px-[^?]+', lambda m: '/960px-'+m[0].split('px-',1)[1], html.unescape(match)).split('?')[0]
from_pages['HKTB.jpg']='https://www.discoverhongkong.com/content/dam/dhk-cloud/main/arts/walking-tour-through-west-kowloon-artistic-neighbourhoods/broadway-cinematheque-960x720.jpg'
from_pages['HKTB-2.jpg']='https://www.discoverhongkong.com/content/dam/dhk/e-solution/images/itineraries/west-kowloon/route-4/stop5/Broadway_Cinematheque_2.jpg'
from_pages['Tube.jpg']='https://assets.tube.hk/images/venues/4/broadway_cinematheque.jpg'
edge=read('https://www.edgedesign.com.hk/1995-broadway-cinematheque-1').decode()
edge_urls=list(dict.fromkeys(html.unescape(x).split('?')[0] for x in re.findall(r'data-image="(https://images[^"]+)"',edge)))
for k,u in enumerate(edge_urls):from_pages[f'Edge-{k}.jpg']=u+'?format=750w'
def download(pair):
    name,url=pair
    p=root/name
    try:
        if not p.exists():p.write_bytes(read(url))
        with Image.open(p) as im: print(name, im.size)
        return p
    except Exception as e:
        print(name,str(e))
        return None
with concurrent.futures.ThreadPoolExecutor(3) as ex:
    files=[p for p in ex.map(download,from_pages.items()) if p]
(root/'reference-urls.txt').write_text('\n'.join(f'{k} {v}' for k,v in from_pages.items()))
canvas=Image.new('RGB',(1200,310*((len(files)+2)//3)),'#e5e4e0')
d=ImageDraw.Draw(canvas)
for i,f in enumerate(files):
    im=ImageOps.contain(Image.open(f).convert('RGB'),(396,282))
    x=(i%3)*400
    y=(i//3)*310
    canvas.paste(im,(x+(400-im.width)//2,y+2))
    d.text((x+4,y+286),f.name,fill='#202020')
canvas.save(root/'references.png')
