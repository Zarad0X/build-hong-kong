from pathlib import Path
import json, sys, urllib.parse, urllib.request
from concurrent.futures import ThreadPoolExecutor
sys.path.insert(0,'../nan-lian-review')
import sources as common
common.origin=(114.171600,22.274514)
common.extent=(-120,-119,113,112)
jobs=[
 ('public-map.pdf','https://www.bd.gov.hk/doc/tc/resources/codes-and-references/public-open-space/HK/HKE95-map.pdf'),
 ('public.html','https://www.bd.gov.hk/en/resources/codes-and-references/public-open-space/HK/dedicated_areas_HK_WC.html'),
 ('visitor.html','https://www.atlasobscura.com/places/hopewell-centre-observation-elevators'),
 ('ctbuh.html','https://www.skyscrapercenter.com/building/id/1325'),
 ('operator-2010.pdf','https://www.hopewellholdings.com/eng/pdf/annual_interim_reports/HHL_Annual_Report_2010_Eng.pdf'),
 ('osm.json','https://api.openstreetmap.org/api/0.6/map.json?bbox=114.1709,22.2740,114.1724,22.2751'),
 ('restaurant.html','https://en.wikipedia.org/wiki/Hopewell_Centre_(Hong_Kong)'),
 ('commons.html','https://commons.wikimedia.org/wiki/Category:Hopewell_Centre,_Hong_Kong'),
 ('commons-outside.html','https://commons.wikimedia.org/wiki/Category:Hopewell_Centre,_Hong_Kong_-_Exterior'),
 ('commons-inside.html','https://commons.wikimedia.org/wiki/Category:Interior_of_Hopewell_Centre,_Hong_Kong')
]
with ThreadPoolExecutor(max_workers=12) as pool:
 tasks=[pool.submit(common.download,job) for job in jobs]
 tasks.append(pool.submit(common.mosaic,'ortho',20,'https://mapapi.geodata.gov.hk/gs/api/v1.0.0/xyz/imagery/WGS84/{z}/{x}/{y}.png',6))
 tasks.append(pool.submit(common.mosaic,'esri',20,'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',6))
 tasks.append(pool.submit(common.mosaic,'topo',20,'https://mapapi.hkmapservice.gov.hk/gs/api/v1.0.0/xyz/basemap/WGS84/{z}/{x}/{y}.png',6))
 for t in tasks: t.result()
