from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

small=ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial.ttf',19)
heading=ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial Bold.ttf',33)
col=ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial Bold.ttf',22)
rows=[
 ('Green Gate lobby','ext-detail-5.jpg','green'),
 ('Blue Gate stairs and refreshment kiosk','gohk-8.jpg','blue'),
 ('Yellow Gate and arena identification','yellow-gate-close.jpg','yellow'),
 ('Numbered URBTIX window and queue rails','ticket-office-official.jpg','kiosk'),
 ('Piazza lattice seats and shade rings','gohk-7.jpg','lattice'),
 ('Roof seams, service hatches, and perimeter','satellite19.jpg','roofDetail'),
]
width=1680
unit=536
row_height=382
page=Image.new('RGB',(width,151+row_height*len(rows)+302),'#e9e6df')
draw=ImageDraw.Draw(page)
draw.text((24,23),'Hong Kong Coliseum | exterior detail review',fill='#202c2b',font=heading)
draw.text((24,69),'The two model versions use matching camera positions, exposure, and viewport. Reference photographs show separate vantage points.',fill='#485552',font=small)
for index,label in enumerate(['Reference','Original model','Revised model']):
  draw.text((24+(unit+12)*index,108),label,fill='#324640',font=col)

def paste(name,x,y,w,h):
  image=Image.open(name).convert('RGB')
  image.thumbnail((w,h),Image.Resampling.LANCZOS)
  page.paste(image,(x+(w-image.width)//2,y+(h-image.height)//2))

for index,(title,reference,slug) in enumerate(rows):
  y=144+row_height*index
  draw.line((24,y,1656,y),fill='#bcbfb4',width=1)
  draw.text((24,y+10),title,fill='#2a3733',font=col)
  for i,name in enumerate((reference,f'v2-before-{slug}.png',f'v2-after-{slug}.png')):
    paste(name,24+(unit+12)*i,y+42,unit,330)
y=144+row_height*len(rows)
draw.line((24,y,1656,y),fill='#bcbfb4',width=1)
draw.text((24,y+12),'M+ podium benchmark',fill='#2a3733',font=col)
paste('benchmark-mplus-podium.png',24,y+41,430,244)
draw.multiline_text((485,y+65),'Compare the treatments of joints, signage, material transitions, and close-up framing.\nColiseum’s four main presets and its additional Blue Gate view were also checked\nat desktop and mobile sizes.',fill='#485552',font=small,spacing=10)
page.save('coliseum-detail-comparison.jpg',quality=95,optimize=True)
