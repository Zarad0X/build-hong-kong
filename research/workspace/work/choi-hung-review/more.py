from acquire import rest,parallel
from urllib.parse import urlencode
args=dict(f='geojson',where='1=1',geometry='114.20365,22.33286,114.2088,22.33705',
    geometryType='esriGeometryEnvelope',inSR=4326,outSR=4326,outFields='*',returnGeometry='true')
items={
 'buildings-full.geojson':rest+'/0/query?'+urlencode(args),
 'gallery-aerial-photo.jpg':'https://cdn3.am730.com.hk/s3fs-public/2024-10/j749egotex96_0.jpg',
 'gallery-court-photo.jpg':'https://cdn.i-scmp.com/sites/default/files/styles/1020x680/public/d8/images/canvas/2024/10/30/40b5a50f-3a28-4e3a-b30f-a126089c1f45_0d8c76e4.jpg?itok=OjrQu-Ld',
 'gallery-frontal-photo.jpg':'https://cdn.i-scmp.com/sites/default/files/d8/images/canvas/2023/11/12/c44108ae-2536-4206-9f72-29eae892fb49_dcdfb7c0.jpg',
 'gallery-side-photo.jpg':'https://cdn.orangenews.hk/images/2023/12/21/445850219a6149348643af4daf470758.jpg',
 'gallery-lookdown-photo.jpg':'https://photostorage.explorest.com/asia/hong-kong/vthota-choi-compressed.jpg',
 'gallery-court-vendor.jpg':'https://www.jets.hk/images/portfolio/choi_hung_estate_big1.jpg',
 'gallery-ground-photo.jpg':'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200/f5fa3976367671.5c674d1213016.jpg',
 'gallery-2017.jpg':'https://images.locationscout.net/2019/03/choi-hung-estate-hong-kong-jx4b.jpg',
 'courtspec.pdf':'https://www.jets.hk/pdf/CEIBA_Catalogue_Web.pdf'
}
parallel(items.items())
