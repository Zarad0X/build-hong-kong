from pathlib import Path
from PIL import Image, ImageDraw
from pyproj import Transformer
from math import *
from statistics import median
from zipfile import ZipFile
import re,base64,json,struct,itertools

seed=(114.072120,22.351830)
scale_lon=111195.08*cos(radians(seed[1]));scale_lat=111195.08
C=[]
for name,edge in [('mw',(-610,115)),('ty',(650,-305))]:
 im=Image.open(f'topo19-{name}-ortho.jpg').convert('RGB')
 # The mapped foundations are blue-grey polygons split either side of the highway.
 sample_box=(360,373,468,534) if name=='mw' else (522,435,628,599)
 if name=='ty':
  zones=[(535,441,599,484),(565,550,627,591)]
 else:
  zones=[(370,381,437,426),(399,487,469,532)]
 legs=[]
 for a,b,c,d in zones:
  section=[]
  for y in range(b,d):
   for x in range(a,c):
    r,g,B=im.getpixel((x,y))
    if 144<r<224 and B>r+10 and 150<g<227 and g<=B-7:
     section.append((x,y))
  if not section:raise ValueError(name)
  x,y=[sum(v[i] for v in section)/len(section) for i in range(2)]
  legs.append((edge[0]+x/2.8,edge[1]+y/2.8))
 C.append(tuple(sum(t[i] for t in legs)/2 for i in range(2)))
 print(name,'surveyed foundation centroids',legs,'centre',C[-1])
sz=C[1][1]-C[0][1];sx=C[1][0]-C[0][0];heading=degrees(atan2(sz,sx))
origin=(seed[0]+(C[0][0]+C[1][0])/(2*scale_lon),seed[1]-(C[0][1]+C[1][1])/(2*scale_lat))
print('origin:',origin,'heading:',heading,'surveyed main span length:',hypot(sx,sz))
assert abs(hypot(sx,sz)-1377)<7
c,s=cos(radians(heading)),sin(radians(heading))
def local(x,z):
 X=(x-(C[0][0]+C[1][0])*.5); Z=(z-(C[0][1]+C[1][1])*.5)
 return (c*X+s*Z,-s*X+c*Z)
def world(x,z):
 lon=origin[0]+(c*x-s*z)/scale_lon;lat=origin[1]-(s*x+c*z)/scale_lat
 return lon,lat
def relative_to_input(x,z):
 lon,lat=world(x,z);return (lon-seed[0])*scale_lon,(seed[1]-lat)*scale_lat
project=Transformer.from_crs(4326,2326,always_xy=True).transform

extent=(-1840,1580,-890,970)
step=10
x0,X,z0,Z=extent
xs=list(range(x0,X+1,step));zs=list(range(z0,Z+1,step))
East=[];North=[]
for z in zs:
 for x in xs:
  e,n=project(*world(x,z));East.append(e);North.append(n)
with ZipFile('../tian-tan-buddha-review/dtm.zip') as zipfile,zipfile.open('Whole_HK_DTM_5m.asc') as p:
 a={l.split()[0].decode():float(l.split()[1]) for l in itertools.islice(p,6)}
 cols=int(a['ncols']);rows=int(a['nrows']);cs=a['cellsize'];xx=a['xllcorner']+.5*cs
 top=a['yllcorner']+(rows-.5)*cs
 Xs=[(e-xx)/cs for e in East];Zs=[(top-n)/cs for n in North]
 cut=(floor(min(Xs))-5,ceil(max(Xs))+5,floor(min(Zs))-5,ceil(max(Zs))+5)
 E0,E1,N0,N1=cut
 crop=[]
 for i,l in enumerate(p):
  if i<N0:continue
  if i>N1:break
  crop.append([float(v) for v in l.split()[E0:E1+1]])
def yRaw(x,z):
 e,n=project(*world(x,z));X=(e-xx)/cs-E0;Z=(top-n)/cs-N0
 i,j=floor(X),floor(Z);a=X-i;b=Z-j
 if not (0<=j<len(crop)-1 and 0<=i<len(crop[j])-1):return 0
 u,v=crop[j][i:i+2];U,V=crop[j+1][i:i+2]
 return ((1-a)*u+a*v)*(1-b)+((1-a)*U+a*V)*b
