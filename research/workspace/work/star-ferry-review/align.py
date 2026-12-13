from math import *
from PIL import Image, ImageDraw
from pathlib import Path
import json
from survey import sources

angle=36.95
c,s=cos(radians(angle)),sin(radians(angle))
def local(x,z):
    return [round(c*x+s*z,3),round(-s*x+c*z,3)]
def geo(x,z):
    return [c*x-s*z,s*x+c*z]
def p2l(x,z):
    return local(x/4.5-95,z/4.5-83)
bounds=(-167,-135,165,173)
X0,Z0,X1,Z1=bounds
sca=4.8
l,t,_,_=sources.extent
sx,sz=geo(X0,Z0)
for name in ('topo','ortho'):
    im=Image.open(name+'.jpg')
    q=im.transform((round((X1-X0)*sca),round((Z1-Z0)*sca)),Image.Transform.AFFINE,
       (c*4.5/sca,-s*4.5/sca,(sx-l)*4.5,s*4.5/sca,c*4.5/sca,(sz-t)*4.5),resample=Image.Resampling.BICUBIC)
    q.save('local-'+name+'.jpg',quality=96)
    d=ImageDraw.Draw(q)
    for x in range(-160,161,10):
        a=(x-X0)*sca
        d.line((a,0,a,q.height),fill='#82918d',width=1)
        for z in range(-130,171,40):
            d.text((a+2,(z-Z0)*sca+2),str(x),fill='#e6cca0',stroke_width=1,stroke_fill='black')
    for z in range(-130,171,10):
        b=(z-Z0)*sca
        d.line((0,b,q.width,b),fill='#82918d',width=1)
        for x in range(-160,161,40):
            d.text(((x-X0)*sca,b+3),str(z),fill='white',stroke_width=1,stroke_fill='black')
    q.crop((int((-85-X0)*sca),int((-85-Z0)*sca),int((119-X0)*sca),int((122-Z0)*sca))).save('local-'+name+'-pier.jpg',quality=96)
pts={
'westHead':(142,539),'westOuterTip':(108,540),'westInnerTip':(175,542),'westAtBase':(320,310),
'eastHead':(382,791),'eastAtBase':(549,571),'neckGapWest':(362,341),'neckGapEast':(518,529),
'westFront':(322,226),'eastFront':(688,560),
'westLandCanopyOuter':(380,199),'canopyEast':(659,520),'clock':(871,506),
}
print(json.dumps({name:p2l(*p) for name,p in pts.items()},indent=1))
