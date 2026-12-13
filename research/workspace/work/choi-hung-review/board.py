from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageOps

folder = Path(__file__).resolve().parent
out = folder.parents[1] / "outputs" / "choi-hung-estate.png"
out.parent.mkdir(exist_ok=True)
sheet = Image.new("RGB", (1512, 1104), "#17232b")
draw = ImageDraw.Draw(sheet)
heading = ImageFont.truetype("/System/Library/Fonts/STHeiti Medium.ttc", 54)
caption = ImageFont.truetype("/System/Library/Fonts/STHeiti Medium.ttc", 20)
name = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 20)
draw.text((25, 21), "彩虹邨", font=heading, fill="#f7eee0")
draw.text((208, 41), "CHOI HUNG ESTATE", font=name, fill="#c3cecb")

def photo(view, text, origin, size, center=(.5, .5), crop=None):
    im = Image.open(folder / f"{view}.png").convert("RGB")
    if crop:
        im = im.crop(crop)
    panel = ImageOps.fit(im, size, Image.Resampling.LANCZOS, centering=center)
    sheet.paste(panel, origin)
    draw.text((origin[0]+5, origin[1]+size[1]+8),text,font=caption,fill="#ede5d8")

photo("courts","停車場天台的球場與花園",(24,92),(935,527),(.5,.52))
photo("phone-overview","八座高樓與三座低樓",(977,92),(511,527),(.51,.50))
photo("game","球場漆面、藍色鋼架與丹鳳樓",(24,670),(478,364),(.51,.44))
photo("windows","通花磚、冷氣機與住戶窗台",(517,670),(478,364),(.51,.49))
photo("market","金碧街市、蔬果檔與地面排水溝",(1010,670),(478,364),(.5,.50))
sheet.save(out, optimize=True)
