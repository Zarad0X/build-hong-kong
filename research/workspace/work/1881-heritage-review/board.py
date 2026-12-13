from pathlib import Path

from PIL import Image, ImageDraw, ImageFont, ImageOps

folder = Path(__file__).resolve().parent
output = folder.parent.parent / 'outputs' / '1881-heritage.png'
font_path = '/System/Library/Fonts/STHeiti Medium.ttc'
heading = ImageFont.truetype(font_path, 47)
caption = ImageFont.truetype(font_path, 21)
small = ImageFont.truetype('/System/Library/Fonts/Helvetica.ttc', 20)

sheet = Image.new('RGB', (1488, 1088), '#101c23')
draw = ImageDraw.Draw(sheet)
draw.text((27, 20), '1881 Heritage', font=heading, fill='#f1e9d8')
draw.text((372, 33), '前水警總部', font=caption, fill='#b9c9c8')


def panel(name, title, x, y, width, height):
    im = Image.open(folder / (name + '.png')).convert('RGB')
    image = ImageOps.fit(im, (width, height), method=Image.Resampling.LANCZOS, centering=(.5, .49))
    sheet.paste(image, (x, y))
    draw.text((x + 6, y + height + 7), title, font=caption, fill='#e8e2d3')


panel('overview', '古蹟建築群與弧形平台', 26, 82, 942, 566)
panel('roof', '五座歷史建築與海圖廣場', 982, 82, 480, 258)
panel('headquarters', '前水警總部正立面', 982, 374, 480, 274)
panel('piazza', '海圖廣場與圓形樹池', 26, 705, 468, 323)
panel('tower', '圓形報時塔', 510, 705, 468, 323)
panel('fire', '舊九龍消防局與宿舍', 994, 705, 468, 323)

output.parent.mkdir(exist_ok=True)
sheet.save(output, optimize=True)
