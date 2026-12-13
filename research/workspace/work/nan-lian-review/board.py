from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageOps

folder = Path(__file__).resolve().parent
out = folder.parents[1] / "outputs" / "nan-lian-garden.png"
out.parent.mkdir(exist_ok=True)
board = Image.new("RGB", (1500, 1231), "#14232a")
draw = ImageDraw.Draw(board)
title = ImageFont.truetype("/System/Library/Fonts/STHeiti Medium.ttc", 54)
caption = ImageFont.truetype("/System/Library/Fonts/STHeiti Medium.ttc", 22)
roman = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 21)

def tile(view, label, x, y, w, h, focus=(.5,.5)):
    im = Image.open(folder / f"{view}.png").convert("RGB")
    im = ImageOps.fit(im, (w,h), Image.Resampling.LANCZOS, centering=focus)
    board.paste(im,(x,y))
    draw.text((x+4,y+h+8),label,font=caption,fill="#eae5d7")

draw.text((26,25),"南蓮園池",font=title,fill="#f4ecdc")
draw.text((265,48),"NAN LIAN GARDEN",font=roman,fill="#bfcac6")
tile("lotus","蓮池、圓滿閣與午橋",24,105,936,535,(.49,.54))
tile("pavilion","八角樓閣的雙重簷、瓦壟與金色窗扇",978,105,498,535,(.5,.45))
tile("tea","蒼塘與松茶榭",24,699,478,236,(.5,.69))
tile("zi","子橋與木欄倒影",511,699,478,236,(.54,.62))
tile("mill","水車磨坊",998,699,478,236)
tile("garden","園池全景與北面平橋",24,986,478,197,(.5,.48))
tile("fragrance","香海軒中庭與置石",511,986,478,197)
tile("night","蓮池夜景",998,986,478,197,(.45,.61))
board.save(out,optimize=True)
