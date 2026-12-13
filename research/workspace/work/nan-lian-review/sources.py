from pathlib import Path
from PIL import Image, ImageDraw
import math
import urllib.request as net
from concurrent.futures import ThreadPoolExecutor

origin=(114.20435,22.33942)
extent=(-240,-210,240,150)
agent={'User-Agent':'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36'}

def download(args):
    f,url=args
    path=Path(f)
    if path.is_file() and path.stat().st_size>100:
        return
    for opener in [net.build_opener(),net.build_opener(net.ProxyHandler({}))]:
        try:
            data=opener.open(net.Request(url,headers=agent),timeout=18).read()
            if f.endswith('.pdf') and not data.startswith(b'%PDF'):
                raise ValueError('bad PDF')
            if f.endswith('.tile') and not data.startswith((b'\xff\xd8',b'\x89PNG')):
                raise ValueError('bad tile')
            path.write_bytes(data)
            return
        except Exception as e:
            error=str(e)
    print('FAILED',f,error,flush=True)

def mosaic(label,zoom,api,scale):
    a=2**zoom
    lon,lat=origin
    fx=(lon+180)/360*a
    fy=(1-math.asinh(math.tan(math.radians(lat)))/math.pi)*a/2
    px=2**(zoom+8)/(40075017*math.cos(math.radians(lat)))
    l,t,r,b=extent
    x0,x1=map(math.floor,(fx+l*px/256,fx+r*px/256))
    y0,y1=map(math.floor,(fy+t*px/256,fy+b*px/256))
    image=Image.new('RGB',((x1-x0+1)*256,(y1-y0+1)*256))
    tiles=[(x,y,f'{label}-{zoom}-{x}-{y}.tile') for x in range(x0,x1+1) for y in range(y0,y1+1)]
    with ThreadPoolExecutor(max_workers=14) as pool:
        list(pool.map(download,[(f,api.format(z=zoom,x=x,y=y)) for x,y,f in tiles]))
    for x,y,f in tiles:
        if Path(f).is_file():
            image.paste(Image.open(f).convert('RGB'),((x-x0)*256,(y-y0)*256))
    out=image.transform((round((r-l)*scale), round((b-t)*scale)), Image.Transform.AFFINE,
      (px/scale,0,(fx-x0)*256+px*l,0,px/scale,(fy-y0)*256+px*t),resample=Image.Resampling.BICUBIC)
    out.save(f'{label}.jpg',quality=96)
    d=ImageDraw.Draw(out)
    for x in range(-240,241,10):
        a=(x-l)*scale
        d.line((a,0,a,out.height),fill='#81918d',width=1)
        if x%20==0:
            for z in range(-200,151,40):d.text((a+2,(z-t)*scale+2),str(x),fill='#f3d69b',stroke_width=1,stroke_fill='black')
    for z in range(-210,151,10):
        b=(z-t)*scale
        d.line((0,b,out.width,b),fill='#81918d',width=1)
        if z%20==0:
            for x in range(-230,231,40):d.text(((x-l)*scale,b+1),str(z),fill='white',stroke_width=1,stroke_fill='black')
    out.save(f'{label}-grid.jpg',quality=94)
    print(label,zoom,'origin',origin,'extent',extent,'pixels per metre',px,flush=True)

if __name__=='__main__':
    jobs=[('tree-map.pdf','https://www.greening.gov.hk/filemanager/greening/en/content_94/Kln4_20150202_d.pdf'),
      ('builder.html','https://www.hiphing.com.hk/en/projects/details.php?id=6'),
      ('tree-agency.html','https://www.lcsd.gov.hk/en/parks/nlg/index.html'),
      ('garden.html','https://www.nanliangarden.org/concept'),
      ('pavilion-reference.html','https://commons.wikimedia.org/wiki/File:Pavilion_of_Absolute_Perfection,_Nan_Lian_Garden.jpg'),
      ('bridges-reference.html','https://commons.wikimedia.org/wiki/Category:Zi_Bridge_and_Wu_Bridge'),
      ('watermill-reference.html','https://commons.wikimedia.org/wiki/Category:The_Mill,_Nan_Lian_Garden'),
      ('bridge-to-nunnery-reference.html','https://commons.wikimedia.org/wiki/Category:Link_Bridge,_Nan_Lian_Garden')]
    with ThreadPoolExecutor(max_workers=12) as pool:
        docs=list(pool.map(download,jobs))
    mosaic('topo',20,'https://mapapi.hkmapservice.gov.hk/gs/api/v1.0.0/xyz/basemap/WGS84/{z}/{x}/{y}.png',3.5)
    mosaic('ortho',20,'https://mapapi.geodata.gov.hk/gs/api/v1.0.0/xyz/imagery/WGS84/{z}/{x}/{y}.png',3.5)
