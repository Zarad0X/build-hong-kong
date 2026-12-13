from pathlib import Path
from PIL import Image, ImageFont, ImageDraw

repo = Path(__file__).resolve().parents[2]
work = repo / 'work'
out = repo / 'outputs' / 'build-hong-kong-detail-comparison.png'
font_path = '/System/Library/Fonts/STHeiti Medium.ttc'
title, name_font, view_font = [ImageFont.truetype(font_path, size) for size in (39, 30, 22)]
rows = [
    ('K11 MUSEA', '入口字標、石材板縫與植栽', 'k11-musea-review', 'before-salisbury-entry', 'after-salisbury-entry'),
    ('香港文華東方酒店', '門牌、雲石台階及燈飾', 'mandarin-oriental-review', 'polish-before-arrival', 'polish-after-arrival'),
    ('啟德主場館', 'F 閘標識、入口及候場區', 'kai-tak-stadium-review', 'before-entrance', 'after-entrance'),
    ('香港體育館（紅館）', '綠閘、玻璃前廳及鋼架雨棚', 'hong-kong-coliseum-review', 'v2-before-green', 'v2-after-green'),
]
width, height = 1556, 2082
canvas = Image.new('RGB', (width, height), '#14232d')
draw = ImageDraw.Draw(canvas)
draw.text((25, 21), 'Build Hong Kong', font=title, fill='#f0f5f4')
draw.text((1531, 33), '四座地標近景對比', font=view_font, fill='#c9d6da', anchor='rt')
for index, (name, details, folder, old, new) in enumerate(rows):
    y = 81 + 497 * index
    draw.text((25, y), name, font=name_font, fill='#f0f5f4')
    draw.text((1531, y + 6), details, font=view_font, fill='#c9d6da', anchor='rt')
    for column, (file, label) in enumerate(((old, '初版'), (new, '精修版'))):
        x = 25 + column * 762
        draw.text((x + 3, y + 39), label, font=view_font, fill='#e1c195' if column else '#a7b8bf')
        image = Image.open(work / folder / (file + '.png')).convert('RGB')
        image.thumbnail((744, 414), Image.Resampling.LANCZOS)
        canvas.paste(image, (x + (744 - image.width) // 2, y + 67 + (414 - image.height) // 2))
canvas.save(out, optimize=True)
canvas.thumbnail((772, 1035), Image.Resampling.LANCZOS)
canvas.save(Path(__file__).parent / 'delivery-qa.jpg', quality=82)
print(out, out.stat().st_size)
