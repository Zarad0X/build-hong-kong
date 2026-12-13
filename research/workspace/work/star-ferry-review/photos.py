from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from survey import sources
from PIL import Image,ImageOps,ImageDraw
front='https://upload.wikimedia.org/wikipedia/commons/0/00/Tsim_Sha_Tsui_Star_Ferry_Pier_07-11-2026%282%29.jpg'
pic='https://railtravelstation.com/wp-content/uploads/2019/11/Star-Ferry-Central-Tsim-Sha-Tsui-Lower-Deck-'
td='https://www.hfc.org.hk/filemanager/files/TFK_minutes_20240827.pdf'
nums=[21,22,24,29,31,33,36,39,40,41,43,45,47,48,49,52,55,57,58,60,62,63,64,65,66,67,68,69,70,73]
jobs=[(f'rail-{n:03}.jpg',pic+f'{n:03}.jpg?w=1280') for n in nums]
jobs.extend([('front-2026.jpg',front),('minutes-2024.pdf',td),('map.osm','https://api.openstreetmap.org/api/0.6/map?bbox=114.1674,22.2926,114.1704,22.2950'),('photographer.html','https://tahusa.co/guides-and-tips/best-places-for-street-photography-in-hong-kong-tsim-sha-tsui/')])
with ThreadPoolExecutor(max_workers=10) as ex:
 list(ex.map(sources.download,jobs))
for label,files in [('photos-exterior',[f'rail-{n:03}.jpg' for n in [40,41,43,45,48,49,66,73]]),('photos-interior',[f'rail-{n:03}.jpg' for n in [21,29,52,55,57,60,63,67,68,69,70,62]])]:
    W,H=480,308
    img=Image.new('RGB',(W*3,H*((len(files)+2)//3)),'#1d2428')
    d=ImageDraw.Draw(img)
    for j,f in enumerate(files):
        p=Path(f)
        if not p.exists():continue
        im=ImageOps.contain(Image.open(p).convert('RGB'),(W-6,H-23))
        a,b=(j%3)*W,(j//3)*H
        img.paste(im,(a+(W-im.width)//2,b))
        d.text((a+10,b+H-19),f,fill='white')
    img.save(label+'.jpg',quality=91)
