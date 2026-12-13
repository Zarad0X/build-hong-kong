from PIL import Image
from statistics import median
from math import *
im=Image.open('topo17-ortho.jpg').convert('RGB')
sx=.7;left=-1580;top=-1050
def is_road(r,g,b):return r>232 and 151<g<213 and 76<b<172 and (r-b)>82 and r>g+22
points=[]
for east in range(-750,764,10):
 i=round((east-left)*sx)
 expected=-east*.31+141
 ys=[]
 for south in range(round(expected-52),round(expected+52)):
  if is_road(*im.getpixel((i,round((south-top)*sx)))):ys.append(south)
 if len(ys)>20:points.append((east,median(ys)))
a=sum(x for x,z in points)/len(points); b=sum(z for x,z in points)/len(points)
h=sum((x-a)*(z-b) for x,z in points)/sum((x-a)**2 for x,z in points)
k=b-h*a
print(len(points),'real deck line: z=',h,'* x +',k,'bearing',degrees(atan(h)))
print(points[::16])
