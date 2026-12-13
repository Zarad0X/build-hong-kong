from PIL import Image, ImageOps, ImageDraw
from pathlib import Path
import sys
files=[f for pattern in sys.argv[1:] for f in sorted(Path('.').glob(pattern))]
width,height=480,310
out=Image.new('RGB',(width*3,(height+25)*((len(files)+2)//3)),'#14212a')
d=ImageDraw.Draw(out)
for i,f in enumerate(files):
 im=ImageOps.contain(Image.open(f).convert('RGB'),(width-10,height-5));x=i%3*width;y=i//3*(height+25)
 out.paste(im,(x+(width-im.width)//2,y+(height-im.height)//2));d.text((x+10,y+height+2),str(f),fill='white')
out.save('contact.jpg',quality=92)
