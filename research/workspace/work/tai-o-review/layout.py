"""Register the scene to the aerial and original open map data."""
from pathlib import Path
import json, math, re, zipfile
import numpy as np
from PIL import Image
from pyproj import Transformer

work=Path(__file__).parent
d=json.loads((work/'registered.json').read_text())
target=work.parent/'build-hong-kong'/'dist'/'tai-o-layout.js'
way=d['ways']
replacement={507689608,507690468,507690469,507691837,507689056,507689055,507687863}
# Local coordinates picked on the Lands Department orthophoto. x follows the creek.
north=[[-119,-7.5],[-99,-5.2],[-81,-8.4],[-65,-10.1],[-50,-12.7],[-38,-15.8],[-27,-15.7],
       [-21,-15.1],[-17,-14.9],[-12,-15.6],[-6,-16.5],[3,-18.0],[17,-20.9],[30,-23.8],
       [43,-28.4],[56,-33.2],[69,-38.8],[83,-46.0],[93,-51.8],[104,-55.4],[115,-61.8],[126,-68.0],[141,-82.3],
       [158,-102],[179,-122],[200,-146]]
south=[[-111,61.5],[-96,60],[-88,55.4],[-75,49.6],[-62,44.7],[-50,39.6],[-38,32.8],[-25,26.2],
       [-16,22.5],[-9,22.1],[-1,16.85],[8,14.4],[13,12.53],[22,12.1],[27,9.08],[38,6.09],
       [47,2.49],[53,-3.28],[54.78,-8.59],[60.14,-13.75],[64.7,-15.33],[71.16,-13.39],
       [81.3,-10.03],[88.4,-8.88],[100,-8.33],[113.5,-6.19],[128,-3.89],[144.5,-.30],[160,6.1],[178,11.8],[196,17.5]]
# East bank of the smaller opening across the foot of the quay.
islet=[[108,-27],[115,-27],[121,-32],[127,-36],[133,-30],[141,-27],[150,-25],[161,-22],[171,-13],
       [190,-3],[207,-1],[215,-46],[211,-83],[193,-95],[176,-84],[166,-67],[161,-63],[154,-57],
       [146,-58],[138,-52],[128,-45],[120,-40],[115,-34]]
