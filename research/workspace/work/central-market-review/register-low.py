from pathlib import Path
import urllib.request,concurrent.futures,math,io,xml.etree.ElementTree as ET,json
from PIL import Image,ImageDraw
r=ET.parse('market.osm').getroot()
n={x.get('id'):(float(x.get('lon')),float(x.get('lat'))) for x in r.findall('node')}
site={'lot':'988672084','jubilee':'89141419','victoria':'89141501','dvrc':'89141458','qrc':'261249914','midlevels':'723375022',
      'bankbridge_w':'1001937317','bankbridge_e':'1001937319','inside2a':'148461464','inside2b':'905357249','insidecat':'988672088',
      'sthEntrance':'988672080','sthApproach':'988672081','sthSteps':'988672082','rail_w':'308827004','rail_e':'249311744'}
sets={}
for w in r.findall('way'):
 t={x.get('k'):x.get('v') for x in w.findall('tag')}
 sets[w.get('id')]=([n[x.get('ref')] for x in w.findall('nd')],t)
points=sets[site['lot']][0]
a,b,c,d=[points[i] for i in [3,5,9,0]]
origin=tuple(sum(p[i] for p in [a,b,c,d])/4 for i in range(2))
# +x toward Des Voeux Road. +z toward Queen Victoria Street.
scaleZ=111319.491
scaleX=scaleZ*math.cos(math.radians(origin[1]))
heading=math.atan2((b[1]-a[1])*scaleZ,(b[0]-a[0])*scaleX)
c,s=math.cos(heading),math.sin(heading)
def local(u,v):
 x=(u-origin[0])*scaleX
 z=(origin[1]-v)*scaleZ
 return [round(c*x-s*z,3),round(s*x+c*z,3)]
def geo(x,z):
 return (origin[0]+(c*x+s*z)/scaleX,origin[1]-(-s*x+c*z)/scaleZ)
groups={k:[local(*p) for p in sets[i][0]] for k,i in site.items()}
for k,g in groups.items():
 print(k,g if len(g)<15 else [p for p in g if -90<p[0]<90 and -60<p[1]<60])
zoom=19;N=2**zoom
def mer(u,v):
    return ((u+180)/360*N,(1-math.asinh(math.tan(math.radians(v)))/math.pi)*N/2)
print('origin',origin,'heading',-math.degrees(heading))
ulx,ulz=-95,-68
width,height=187,135
out=10
z=zoom
fx,fy=mer(*origin)
px=2**(z+8)/(40075017*math.cos(math.radians(origin[1])))
corners=[mer(*geo(x,d)) for x in [ulx,ulx+width] for d in [ulz,ulz+height]]
minX,maxX=math.floor(min(a[0] for a in corners)),math.floor(max(a[0] for a in corners))
minY,maxY=math.floor(min(a[1] for a in corners)),math.floor(max(a[1] for a in corners))
for name,api in [
 ('landsd-low','https://mapapi.geodata.gov.hk/gs/api/v1.0.0/xyz/imagery/WGS84/{zoom}/{x}/{y}.png'),
 ('esri-low','https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{zoom}/{y}/{x}')]:
    def tile(xy):
        x,y=xy
        p=Path(f'{name}-{x}-{y}.data')
        try:
            if not p.exists():p.write_bytes(urllib.request.urlopen(api.format(zoom=zoom,x=x,y=y),timeout=10).read())
            return (x,y,Image.open(io.BytesIO(p.read_bytes())).convert('RGB'))
        except Exception as e:print(x,y,str(e))
    bundle=Image.new('RGB',((maxX-minX+1)*256,(maxY-minY+1)*256))
    with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool:
        got=list(pool.map(tile,[(x,y) for x in range(minX,maxX+1) for y in range(minY,maxY+1)]))
    if sum(a is None for a in got)>3:continue
    for q in got:
        if not q:continue
        x,y,p=q;bundle.paste(p,((x-minX)*256,(y-minY)*256))
    t=px/out
    canvas=bundle.transform((width*out,height*out),Image.Transform.AFFINE,
        (t*c,t*s,(fx-minX)*256+px*(c*ulx+s*ulz),-t*s,t*c,(fy-minY)*256+px*(-s*ulx+c*ulz)),
        Image.Resampling.BICUBIC)
    canvas.save(f'{name}-ortho.jpg',quality=94)
    im=canvas.copy()
    draw=ImageDraw.Draw(im)
    for k in range(-90,91,10):
        q=(k-ulx)*out
        draw.line((q,0,q,im.height),fill='#bdbba7',width=1)
        draw.text((q+3,8),str(k),fill='white',stroke_width=1,stroke_fill='black')
    for k in range(-60,61,10):
        q=(k-ulz)*out
        draw.line((0,q,im.width,q),fill='#bdbba7',width=1)
        draw.text((15,q+3),str(k),fill='white',stroke_width=1,stroke_fill='black')
    for k,color in [('lot','#efaa76'),('bankbridge_w','#d683a8'),('bankbridge_e','#d683a8'),('midlevels','#e49ed1'),('rail_w','#97b9c2'),('rail_e','#97b9c2')]:
        draw.line([((x-ulx)*out,(z-ulz)*out) for x,z in groups[k]],fill=color,width=3)
    im.save(f'{name}-grid.jpg',quality=92)
Path('registration.json').write_text(json.dumps({'origin':origin,'heading':-math.degrees(heading),'paths':groups},indent=2))
