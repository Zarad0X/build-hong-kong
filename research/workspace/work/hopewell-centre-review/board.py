from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageOps

review=Path(__file__).parent
out=review.parent.parent/'outputs'/'wan-chai-hopewell-centre.png'
board=Image.new('RGB',(1510,1100),'#14252e')
draw=ImageDraw.Draw(board)
font='/System/Library/Fonts/STHeiti Medium.ttc'
head=ImageFont.truetype(font,52)
label=ImageFont.truetype(font,23)
latin=ImageFont.truetype('/System/Library/Fonts/Helvetica.ttc',23)
soft='#c8d8d4'
draw.text((30,24),'灣仔合和中心',font=head,fill='#f4f1dc')
draw.text((372,48),'HOPEWELL CENTRE',font=latin,fill=soft)
draw.line((30,92,1480,92),fill='#627a79',width=1)

def photo(name,x,y,w,h,text,crop=None,center=(.5,.5)):
    im=Image.open(review/(name+'.png')).convert('RGB')
    if crop: im=im.crop(crop)
    im=ImageOps.fit(im,(w,h),method=Image.Resampling.LANCZOS,centering=center)
    board.paste(im,(x,y))
    draw.text((x,y+h+11),text,font=label,fill=soft)

photo('overlook',30,114,560,631,'48 道直肋、北面觀景電梯與環帶塔冠',
      crop=(190,0,600,480),center=(.5,.5))
photo('hillside',30,796,560,241,'堅尼地道入口與下層裙樓',center=(.49,.53))
photo('roof',615,114,423,263,'天台圓池與環形平台')
photo('cabin',1055,114,425,263,'兩部外置玻璃電梯')
photo('street',615,438,423,263,'皇后大道東入口')
photo('escalators',1055,438,425,263,'通往三樓的雙扶手電梯')
photo('restaurant',615,762,423,275,'62 樓窗邊座席')
photo('revolve',1055,762,425,275,'旋轉座席環和固定餐台')

board.save(out,optimize=True)