# Survey-facing stilt structures and exposed pang tau, read from roofs and channel photographs.
# x, z, width, depth, rotation, deck elevation, levels, siding, roof, construction
stilt=[
 [-89,-4.9,5.5,7.8,.10,2.10,1,'mint','blue','lean'],
 [-84.0,1.55,5.65,9.2,.14,2.17,1,'gray','zinc','lean'],
 [-79.0,2.37,4.56,10.47,.14,2.32,1,'green','green','gable'],
 [-74.28,3.63,4.77,9.27,.10,2.24,1,'silver','light','gable'],
 [-69.32,4.01,5.05,9.77,.12,2.32,2,'paper','felt','flat'],
 [-63.66,3.77,5.56,11.24,.17,2.27,1,'silver','zinc','lean'],
 [-57.47,2.73,6.08,11.17,.11,2.29,1,'tide','gray','gable'],
 [-52.22,.99,4.52,9.1,.14,2.39,1,'white','white','lean'],
 [-47.36,-1.28,4.95,10.2,.05,2.27,2,'gray','light','flat'],
 [-41.92,-2.77,5.45,8.98,.26,2.30,1,'wood','gray','lean'],
 [-36.09,-3.81,5.72,10.70,.18,2.43,1,'mint','green','gable'],
 [-29.99,-5.21,5.34,10.04,.18,2.32,1,'silver','zinc','gable'],
 [-25.05,-6.42,4.40,9.18,.13,2.53,1,'white','light','lean'],
 [-21.20,-6.88,3.29,8.50,.18,2.50,1,'wood','gray','lean'],
 [-84.18,-13.88,7.17,6.02,.19,2.57,1,'paper','gray','gable'],
 [-74.20,-13.40,5.70,6.22,.04,2.53,1,'white','light','lean'],
 [-66.26,-13.45,6.40,6.16,-.12,2.59,2,'paper','white','flat'],
 [-57.35,-15.21,5.63,7.14,.17,2.73,1,'gray','blue','lean'],
 [-50.13,-14.78,5.78,6.13,.11,2.68,1,'paper','red','flat'],
 [-42.48,-16.47,6.62,7.54,.14,2.62,1,'silver','zinc','gable'],
 [-34.52,-19.05,8.48,7.50,.15,2.73,2,'paper','gray','lean'],
 [29.05,-29.92,6.36,8.75,.21,2.51,1,'white','white','lean'],
 [35.40,-31.32,6.40,9.81,.20,2.49,1,'silver','gray','lean'],
 [41.45,-29.70,6.05,11.0,.24,2.47,1,'gray','zinc','flat'],
 [48.1,-32.4,5.83,9.42,.24,2.44,1,'green','light','lean'],
 [55.52,-35.56,6.98,11.03,.32,2.47,1,'mint','white','flat'],
 [63.19,-39.21,6.89,10.44,.39,2.55,1,'tide','gray','gable'],
 [71.28,-40.48,5.40,11.62,.36,2.38,2,'white','white','flat'],
 [78.49,-43.71,6.43,10.18,.42,2.48,1,'gray','zinc','gable'],
 [86.19,-47.90,5.52,9.91,.42,2.55,1,'brown','light','lean'],
 [92.90,-50.88,5.5,12.00,.41,2.46,1,'silver','gray','gable'],
 [99.38,-55.03,6.09,9.42,.39,2.44,1,'green','white','lean'],
 [107.0,-57.67,6.8,10.8,.43,2.46,2,'paper','felt','flat'],
 [114.27,-61.12,5.6,8.49,.41,2.61,1,'white','red','lean'],
 [119.92,-64.19,5.40,8.77,.43,2.56,1,'tide','gray','gable'],
 [-65.72,34.28,5.78,9.91,2.71,2.47,1,'wood','gray','lean'],
 [-58.47,30.62,5.98,9.24,2.68,2.37,1,'silver','light','lean'],
 [-51.38,28.09,6.64,9.51,2.73,2.45,1,'white','light','gable'],
 [-43.76,25.30,6.83,8.27,2.70,2.51,2,'paper','felt','flat'],
 [-36.60,22.67,6.21,8.72,2.72,2.40,1,'silver','gray','lean'],
 [-29.22,19.60,6.72,8.16,2.77,2.40,1,'mint','blue','gable'],
 [-21.56,17.82,5.72,8.70,2.77,2.34,1,'gray','light','lean'],
 [36.51,4.78,6.55,11.80,2.98,2.59,2,'white','gray','flat'],
 [44.38,2.47,6.95,11.80,2.92,2.48,1,'gray','white','lean'],
 [50.87,.93,5.  ,7.60,3.03,2.57,1,'paper','light','lean'],
 [104.14,-15.10,5.89,8.8,2.84,2.52,1,'tide','gray','lean'],
 [112.80,-12.68,6.6,8.4,2.86,2.46,1,'silver','zinc','gable'],
 [120.30,-9.36,6.44,8.72,2.94,2.42,1,'gray','blue','lean'],
 [127.80,-8.87,6.49,8.60,2.90,2.38,1,'mint','light','flat'],
 [135.27,-7.55,6.0,8.28,3.16,2.40,1,'wood','red','gable'],
 [119.77,-35.54,6.84,8.83,-2.36,2.47,1,'gray','light','lean'],
 [127.90,-32.32,6.44,9.39,-2.30,2.51,1,'white','white','gable'],
 [134.69,-28.48,6.55,9.62,-2.31,2.43,1,'gray','zinc','lean'],
 [143.00,-25.10,6.19,10.81,-2.26,2.53,1,'green','light','gable'],
 [150.66,-22.88,6.57,9.97,-2.23,2.67,1,'white','gray','flat'],
 [158.64,-18.30,5.84,10.21,-2.16,2.49,1,'tide','red','lean']
]

def signed_area(pts):
    return sum(a[0]*b[1]-b[0]*a[1] for a,b in zip(pts,pts[1:]+pts[:1]))/2

def oriented(pts):
    p=np.array(pts);win=None
    for a,b in zip(p,np.roll(p,-1,axis=0)):
        v=b-a
        if np.linalg.norm(v)<.01:continue
        v/=np.linalg.norm(v)
        w=np.array([-v[1],v[0]])
        xp,zp=p@v,p@w
        xmin,xmax,zmin,zmax=min(xp),max(xp),min(zp),max(zp)
        xw,zw=xmax-xmin,zmax-zmin
        if win is None or xw*zw<win[0]:
            centre=v*(xmax+xmin)/2+w*(zmax+zmin)/2
            win=(xw*zw,*centre,xw,zw,-math.atan2(v[1],v[0]))
    return win[1:]

