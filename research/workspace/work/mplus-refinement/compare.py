from pathlib import Path
from PIL import Image,ImageOps,ImageDraw,ImageFont
p=Path(__file__).resolve().parent
out=p.parents[1]/'outputs'/'mplus-geometry-refined.png'
canvas=Image.new('RGB',(1760,1340),'#111d25')
draw=ImageDraw.Draw(canvas)
regular='/System/Library/Fonts/STHeiti Light.ttc'
medium='/System/Library/Fonts/STHeiti Medium.ttc'
heading=ImageFont.truetype(medium,44)
plate=ImageFont.truetype(medium,24)
sub=ImageFont.truetype(regular,24)
draw.text((35,21),'M+ 模型幾何對照',font=heading,fill='#ecf1ec')
right='西九文化區 · 維多利亞港'; draw.text((1724-draw.textlength(right,font=sub),38),right,font=sub,fill='#b8c5c5')
for n,title,(x,y,w,h) in [
 ('before','原版  ·  同角度',(34,78,833,624)),
 ('after','精修後  ·  同角度',(893,78,833,624)),
 ('roof','南花園、海景廊架與入園開口',(34,730,833,575)),
 ('podium','藝術公園入口與懸挑下的凹廊',(893,730,833,575))]:
 source=Image.open(p/(n+'.png')).convert('RGB')
 fit=ImageOps.fit(source,(w,h),Image.Resampling.LANCZOS,centering=(.5,.48))
 canvas.paste(fit,(x,y));draw.rectangle((x,y,x+w-1,y+h-1),outline='#47636b',width=1)
 title_w=draw.textlength(title,font=plate)
 draw.rounded_rectangle((x+14,y+14,x+36+title_w,y+55),radius=5,fill='#172d38')
 draw.text((x+24,y+20),title,font=plate,fill='#e2eae8')
canvas.save(out,optimize=True)
canvas.thumbnail((1000,950));canvas.save(p/'publish-qa.jpg',quality=93)
print(out)
