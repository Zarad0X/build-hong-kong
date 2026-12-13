from pathlib import Path
from urllib.request import Request,urlopen
from concurrent.futures import ThreadPoolExecutor
sources={
    "flats.pdf":"https://www.centralmarket.hk/data/data-local/download/shopping_guide_v13.pdf",
    "venue.pdf":"https://www.centralmarket.hk/data/data-local/download/Central%20Market%20Event%20Venue%20Application%20Form%20-%2020250731.pdf",
    "study.pdf":"https://www.aab.gov.hk/filemanager/aab/common/historicbuilding/en/599_Appraisal_En.pdf",
    "detailed.pdf":"https://www.tpb.gov.hk/en/uploads/MPC/general/14-16_MainPaper.pdf",
    "revised.pdf":"https://www.tpb.gov.hk/en/uploads/MPC/general/9-19_MainPaper.pdf",
    "works.pdf":"https://www.tpb.gov.hk/en/uploads/MPC/general/3-19_MainPaper.pdf",
    "award.pdf":"https://static1.squarespace.com/static/591e6a001b631bff6312f919/t/648b0538db5de70a3b8c3560/1686832536117/HKIPJ%2B06062023_compressed.pdf",
    "section.pdf":"https://static1.squarespace.com/static/591e6a001b631bff6312f919/t/644341135849fc12ad893e84/1682129263187/HKIPJ2022.pdf",
    "tour.pdf":"https://www.hkis.org.hk/archive/materials/category/202108-_1_56__Med.pdf",
    "market.osm":"https://api.openstreetmap.org/api/0.6/map?bbox=114.1544,22.28325,114.1561,22.28505",
    "agency.html":"https://www.agcdesign.com.hk/en/projects/details/18/9/",
    "ura.html":"https://www.ura.org.hk/en/news-centre/press-releases/20210823_cm",
    "ura-project.html":"https://www.ura.org.hk/en/project/heritage-preservation-and-revitalisation/central-market",
    "chinachem.html":"https://www.chinachemgroup.com/news/lifeplus-magazine/issue/03/central-market-to-commence-operations-phase-one/",
    "operator.html":"https://www.centralmarket.hk/en/floor-directory",
    "shadow.html":"https://www.shadowdesign.hk/centralmarket",
    "history.html":"https://www.centralmarket.hk/en/history-timeline",
    "commons.html":"https://commons.wikimedia.org/wiki/Category:Facade_of_Central_Market,_Hong_Kong"
}
def download(item):
    name,url=item
    try:
        req=Request(url,headers={"User-Agent":"Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"})
        path=Path(name)
        if not path.exists():path.write_bytes(urlopen(req,timeout=14).read())
        print(name,path.stat().st_size)
    except Exception as e:print(name,type(e).__name__,str(e))
with ThreadPoolExecutor(max_workers=8) as pool:list(pool.map(download,sources.items()))
