from pathlib import Path
import sys
from concurrent.futures import ThreadPoolExecutor
sys.path.insert(0,'../nan-lian-review')
import sources
sources.origin=(114.168580,22.293860)
sources.extent=(-185,-128,160,185)
if __name__=='__main__':
    sources.mosaic('topo',20,'https://mapapi.hkmapservice.gov.hk/gs/api/v1.0.0/xyz/basemap/WGS84/{z}/{x}/{y}.png',4.5)
    sources.mosaic('ortho',20,'https://mapapi.geodata.gov.hk/gs/api/v1.0.0/xyz/imagery/WGS84/{z}/{x}/{y}.png',4.5)
