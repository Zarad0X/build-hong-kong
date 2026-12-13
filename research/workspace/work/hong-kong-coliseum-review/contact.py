from pathlib import Path
from PIL import Image,ImageDraw,ImageOps
import sys,math
paths=[Path(p) for p in sys.argv[2:]]
out=Image.new('RGB',(1200,math.ceil(len(paths)/3)*258),'#dedbd6'); draw=ImageDraw.Draw(out)
for i,p in enumerate(paths):
  image=Image.open(p).convert('RGB'); image.thumbnail((394,235));x=(i%3)*400;y=(i//3)*258
  out.paste(image,(x+(400-image.width)//2,y)); draw.text((x+8,y+238),p.stem,fill='black')
out.save(sys.argv[1],quality=94)
