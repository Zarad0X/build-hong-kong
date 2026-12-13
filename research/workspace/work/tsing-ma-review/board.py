from pathlib import Path

from PIL import Image, ImageDraw, ImageFont, ImageOps

root = Path(__file__).resolve().parent
destination = root.parents[1] / "outputs" / "tsing-ma-bridge.png"
destination.parent.mkdir(exist_ok=True)
board = Image.new("RGB", (1500, 1255), "#14222b")
draw = ImageDraw.Draw(board)
title = ImageFont.truetype("/System/Library/Fonts/STHeiti Medium.ttc", 53)
caption = ImageFont.truetype("/System/Library/Fonts/STHeiti Medium.ttc", 22)
roman = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 21)
draw.text((25, 20), "青馬大橋", font=title, fill="#f6efe2")
draw.text((262, 42), "TSING MA BRIDGE", font=roman, fill="#bec9cc")

def panel(name, label, x, y, width, height, centering=(.5, .5)):
    im = Image.open(root / f"{name}.png").convert("RGB")
    im = ImageOps.fit(im, (width, height), Image.Resampling.LANCZOS, centering=centering)
    board.paste(im, (x,y))
    draw.text((x+4,y+height+7), label, font=caption, fill="#e2e1d7")

panel("orbit", "馬灣海峽、雙塔與主跨", 24, 93, 1452, 370)
panel("under", "馬灣人工島的護岸與橋底桁架", 24, 520, 717, 401, (.5, .62))
panel("section", "雙層橋面剖面", 759, 520, 717, 401)
panel("rail", "機場快綫、下層車道及維修照明", 24, 971, 469, 246)
panel("saddle", "索鞍護罩及主纜", 516, 971, 469, 246, (.5, .59))
panel("night", "主纜燈與橋塔泛光", 1007, 971, 469, 246)
board.save(destination, optimize=True)