aerial=Image.open(work/'landsd-ortho.jpg').convert('RGB')
houses=[]
for id,(p,t) in way.items():
    if not t.get('building') or p[-1]!=p[0] or int(id) in replacement:continue
    p=p[:-1]
    if abs(signed_area(p))<7.9:continue
    x,z,w,s,a=oriented(p)
    if not (-111<x<198 and -113<z<108):continue
    # Exclude footprints intercepted by the surveyed stilt-house polygons.
    if any(math.hypot(x-p[0],z-p[1])<min(4.8,.46*min(w,s)+1.35) for p in stilt):
        continue
    if x<-24 and -23<z<14 or x>26 and -43<z<13 and any(math.hypot(x-p[0],z-p[1])<4 for p in stilt):
        continue
    if x>100 and z<-28 and any(math.hypot(x-p[0],z-p[1])<5 for p in stilt):
        continue
    # Align front normal to the access lane or the canal.
    if w>1.25*s and not id.startswith('5076896'):
        w,s=s,w
        a+=math.pi/2
    out=-1 if 0<z<28 else 1
    if math.cos(a)*out<0:a+=math.pi
    a=math.atan2(math.sin(a),math.cos(a))
    px=int((x+105)/.22)
    py=int((z+84)/.22)
    rgb=np.asarray(aerial.crop((px-2,py-2,px+3,py+3)),float).mean((0,1))
    if np.ptp(rgb)>28 and rgb[0]>rgb[2]*1.16:roof='red'
    elif rgb[2]>rgb[0]*1.11:roof='zinc'
    elif rgb.mean()>166:roof='white'
    elif rgb.mean()>121:roof='light'
    else:roof='felt'
    shell=['paper','sand','white','white','mint','gray','peach','pink'][int(id)%8]
    two=2 if abs(signed_area(p))>23 else 1
    n=int(t.get('building:levels',two))
    n=3 if (x>19 and z<-48 and int(id)%4==0) else n
    n=max(1,min(3,n))
    pitch='gable' if int(id)%7==0 and n<3 else 'flat'
    houses.append([int(id),round(x,2),round(z,2),round(w*.984,2),round(s*.984,2),round(a,4),2.70,n,shell,roof,pitch])

def put(label,obj,file):
    file.write(f'  {label}:'+json.dumps(obj,ensure_ascii=False,separators=(',',':'))+',\n')

# Lands Department five-metre DTM, reduced over the model bounds. The canal bed and retaining edges use the orthophoto.
p=Transformer.from_crs(4326,2326,always_xy=True)
lon,lat=d['origin']
theta=-math.radians(d['heading'])
sx=111319.491*math.cos(math.radians(lat));sz=110746.42
c,s=math.cos(theta),math.sin(theta)
def grid(x,z):
    return p.transform(lon+(c*x+s*z)/sx,lat-(-s*x+c*z)/sz)
e0,n0=grid(0,0)
with zipfile.ZipFile(work.parent/'tian-tan-buddha-review'/'dtm.zip') as z:
    r=z.open(z.namelist()[0])
    h={l[0].lower():float(l[1]) for l in [r.readline().split() for j in range(6)]}
    nx,ny,x0,y0,cs=map(h.get,[b'ncols',b'nrows',b'xllcorner',b'yllcorner',b'cellsize'])
    ci,ri=round((e0-x0)/cs-.5),round(ny-.5-(n0-y0)/cs)
    patch={}
    for j,line in enumerate(r):
        if j<ri-177:continue
        if j>ri+209:break
        patch[j]=np.asarray(line.split()[ci-149:ci+237],float)
    def sample(e,n):
        i=(e-x0)/cs-.5;j=ny-.5-(n-y0)/cs;k=math.floor(i);l=math.floor(j)
        a=i-k;b=j-l
        q=k-ci+149
        return (1-b)*((1-a)*patch[l][q]+a*patch[l][q+1])+b*((1-a)*patch[l+1][q]+a*patch[l+1][q+1])
    gx,gz,step,nx,nz=-138,-156,6,61,49
    elevation=[round(max(0,float(sample(*grid(gx+i*step,gz+j*step)))-.96),2) for j in range(nz) for i in range(nx)]
    bx,bz,bstep,bxN,bzN=-409,-711,17,81,78
    backdrop=[round(max(0,float(sample(*grid(bx+i*bstep,bz+j*bstep)))-.96),1) for j in range(bzN) for i in range(bxN)]
main_paths=[('wing_on',48126232),('wing_on_east',49887220),('kat_hing',244106714),('market',377823160),
            ('embankment',507687727),('south_embankment',507700587),('service',266224841),('kat_hing_back',104106465)]
roads={label:[p for p in way[str(osm)][0] if -143<p[0]<223 and -158<p[1]<130] for label,osm in main_paths}
with target.open('w') as w:
    w.write('// Site registration from OpenStreetMap and Lands Department orthophotography. Units are metres.\n')
    w.write('window.TAI_O_LAYOUT=Object.freeze({\n')
    for k,value in [('northBank',north),('southBank',south),('eastIsland',islet),('terrain',{'x':gx,'z':gz,'step':step,'columns':nx,'rows':nz,'y':elevation})]:
        put(k,value,w)
    put('hills',{'x':bx,'z':bz,'step':bstep,'columns':bxN,'rows':bzN,'y':backdrop},w)
    put('lanes',roads,w)
    w.write('  stilt:[\n')
    for record in stilt:w.write('    '+json.dumps(record,separators=(',',':'))+',\n')
    w.write('  ],\n  context:[\n')
    for record in houses:w.write('    '+json.dumps(record,separators=(',',':'))+',\n')
    w.write('  ]\n});\n')
print('Registered',len(houses),'street footprints and traced',len(stilt),'stilt houses. Bridge pin:',lon+(c*-11.24+s*3.72)/sx,lat-(-s*-11.24+c*3.72)/sz)
