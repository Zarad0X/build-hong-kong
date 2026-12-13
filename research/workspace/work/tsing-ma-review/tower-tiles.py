from pathlib import Path
s=Path('spatial.py').read_text()
s=s.replace("width,height,scale=3150,2100,.7","width,height,scale=305,320,2.8")
s=s.replace("('topo17',17","('topo19',19").replace("('landsd17',17","('landsd19',19")
s=s.replace('range(-1500,1560,100)','range(left+10,left+width,10)').replace('range(-1000,1030,300)','range(top+15,top+height,60)').replace('range(-1000,1050,100)','range(top+10,top+height,10)').replace('list(range(-1500,1550,350))','range(left+12,left+width,85)')
for name,coords in [('mw',(-610,115)),('ty',(650,-305))]:
 b=s.replace('left,top=-1580,-1050',f'left,top={coords[0]},{coords[1]}').replace("f'{name}-ortho.jpg'","f'{name}-"+name+"-ortho.jpg'").replace("f'{name}-grid.jpg'","f'{name}-"+name+"-grid.jpg'")
 exec(compile(b,'tile:'+name,'exec'))
