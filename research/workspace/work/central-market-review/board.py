from pathlib import Path

from PIL import Image, ImageDraw, ImageFont, ImageOps

folder = Path(__file__).resolve().parent
output = folder.parent.parent / 'outputs' / 'central-market.png'
font_path = '/System/Library/Fonts/STHeiti Medium.ttc'
heading = ImageFont.truetype(font_path, 47)
caption = ImageFont.truetype(font_path, 21)
small = ImageFont.truetype('/System/Library/Fonts/Helvetica.ttc', 20)

sheet = Image.new('RGB', (1488, 1088), '#101c23')
draw = ImageDraw.Draw(sheet)
draw.text((27, 20), '中環街市', font=heading, fill='#f1e9d8')
draw.text((246, 37), 'CENTRAL MARKET', font=small, fill='#b9c9c8')


def panel(name, title, x, y, width, height):
    im = Image.open(folder / (name + '.png')).convert('RGB')
    image = ImageOps.fit(im, (width, height), method=Image.Resampling.LANCZOS, centering=(.5, .49))
    sheet.paste(image, (x, y))
    draw.text((x + 6, y + height + 7), title, font=caption, fill='#e8e2d3')


panel('overview', '街市全景', 26, 82, 942, 566)
panel('roof', '天井與天台綠化', 982, 82, 480, 258)
panel('desvoeux', '德輔道中與兩條行人天橋', 982, 374, 480, 274)
panel('stairs', '水磨石分岔樓梯', 26, 705, 468, 323)
panel('oasis', '地下中庭', 510, 705, 468, 323)
panel('stalls', '保留的街市檔位', 994, 705, 468, 323)

output.parent.mkdir(exist_ok=True)
sheet.save(output, optimize=True)
