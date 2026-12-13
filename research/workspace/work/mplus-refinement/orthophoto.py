from pathlib import Path
from PIL import Image,ImageDraw
import math,urllib.request,io,concurrent.futures
out=Path(__file__).parent
loc=(114.1591515,22.3008309)
center_x,center_y=loc
HEAD=math.radians(-4)
ZOOM=19
S=5
LOW_X,LOW_Z=-100,-100
W,H=200,205
f=2**ZOOM
x=(center_x+180)/360*f;y=(1-math.asinh(math.tan(math.radians(center_y)))/math.pi)*f/2
xx,yy=int(x)-2,int(y)-2

def land(ij):
 i,j=ij
 u=f'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{ZOOM}/{yy+j}/{xx+i}'
 try:
  res=urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0'}),timeout=10).read()
  return i,j,Image.open(io.BytesIO(res)),len(res)
 except Exception as e: print(e);return i,j,Image.new('RGB',(256,256)),0

sat=Image.new('RGB',(1280,1280))
with concurrent.futures.ThreadPoolExecutor(max_workers=12) as ex:
 for i,j,m,n in ex.map(land,[(i,j) for i in range(5) for j in range(5)]):sat.paste(m,(i*256,j*256))
X,Y=(x-xx)*256,(y-yy)*256
m=2**(ZOOM+8)/(40075017*math.cos(math.radians(center_y)))
c,b=math.cos(HEAD)*m/S,math.sin(HEAD)*m/S
sat=sat.transform((W*S,H*S),Image.Transform.AFFINE,(c,-b,X+c*LOW_X*S-b*LOW_Z*S,b,c,Y+b*LOW_X*S+c*LOW_Z*S),Image.Resampling.BICUBIC)
sat.save(out/'orthophoto.png')
grid=ImageDraw.Draw(sat)
for i in range(-90,100,10):
 x=(i-LOW_X)*S;grid.line((x,0,x,H*S),fill='#cad2ca');grid.text((x+2,6),str(i),fill='white',stroke_width=1,stroke_fill='black')
for j in range(-90,105,10):
 y=(j-LOW_Z)*S;grid.line((0,y,W*S,y),fill='#cad2ca');grid.text((3,y+2),str(j),fill='white',stroke_width=1,stroke_fill='black')
sat.save(out/'orthophoto-grid.png')
