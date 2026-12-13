from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageOps

folder = Path(__file__).resolve().parent
out = folder.parents[1] / "outputs" / "tsim-sha-tsui-star-ferry.png"
out.parent.mkdir(exist_ok=True)
board = Image.new("RGB", (1500, 1180), "#132529")
draw = ImageDraw.Draw(board)
title = ImageFont.truetype("/System/Library/Fonts/STHeiti Medium.ttc", 53)
caption = ImageFont.truetype("/System/Library/Fonts/STHeiti Medium.ttc", 22)
roman = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 21)

def tile(view, label, x, y, w, h, focus=(.5,.5)):
    im = Image.open(folder / f"{view}.png").convert("RGB")
    panel = ImageOps.fit(im, (w,h), Image.Resampling.LANCZOS, centering=focus)
    board.paste(panel,(x,y))
    draw.text((x+4,y+h+8),label,font=caption,fill="#eae7d7")

draw.text((26,25),"尖沙咀天星碼頭",font=title,fill="#f0eadb")
draw.text((417,50),"TSIM SHA TSUI STAR FERRY PIER",font=roman,fill="#bfcac6")
tile("harbour","維港側雙翼、北星號與鐘樓",24,105,751,460,(.5,.50))
tile("vessel","北星號的綠白船身與雙層甲板",793,105,683,460,(.59,.52))
tile("berth","雙層浮躉、跳板和護舷",24,623,478,248,(.5,.57))
tile("lower","下層船艙的木椅、救生圈和管線",511,623,478,248,(.5,.59))
tile("cabin","上層船艙與舷側長窗",998,623,478,248,(.5,.67))
tile("terminal","雨棚下的航線指示",24,924,478,208,(.5,.46))
tile("hall","候船通道與綠色欄杆",511,924,478,208,(.5,.62))
tile("underway","北星號離開泊位",998,924,478,208,(.45,.61))
board.save(out,optimize=True)
