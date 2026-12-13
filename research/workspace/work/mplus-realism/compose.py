from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

here = Path(__file__).resolve().parent
output = here.parents[1] / 'outputs' / 'mplus-material-light-study.png'
regular = '/System/Library/Fonts/STHeiti Light.ttc'
medium = '/System/Library/Fonts/STHeiti Medium.ttc'
cap = ImageFont.truetype(regular, 24)
label = ImageFont.truetype(medium, 29)
title = ImageFont.truetype(medium, 53)
w, h = 1065, 710
margin = 38
padding = 25
page = Image.new('RGB', (2*w + 2*margin + padding, 1749), '#131b1c')
canvas = ImageDraw.Draw(page)
canvas.text((margin, 28), 'M+ 材质与光照对照', font=title, fill='#f2f0e8')
canvas.text((margin, 96), '同一套几何、同一镜头与曝光  ·  Blender Cycles', font=cap, fill='#b9c6c3')
labels = [
    ('baseline', '基准', '原有材质 · 近似网页布光'),
    ('both', '材质和光照一起换', '釉面陶瓦、混凝土、玻璃与户外日光'),
    ('material', '只换材质', '保留基准光照'),
    ('light', '只换光照', '保留原有材质'),
]
thumbs = []
for i, (name, heading, detail) in enumerate(labels):
    raw = Image.open(here / f'{name}.png').convert('RGB')
    assert raw.size == (1410, 940), (name, raw.size)
    thumbs.append(raw.resize((w, h), Image.Resampling.LANCZOS))
    x = margin + (i%2)*(w+padding)
    y = 144 + (i//2)*797
    canvas.text((x, y), heading, font=label, fill='#f2f0e8' if i!=1 else '#f3d9a2')
    n = canvas.textlength(detail, font=cap)
    canvas.text((x+w-n, y+4), detail, font=cap, fill='#b9c6c3')
    page.paste(thumbs[-1], (x, y+43))
    canvas.rectangle((x, y+43, x+w-1, y+43+h-1), outline='#55706c', width=1)
page.save(output, optimize=True)
print(output)
