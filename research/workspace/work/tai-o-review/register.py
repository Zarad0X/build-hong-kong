from PIL import Image,ImageDraw,ImageFont
import urllib.request as net, concurrent.futures, ssl, math, io, xml.etree.ElementTree as ET, json
from pathlib import Path
import numpy as np

root=ET.parse("osm.osm").getroot()
nodes={int(p.attrib['id']):[float(p.attrib['lon']),float(p.attrib['lat'])] for p in root.findall('node')}
ways={int(p.attrib['id']):([nodes[int(q.attrib['ref'])] for q in p.findall('nd')],{t.attrib['k']:t.attrib['v'] for t in p.findall('tag')}) for p in root.findall('way')}
crossing=ways[507688251][0]
originLon,originLat=[(m+n)/2 for m,n in zip(crossing[0],crossing[-1])]
sx=111319.491*math.cos(math.radians(originLat))
sz=110746.42
a=math.atan2((crossing[-1][0]-crossing[0][0])*sx,(crossing[0][1]-crossing[-1][1])*sz)
s,c=math.sin(a),math.cos(a)

def local(lon,lat):
    x,z=(lon-originLon)*sx,(originLat-lat)*sz
    return (c*x-s*z,s*x+c*z)

def earth(x,z):
    return (originLon+(c*x+s*z)/sx,originLat-(-s*x+c*z)/sz)

scene={}
for id,(pts,tags) in ways.items():
    pp=[local(*p) for p in pts]
    if not pp or not any(-156<x<230 and -160<z<135 for x,z in pp):
        continue
    if tags.get('building') or tags.get('highway') or tags.get('waterway') or tags.get('natural') in ['coastline','water']:
        scene[id]=([[round(v,3) for v in p] for p in pp],tags)
print(originLon,originLat,'heading',-math.degrees(a),'crossing',scene[507688251][0])
for k,v in scene.items():
    if v[1].get('natural')=='water' or v[1].get('waterway') or k in (377823160,244106714,48126232,507688251):
        print(k,len(v[0]),v[1],v[0][:12])

Path("registered.json").write_text(json.dumps({'origin':[originLon,originLat],'heading':-math.degrees(a),'ways':scene},ensure_ascii=False))
def merc(lo,la):
    return ((lo+180)/360,(1-math.asinh(math.tan(math.radians(la)))/math.pi)/2)

wgs=(originLon,originLat)
F='/System/Library/Fonts/Supplemental/Arial.ttf'
def stitched(provider,zo,spot=(32,-4),tileRangeX=(-3,4),tileRangeY=(-2,3)):
    zoom=1<<zo
    l0,q0=merc(*earth(*spot))
    m,m1=int(l0*zoom),int(q0*zoom)
    tx,ty=tileRangeX,tileRangeY
    tiles=[(x,y) for x in range(m+tx[0],m+tx[1]) for y in range(m1+ty[0],m1+ty[1])]
    canvas=Image.new('RGB',((tx[1]-tx[0])*256,(ty[1]-ty[0])*256),'#48443c')
    def download(t):
        i,j=t
        path=Path(f'{provider}-{zo}-{i}-{j}.img')
        uri=f'https://mapapi.hkmapservice.gov.hk/gs/api/v1.0.0/xyz/imagery/WGS84/{zo}/{i}/{j}.png' if provider=='landsd' else f'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{zo}/{j}/{i}'
        try:
            if not path.exists():
                if provider=='landsd':
                    direct=net.build_opener(net.ProxyHandler({}),net.HTTPSHandler(context=ssl._create_unverified_context()))
                    with direct.open(net.Request(uri,headers={'User-Agent':'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)'}),timeout=14) as res:
                        path.write_bytes(res.read())
                else:
                    with net.urlopen(uri,timeout=13) as res: path.write_bytes(res.read())
            pic=Image.open(path).convert('RGB')
            if pic.size!=(256,256):pic=pic.resize((256,256))
            return i,j,pic
        except Exception as exc:
            print(t,str(exc))
            return i,j,None
    with concurrent.futures.ThreadPoolExecutor(max_workers=3) as pool:
        for i,j,img in pool.map(download,tiles):
            if img:canvas.paste(img,((i-m-tx[0])*256,(j-m1-ty[0])*256))
    def pixels(x,z):
        lo,la=merc(*earth(x,z))
        return (lo*zoom-m-tx[0])*256,(la*zoom-m1-ty[0])*256
    def metric(rect,stepsize):
        x,z,w,l=rect
        corners=[pixels(x,z),pixels(x+w,z),pixels(x,z+l)]
        dx=[(corners[1][i]-corners[0][i])*stepsize/w for i in [0,1]]
        dy=[(corners[2][i]-corners[0][i])*stepsize/l for i in [0,1]]
        out=canvas.transform((round(w/stepsize),round(l/stepsize)),Image.Transform.AFFINE,(*[dx[0],dy[0],corners[0][0]],*[dx[1],dy[1],corners[0][1]]),Image.Resampling.BICUBIC)
        return out
    layout=(-105,-84,280,181)
    step=.22
    metric(layout,step).save(provider+'-ortho.jpg',quality=95)
    draw=ImageDraw.Draw(canvas)
    for id,(line,tags) in scene.items():
        c='#fbdb24' if id==507688251 else '#ffd5f3' if tags.get('building') else '#60e4d9' if tags.get('highway') else '#678aed'
        draw.line([pixels(*p) for p in line],fill=c,width=1 if id!=507688251 else 4)
    pic=metric(layout,step)
    d=ImageDraw.Draw(pic)
    font=ImageFont.truetype(F,14)
    x,z,w,l=layout
    for k in range(-100,171,10):
        xpos=(k-x)/step
        d.line((xpos,21,xpos,pic.height),fill=(110,120,104),width=1)
        d.text((xpos+3,3),str(k),font=font,fill='white',stroke_width=1,stroke_fill='black')
    for k in range(-80,96,10):
        ypos=(k-z)/step
        d.line((0,ypos,pic.width,ypos),fill=(110,120,104),width=1)
        d.text((5,ypos+1),str(k),font=font,fill='white',stroke_width=1,stroke_fill='black')
    pic.save(provider+'-overlay.jpg',quality=93)

if __name__=='__main__':
    stitched('landsd',20,spot=(32,-8),tileRangeX=(-4,5),tileRangeY=(-3,4))
