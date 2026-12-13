from acquire import get
from math import *
from pathlib import Path
from urllib.parse import urlencode
import json
r=json.loads(Path('register.json').read_text());o=r['origin'];heading=r['heading'];c,s=cos(radians(heading)),sin(radians(heading))
def pos(loc):
 E=(loc[0]-o[0])*111195.08*cos(radians(o[1]));Z=(o[1]-loc[1])*111195.08
 return [round(c*E+s*Z,1),round(-s*E+c*Z,1)]
rest='https://portal.csdi.gov.hk/server/rest/services/common/landsd_rcd_1637211194312_35158/MapServer/0/query?'
url=rest+urlencode(dict(f='geojson',where='1=1',geometry='114.0578,22.3427,114.0886,22.3618',
 geometryType='esriGeometryEnvelope',inSR=4326,outSR=4326,outFields='*',returnGeometry='true'))
get(('buildings.geojson',url))
features=json.loads(Path('buildings.geojson').read_text())['features'];a=[]
for f in features:
 p=f['properties'];g=f['geometry']
 if not g or p['Shape_Area']<77:continue
 if g['type'] not in ['Polygon','MultiPolygon']:continue
 base,top=p['BaseHeight'],p['TopHeight']
 if base is None or top is None or top<=base:continue
 xy=pos(g['coordinates'][0][0] if g['type']=='Polygon' else g['coordinates'][0][0][0])
 if not(-1800<xy[0]<1560 and -850<xy[1]<895):continue
 if -750<xy[0]<630 or abs(xy[1])<35:continue
 for q in [g['coordinates']] if g['type']=='Polygon' else g['coordinates']:
  poly=[pos(v) for v in q[0][:-1]]
  if len(poly)>110:continue
  if p['Shape_Area']<1400 and p['BuildingNameEN'] is None and p['Storeys'] is None:continue
  area=p['Shape_Area']
  a.append([p['BuildingNameEN'],round(base-1.4,1),round(top-1.4,1),poly,p['Storeys'],round(area)])
a.sort(key=lambda x: x[-1],reverse=True)
Path('shore-buildings.json').write_text(json.dumps(a[:105],ensure_ascii=False,indent=2))
# Publicly visible context only. Tower, links and piers use the engineering model instead.
Path('../build-hong-kong/dist/tsing-ma-shore-layout.js').write_text('// LandsD terrain-context footprints; sea surface is +1.4 m HKPD.\nwindow.TSING_MA_SHORE=[\n  '+',\n  '.join(json.dumps(o,ensure_ascii=False,separators=(',',':')) for o in a[:105])+'\n];\n')
for o in a[:28]:
 print(o[0],o[1:3],o[4:],o[3][0])
