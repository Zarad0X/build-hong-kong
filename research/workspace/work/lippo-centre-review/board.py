from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageOps

folder = Path(__file__).resolve().parent
output = folder.parents[1] / 'outputs' / 'lippo-centre.png'
font = '/System/Library/Fonts/STHeiti Medium.ttc'
heading = ImageFont.truetype(font, 53)
caption = ImageFont.truetype(font, 21)
english = ImageFont.truetype('/System/Library/Fonts/Helvetica.ttc', 19)
sheet = Image.new('RGB', (1488, 1088), '#111d24')
draw = ImageDraw.Draw(sheet)

draw.text((26, 19), '力寶中心', font=heading, fill='#f1ecdd')
draw.text((257, 39), 'LIPPO CENTRE', font=english, fill='#bcccca')

def panel(file, label, x, y, width, height, centering=(.5,.5), crop=None):
    im = Image.open(folder / (file + '.png')).convert('RGB')
    if crop:
        im = im.crop(crop)
    image = ImageOps.fit(im, (width, height), method=Image.Resampling.LANCZOS, centering=centering)
    sheet.paste(image, (x, y))
    draw.text((x + 6, y + height + 7), label, font=caption, fill='#e9e1ce')

panel('queensway', '金鐘道雙塔', 26, 86, 756, 600, crop=(120, 0, 875, 605))
panel('cantilevers', '錯層幕牆、懸挑與內凹', 798, 86, 664, 285)
panel('columns', '架空柱廊與金鐘道入口', 798, 410, 664, 276)
panel('fountains', '階梯式水池', 26, 739, 468, 293, (.54,.44))
panel('lobby', '花崗岩大堂', 510, 739, 468, 293)
panel('roof', '兩塔屋頂設備佈局', 994, 739, 468, 293, (.52,.49))
sheet.save(output, optimize=True)
