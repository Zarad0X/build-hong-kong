import io, math, json, urllib.request as net, concurrent.futures
from pathlib import Path
from PIL import Image, ImageDraw
origin=(114.170100,22.295580)
width,height,scale=190,183,8
left,top=-86,-83
heading=0
# The square metre grid stays aligned to true east and south.
def mercator(lon,lat,zoom):
 a=2**zoom
 return ((lon+180)/360*a,(1-math.asinh(math.tan(math.radians(lat)))/math.pi)*a/2)

def download(args):
 f,url=args
 path=Path(f)
 if path.exists():return
 for opener in [net.build_opener(),net.build_opener(net.ProxyHandler({}))]:
  try:
   data=opener.open(net.Request(url,headers={'User-Agent':'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36'}),timeout=12).read()
   path.write_bytes(data)
   return
  except Exception as e:error=str(e)
 print('FAILED',f,error,flush=True)

items=[(f'film-{i}.jpg',f'https://fpf.ccidahk.gov.hk/common/images/location/01546/01546{i}.jpg') for i in 'abcdefghij']
items += [(f'{level}.png',f'https://www.1881heritage.com/images/floor/{level}.png') for level in ['f2_bg','f1_bg','f3_bg','g_bg','b_bg']]
items += [('architect.html','https://www.atdesign.hk/project/1881-heritage-tsim-sha-shui-kowloon-retail-conservation-monument/'),('landmark-plan.pdf','https://www.amo.gov.hk/filemanager/amo/common/form/DM51.pdf')]
for name,zoom,api in [('esri19',19,'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'),('landsd20',20,'https://mapapi.geodata.gov.hk/gs/api/v1.0.0/xyz/imagery/WGS84/{z}/{x}/{y}.png')]:
 fx,fy=mercator(*origin,zoom); px=2**(zoom+8)/(40075017*math.cos(math.radians(origin[1])))
 x0,x1=map(math.floor,(fx+left*px/256,fx+(left+width)*px/256))
 y0,y1=map(math.floor,(fy+top*px/256,fy+(top+height)*px/256))
 image=Image.new('RGB',((x1-x0+1)*256,(y1-y0+1)*256))
 tiles=[(x,y,f'{name}-{x}-{y}.tile') for x in range(x0,x1+1) for y in range(y0,y1+1)]
 batch=[(filename,api.format(z=zoom,x=x,y=y)) for x,y,filename in tiles]
 if name=='esri19':batch+=items
 with concurrent.futures.ThreadPoolExecutor(max_workers=16) as pool:list(pool.map(download,batch))
 count=0
 for x,y,filename in tiles:
  try: image.paste(Image.open(filename).convert('RGB'),((x-x0)*256,(y-y0)*256));count+=1
  except Exception as e: print(e)
 if count<4:continue
 t=px/scale
 ortho=image.transform((width*scale,height*scale),Image.Transform.AFFINE,(t,0,(fx-x0)*256+px*left,0,t,(fy-y0)*256+px*top),resample=Image.Resampling.BICUBIC)
 ortho.save(f'{name}-ortho.jpg',quality=95)
 d=ImageDraw.Draw(ortho)
 for x in range(-80,105,5):
  a=(x-left)*scale
  d.line((a,0,a,ortho.height),fill='#808080',width=1)
  for z in range(-80,101,20):d.text((a+2,(z-top)*scale+2),str(x),fill='white',stroke_width=1,stroke_fill='black')
 for z in range(-80,101,5):
  b=(z-top)*scale
  d.line((0,b,ortho.width,b),fill='#808080',width=1)
  for x in [-85,-61,-21,19,59,99]:d.text(((x-left)*scale,b+2),str(z),fill='#e6d191',stroke_width=1,stroke_fill='black')
 ortho.save(f'{name}-grid.jpg',quality=94)
