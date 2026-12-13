from pathlib import Path
from math import cos,radians
import json
import xml.etree.ElementTree as ET

# Control points traced against the registered Lands Department 1:1,000-detail basemap.
# x and z are true-east and true-south metres from 114.20435 E, 22.33942 N.
def mappts(points):
    return [[round(x/3.5-73,2),round(z/3.5-82,2)] for x,z in points]
garden=mappts([(78,8),(125,30),(219,78),(300,116),(397,192),(466,229),(516,249),(577,263),(710,269),
 (781,276),(817,298),(842,327),(857,363),(865,414),(862,469),(848,522),(810,571),(744,616),(674,643),
 (580,664),(451,678),(372,680),(313,670),(266,649),(215,618),(151,569),(107,510),(74,448),(52,383),
 (31,318),(13,267),(4,233),(7,192),(22,124),(42,60)])
lotus=mappts([(186,274),(194,252),(210,258),(213,273),(226,282),(247,290),(266,297),(280,305),
 (294,327),(309,350),(312,372),(304,389),(289,404),(265,416),(245,421),(224,417),(207,411),
 (189,404),(172,391),(163,370),(166,348),(181,324),(189,304),(196,292)])
island=mappts([(204,354),(206,340),(224,331),(239,328),(253,335),(265,346),(270,360),(267,379),
 (258,393),(241,399),(221,395),(202,379),(194,367)])
blue=mappts([(394,440),(411,428),(442,418),(471,420),(494,427),(503,426),(512,406),(523,410),(592,448),
 (618,474),(640,476),(667,468),(692,470),(709,465),(719,461),(724,469),(724,481),(714,490),
 (690,497),(663,489),(641,494),(626,511),(616,536),(594,546),(581,549),(549,529),(525,513),
 (503,506),(480,500),(457,501),(438,496),(426,484),(426,466),(416,451)])
millpool=mappts([(766,449),(774,424),(782,405),(799,403),(810,415),(814,434),(819,441),(816,460),
 (799,472),(775,485),(757,504),(760,478)])
stream=mappts([(310,378),(332,379),(346,382),(366,397),(379,415),(395,436)])
r=ET.parse('osm.xml').getroot()
nodes={n.get('id'):(round((float(n.get('lon'))-114.20435)*111319.49*cos(radians(22.33942)),2),round((22.33942-float(n.get('lat')))*111319.49,2)) for n in r.findall('node')}
ways={int(w.get('id')):[nodes[n.get('ref')] for n in w.findall('nd')] for w in r.findall('way')}
data={
 'origin':[114.20435,22.33942],'datum':16,'boundary':garden,'lotus':lotus,'lotusIsland':island,'blue':blue,'millpool':millpool,'stream':stream,
 'roofRefs':{k:ways[i] for k,i in {'museum':109743690,'rocks':109743691,'tea':109743759,'hall':109743758,'mill':109743794,'pavilion':109743800,'restaurant':109743718,'tang':109743723}.items()},
 'walk':[ways[i] for i in [109743751,516494502,1436372701]],
 'bridges':[ways[109743802],ways[109743696],ways[109743773]],
 'raster':json.loads(Path('terrain-input.json').read_text())
}
Path('measured-plan.json').write_text(json.dumps(data,ensure_ascii=False))
Path('../build-hong-kong/dist/nan-lian-plan.js').write_text('// LandsD orthophoto, topographic shorelines and 5m terrain samples. OSM path and building cross-checks.\nwindow.NAN_LIAN_PLAN='+json.dumps(data,ensure_ascii=False,separators=(',',':'))+';\n')
for k in ('walk','bridges'):
 for points in data[k]:
  print(k,points)
print('Sizes of measured rings',[(k,len(data[k])) for k in ('boundary','lotus','lotusIsland','blue','millpool')])
