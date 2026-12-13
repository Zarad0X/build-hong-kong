from pathlib import Path
import sys
from PIL import Image, ImageDraw, ImageFont, ImageOps

key,asset=sys.argv[1:3]
config={
    'hkcec':('香港會議展覽中心新翼','灣仔 · 維港',
        [('harbour','維港立面',None),('roof','飛翼屋頂',None),('promenade','金紫荊廣場',None)]),
    'mplus':('M+ 博物館','西九文化區',
        [('harbour','維港立面',None),('podium','懸挑與入口',None),('roof','天台花園',None),('media','媒體幕牆',None)])
}
title,subtitle,views=config[key]
canvas=Image.new('RGB',(1200,896),'#101d27')
d=ImageDraw.Draw(canvas)
font='/System/Library/Fonts/STHeiti Medium.ttc'
title_style=ImageFont.truetype(font,39)
tag=ImageFont.truetype(font,22)
d.text((36,26),title,font=title_style,fill='#edf1ed')
right=d.textlength(subtitle,font=tag)
d.text((1164-right,40),subtitle,font=tag,fill='#aebfbe')
areas=([(36,85,554,375),(610,85,554,375),(36,482,554,376),(610,482,554,376)] if key=='mplus' else [(36,85,1128,386),(36,488,554,372),(610,488,554,372)])
for (view,label,crop),(x,y,w,h) in zip(views,areas):
    src=Image.open(Path('work')/f'{key}-{view}.png').convert('RGB')
    if crop:
        src=src.crop(crop)
    if view=='harbour':
        fitted=ImageOps.contain(src,(w,h),Image.Resampling.LANCZOS)
        if fitted.width<w:
            bg=Image.new('RGB',(w,h))
            left=fitted.crop((0,0,1,fitted.height)).resize(((w-fitted.width)//2,h))
            right=fitted.crop((fitted.width-1,0,fitted.width,fitted.height)).resize((w-fitted.width-left.width,h))
            bg.paste(left,(0,0))
            bg.paste(fitted,(left.width,0))
            bg.paste(right,(left.width+fitted.width,0))
            src=bg
        else:
            src=ImageOps.pad(src,(w,h),Image.Resampling.LANCZOS,color='#1d303c')
    else:
        src=ImageOps.fit(src,(w,h),Image.Resampling.LANCZOS)
    canvas.paste(src,(x,y))
    d.rectangle((x,y,x+w-1,y+h-1),outline='#3b515c',width=1)
    label_width=round(d.textlength(label,font=tag))+20
    d.rounded_rectangle((x+13,y+13,x+13+label_width,y+49),radius=4,fill='#12232e')
    d.text((x+23,y+18),label,font=tag,fill='#e3ede8')
canvas.save(Path('outputs')/asset,optimize=True)
