from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageOps

folder = Path(__file__).resolve().parent
output = folder.parents[1] / "outputs" / "western-market.png"
output.parent.mkdir(exist_ok=True)
sheet = Image.new("RGB", (1536, 1060), "#142029")
draw = ImageDraw.Draw(sheet)
font_path = "/System/Library/Fonts/STHeiti Medium.ttc"
title = ImageFont.truetype(font_path, 53)
caption = ImageFont.truetype(font_path, 21)
english = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 21)
draw.text((24, 18), "上環西港城", font=title, fill="#f8eee0")
draw.text((312, 41), "WESTERN MARKET", font=english, fill="#bac8c9")

def panel(name, label, x, y, width, height, centering=(0.5, 0.5)):
    img = Image.open(folder / (name + ".png")).convert("RGB")
    img = ImageOps.fit(img, (width, height), Image.Resampling.LANCZOS, centering=centering)
    sheet.paste(img, (x, y))
    draw.text((x + 5, y + height + 8), label, font=caption, fill="#f1eadb")

panel("front", "四座角塔與德輔道中電車", 24, 88, 856, 519)
panel("entrance", "正門花崗石拱券", 898, 88, 614, 270)
panel("arcade", "側牆紅白拱券、木窗與店舖", 898, 397, 614, 210)
panel("roof", "筒瓦、天窗與角亭", 24, 656, 484, 340)
panel("cloth", "布藝商場", 525, 656, 484, 340)
panel("hall", "大舞臺與鋼桁架", 1027, 656, 485, 340)
sheet.save(output, optimize=True)