print('road center elevations',[(x,round(max(yRaw(x,q) for q in [-14,-6,0,6,14]),1)) for x in range(-1160,981,100)])
print('tower edges:',[[round(yRaw(x,z),1) for z in [-40,-24,-20,0,20,24,40]] for x in [-700,-689,-680,680,689,700]])
# Check the coastal boundary in the source map, since the 5 m raster includes elevated roads.
topo=Image.open('topo17-ortho.jpg').convert('RGB');sat=Image.open('landsd17-ortho.jpg').convert('RGB')
def image_at(im,x,z):
 e,d=relative_to_input(x,z)
 i=round(.7*(e+1580));j=round(.7*(d+1050))
 if 0<=i<im.width and 0<=j<im.height:return im.getpixel((i,j))
 return None
def is_water(x,z):
 a=image_at(topo,x,z)
 return a is not None and a[0]<210 and a[2]-a[0]>37 and a[1]>200
line_sea=[]
coast_color=[]
for z in zs:
 for x in xs:
  y=yRaw(x,z)
  if (abs(z)<25 and -1045<x<630 and abs(x+688.5)>76) or is_water(x,z):
   y=0
  y=max(0,y-1.4)
  if y>45 and -771<x<-605 and abs(z)<106:y=3.7
  elif y>52 and (x< -995 or x>674) and abs(z)<24:
   near=[yRaw(x,d)-1.4 for d in [-45,45,-54,54] if not is_water(x,d)]
   if near:y=min(y,median(near)+4)
  pixel=image_at(sat,x,z)
  if pixel is None:color=2 if y>25 else 1
  else:
   R,G,B=pixel;light=(R+G+B)/3
   forest=y>2 and (G>R*.91 and G>B+1.0 and light<129)
   built=(light>120 and R>B*.96 and (G>B*.98 or R>157))
   color=2 if forest else 3 if built else 1 if y>2.2 else 0
  # Road pixels across open water stay water even when the ortho image records the deck.
  if y<=.20:color=0
  line_sea.append(round(y*10));coast_color.append(color)
print('grid vertices',len(line_sea),'land count',sum(v>0 for v in line_sea),'max',max(line_sea)/10)
def encode(values,kind):
 return base64.b64encode(struct.pack(f'<{len(values)}{kind}',*values)).decode()
data={'origin':[round(x,9) for x in origin],'heading':round(heading,5),'raster':{'x':x0,'z':z0,'step':step,'width':len(xs),'rows':len(zs)},'referenceDatum':'sea surface set to +1.4 m HKPD','rawTowers':C,'towerSpan':1377}
def linebreaks(a):
 return '\n    '+' +\n    '.join(json.dumps(a[i:i+120]) for i in range(0,len(a),120))
raster=data['raster']
sdata='// LandsD 5 m Digital Terrain Model, decimetres above the displayed sea surface.\nwindow.TSING_MA_TERRAIN=Object.freeze({\n'
sdata+=f'  x:{x0}, z:{z0}, step:{step}, width:{len(xs)}, rows:{len(zs)},\n'
sdata+='  heights:'+linebreaks(encode(line_sea,'h'))+',\n'
# Pack four two-bit ground surface estimates per byte.
packed=[sum((coast_color[i+j] if i+j<len(coast_color) else 0)<<(j*2) for j in range(4)) for i in range(0,len(coast_color),4)]
sdata+='  landCover:'+linebreaks(encode(packed,'B'))+'\n});\n'
Path('../build-hong-kong/dist/tsing-ma-terrain.js').write_text(sdata)
Path('register.json').write_text(json.dumps(data,ensure_ascii=False,indent=2))
for name,im in [('topo',topo),('ortho',sat)]:
 x0,X,z0,Z=-1460,1420,-620,620
 k=.69
 off=relative_to_input(x0,z0)
 aligned=im.transform((round((X-x0)*k),round((Z-z0)*k)),Image.Transform.AFFINE,(c*.7/k,-s*.7/k,(off[0]+1580)*.7,s*.7/k,c*.7/k,(off[1]+1050)*.7),resample=Image.Resampling.BICUBIC)
 d=ImageDraw.Draw(aligned)
 for x in range(-1400,1401,100):
  a=(x-x0)*k;d.line((a,0,a,aligned.height),fill='#98a69d',width=1)
  for z in [-500,-100,300,600]:d.text((a+2,(z-z0)*k+5),str(x),fill='white',stroke_width=1,stroke_fill='#202527')
 for z in range(-600,621,100):
  b=(z-z0)*k;d.line((0,b,aligned.width,b),fill='#98a69d',width=1)
  for x in [-1400,-900,-300,350,950]:d.text(((x-x0)*k+3,b+3),str(z),fill='#ffdc90',stroke_width=1,stroke_fill='#263135')
 aligned.save(f'local-{name}.jpg',quality=94)
