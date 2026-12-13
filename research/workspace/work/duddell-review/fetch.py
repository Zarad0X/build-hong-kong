from concurrent.futures import ThreadPoolExecutor
import sys
sys.path.insert(0,'../nan-lian-review')
import sources as common
common.origin=(114.1568238,22.2796906)
common.extent=(-55,-60,70,56)
jobs=[
 ('osm-stairs.json','https://api.openstreetmap.org/api/0.6/map.json?bbox=114.15605,22.27913,114.15758,22.28033'),
 ('filming.html','https://fpf.ccidahk.gov.hk/en/location/detail.php?id=146'),
 ('photographer.html','https://i-discoverasia.com/walks/ding-ding/locations/duddell-gas-lamps/'),
 ('maker-archive.html','https://williamsugghistory.co.uk/lighting/street-lamps/rochester-littleton-2/'),
 ('maker-cases.html','https://www.williamsugg.co.uk/case-study-archive/'),
 ('museum-journal.pdf','https://www.museums.gov.hk/documents/10347444/32455414/HKMuseumJournal_vol3.pdf')
]
with ThreadPoolExecutor(max_workers=12) as pool:
 tasks=[pool.submit(common.download,job) for job in jobs]
 tasks.append(pool.submit(common.mosaic,'ortho',20,'https://mapapi.geodata.gov.hk/gs/api/v1.0.0/xyz/imagery/WGS84/{z}/{x}/{y}.png',9))
 tasks.append(pool.submit(common.mosaic,'topo',20,'https://mapapi.hkmapservice.gov.hk/gs/api/v1.0.0/xyz/basemap/WGS84/{z}/{x}/{y}.png',9))
 for t in tasks:t.result()
