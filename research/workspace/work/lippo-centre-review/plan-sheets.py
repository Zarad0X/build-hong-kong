from pathlib import Path
from PIL import Image,ImageOps,ImageDraw,ImageEnhance
files=sorted(Path('.').glob('large-1984.06-01.02.*'))[9:35]
for k in range((len(files)+7)//8):
 page=files[8*k:8*(k+1)]
 out=Image.new('RGB',(1440,364*((len(page)+3)//4)),'#e3eae6'); d=ImageDraw.Draw(out)
 for i,f in enumerate(page):
  im=Image.open(f).convert('L');w,h=im.size
  # The floor plan main drawings stay in the left 69% of the scanned sheet.
  im=im.crop((int(w*.095),int(h*.084),int(w*.695),int(h*.841)))
  im=ImageEnhance.Contrast(im).enhance(2.15); im=ImageOps.contain(im,(349,333))
  x=(i%4)*360;y=(i//4)*364
  out.paste(im,(x,y));d.text((x+10,y+338),f.stem[-4:], fill='#242b2e')
 out.save('plan-outline-'+str(k+1)+'.jpg',quality=94)
