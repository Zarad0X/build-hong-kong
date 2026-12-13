from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageOps

review = Path(__file__).parent
output = review.parent.parent / "outputs" / "k11-musea-roof-position.png"
board = Image.new("RGB", (1510, 1060), "#14252e")
draw = ImageDraw.Draw(board)
font = "/System/Library/Fonts/STHeiti Medium.ttc"
heading = ImageFont.truetype(font, 41)
label = ImageFont.truetype(font, 24)
note = ImageFont.truetype(font, 18)
dot = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 21)
cream = "#edf4e9"
muted = "#c8d7d1"
yellow = "#fee5aa"

draw.text((32, 22), "K11 MUSEA 屋頂定位修正", font=heading, fill=cream)
draw.line((32, 78, 1478, 78), fill="#587272", width=1)

def photo(file, point, size, crop=None):
    img = Image.open(review / file).convert("RGB")
    if crop:
        img = img.crop(crop).resize(size, Image.Resampling.LANCZOS)
    else:
        img = ImageOps.fit(img, size, Image.Resampling.LANCZOS, centering=(.5, .49))
    board.paste(img, point)

def marker(x, y, text):
    draw.ellipse((x-15, y-15, x+15, y+15), fill="#183137", outline=yellow, width=2)
    draw.text((x, y+1), text, fill=yellow, font=dot, anchor="mm")

left, right = 32, 767
draw.text((left, 92), "修正前 · 8 樓俯瞰", font=label, fill=muted)
draw.text((right, 92), "修正後 · 8 樓俯瞰", font=label, fill=cream)
selection = (130, 103, 1110, 721)
for x, stage in ((left, "before"), (right, "after")):
    photo(f"geo-{stage}-eighth-plan.png", (x, 130), (710, 448), selection)
for x, y, value in ((367, 619, "1"), (604, 419, "2"), (802, 454, "3"), (710, 174, "4")):
    mapped_x = right + round((x-selection[0])*710/(selection[2]-selection[0]))
    mapped_y = 130 + round((y-selection[1])*448/(selection[3]-selection[1]))
    marker(mapped_x, mapped_y, value)
draw.text((32, 591), "圖上方朝梳士巴利道，下方朝維港", font=note, fill=muted)
draw.text((767, 591), "1 階梯綠屋頂　 2 溫室　 3 菜圃　 4 街側花園", font=note, fill=cream)

draw.text((left, 634), "7 樓 · 草坪東端的兩棵樹", font=label, fill=cream)
draw.text((right, 634), "8 樓 · 菜圃、溫室和路側樹園", font=label, fill=cream)
photo("geo-after-seventh-plan.png", (left, 672), (710, 338), (187, 168, 1110, 622))
photo("geo-after-nature.png", (right, 672), (710, 338))
draw.text((32, 1027), "同角度模型截圖。位置依航拍及景觀平面校準，樹高和樹冠按照片估算。", font=note, fill=muted)

board.save(output, optimize=True)
