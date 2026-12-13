from PIL import Image,ImageOps,ImageDraw
from pathlib import Path
import sys
files=list(dict.fromkeys(f for pattern in sys.argv[2:] for f in sorted(Path('.').glob(pattern))))
width,height,cols=216,157,7
for sheet in range((len(files)+48)//49):
 chosen=files[sheet*49:(sheet+1)*49]
 out=Image.new('RGB',(width*cols,(height+16)*((len(chosen)+cols-1)//cols)),'#142129')
 d=ImageDraw.Draw(out)
 for i,f in enumerate(chosen):
  try:im=ImageOps.contain(Image.open(f).convert('RGB'),(width-8,height-4))
  except Exception:continue
  x=i%cols*width;y=i//cols*(height+16);out.paste(im,(x+(width-im.width)//2,y+(height-im.height)//2))
  d.text((x+7,y+height-1),str(f).replace('1984.06-',''),fill='#ffffff')
 out.save(sys.argv[1]+'-'+str(sheet+1)+'.jpg',quality=92)
