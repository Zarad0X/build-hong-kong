<!-- 由 npm run index 從 src/landmarks/*/sources.md 生成，請改各地標資料夾裏的檔案。 -->
# Build Hong Kong 資料索引

按地標列出建築師、營運方、政府圖則、實景相冊與地圖資料。原始頁碼及定位資訊跟隨條目保存。

- [可供程式讀取的索引](sources.json) 包含地標 ID、座標、朝向、主要來源 `sources`，以及建模時查閱過的其他頁面與圖片網址 `reference_urls`。
- [建模及驗證筆記](MODEL-NOTES.md) 記錄量測控制點、採用的尺寸、照片近似與驗證範圍。
- 每個地標的條目寫在自己的資料夾：`src/landmarks/<id>/sources.md` 是這裏的一節（標題寫成「## 名稱 · `<id>`」，相對連結以 `research/` 為起點），`src/landmarks/<id>/sources.json` 是 sources.json 的一項（ID、名稱、座標和朝向取自 `landmark.json`，不必重寫）。不屬於單一地標的段落放 `research/index/places/<名稱>/`。三份索引由維護者合併後執行 `npm run index` 生成，PR 不要直接改它們。
- 本倉庫只保存連結，沒有收錄第三方的圖紙和照片。網站內容可能隨時間更新，索引不保證第三方深連結長期有效。

用地標 ID 找來源，例如 K11 MUSEA。

```sh
jq -r '.landmarks[] | select(.id=="k11") | .sources[] | [.label,.url] | @tsv' research/sources.json
```

## 中銀大廈 · `boc`

- [設計圖與照片](<https://pcf-prod.typeco.de/projects/bank-of-china-tower/>)
- [高度資料](<https://www.bochk.com/en/aboutus/corpprofile/boctower.html>)
- [地圖輪廓](<https://www.openstreetmap.org/way/25604760>)
- [幕牆工程](<https://www.permasteelisagroup.com/historic-project/bank-of-china-tower/>)
- [南面車廊](<https://commons.wikimedia.org/wiki/File:Bank_of_China_tower_south_entrance.JPG>)
- [石拱門與燈柱](<https://ak-d.tripcdn.com/images/0100y12000bd0jwvjB9D6.jpg>)
- [地政總署正射影像](<https://portal.csdi.gov.hk/csdi-webpage/apidoc/ImageryMapAPI>)
- [地政總署地形圖](<https://static.csdi.gov.hk/csdi-webpage/apidoc/TopographicMapAPI>)

## 滙豐總行大廈 · `hsbc`

- [兩頭銅獅的歷史及位置](<https://history.hsbc.com/exhibitions/roaring-to-life>)
- [銅獅神態與修復](<https://www.about.hsbc.com.hk/-/media/hong-kong/en/news-and-media/201022-hsbc-unveils-the-lions-after-initial-cleaning-en.pdf>)
- [Arup 結構圖](<https://www.arup.com/globalassets/downloads/arup-journal/the-arup-journal-1985-issue-4.pdf#page=4>)
- [Foster 原圖](<https://www.moma.org/collection/works/361>)
- [滙豐施工照片](<https://history.hsbc.com/collections/snapshots/housing-the-bank/taking-shape-1986-hong-kong-head-office>)
- [高度資料](<https://www.skyscrapercenter.com/building/hong-kong-and-shanghai-bank/2408>)
- [地圖輪廓](<https://www.openstreetmap.org/way/295407347>)

## 香港會議展覽中心新翼 · `hkcec`

- [金紫荊廣場與雕塑照片](<https://www.hkcec.com/en/node/16>)
- [SOM 設計與照片](<https://www.som.com/projects/hong-kong-convention-and-exhibition-centre/>)
- [原新翼平面](<https://www.usmodernist.org/WORLD/WA-1998-71.pdf#page=94>)
- [中庭擴建](<https://www.wongouyang.com/projects/hong-kong-convention-and-exhibition-centre/>)
- [海濱實景](<https://www.eoc.org.hk/s/thewayweare/en/Photo.asp?ID=20>)
- [地圖輪廓](<https://www.openstreetmap.org/way/26490011>)

## 尖沙咀鐘樓 · `clock`

- [法定古蹟資料](<https://www.amo.gov.hk/en/historic-buildings/monuments/kowloon/monuments_43/index.html>)
- [歷史圖則及立面](<https://www.amo.gov.hk/filemanager/amo/common/download-area/pamphlet/clock_tower.pdf#page=3>)
- [鐘盤及鐘亭資料](<https://www.hkculturalcentre.gov.hk/en/hkcc/TSTClockTower/AmazingFacts.html>)
- [水池及塔身實景](<https://commons.wikimedia.org/wiki/File:Former_Kowloon-Canton_Railway_Clock_Tower,_Tsim_Sha_Tsui_(Hong_Kong).jpg>)
- [地圖輪廓](<https://www.openstreetmap.org/way/37664321>)

## M+ 博物館 · `mplus`

- [樓層與天台平面](<https://webmedia.mplus.org.hk/documents/202611-mplus-map-en.pdf#page=7>)
- [出入口與天台通道](<https://webmedia.westkowloon.hk/documents/mplus-access-guide-202610-en-tagged-20261023.pdf#page=12>)
- [海景廊架](<https://webmedia.mplus.org.hk/documents/individual-venue-fact-sheet-combined-en_SNN8qmi.pdf#page=10>)
- [博物館設計與陶瓦](<https://www.mplus.org.hk/en/the-building/design/>)
- [建築師圖與照片](<https://www.herzogdemeuron.com/projects/415-m-plus/>)
- [建築尺寸](<https://www.mplus.org.hk/en/the-building/facts-stats/>)
- [媒體幕牆系統](<https://iart.ch/en/work/mplus>)
- [地圖輪廓](<https://www.openstreetmap.org/way/549702815>)

## 銅鑼灣 DON DON DONKI · `donki`

- [門店官方資料](<https://www.donki.com/en/store/shop_list.php?pref=53>)
- [開幕外觀存檔](<https://ppih.co.jp/news/pdf/news_200623.pdf#page=2>)
- [入口實景](<https://www.hongkong-ouchi.com/donki-cwb-daybefore/>)
- [轉角實景](<https://www.leasinghub.com/building/jp-plaza-1108>)
- [珠城大廈輪廓](<https://www.openstreetmap.org/way/171882806>)

## 百老匯電影中心 · `bc`

- [戲院官方資料](<https://www.cinema.com.hk/en/cinema/8>)
- [原改建圖及照片](<https://www.edgedesign.com.hk/1995-broadway-cinematheque-1>)
- [廣場立面照片](<https://www.discoverhongkong.com/eng/neighbourhoods/west-kowloon/walking-tour-through-west-kowloon-artistic-neighbourhoods.html>)
- [入口與大堂實景](<https://commons.wikimedia.org/wiki/Category:Broadway_Cinematheque>)
- [建築輪廓](<https://www.openstreetmap.org/way/160323956>)

## 國際金融中心二期 · `ifc`

- [建築師圖與實景](<https://pcparch.com/work/ifc-hong-kong>)
- [幕牆專著書目（2005）](<https://openlibrary.org/works/OL79163W>)
- [結構平面及剖面](<https://www.irbnet.de/daten/iconda/CIB10120.pdf#page=2>)
- [高度資料](<https://www.skyscrapercenter.com/building/two-international-finance-centre/205>)
- [地圖輪廓](<https://www.openstreetmap.org/way/25589595>)

## 維園網球區 · `victoria`

- [維園平面圖](<https://www.lcsd.gov.hk/en/parks/vp/download/stp_parkmap.pdf>)
- [主場座位圖](<https://www.hktennisopen.hk/wp-content/uploads/2025/10/HKTS-VIP-Hospitality-Flyer-2025-2026_updated.pdf#page=14>)
- [場館航拍](<https://commons.wikimedia.org/wiki/File:Victoria_Park_Tennis_and_Swimming.jpg>)
- [網球區輪廓](<https://www.openstreetmap.org/way/962060333>)
- [球場尺寸](<https://web.archive.org/web/20241114035504/https://www.itftennis.com/media/7221/2024-rules-of-tennis-english.pdf#page=5>)

## 將軍澳海濱南橋與長廊 · `tko`

- [橋梁尺度與工程](<https://www.neccontract.com/projects/tseung-kwan-o-promenade-southern-bridge-hong-kong>)
- [主跨及斜坡設計](<https://www.hewson-consulting.com/projects/tseung-kwan-o-southern-footbridge-2/>)
- [南橋實景](<https://www.youtube.com/watch?v=s0IUhoYbsCY>)
- [橋身與兩岸航拍](<https://www.archina.com/index.php?a=show&g=portal&id=10462&m=index>)
- [地圖輪廓](<https://www.openstreetmap.org/way/1068263999>)

## K11 MUSEA · `k11`

- [KPF 外牆綠化說明](<https://www.kpf.com/project/k11-musea>)
- [KPF / RLP 建築及立面相片](<https://www.archdaily.com/927244/k11-musea-hong-kong-kpf-plus-rlp>)
- [建築師圖與照片](<https://www.kpf.com/project/victoria-dockside>)
- [入口、綠牆和露天空間](<https://www.k11musea.com/zh-cn/art-and-culture/architecture/>)
- [石灰岩飾面](<https://stonebyportugal.com/en/projetos/k11-musea-2/>)
- [7樓波希米亞花園](<https://www.laab.pro/en/work/bohemian-garden/>)
- [退台花園與草坪](<https://www.fieldoperations.net/project/k11-musea>)
- [8樓溫室與種植台](<https://www.laab.pro/en/work/nature-discovery-park/>)
- [天台種植平面及航拍](<https://www.iflaapr.com/sites/default/files/content-files/2021%20LA%20%26%20Luminary%20Awards/IFLA%20LA%20Awards%202021%20e-publication_compressed.pdf#page=188>)
- [海濱通道](<https://www.leighorange.com/project/visual-corridor-artwork-victoria-dockside/>)
- [Art House 大堂設計](<https://www.oft.studio/projects/cozy-cottage-design-new-retail>)
- [海濱金立方](<https://www.oma.com/projects/kube>)
- [地圖輪廓](<https://www.openstreetmap.org/way/1044263638>)
- [景觀設計方提交的平面、航拍與完工照片](<https://web.archive.org/web/20250621040756/https://iflaapr.org/sites/default/files/content-files/2021%20LA%20%26%20Luminary%20Awards/IFLA%20LA%20Awards%202021%20e-publication_compressed.pdf#page=188>)
- [香港旅發局波希米亞花園照片](<https://www.discoverhongkong.com/tc/place-to-go/travel.guide-k11-musea.html>)

## 香港文華東方酒店 · `mandarin`

- [酒店外觀與地址](<https://www.mandarinoriental.com/en/hong-kong/victoria-harbour/gallery>)
- [建築師項目檔案](<https://www.leighorange.com/wp-content/uploads/2026/08/Commercial-Lifestyle_20260920.pdf#page=34>)
- [石階、地氈及門廊燈飾照片](<https://princeoftravel.com/reviews/mandarin-oriental-hong-kong/>)
- [石材立面與窗格](<https://commons.wikimedia.org/wiki/Category:Exterior_of_Mandarin_Oriental,_Hong_Kong>)
- [基座與酒店塔身](<https://www.openstreetmap.org/way/42293822>)
- [遮打道行人天橋](<https://www.openstreetmap.org/way/242113674>)

來源索引另有 13 筆檔名與網址對照。

## 啟德主場館 · `kaitak`

- [鋁板與通風口實景](<https://www.istructe.org/structural-awards/projects/2025/kai-tak-stadium,-kai-tak-sports-park/>)
- [主場館官方資料](<https://www.kaitaksportspark.com.hk/tc/venues-spaces/kai-tak-stadium>)
- [建築師照片](<https://populous.com/showcases/kai-tak-sports-park>)
- [幕牆與開合屋頂](<https://www.arup.com/en-us/projects/kai-tak-stadium/>)
- [屋頂開口尺寸](<https://www.sbp.de/en/project/kai-tak-sports-park/>)
- [F 閘與入口實景](<https://commons.wikimedia.org/wiki/File:Kai_tak_stadium_entrance.jpg>)
- [官方閘口平面](<https://hksevens.com/assets/uploads/uploads/images/250312_KTS-Map-General-Ticket-app-v2.8.pdf>)
- [地圖輪廓](<https://www.openstreetmap.org/way/609099609>)

## 香港體育館（紅館） · `coliseum`

- [紅館資料](<https://www.lcsd.gov.hk/tc/hkc/aboutus/abouthongkongcoliseum.html>)
- [四面入口與廣場實景](<https://www.gohk.gov.hk/en/spots/spot_detail.php?spot=Hong+Kong+Coliseum>)
- [入口雨棚與看台實景](<https://fpf.ccidahk.gov.hk/en/location/detail.php?id=34>)
- [工務司署透視圖](<https://www.mplus.org.hk/tc/collection/objects/photograph-perspective-drawing-hong-kong-coliseum-19721983-hong-kong-ca15-1/>)
- [建築剖面](<https://visuallexicon.wordpress.com/2017/10/10/hong-kong-coliseum/>)
- [地圖輪廓](<https://www.openstreetmap.org/way/33613733>)
- [現況外觀及廣場實景（Wikimedia Commons）](<https://commons.wikimedia.org/wiki/Category:Hong_Kong_Coliseum>)

來源索引另有 3 筆檔名與網址對照。

## 香港太空館 · `space`

- [館舍與東西兩翼](<https://hk.space.museum/tc/web/spm/about-us.html>)
- [館方外觀照片](<https://hk.space.museum/image/homepage_banner/homepage001.jpg>)
- [紅磚台階及入口實景](<https://www.discoverhongkong.com/content/dam/dhk/data/poi/media/h/hong-kong-space-museum/hong-kong-space-museum-01.jpg>)
- [入口與觸覺設施](<https://hk.space.museum/tc/web/spm/visit-and-facilities.html>)
- [穹頂及西翼輪廓](<https://www.openstreetmap.org/way/184731572>)
- [館舍用地](<https://www.openstreetmap.org/way/184731574>)

來源索引另有 21 筆檔名與網址對照。

## 香港文化中心 · `cultural`

- [館方外觀及門廊實景](<https://www.hkculturalcentre.gov.hk/en/hkcc/aboutus/asketchofthecentre.html>)
- [音樂廳剖面](<https://www2.lcsd.gov.hk/en/tech/common/venue_drawing/hkcc-ch-dwg.pdf#page=2>)
- [大劇院剖面](<https://www2.lcsd.gov.hk/en/tech/common/venue_drawing/hkcc-gt-dwg.pdf#page=2>)
- [場地平面](<https://www.hkculturalcentre.gov.hk/en/hkcc/common/images/Maps/HKCC%20Site%20Map_202212.pdf>)
- [梳士巴利道入口](<https://cdn.nolimits.hk/wp-content/uploads/2019/02/25162708/hkcc-accessible-route-web.pdf>)
- [主樓輪廓](<https://www.openstreetmap.org/way/37664345>)
- [主樓、劇院和廣場平面](<https://www.lcsd.gov.hk/en/hkcc/common/b5/hiring/files/HKCC%20Site%20Map%20%28Jun%202024%29.pdf#page=1>)
- [音樂廳剖面](<https://www.lcsd.gov.hk/en/tech/common/venue_drawing/hkcc-ch-dwg.pdf#page=2>)
- [大劇院剖面](<https://www.lcsd.gov.hk/en/tech/common/venue_drawing/hkcc-gt-dwg.pdf#page=2>)
- [館方外觀相冊](<https://www.lcsd.gov.hk/en/hkcc/aboutus/asketchofthecentre.html>)

來源索引另有 11 筆檔名與網址對照。

## 戲曲中心 · `xiqu`

- [建築師實景及構造圖](<https://reveryarchitecture.com/projects/xiqu-centre/>)
- [抬升劇院及幕牆](<https://rlp.asia/en/project/xiqu-centre/>)
- [鋁片工程節點](<https://www.usmodernist.org/AJ/A-2019-05.pdf#page=68>)
- [中庭座席及行人動線](<https://webmedia.westkowloon.hk/documents/xc_atrium_floorplan_202408.pdf>)
- [建築師平面與剖面](<https://www.archdaily.com/912940/xiqu-centre-revery-architecture>)
- [主樓輪廓](<https://www.openstreetmap.org/way/545997140>)
- [外觀、中庭穹頂及夜景實景（Wikimedia Commons）](<https://commons.wikimedia.org/wiki/Category:Xiqu_Centre>)

來源索引另有 7 筆檔名與網址對照。

## 香港故宮文化博物館 · `palace`

- [館方建築介紹](<https://www.hkpm.org.hk/en/about/the-building>)
- [落成外觀照片及建築平剖面](<https://www.archdaily.com/993693/hong-kong-palace-museum-rocco-design-architects-associates>)
- [三座中庭及懸挑工程](<https://www.arup.com/projects/hong-kong-palace-museum/>)
- [曲面鋁板外牆](<https://www.wahtungfacade.com/en/projects/%E6%95%85%E5%AE%AE%E6%96%87%E5%8C%96%E5%8D%9A%E7%89%A9%E9%A4%A8->)
- [展館樓層及廣場導覽](<https://www.hkpm.org.hk/files/guide-map/HKPM_GuideMap_2024_V.24-1723445296.pdf>)
- [主樓屋頂輪廓](<https://www.openstreetmap.org/way/791245504>)
- [環評附圖，PDF 第 41–46 頁](<https://www.epd.gov.hk/eia/files/applications/en/pp_237/eia_1820/progress/action_170812/HKPM.pdf#page=42>)
- [外觀、朱紅正門、廣場長廊與三座中庭實景（Wikimedia Commons）](<https://commons.wikimedia.org/wiki/Category:Hong_Kong_Palace_Museum>)

來源索引另有 9 筆檔名與網址對照。

## 環球貿易廣場 · `icc`

- [KPF 建築師資料](<https://www.kpf.com/project/international-commerce-centre>)
- [高度、結構及工程介紹](<https://www.arup.com/en-us/projects/international-commerce-center/>)
- [幕牆模組和龍尾](<https://www.archdaily.com/250681/international-commerce-centre-kpf>)
- [實景、剖面與九龍站總平面](<https://www.architecturalrecord.com/articles/7887-international-commerce-centre>)
- [塔身平面與方向](<https://www.openstreetmap.org/way/25590249>)

來源索引另有 16 筆檔名與網址對照。

## 山頂凌霄閣 · `peak`

- [Farrells 建築師實景](<https://farrells.com/project/peak-tower/>)
- [現有摩天台與纜車沿革](<https://www.thepeak.com.hk/en/heritage/history-of-the-peak-tower>)
- [2006 年擴建剖面與三座露台](<https://www.hkengineer.org.hk/issue/vol34-oct2006/cover_story/>)
- [露台平面及工程照片](<https://www.building.hk/feature/2007_0618peaktower.pdf#page=5>)
- [第六代車身照片及軌道資料](<https://oitaf2024.com/wp-content/uploads/2024/07/OITAF-Congress-2024_Samuel-LEE_presentation-powerpoint-LOW.pdf#page=18>)
- [凌霄閣平面定位](<https://www.openstreetmap.org/way/143716612>)
- [山頂斜坡軌線](<https://www.openstreetmap.org/way/4338940>)
- [山脊高程取樣](<https://elevation3d.arcgis.com/arcgis/rest/services/WorldElevation3D/Terrain3D/ImageServer>)
- [OSM 1117280223](<https://www.openstreetmap.org/way/1117280223>)
- [營運方工程簡報，第六代纜車及軌道規格](<https://oitaf2024.com/wp-content/uploads/2024/07/OITAF-Congress-2024_Samuel-LEE_presentation-powerpoint-LOW.pdf#page=22>)

來源索引另有 9 筆檔名與網址對照。

## 大館（前中區警署建築群） · `taikwun`

- [落成樓層平面、剖面與實景](<https://www.herzogdemeuron.com/projects/296-tai-kwun-centre-for-heritage-art/>)
- [大館各座歷史建築與照片](<https://app.taikwun.hk/en/about/heritage-conservation/buildings>)
- [古蹟導覽與各入口](<https://www.taikwun.hk/en/map-and-directory>)
- [警察總部北立面](<https://www.taikwun.hk/tactile-audio-interactive-experience/en-US/police-headquarters-block-north-elevation-the-making-of-authority-in-architecture>)
- [營房四層拱廊](<https://www.taikwun.hk/tactile-audio-interactive-experience/en-US/barrack-block-witnessing-the-polices-early-development>)
- [鑄鋁幕牆工程及構件尺寸](<https://www.arup.com/globalassets/downloads/arup-journal/arup-journal-2020-issue-2.pdf#page=6>)
- [第四座古蹟最新工程紀錄](<https://www.taikwun.hk/en/about/heritage-conservation/construction-updates>)
- [建築群地理外框](<https://www.openstreetmap.org/way/591035975>)
- [古物諮詢委員會 2026 年 2 月工程進度](<https://www.aab.gov.hk/filemanager/aab/common/212meeting/aab_17_2025-26-a-en.pdf#page=1>)

來源索引另有 49 筆檔名與網址對照。

## 香港大學本部大樓 · `hku`

- [法定古蹟沿革及庭院實景](<https://www.amo.gov.hk/tc/heritage-trails/hku-heritage-sights-and-sites/hku-heritage/index.html>)
- [1910 年北立面和一樓原圖](<https://www.alumni.hku.hk/gwhk/ch2.pdf#page=9>)
- [四院現況平面和陸佑堂](<https://www.civil.hku.hk/cpd/laram/Innotech_Forum_Venue_New.pdf#page=1>)
- [正門花崗石梯實景](<https://www.cedars.hku.hk/registration-and-induction/files/Registration_Route.pdf#page=2>)
- [陸佑堂室內實景](<https://caes.hku.hk/conference2026/files/2026/05/LYH-1024x768.jpeg>)
- [港大文物與校園實景](<https://www.giving.hku.hk/named-building/main-building>)
- [地圖輪廓及四個內院](<https://www.openstreetmap.org/relation/2424275>)
- [香港古物古蹟辦事處港大古蹟資料與內院照片](<https://www.amo.gov.hk/en/heritage-trails/hku-heritage-sights-and-sites/hku-heritage/index.html>)

來源索引另有 24 筆檔名與網址對照。

## 香港摩天輪 · `wheel`

- [摩天輪及海濱公園](<https://www.hkow.hk/zh-hk>)
- [製造商尺寸與營運實景](<https://www.dutchwheels.com/en/portfolio/hong-kong-observation-wheel>)
- [雙輪緣、支架與吊艙工程圖](<https://www.hfc.org.hk/filemanager/files/TFHK_20140519_ppt_item4.pdf#page=9>)
- [月台及海濱用地平面](<https://www.hfc.org.hk/filemanager/files/TFHK_20160525_ppt_item5.pdf#page=37>)
- [水晶吊艙](<https://www.aia.com.hk/zh-hk/aia-alta/privilege-observation-wheel-crystal-gondola>)
- [夜間燈光](<https://www.geg.asia/aboutus>)
- [基座地圖定位](<https://www.openstreetmap.org/way/323202868>)
- [第九號公共碼頭雨棚](<https://www.canon.com.hk/en/club/article/itemDetail.do?itemId=10316>)
- [第十號公共碼頭現況照片](<https://commons.wikimedia.org/wiki/File:Hong_Kong_Public_Pier_10,_Central_2025.jpg>)
- [維基共享資源香港摩天輪日夜景實景](<https://commons.wikimedia.org/wiki/Category:Hong_Kong_Observation_Wheel>)

來源索引另有 10 筆檔名與網址對照。

## 嗇色園黃大仙祠 · `wts`

- [嗇色園歷史與殿宇](<https://www2.siksikyuen.org.hk/en/aboutssy/history>)
- [軸線、牌坊、屋脊及殿內照片](<https://www.eduhk.hk/religious-buildings/ssy-teachers.html>)
- [園區平面](<https://www.tichk.org/sites/default/files/2021-03/2018_12_03c.pdf#page=2>)
- [雲龍階石的彩繪](<https://www.youtube.com/watch?v=TKKSouWYZaM>)
- [從心苑蓮池觀音](<https://www2.siksikyuen.org.hk/religious-affairs/news/content/2024/01/30/6ab212ca-fa8e-4538-9f76-042191b91c85>)
- [園林及大殿現況](<https://scholars.cityu.edu.hk/ws/portalfiles/portal/316851636/308451688.pdf#page=7>)
- [大殿輪廓](<https://www.openstreetmap.org/way/264463013>)

## 美荷樓 · `mhh`

- [歷史建築與活化項目](<https://www.heritage.gov.hk/tc/about-us/revitalisation-scheme/mei-ho-house/index.html>)
- [原建築測繪平面與立面](<https://www.heritage.gov.hk/filemanager/heritage/sc/content_56/Resource_kit_Mei_Ho_House.pdf#page=38>)
- [保育方案與新中座平面](<https://www.amo.gov.hk/filemanager/amo/common/form/MHH-HIA.pdf#page=70>)
- [竣工外觀及公共走廊](<https://www.bd.gov.hk/doc/en/resources/codes-and-references/code-and-design-manuals/heritage_2021.pdf#page=136>)
- [庭院、茶座及花槽實景](<https://fpf.ccidahk.gov.hk/tc/location/detail.php?id=1654>)
- [生活館現況及示範單位](<https://www.yha.org.hk/zh/our-services/mei-ho-house-revitalisation-project/exhibition/>)
- [地圖輪廓](<https://www.openstreetmap.org/way/151356145>)
- [活化地下、低層和標準層圖則](<https://www.amo.gov.hk/filemanager/amo/common/form/MHH-HIA.pdf#page=69>)

## 天壇大佛 · `tian`

- [寶蓮禪寺佛像造型、鑄造及修復紀錄](<https://www.plm.org.hk/eng/buddha.php>)
- [主殿剖面和施工照片](<https://www.hkengineer.org.hk/upload/issue/13864/pdf/60ed3bac92279.pdf#page=37>)
- [佛身 26.4 米與木魚峰](<https://www.islands.gov.hk/en/explores-tai-o-tian-tan-buddha-statue.php>)
- [地政總署 5 米地形資料](<https://data.gov.hk/en-data/dataset/hk-landsd-openmap-5m-grid-dtm>)
- [昂坪廣場、地壇與大佛中軸](<https://www.tourism.gov.hk/resources/tc_chi/paperreport_doc/legco/2008-01-09/PWSC_2007-08_67_tchi.pdf#page=9>)
- [佛像修復後實景](<https://commons.wikimedia.org/wiki/File:Tian_Tan_Buddha_2023081302.jpg>)
- [壇台及石階地圖輪廓](<https://www.openstreetmap.org/way/45659816>)
- [224759250](<https://www.openstreetmap.org/way/224759250>)
- [1445426652](<https://www.openstreetmap.org/way/1445426652>)

## 大澳涌棚屋與大涌橋 · `taio`

- [吊橋、引橋及橋頭實景](<https://www.islands.gov.hk/en/explores-tai-o-tai-chung-bridge-tai-o-creek-pedestrian-bridge.php>)
- [棚屋、棚頭及落水梯](<https://www.islands.gov.hk/en/explores-tai-o-tai-o-stilt-houses.php>)
- [街市街一號歷史建築評估](<https://www.aab.gov.hk/filemanager/aab/en/content_4/20130627_en.pdf#page=6>)
- [地政總署大澳地形圖](<https://www.landsd.gov.hk/doc/en/mapping/ehkg/MapPages/GeoPDF/IS08_TaiO.pdf>)
- [地政總署航照](<https://portal.csdi.gov.hk/csdi-webpage/apidoc/ImageryMapAPI>)
- [地政總署 5 米地形模型](<https://data.gov.hk/en-data/dataset/hk-landsd-openmap-5m-grid-dtm>)
- [棚屋研究與測繪平面](<https://ira.lib.polyu.edu.hk/handle/10397/112613>)
- [街道、橋梁與地圖輪廓](<https://www.openstreetmap.org/way/507688251>)

## 中環街市 · `cm`

- [活化後的建築和街道實景](<https://www.ura.org.hk/en/project/heritage-preservation-and-revitalisation/central-market>)
- [古物諮詢委員會歷史建築評估](<https://www.aab.gov.hk/filemanager/aab/common/historicbuilding/en/599_Appraisal_En.pdf>)
- [街道、步行系統和保育圖則](<https://www.tpb.gov.hk/en/uploads/MPC/general/3-19_MainPaper.pdf>)
- [立面、剖面和三層軸測](<https://static1.squarespace.com/static/591e6a001b631bff6312f919/t/644341135849fc12ad893e84/1682129263187/HKIPJ2022.pdf#page=60>)
- [水磨石樓梯及復修記錄](<https://www.chinachemgroup.com/news/lifeplus-magazine/issue/02/central-markets-restoration/>)
- [天井、檔位和通道的營運方圖則](<https://www.centralmarket.hk/data/data-local/download/Central%20Market%20Event%20Venue%20Application%20Form%20-%2020250731.pdf#page=9>)
- [屋頂俯拍與室內設計](<https://www.archify.com/hk/archifynow/green-property-developers-environmental-design-green-building-central-market-shadow-design>)
- [地圖輪廓](<https://www.openstreetmap.org/way/988672084>)
- [保留檔位數量、組別與活化審議紀錄](<https://www.tpb.gov.hk/en/meetings/MPC/Minutes/m565mpc_e.pdf#page=30>)

來源索引另有 15 筆檔名與網址對照。

## 星光大道 · `avenue`

- [景觀設計及平面](<https://www.fieldoperations.net/project/avenue-of-the-stars>)
- [曲面花架結構](<https://www.eocengineers.com/projects/avenue-of-stars-salisbury-gardens-398/>)
- [海旁小亭](<https://www.e-architect.com/hong-kong/harbour-kiosk-by-the-entrance-to-the-avenue-of-stars-hong-kong>)
- [棧道走線](<https://www.openstreetmap.org/way/667356811>)
- [OpenStreetMap 667673539](<https://www.openstreetmap.org/way/667673539>)
- [OpenStreetMap 1103355691](<https://www.openstreetmap.org/way/1103355691>)
- [Esri World Imagery 航拍對位](<https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer>)
- [外觀參考 1](<https://www.eocengineers.com/cdn-cgi/image/format%3Davif/wp-content/uploads/2022/09/Avenue-of-Stars_Large_1.jpg>)
- [外觀參考 2](<https://images.squarespace-cdn.com/content/v1/5260d046e4b0c0ba62540470/1548849524157-VLTT6IW5D5JH6EWFSHDR/Trellis.jpg>)
- [外觀參考 3](<https://cdn.i-scmp.com/sites/default/files/styles/1020x680/public/d8/images/methode/2020/03/31/3651fae0-5506-11ea-8948-c9a8d8f9b667_image_hires_060254.jpg?itok=hDdrHeix&v=1585605789>)
- [外觀參考 4](<https://www.ourchinastory.com/images/content/hong-kong/2022/04/%E7%95%B6%E4%BB%A3%E4%B8%AD%E5%9C%8B-%E9%A3%9B%E5%87%A1%E9%A6%99%E6%B8%AF-%E7%95%B6%E5%B9%B4%E4%BB%8A%E6%97%A5%E8%B5%B0%E9%80%B2%E6%98%9F%E5%85%89%E5%A4%A7%E9%81%93%E8%BF%BD%E8%B9%A4%E6%9D%8E%E5%B0%8F%E9%BE%8D%E6%A2%85%E8%89%B7%E8%8A%B36_x1.jpg>)
- [外觀參考 5](<https://lovelifehkg.com/documents/img/2019/01/avenue-of-stars-2019-02.jpg>)

## 香港麗晶酒店 · `regent`

- [酒店外觀與噴泉入口](<https://hongkong.regenthotels.com/wp-content/uploads/sites/266/2025/10/Regent-Hong-Kong-Fact-Sheet-EN-2025-1.pdf#page=2>)
- [酒店資料](<https://hongkong.regenthotels.com/>)
- [地界與平台](<https://www.openstreetmap.org/way/184694956>)
- [客房折線](<https://www.openstreetmap.org/way/100220083>)
- [OpenStreetMap 184733408](<https://www.openstreetmap.org/way/184733408>)
- [Esri World Imagery 航拍對位](<https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer>)
- [外觀參考 1](<https://aws-a.medias-ccifi.org/fileadmin/_processed_/b/c/csm_Regent_31cef9dcb2.jpg>)
- [外觀參考 2](<https://i.insider.com/65d6643cf533b039a885cc7a?auto=webp&format=jpeg&width=800>)
- [外觀參考 3](<https://kitlindacat.com/wp-content/uploads/2023/04/regent-hong-kong_2.jpg?w=800>)
- [外觀參考 4](<https://d1ef7ke0x2i9g8.cloudfront.net/hong-kong/_1200x630_crop_center-center_82_none/The-Beat-Stays_-Regent-Hong-Kong-a-Welcome-Return-of-Serenity-and-Luxury-1.jpg?mtime=1724223400>)

## 香港瑰麗酒店 · `rosewood`

- [建築師設計及立面](<https://www.kpf.com/project/rosewood-hong-kong>)
- [發展項目及樓高](<https://www.k11atelier.com/hk/victoria-dockside/premises-info/>)
- [塔樓平面](<https://www.openstreetmap.org/way/668219664>)
- [OpenStreetMap 693489168](<https://www.openstreetmap.org/way/693489168>)
- [Esri World Imagery 航拍對位](<https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer>)
- [外觀參考 1](<https://www.cathaypacific.com/content/dam/focal-point/cx/inspiration/2019/12/Avenue-of-Star_CEDAR-CATHAY-TST-DERRY-AINSWORTH-HI-RES-0170.renditionimage.900.900.jpg>)
- [外觀參考 2](<https://s3.amazonaws.com/images.skyscrapercenter.com/thumbs/68812_500x650.jpg>)
- [外觀參考 3](<https://i.pinimg.com/originals/92/86/49/928649ae955b0a9afe1fb5b6858ecfcf.jpg>)
- [外觀參考 4](<https://www.hommesmalaysia.com/_next/image?q=75&url=https%3A%2F%2Fwww.datocms-assets.com%2F95287%2F1710912923-victoria-dockside_02-scaled-jpg.webp%3Fauto%3Dformat%252Ccompress%26cs%3Dsrgb&w=1920>)
- [外觀參考 5](<https://ak-d.tripcdn.com/images/1mi2m224x98m2kbz2B315_Q90.jpg?proc=source%2Ftrip>)

## 香港藝術館 · `hkmoa`

- [發展局 · 改建設計與現場照片](<https://www.devb.gov.hk/en/home/my_blog/index_id_373.html>)
- [建築署 · 平面及立面](<https://www.archdaily.com/944097/expansion-and-renovation-of-the-hong-kong-museum-of-art-architectural-services-department>)
- [建築輪廓](<https://www.openstreetmap.org/way/37664699>)

相片網址見 sources.json。航拍只用於比對輪廓，參看 [Esri World Imagery](https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer)。

## 半島酒店 · `peninsula`

- [半島酒店資料](<https://www.peninsula.com/-/media/news-room/2025/phk/hotel-factsheet_en.pdf>)
- [酒店外觀與車庭](<https://www.peninsula.com/-/media/01-hong-kong-property/meetings-and-events-factsheet-14012024.pdf#page=2>)
- [酒店主樓輪廓](<https://www.openstreetmap.org/way/120833435>)
- [塔樓輪廓](<https://www.openstreetmap.org/way/152073879>)

相片網址見 sources.json。航拍只用於比對輪廓，參看 [Esri World Imagery](https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer)。

## 1881 Heritage（前水警總部） · `heritage`

- [古蹟圖則及報時塔、馬廄近照](<https://www.amo.gov.hk/en/heritage-trails/maritime-silk-road-trail/theme-2/former-marine-police-headquarters-compound/index.html>)
- [古物古蹟辦事處測繪平面](<https://www.amo.gov.hk/filemanager/amo/common/form/plan/plan_51.pdf>)
- [已建平台、景觀及立面對照圖](<https://www.tpb.gov.hk/en/papers/MPC/TWK/A_K1_260/A_K1_260_Plans.pdf#page=6>)
- [營運方各層圖與海圖廣場](<https://www.1881heritage.com/floorplan.php>)
- [活化建築師項目與實景](<https://www.atdesign.hk/project/1881-heritage-tsim-sha-shui-kowloon-retail-conservation-monument/>)
- [舊九龍消防局與宿舍歷史建築評估](<https://www.aab.gov.hk/filemanager/aab/common/historicbuilding/en/360_Appraisal_En.pdf>)
- [實景照片與各層動線](<https://fpf.ccidahk.gov.hk/en/location/detail.php?id=1546>)
- [地政總署航空影像](<https://portal.csdi.gov.hk/csdi-webpage/apidoc/ImageryMapAPI>)
- [2025 年城規會綜合發展區檢討](<https://www.tpb.gov.hk/uploads/page/meetings/20250523/2025_CDA_Review_MPC_Appendix.pdf#page=15>)

來源索引另有 12 筆檔名與網址對照。

## 力寶中心 · `lippo`

- [Wong & Ouyang 的落成相片](<https://www.wongouyang.com/projects/lippo-centre/>)
- [Paul Rudolph Institute 的全套圖紙及落成照片](<https://www.paulrudolph.institute/198406-lippo>)
- [M+ 收藏的首層平面及行人系統](<https://www.mplus.org.hk/en/collection/objects/first-floor-plan-bond-centre-now-lippo-centre-19841988-queensway-admiralty-hong-kong-ca16-7-5/>)
- [第四層平面與柱網](<https://www.mplus.org.hk/en/collection/objects/fourth-floor-plan-bond-centre-now-lippo-centre-19841988-queensway-admiralty-hong-kong-ca16-7-10/>)
- [一座中層幕牆凹口](<https://www.mplus.org.hk/en/collection/objects/twenty-first-to-twenty-third-floor-plan-tower-one-bond-centre-now-lippo-centre-19841988-queensway-admiralty-hong-kong-ca16-7-16/>)
- [二座中層幕牆凹口](<https://www.mplus.org.hk/en/collection/objects/twenty-second-to-twenty-fifth-floor-plan-tower-two-bond-centre-now-lippo-centre-19841988-queensway-admiralty-hong-kong-ca16-7-29/>)
- [海濱側入口、大堂和水池構造草圖](<https://www.mplus.org.hk/en/collection/archives/drawings-bond-centre-now-lippo-centre-19841988-queensway-admiralty-hong-kong-ca8-7-1/>)
- [地政總署地形圖及建築輪廓](<https://static.csdi.gov.hk/csdi-webpage/apidoc/TopographicMapAPI>)
- [維基共享資源力寶中心現況與瀑布實景](<https://commons.wikimedia.org/wiki/Category:Lippo_Centre,_Hong_Kong>)

來源索引另有 14 筆檔名與網址對照。

## 西港城 · `western`

- [古物古蹟辦事處古蹟檔案及屋頂照片](<https://www.amo.gov.hk/en/historic-buildings/monuments/hong-kong-island/monuments_42/index.html>)
- [古蹟範圍與街道的 1:500 測繪圖](<https://www.epd.gov.hk/eia/files/applications/en/pp_991/dir_6172/profile/2254%20Western%20Market_PP_Final_ENG%20text_20250627_FULL%20clean.pdf#page=37>)
- [市區重建局保育記錄、弧拱與室內照片](<https://www.ura.org.hk/en/project/heritage-preservation-and-revitalisation/western-market>)
- [大舞臺的宴會廳、窗花和鋼桁架照片](<https://www.clubone.com.hk/tgs.html>)
- [地政總署地形圖](<https://static.csdi.gov.hk/csdi-webpage/apidoc/TopographicMapAPI>)
- [市區重建局翻修前航拍](<https://www.ura.org.hk/f/publication/8640/Operating%20Review.pdf#page=29>)

來源索引另有 27 筆檔名與網址對照。

## 彩虹邨 · `choi`

- [地政總署建築物輪廓、屋頂和地面標高](<https://portal.csdi.gov.hk/csdi-webpage/metadata/landsd_rcd_1637211194312_35158/html>)
- [原設計團隊的屋邨圖則及檔案](<https://www.mplus.org.hk/en/collection/archives/drawings-and-photographic-materials-choi-hung-estate-19591964-clear-water-bay-road-wong-tai-sin-hong-kong-ca71-2/>)
- [規劃署停車場位置和出入口照片](<https://www.tpb.gov.hk/en/papers/MPC/K/A_K_18/A_K_18_plans.pdf#page=3>)
- [屋邨出入口、球場與金碧街市實景](<https://tyr-jour.hkbu.edu.hk/2023/12/12/a-glimpse-inside-hong-kongs-iconic-choi-hung-estate-amidst-redevelopment-talks/>)
- [地政總署航空影像](<https://portal.csdi.gov.hk/csdi-webpage/apidoc/ImageryMapAPI>)

來源索引另有 57 筆檔名與網址對照。

## 青馬大橋 · `tsingma`

- [路政署橋跨、橋塔及雙層橋面資料](<https://www.hyd.gov.hk/tc/information_corner/hyd_factsheets/doc/C_Tsing_Ma_Bridge.pdf>)
- [工程團隊的索塔立面與橋面剖面](<https://www.wcu.edu/pmi/1997/97CO02.PDF#page=3>)
- [橋樑設計顧問日夜實景照片](<https://yee.co.uk/tsing-ma-bridge-hong-kong/>)
- [地政總署地形及航拍](<https://portal.csdi.gov.hk/csdi-webpage/apidoc/ImageryMapAPI>)
- [地政總署五米數碼地面模型](<https://portal.csdi.gov.hk/csdi-webpage/dataset/landsd_rcd_1638158088368_93806>)
- [地政總署地形圖](<https://static.csdi.gov.hk/csdi-webpage/apidoc/TopographicMapAPI>)

來源索引另有 49 筆檔名與網址對照。

## 南蓮園池 · `nanlian`

- [教育局圓滿閣、子午橋與各木構建築資料](<https://www.edb.gov.hk/attachment/tc/curriculum-development/kla/pshe/references-and-resources/ethics-and-religious-studies/Nan_Lian_Garden/3iv.pdf>)
- [志蓮淨苑文化部的園池軸線和佈局說明](<https://www.edb.gov.hk/attachment/tc/curriculum-development/kla/pshe/references-and-resources/ethics-and-religious-studies/Nan_Lian_Garden/data1.pdf#page=5>)
- [發展局樹木與景觀地圖](<https://www.greening.gov.hk/filemanager/greening/en/content_94/Kln4_20150202_d.pdf#page=10>)
- [施工方的園池、木構與瀑布實景](<https://www.hiphing.com.hk/en/projects/details.php?id=6>)
- [地政總署地形與航拍](<https://portal.csdi.gov.hk/csdi-webpage/apidoc/ImageryMapAPI>)
- [OpenStreetMap 園區、連橋及遊徑](<https://www.openstreetmap.org/way/86041251>)
- [五米高程](<https://portal.csdi.gov.hk/csdi-webpage/dataset/landsd_rcd_1638158088368_93806>)

來源索引另有 333 筆檔名與網址對照。

## 尖沙咀天星碼頭 · `ferry`

- [海濱事務委員會的現有碼頭照片與平剖面底圖](<https://www.hfc.org.hk/filemanager/files/TFKLN_20110531_ppt_item3b.pdf#page=6>)
- [經營方的北星號船身尺度與照片](<https://www.eeb.gov.hk/sites/default/files/en/node5762/0236_StarFerry_FR_ES_ENG.pdf#page=9>)
- [既有登船通道、浮躉與船艙實景](<https://railtravelstation.com/star-ferry-the-star-ferry-company-central-to-tsim-sha-tsui-by-star-ferry-lower-deck/>)
- [地政總署地形與航拍](<https://portal.csdi.gov.hk/csdi-webpage/apidoc/ImageryMapAPI>)
- [兩翼碼頭的開放歷史](<https://www.cityintime.hk/en/article/tsim-sha-tsui-clock-tower-ca-1937/>)
- [地政總署數碼地圖](<https://static.csdi.gov.hk/csdi-webpage/apidoc/TopographicMapAPI>)

來源索引另有 224 筆檔名與網址對照。

## 合和中心 · `hopewell`

- [業主立面與樓層表](<https://hopewellcentre.com/eng/pdf/HC_Brochure.pdf#page=7>)
- [典型辦公層與兩部觀景升降機](<https://www.hopewellcentre.com/eng/pdf/HC_Floorplan_Office_Eng.pdf>)
- [屋宇署的首層公共通道圖](<https://www.bd.gov.hk/doc/tc/resources/codes-and-references/public-open-space/HK/HKE95-map.pdf>)
- [塔冠、圓池與現況航拍](<https://www.discoverhongkong.com/eng/place-to-go/travel.guide-hopewell-centre.html>)
- [結構設計與高差](<https://www.istructe.org/journal/volumes/volume-59-(published-in-1981)/issue-1/hopewell-centre,-hong-kong/>)
- [地圖圓塔輪廓](<https://www.openstreetmap.org/way/88391069>)
- [62樓餐廳實景](<https://www.discoverhongkong.com/eng/place-to-go/travel.guide-the-grand-buffet.html>)
- [7 樓高程](<https://www.tpb.gov.hk/en/papers/MPC/HK/A-H5-412/A-H5-412B%20Appendix-b.pdf#page=36>)
- [CTBUH 高度](<https://www.skyscrapercenter.com/building/id/1325>)
- [維基共享資源合和中心外觀、入口與夜景實景](<https://commons.wikimedia.org/wiki/Category:Hopewell_Centre,_Hong_Kong>)
- [2026 年皇后大道東入口照片](<https://commons.wikimedia.org/wiki/File:HK_WC_灣仔_Wan_Chai_合和中心_Hopewell_Centre_mall_ground_floor_entrance_January_2026_N13P_01.jpg>)

來源索引另有 197 筆檔名與網址對照。

## 中環廣場 · `plaza`

- [業主圖集與報時燈](<https://www.centralplaza.com.hk/>)
- [業主技術手冊 第 3.2–3.3](<https://www.centralplaza.com.hk/wp-content/uploads/2022/12/Technical-Fitting-Out-Guides-MK-FRD010Rev.7.pdf>)
- [幕牆及尖頂實景](<https://commons.wikimedia.org/wiki/File:Hong_Kong_Convention_and_Exhibition_Centre_200906(cropped).jpg>)
- [主樓輪廓](<https://www.openstreetmap.org/way/27087018>)
- [裙樓](<https://www.openstreetmap.org/way/1064828773>)
- [噴泉](<https://www.openstreetmap.org/way/1059821099>)
- [行人天橋](<https://www.openstreetmap.org/way/107497681>)

## 終審法院大樓 · `cfa`

- [文物影響評估 第 2.7 節](<https://www.legco.gov.hk/yr11-12/chinese/panels/ajls/papers/aj0710cb4-47-1-ec.pdf#page=29>)
- [古物古蹟辦事處](<https://www.amo.gov.hk/en/historic-buildings/monuments/hong-kong-island/monuments_26/index.html>)
- [正義女神尺寸](<https://app7.legco.gov.hk/rpdb/en/uploads/2002-2003/IN/IN26_02-03_20030520_en.pdf#page=4>)
- [現址及入口](<https://www.hkcfa.hk/en/faqs/cfa_bldg/index.html>)
- [西面與屋頂](<https://commons.wikimedia.org/wiki/File:Court_of_Final_Appeal_Building.jpg>)
- [柱廊](<https://commons.wikimedia.org/wiki/File:Legislative_Council_building.JPG>)
- [輪廓](<https://www.openstreetmap.org/way/42293414>)

## 交易廣場 · `exchange`

- [建築師及層數](<https://web.p-t-group.com/en/project-detail.php?projects_id=2>)
- [M+ 圖則目錄](<https://www.mplus.org.hk/en/collection/archives/drawings-exchange-square-19831988-hong-kong-ca12-2/>)
- [富臨閣](<https://www.aedas.com/en/project/the-forum/>)
- [中環行人網絡](<https://webfile.hkland.com/assets/financial-reports-and-results/2024/en/ar2023.pdf#page=118>)
- [塔樓及平台照片](<https://en.wikipedia.org/wiki/Exchange_Square_(Hong_Kong)>)
- [主平台](<https://www.openstreetmap.org/way/26434739>)
- [一座](<https://www.openstreetmap.org/way/32530560>)
- [二座](<https://www.openstreetmap.org/way/148554953>)
- [三座](<https://www.openstreetmap.org/way/148554950>)
- [富臨閣平面](<https://www.openstreetmap.org/way/32530568>)
- [康樂廣場天橋](<https://www.openstreetmap.org/way/107302753>)
- [行人天橋走線](<https://www.openstreetmap.org/way/1356576713>)

## 中國銀行大廈 · `oldbank`

- [歷史建築評估](<https://www.aab.gov.hk/filemanager/aab/common/historicbuilding/en/89_Appraisal_En.pdf>)
- [北面](<https://commons.wikimedia.org/wiki/File:HK_old_BOChina_Bldg.jpg>)
- [皇后大道中一側](<https://commons.wikimedia.org/wiki/File:HK_OldBankOfChinaBuilding_Queensway2.JPG>)
- [門廊與石獅](<https://commons.wikimedia.org/wiki/File:HK_OBOCBldg_Lions.JPG>)
- [德輔道入口近照](<https://commons.wikimedia.org/wiki/Category:Entrances_of_Bank_of_China_Building>)
- [基座](<https://www.openstreetmap.org/way/148784109>)
- [塔身](<https://www.openstreetmap.org/way/107314523>)

## 長江集團中心 · `ckcentre`

- [建築高度](<https://www.skyscrapercenter.com/building/cheung-kong-centre/618>)
- [項目及外牆](<https://www.rlb.com/asia/projects/cheung-kong-centre/>)
- [入口石材](<https://swensonstone.com/projects/cheung-kong-center>)
- [立面](<https://commons.wikimedia.org/wiki/File:Cheung_Kong_Center.jpg>)
- [落客區](<https://commons.wikimedia.org/wiki/File:Cheung_Kong_Center_Car_Entrance.jpg>)
- [石牆](<https://commons.wikimedia.org/wiki/File:Cheung_Kong_Center_sign.jpg>)
- [塔樓](<https://www.openstreetmap.org/way/64897826>)
- [地塊](<https://www.openstreetmap.org/way/295407286>)
- [公園](<https://www.openstreetmap.org/way/295407287>)

## 置地廣場 · `landmark`

- [改建設計及中庭](<https://www.kpf.com/project/landmark>)
- [約克大廈結構](<https://www.hkengineer.org.hk/issue/vol35-dec2007/cover_story/>)
- [中庭及畢打街](<https://zh.wikipedia.org/wiki/置地廣場>)
- [告羅士打大廈](<https://commons.wikimedia.org/wiki/Category:Gloucester_Tower>)
- [商場開業](<https://www.scmp.com/lifestyle/interiors-living/article/1932855/how-landmark-mall-revived-central-after-hours-and-lived>)
- [改建計劃](<https://hklandblob.blob.core.windows.net/assets/press-release/2024/en/hll_20240626a.pdf>)
- [平台](<https://www.openstreetmap.org/way/42293794>)
- [告羅士打大廈](<https://www.openstreetmap.org/way/107302745>)
- [公爵大廈](<https://www.openstreetmap.org/way/107302750>)
- [約克大廈](<https://www.openstreetmap.org/way/107302749>)
- [北橋](<https://www.openstreetmap.org/way/42293796>)
- [南橋](<https://www.openstreetmap.org/way/42293798>)

## 渣打銀行大廈 · Standard Chartered Bank Building

- [地址](<https://www.sc.com/en/investors/>)
- [建築師 · 物料與入口](<https://web.p-t-group.com/en/project-detail.php?projects_id=3>)
- [大廈資料](<https://property.jll.com.hk/en/office-lease/hong-kong/central/standard-chartered-bank-building-hkg-p-000hhi>)
- [塔身與退台](<https://commons.wikimedia.org/wiki/File:Standard_Chartered_Bank_Building.jpg>)
- [門前石階](<https://commons.wikimedia.org/wiki/File:HK_Central_Des_Voeux_Road_Standard_Chartered_Bank_Building_frontdoor_stairs.JPG>)
- [基座](<https://www.openstreetmap.org/way/295407326>)
- [階梯邊界](<https://www.openstreetmap.org/way/1188411137>)
- [塔身分段 1](<https://www.openstreetmap.org/way/295407510>)
- [塔身分段 2](<https://www.openstreetmap.org/way/295407488>)
- [塔身分段 3](<https://www.openstreetmap.org/way/295407483>)
- [塔身分段 4](<https://www.openstreetmap.org/way/295407481>)
- [塔身分段 5](<https://www.openstreetmap.org/way/295407457>)
- [塔身分段 6](<https://www.openstreetmap.org/way/295407522>)

## 香港大會堂 · Hong Kong City Hall

- [地址](<https://www.lcsd.gov.hk/en/ticket/common/docs/cal/ticket_202611_cal.pdf#page=2>)
- [古蹟辦 · 大會堂](<https://www.amo.gov.hk/tc/historic-buildings/monuments/hong-kong-island/monuments_132/index.html>)
- [康文署 · 紀念花園](<https://www.lcsd.gov.hk/tc/hkch/facilities/memorialgarden.html>)
- [電影服務統籌科 · 場景](<https://fpf.ccidahk.gov.hk/tc/location/detail.php?id=118>)
- [臨海全景](<https://commons.wikimedia.org/wiki/File:Hong_Kong_City_Hall_2017.jpg>)
- [高座北面](<https://commons.wikimedia.org/wiki/File:City_Hall_Hong_Kong_High_Block_201207.jpg>)
- [高座南面](<https://commons.wikimedia.org/wiki/File:City_Hall_from_Statue_Square.jpg>)
- [低座](<https://commons.wikimedia.org/wiki/File:Hong_Kong_City_Hall_View_2014.jpg>)
- [高座平面](<https://www.openstreetmap.org/way/25608273>)
- [低座平面](<https://www.openstreetmap.org/way/101959153>)
- [紀念花園](<https://www.openstreetmap.org/way/46870356>)
- [紀念龕](<https://www.openstreetmap.org/way/392192445>)
- [水池](<https://www.openstreetmap.org/way/1267787223>)
- [南廊](<https://www.openstreetmap.org/way/101959243>)
- [展城館](<https://www.openstreetmap.org/way/180123948>)
- [停車場](<https://www.openstreetmap.org/way/101959336>)
- [街區與環境 1](<https://www.td.gov.hk/tc/traffic_notices/index_id_89855.html>)
- [街區與環境 2](<https://www.openstreetmap.org/way/821493447>)
- [街區與環境 3](<https://www.openstreetmap.org/way/148784076>)
- [街區與環境 4](<https://www.openstreetmap.org/way/918684213>)
- [街區與環境 5](<https://www.openstreetmap.org/way/1267787221>)
- [街區與環境 6](<https://www.openstreetmap.org/way/1267787222>)
- [街區與環境 7](<https://www.openstreetmap.org/way/1267787211>)

## 聖約翰座堂 · St John’s Cathedral

- [地址](<https://www.stjohnscathedral.org.hk/Location.aspx?id=51&lang=1>)
- [古蹟辦 · 座堂](<https://www.amo.gov.hk/tc/historic-buildings/monuments/hong-kong-island/monuments_60/index.html>)
- [鐘樓銘記](<https://www.amo.gov.hk/tc/heritage-trails/maritime-silk-road-trail/theme-3/st-johns-cathedral/index.html>)
- [座堂網站](<https://stjohnscathedral.org.hk/Page.aspx?id=141&lang=2>)
- [平面及設施](<https://www.eduhk.hk/religious-buildings-multimedia/documents/AA_%E8%B5%B0%E9%80%B2%E8%81%96%E7%B4%84%E7%BF%B0%E5%BA%A7%E5%A0%82.pdf#page=4>)
- [北立面及屋脊](<https://commons.wikimedia.org/wiki/File:St_John_Cathedral_Hong_Kong_%28cropped%29.jpg>)
- [鐘樓西面](<https://commons.wikimedia.org/wiki/File:Hong_Kong_%282017%29_-_018.jpg>)
- [東窗](<https://commons.wikimedia.org/wiki/File:HK_StJohnsCathedral.jpg>)
- [紀念十字架](<https://commons.wikimedia.org/wiki/File:Hong_Kong_%282017%29_-_017.jpg>)
- [庭園](<https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E6%94%BF%E5%BA%9C%E5%B1%B1_Government_Hill_near_%E9%95%B7%E6%B1%9F%E5%85%AC%E5%9C%92_Cheung_Kong_Park_n_Queen%27s_Road_Central_May_2020_SS2_02.jpg>)
- [座堂平面](<https://www.openstreetmap.org/way/107497695>)
- [辦事處](<https://www.openstreetmap.org/way/107497702>)
- [書樓](<https://www.openstreetmap.org/way/253336420>)
- [街區與環境 1](<https://www.doj.gov.hk/en/contact/index.html>)
- [街區與環境 2](<https://www.heritage.gov.hk/filemanager/heritage/en/content_253/Chapter2-Understanding.pdf#page=53>)
- [街區與環境 3](<https://www.openstreetmap.org/way/295407283>)
- [街區與環境 4](<https://www.openstreetmap.org/way/25604713>)
- [街區與環境 5](<https://www.openstreetmap.org/way/295407298>)
- [街區與環境 6](<https://www.openstreetmap.org/way/295407300>)
- [街區與環境 7](<https://www.openstreetmap.org/way/31821565>)
- [西門鋸齒、吊燈及地磚](<https://commons.wikimedia.org/wiki/File:M0060_St._John%27s_Cathedral_04.JPG>)
- [方塔開拱與樓梯塔](<https://commons.wikimedia.org/wiki/File:HONG_KONG_20191223_130228.jpg>)
- [鐘窗和圓窗](<https://commons.wikimedia.org/wiki/File:M0060_St._John%27s_Cathedral_02.JPG>)
- [角塔色澤與比例](<https://commons.wikimedia.org/wiki/File:Tower_of_St_John%27s_Cathedral%2C_Hong_Kong.jpg>)
- [東窗石格](<https://commons.wikimedia.org/wiki/File:M0060_St._John%27s_Cathedral_03.JPG>)
- [東端五聯窗](<https://commons.wikimedia.org/wiki/File:Hong_Kong_St._John%27s_Cathedral_15-04-2026.jpg>)
- [北側百葉與扶壁](<https://commons.wikimedia.org/wiki/File:HONG_KONG_20191223_130208.jpg>)
- [側門階級](<https://commons.wikimedia.org/wiki/File:Hong_Kong_%282017%29_-_021.jpg>)
- [書樓雨篷](<https://commons.wikimedia.org/wiki/File:Hong_Kong_%282017%29_-_020.jpg>)

## 太子大廈 · Prince’s Building

- [廣場望向太子](<https://commons.wikimedia.org/wiki/File:%E5%A4%AA%E5%AD%90%E5%A4%A7%E5%BB%88_Prince%27s_Building_%28Vertical%29%2C_2018.jpg>)
- [窄面與樓頂](<https://commons.wikimedia.org/wiki/File:HK_Princes_Building.jpg>)
- [轉角石面](<https://commons.wikimedia.org/wiki/File:Chanel_Store_in_Prince%27s_Building%2C_Central%2C_Hong_Kong--2014-12.jpg>)
- [銅色店面](<https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E5%BE%B7%E8%BC%94%E9%81%93_Des_Voeux_Road_%E5%A4%AA%E5%AD%90%E5%A4%A7%E5%BB%88_Prince%27s_Building_shop_%E6%84%9B%E9%A6%AC%E4%BB%95_Hermes_clothing_night_August_2019_IX2.jpg>)
- [門楣](<https://commons.wikimedia.org/wiki/File:HK_Central_%E4%B8%AD%E7%92%B0_%E5%A4%AA%E5%AD%90%E5%A4%A7%E5%BB%88_Prince%27s_Building_entrance_Xmas_trees_Dec-2010.JPG>)
- [屋頂平台](<https://www.openstreetmap.org/way/1323550621>)
- [年代與商場](<https://zh.wikipedia.org/wiki/太子大廈>)
- [地塊](<https://www.openstreetmap.org/way/42293788>)
- [樓身輪廓](<https://www.openstreetmap.org/way/107324768>)
- [步行網絡](<https://webfile.hkland.com/assets/financial-reports-and-results/2024/en/ar2023.pdf#page=118>)

## 舊油麻地警署 · `ymt-police`

- [古諮會歷史建築簡要（第 320 項）](<https://www.aab.gov.hk/filemanager/aab/common/historicbuilding/en/320_Appraisal_En.pdf>)
- [油蔴地警署光影之旅官方頁](<https://fpf.ccidahk.gov.hk/tc/ymtps/ymtps.html>)
- [轉角正門實景（2023）](<https://commons.wikimedia.org/wiki/File:Exterior_of_Old_Yau_Ma_Tei_Police_Station.jpg>)
- [轉角與兩翼立面（2022）](<https://commons.wikimedia.org/wiki/File:Old_Yau_Ma_Tei_Police_Station_in_April_2022.jpg>)
- [正門半圓門廊近照（2026）](<https://commons.wikimedia.org/wiki/File:HK_YMT_%E6%B2%B9%E9%BA%BB%E5%9C%B0_Yau_Ma_Tei_%E8%AD%A6%E5%B1%80_Police_Station_%E5%BB%A3%E6%9D%B1%E9%81%93_Canton_Road_%E7%9C%BE%E5%9D%8A%E8%A1%97_Public_Square_Street_%E6%97%85%E9%81%8A%E6%99%AF%E9%BB%9E_tourism_January_2026_N13P_30.jpg>)
- [眾坊街立面與新翼（2026）](<https://commons.wikimedia.org/wiki/File:HK_YMT_%E6%B2%B9%E9%BA%BB%E5%9C%B0_Yau_Ma_Tei_%E8%AD%A6%E5%B1%80_Police_Station_%E5%BB%A3%E6%9D%B1%E9%81%93_Canton_Road_%E7%9C%BE%E5%9D%8A%E8%A1%97_Public_Square_Street_%E6%97%85%E9%81%8A%E6%99%AF%E9%BB%9E_tourism_January_2026_N13P_44.jpg>)
- [廣東道南端與騎樓（2018）](<https://commons.wikimedia.org/wiki/File:HK_%E6%B2%B9%E9%BA%BB%E5%9C%B0%E8%AD%A6%E7%BD%B2_Yau_Ma_Tei_Police_Station_facade_December_2018_SSG_03.jpg>)
- [轉角三連拱與圓柱（2018）](<https://commons.wikimedia.org/wiki/File:HK_%E6%B2%B9%E9%BA%BB%E5%9C%B0%E8%AD%A6%E7%BD%B2_Yau_Ma_Tei_Police_Station_facade_December_2018_SSG_02.jpg>)
- [廣東道騎樓通廊（2018）](<https://commons.wikimedia.org/wiki/File:HK_%E6%B2%B9%E9%BA%BB%E5%9C%B0%E8%AD%A6%E7%BD%B2_Yau_Ma_Tei_Police_Station_corridor_December_2018_SSG_01.jpg>)
- [眾坊街騎樓拱門（2010）](<https://commons.wikimedia.org/wiki/File:HK_%E6%B2%B9%E9%BA%BB%E5%9C%B0%E8%AD%A6%E7%BD%B2_Yaumatei_Police_Station_05_%E7%9C%BE%E5%9D%8A%E8%A1%97_Public_Square_Street_Perspective_view_corridor.jpg>)
- [拱廊圓拱門與鐵閘（2018）](<https://commons.wikimedia.org/wiki/File:HK_%E6%B2%B9%E9%BA%BB%E5%9C%B0%E8%AD%A6%E7%BD%B2_Yau_Ma_Tei_Police_Station_corridor_December_2018_SSG_05_door.jpg>)
- [眾坊街報案中心入口（2016）](<https://commons.wikimedia.org/wiki/File:Yau_Ma_Tei_Reporting_Centre.jpg>)
- [香港警察徽章與門牌（2018）](<https://commons.wikimedia.org/wiki/File:HK_%E6%B2%B9%E9%BA%BB%E5%9C%B0%E8%AD%A6%E7%BD%B2_Yau_Ma_Tei_Police_Station_sign_December_2018_SSG_01.jpg>)
- [旅發局介紹牌與街角（2018）](<https://commons.wikimedia.org/wiki/File:HK_%E6%B2%B9%E9%BA%BB%E5%9C%B0%E8%AD%A6%E7%BD%B2_Yau_Ma_Tei_Police_Station_sign_December_2018_SSG_02.jpg>)
- [古蹟辦歷史解說牌（2026）](<https://commons.wikimedia.org/wiki/File:HK_YMT_%E6%B2%B9%E9%BA%BB%E5%9C%B0_Yau_Ma_Tei_%E8%AD%A6%E5%B1%80_Police_Station_%E5%BB%A3%E6%9D%B1%E9%81%93_Canton_Road_%E7%9C%BE%E5%9D%8A%E8%A1%97_Public_Square_Street_%E6%97%85%E9%81%8A%E6%99%AF%E9%BB%9E_tourism_January_2026_N13P_40.jpg>)
- [地政總署數碼正射影像](<https://portal.csdi.gov.hk/>)
- [大院地圖輪廓](<https://www.openstreetmap.org/way/160323966>)
- [舊翼主樓輪廓](<https://www.openstreetmap.org/way/160323973>)
- [新翼大樓輪廓](<https://www.openstreetmap.org/way/160323971>)

## 歷山大廈 · Alexandra House

- [樓身與門廳](<https://commons.wikimedia.org/wiki/File:%E9%A6%99%E6%B8%AF_Hong_Kong_%E4%B8%AD%E7%92%B0_Central_%E6%AD%B7%E5%B1%B1%E5%A4%A7%E5%BB%88_Alexandra_House%2C_2023.jpg>)
- [轉角與機房](<https://commons.wikimedia.org/wiki/File:HK_Central_Nine_Queen%27s_Road_C_view_Alexandra_House_1.JPG>)
- [窄面](<https://commons.wikimedia.org/wiki/File:Alexandra_House.JPG>)
- [商場轉角](<https://commons.wikimedia.org/wiki/File:Chater_Road_Pedestrian_Precinct_16-11-2025%282%29.jpg>)
- [發光格幕](<https://commons.wikimedia.org/wiki/File:HK_Central_Alexandra_House_view_Chater_Road_House_shop_Bulgari_clothing_March_2025_R12S.jpg>)
- [轉角柱](<https://www.openstreetmap.org/way/1323090097>)
- [沿革](<https://zh.wikipedia.org/wiki/歷山大廈>)
- [地塊](<https://www.openstreetmap.org/way/42293759>)
- [樓身輪廓](<https://www.openstreetmap.org/way/107302743>)
- [步行網絡](<https://webfile.hkland.com/assets/financial-reports-and-results/2024/en/ar2023.pdf#page=118>)

## 重慶大廈 · `chungking`

- [北京道望正立面全貌（2024）](<https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%8C%97%E4%BA%AC%E9%81%93_Peking_Road_Nathan_Road_Chung_King_Building_facade_April_2024_R12S.jpg>)
- [彌敦道基座與正門（2024）](<https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_%E9%87%8D%E6%85%B6%E5%A4%A7%E5%BB%88_ChungKing_Mansions_October_2024_R12S_01.jpg>)
- [正門與彌敦道斑馬線（2024）](<https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_Chung_King_Mansion_September_2024_R12S_11.jpg>)
- [北京道正中立面對照（2022）](<https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%8C%97%E4%BA%AC%E9%81%93_Peking_Road_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_%E9%87%8D%E6%85%B6%E5%A4%A7%E5%BB%88_Chungking_Mansion_December_2022_Px3_01.jpg>)
- [彌敦道斜角與角位燈箱架（2023）](<https://commons.wikimedia.org/wiki/File:HK_YTM_%E4%B9%9D%E9%BE%8D%E5%B7%B4%E5%A3%AB_KMBus_6_tour_view_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_February_2023_Px3_07_Chungking_Mansion.jpg>)
- [正門黑麻石金字牌匾近照（2021）](<https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_%E9%87%8D%E6%85%B6%E5%A4%A7%E5%BB%88_ChungKing_Mansion_name_sign_May_2021_SS2.jpg>)
- [重慶站雙扶手梯入口近照（2021）](<https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_%E9%87%8D%E6%85%B6%E5%A4%A7%E5%BB%88_ChungKing_Mansion_May_2021_SS2_03.jpg>)
- [彌敦道夜景與燈箱（2018）](<https://commons.wikimedia.org/wiki/File:Nightscape_of_Chung_king_mansions.jpg>)
- [北側後巷冷氣支架與排風槽（2013）](<https://commons.wikimedia.org/wiki/File:2013-08-07-chungking-mansion-10.jpg>)
- [高空鳥瞰五座塔樓與天台（2013）](<https://commons.wikimedia.org/wiki/File:13-08-08-hongkong-by-RalfR-Panorama2.jpg>)
- [地面商場通廊內景（2013）](<https://commons.wikimedia.org/wiki/File:13-08-08-hongkong-by-RalfR-118.jpg>)
- [維基數據 Q943856](<https://www.wikidata.org/wiki/Q943856>)
- [地政總署數碼正射影像](<https://portal.csdi.gov.hk/>)
- [基座輪廓（OSM way 39315991）](<https://www.openstreetmap.org/way/39315991>)
- [A座輪廓（OSM way 223292956）](<https://www.openstreetmap.org/way/223292956>)
- [B–E座輪廓（OSM ways 223292961–223292970）](<https://www.openstreetmap.org/way/223292961>)

## 遮打大廈 · Chater House

- [北面玻璃冠頂](<https://commons.wikimedia.org/wiki/File:Chater_House_2008.jpg>)
- [轉角與連廊](<https://commons.wikimedia.org/wiki/File:HK_Chater_House.jpg>)
- [玻璃折面](<https://commons.wikimedia.org/wiki/File:Chater_House.jpg>)
- [沿街櫥窗](<https://commons.wikimedia.org/wiki/File:HK_Central_Pedder_Street_Chater_House_Sotheby%27s_Auction_outdoor_ads_March_2026_N13P_01.jpg>)
- [大堂](<https://commons.wikimedia.org/wiki/File:HK_CH_%E4%B8%AD%E7%92%B0_Central_Chater_House_mall_signs_n_footbridge_April_2022_Px3_01.jpg>)
- [設計說明](<https://www.kpf.com/project/chater-house>)
- [高度](<https://www.skyscrapercenter.com/building/chater-house/21291>)
- [地塊](<https://www.openstreetmap.org/way/42293731>)
- [樓身輪廓](<https://www.openstreetmap.org/way/107302756>)
- [步行網絡](<https://webfile.hkland.com/assets/financial-reports-and-results/2024/en/ar2023.pdf#page=118>)

## 環球大廈 · World-Wide House

- [雙塔與天橋](<https://commons.wikimedia.org/wiki/File:HK_World_Wide_House.jpg>)
- [辦公門廳](<https://commons.wikimedia.org/wiki/File:World_Wide_House_Office_Entrance_201506.jpg>)
- [轉角雙屏](<https://commons.wikimedia.org/wiki/File:HK_Central_Des_Voeux_Road_Central_Pedder_Street_Worldwide_House_ads_BEA_Bank_November_2020_SS2.jpg>)
- [港鐵入口](<https://commons.wikimedia.org/wiki/File:Central_Exit_A_18-11-2021.jpg>)
- [商場](<https://commons.wikimedia.org/wiki/File:HK_World_Wide_House_Shopping_Arcade.jpg>)
- [建築師說明](<https://www.wongouyang.com/projects/worldwide-house/>)
- [樓層資料](<https://www.hkexnews.hk/listedco/listconews/sehk/2009/0730/ltn20090730833_c.pdf#page=163>)
- [地塊](<https://www.openstreetmap.org/way/42293733>)
- [樓身輪廓](<https://www.openstreetmap.org/way/295407372>)
- [步行網絡](<https://webfile.hkland.com/assets/financial-reports-and-results/2024/en/ar2023.pdf#page=118>)

### 畢打街一帶的步行與電車網絡

- [歷山至太子](<https://www.openstreetmap.org/way/42293819>)
- [歷山至遮打](<https://www.openstreetmap.org/way/42293818>)
- [環球至遮打](<https://www.openstreetmap.org/way/42293821>)
- [環球東側](<https://www.openstreetmap.org/way/295407445>)
- [商場支路](<https://www.openstreetmap.org/way/295407411>)
- [北端轉折](<https://www.openstreetmap.org/way/995099168>)
- [北端入口](<https://www.openstreetmap.org/way/295407422>)
- [北端接駁](<https://www.openstreetmap.org/way/995099001>)
- [北端延伸](<https://www.openstreetmap.org/way/295407426>)
- [中環站 E](<https://www.openstreetmap.org/way/248797822>)
- [中環站 F](<https://www.openstreetmap.org/way/248797823>)
- [西行站台](<https://www.openstreetmap.org/way/308826976>)
- [東行站台](<https://www.openstreetmap.org/way/308826977>)
- [西行軌道](<https://www.openstreetmap.org/way/308827003>)
- [東行軌道](<https://www.openstreetmap.org/way/308827004>)
- [畢打街](<https://www.openstreetmap.org/way/492431183>)
- [雪廠街](<https://www.openstreetmap.org/way/492432145>)
- [中環站 H](<https://www.openstreetmap.org/node/2555348136>)
- [27E](<https://www.openstreetmap.org/node/3112114534>)
- [70W](<https://www.openstreetmap.org/node/3112114533>)
- [過路處 H007](<https://www.openstreetmap.org/node/3141194116>)
- [過路處 H290](<https://www.openstreetmap.org/node/3141194092>)
- [香港電車 · 車身演變](<https://www.hktramways.com/en/our-story/>)

## 畢打行 · Pedder Building

- [正面與頂層](<https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E7%95%A2%E6%89%93%E8%A1%97_Pedder_Street_Pedder_Building_facade_n_China_Building_November_2022_Px3.jpg>)
- [托座與浮雕](<https://commons.wikimedia.org/wiki/File:HK_Central_Pedder_Street_Pedder_Building_windows_lamps_Sept-2012.JPG>)
- [三拱門廊](<https://commons.wikimedia.org/wiki/File:HK_Central_Pedder_Street_Pedder_Building_Shanghai_Tang_Shop_a.jpg>)
- [側牆與樓層](<https://commons.wikimedia.org/wiki/File:%E7%95%A2%E6%89%93%E8%A1%8C_Pedder_Building_%28Horizontal%29%2C_2019.jpg>)
- [後段側牆](<https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E5%BE%B7%E8%BC%94%E9%81%93%E4%B8%AD_88_Des_Voeux_Road_Central_September_2020_SS2_67.jpg>)
- [巷口](<https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0%E7%AB%99Central_Station_entrance_%E7%95%A2%E6%89%93%E8%A1%97_Pedder_Street_Pedder_House_visitors_Oct-2011.jpg>)
- [古蹟辦](<https://www.amo.gov.hk/en/heritage-trails/cw-trails/central/section-c/c36/index.html>)
- [夜景](<https://commons.wikimedia.org/wiki/File:Pedder_Building_night_view_201612.jpg>)
- [門楣](<https://commons.wikimedia.org/wiki/File:Pedder_entrance.jpg>)
- [室內樓梯](<https://commons.wikimedia.org/wiki/File:Pedder_Building_stairs_2018.jpg>)
- [地塊](<https://www.openstreetmap.org/way/112685823>)
- [地政總署正射影像](<https://mapapi.geodata.gov.hk/gs/api/v1.0.0/xyz/imagery/WGS84/19/428397/228843.png>)，第 19 級，圖磚格式見來源索引。

## 會德豐大廈 · Wheelock House

- [銀肋及機房](<https://commons.wikimedia.org/wiki/File:HK_Wheelock_House.jpg>)
- [入口扶梯](<https://commons.wikimedia.org/wiki/File:HK_Wheelock_House_Enterance.jpg>)
- [銀行街角](<https://commons.wikimedia.org/wiki/File:HK_tram_169_tour_view_%E4%B8%AD%E7%92%B0_Central_%E5%BE%B7%E8%BC%94%E9%81%93%E4%B8%AD_Des_Voeux_Road_Central_Wheelock_House_Pedder_Street_Landmark_August_2020_SS2_01.jpg>)
- [站牌與銀行](<https://commons.wikimedia.org/wiki/File:HK_Central_Pedder_Street_Wheelock_House_Citibank.JPG>)
- [外牆](<https://commons.wikimedia.org/wiki/File:HK_Tram_tour_view_July_2020_SS2_1301_12.jpg>)
- [樓層資料](<https://www.luxstate.com/hk-commercial/hong-kong/central/wheelock-house>)
- [街道](<https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_12_Pedder_Street_Pedder_Building_n_Wheelock_House_facades_October_2020_SS2.jpg>)
- [地塊](<https://www.openstreetmap.org/way/112685825>)
- [地政總署正射影像](<https://mapapi.geodata.gov.hk/gs/api/v1.0.0/xyz/imagery/WGS84/19/428397/228843.png>)，第 19 級，圖磚格式見來源索引。

### 畢打街南段與皇后大道中

- [中匯大廈](<https://www.openstreetmap.org/way/233137283>)
- [娛樂行](<https://www.openstreetmap.org/way/233135905>)
- [太平行](<https://www.openstreetmap.org/way/233137287>)
- [橫過皇后大道中](<https://www.openstreetmap.org/way/929729630>)
- [往置地廣場](<https://www.openstreetmap.org/way/1270638648>)
- [巴士站位一](<https://www.openstreetmap.org/node/4359039664>)
- [巴士站位二](<https://www.openstreetmap.org/node/5706802491>)
- [巴士站位三](<https://www.openstreetmap.org/node/7925365721>)
- [的士站](<https://www.openstreetmap.org/node/469604875>)
- [15C 車身](<https://commons.wikimedia.org/wiki/File:2502_CTB_15C_31-03-2025.jpg>)
- [路面與人群](<https://commons.wikimedia.org/wiki/File:HK_tram_tour_view_July_2019_IX2_22.jpg>)
- [行人路](<https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E7%95%A2%E6%89%93%E8%A1%97_Pedder_Street_taxi_stand_visitor_queue_Wheelock_House_Bank_of_Communications_October_2021_SS2_01.jpg>)
- [候車與銀行](<https://commons.wikimedia.org/wiki/File:HK_Central_Pedder_Street_Wheelock_House_Citibank.JPG>)
- [對街](<https://commons.wikimedia.org/wiki/File:HK_Central_Pedder_Street_Crosswalk_LV_Citibank_Bus_Taxi.JPG>)
- [城巴 15C](<https://www.citybus.com.hk/routes/routeinfo.aspx?company=7&intLangID=2&route=15C&routenumber=15&routetype=D&searchtype=1>)
- [城巴 15](<https://www.citybus.com.hk/routes/routeinfo.aspx?company=7&intLangID=3&route=15&routenumber=15&routetype=M&searchtype=1>)

## 油麻地戲院及紅磚屋 · `ymt-theatre`

- [古諮會第 229 項（戲院）](<https://www.aab.gov.hk/filemanager/aab/common/historicbuilding/en/229_Appraisal_En.pdf>)
- [古諮會第 185 項（紅磚屋）](<https://www.aab.gov.hk/filemanager/aab/common/historicbuilding/en/185_Appraisal_En.pdf>)
- [康文署油麻地戲院](<https://www.lcsd.gov.hk/tc/ymtt/>)
- [立法會文件 PWSC(2022-23)14（二期）](<https://www.legco.gov.hk/yr2022/chinese/fc/pwsc/papers/p22-14c.pdf>)
- [文物影響評估報告（2019 年 12 月）](<https://web.archive.org/web/20210514164955/http://www.aab.gov.hk/form/HIA_Report_YMTT.pdf>)
- [二期完工外觀（星島頭條，2026 年 9 月）](<https://www.stheadline.com/society/3610602/%E6%B2%B9%E9%BA%BB%E5%9C%B0%E6%88%B2%E9%99%A2%E6%98%8E%E5%B9%B4%E9%A6%96%E5%AD%A3%E9%87%8D%E9%96%8B-%E7%82%BA%E5%82%B3%E7%B5%B1%E6%88%B2%E6%9B%B2%E6%8F%90%E4%BE%9B%E8%A1%A8%E6%BC%94%E5%A0%B4%E5%9C%B0>)
- [石龍街（2026）](<https://commons.wikimedia.org/wiki/File:Shek_Lung_Street_2026.jpg>)
- [正門山牆與招牌（2024）](<https://commons.wikimedia.org/wiki/File:Yau_Ma_Tei_Theatre_25-02-2024.jpg>)
- [新填地街（2024）](<https://commons.wikimedia.org/wiki/File:HK_YTM_%E6%B2%B9%E9%BA%BB%E5%9C%B0_Yau_Ma_Tei_%E6%96%B0%E5%A1%AB%E5%9C%B0%E8%A1%97_Reclamation_Street_%E6%B2%B9%E9%BA%BB%E5%9C%B0%E6%88%B2%E9%99%A2_Yaumati_Theatre_night_June_2024_R12S_03.jpg>)
- [南端玻璃山牆與路牌（2023）](<https://commons.wikimedia.org/wiki/File:HK_YMT_%E6%B2%B9%E9%BA%BB%E5%9C%B0_Yau_Ma_Tei_%E6%96%B0%E5%A1%AB%E5%9C%B0%E8%A1%97_Reclamation_Street_Yau_Ma_Tei_Theatre_night_April_2023_Px3.jpg>)
- [正門（2017）](<https://commons.wikimedia.org/wiki/File:Yau_Ma_Tei_Theatre_2017.jpg>)
- [窩打老道（2017 年 12 月）](<https://commons.wikimedia.org/wiki/File:HK_YMT_%E6%B2%B9%E9%BA%BB%E5%9C%B0_Yau_Ma_Tei_%E7%AA%A9%E6%89%93%E8%80%81%E9%81%93_Waterloo_Road_Dec-2017_IX1_%E5%85%AB%E5%92%8C%E6%9C%83%E9%A4%A8_Chinese_Artists_Association_of_Hong_Kong_%E6%B2%B9%E9%BA%BB%E5%9C%B0%E6%88%B2%E9%99%A2_Yaumati_Theatre_03.jpg>)
- [街角（2012）](<https://commons.wikimedia.org/wiki/File:HK_YaumatiTheatre_2012.JPG>)
- [正面（2012）](<https://commons.wikimedia.org/wiki/File:HK_YaumatiTheatre_2012_Front.JPG>)
- [雨篷（2012）](<https://commons.wikimedia.org/wiki/File:HK_YaumatiTheatre_2012_Canopy.JPG>)
- [面具柱與玻璃門（2012）](<https://commons.wikimedia.org/wiki/File:Yau_Ma_Tei_Theatre.JPG>)
- [紅磚屋上海街一面（2012）](<https://commons.wikimedia.org/wiki/File:Engineer%27s_Office_of_the_Former_Pumping_Station_(Hong_Kong).jpg>)
- [紅磚屋後面與辦事處（2013）](<https://commons.wikimedia.org/wiki/File:Hong_Kong_2013_various_photos_17.JPG>)
- [紅磚屋東南角（2013）](<https://commons.wikimedia.org/wiki/File:Hong_Kong_2013_various_photos_18.JPG>)
- [紅磚屋矮牆（2013）](<https://commons.wikimedia.org/wiki/File:Hong_Kong_2013_various_photos_19.JPG>)
- [紅磚屋南面（2020）](<https://commons.wikimedia.org/wiki/File:HK_YMT_%E6%B2%B9%E9%BA%BB%E5%9C%B0_Yau_Ma_Tei_%E4%B8%8A%E6%B5%B7%E8%A1%97_Shanghai_Street_red_brick_building_near_Waterloo_Road_March_2020_SS2_02.jpg>)
- [紅磚屋北面（2024）](<https://commons.wikimedia.org/wiki/File:HK_YMT_%E6%B2%B9%E9%BA%BB%E5%9C%B0_Yau_Ma_Tei_%E4%B8%8A%E6%B5%B7%E8%A1%97_Shanghai_Street_%E7%B4%85%E7%A3%9A%E5%B1%8B_brick_building_blue_sky_July_2024_R12S_01.jpg>)
- [上海街工地（2022）](<https://commons.wikimedia.org/wiki/File:HK_YMT_%E6%B2%B9%E9%BA%BB%E5%9C%B0_Yau_Ma_Tei_%E4%B8%8A%E6%B5%B7%E8%A1%97_Shanghai_Street_Waterloo_Road_construction_site_night_July_2022_Px3_01.jpg>)
- [石龍街（2023）](<https://commons.wikimedia.org/wiki/File:HK_YMT_Yau_Ma_Tei_%E6%96%B0%E5%A1%AB%E5%9C%B0%E8%A1%97_202_Reclamation_Street_Tung_%E6%9D%B1%E5%AF%B6%E9%96%A3_Po_Court_%E6%9D%B1%E8%8F%AF%E9%86%AB%E9%99%A2_Tung_Wah_Hospital_Group_building_night_March_2023_Px3_01.jpg>)
- [地政總署正射影像](<https://portal.csdi.gov.hk/>)
- [戲院地圖輪廓](<https://www.openstreetmap.org/way/446811353>)
- [紅磚屋地圖輪廓](<https://www.openstreetmap.org/way/694530940>)

## 中建大廈 · Central Building

- [斜角與篷架](<https://commons.wikimedia.org/wiki/File:Central_Building_2020.jpg>)
- [窗格](<https://commons.wikimedia.org/wiki/File:Central_Building_2017.jpg>)
- [門口與拱篷](<https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E7%95%A2%E6%89%93%E8%A1%97_Pedder_Street_The_Landmark_Atrium_n_Central_Building_shop_FENDI_Store_March_2026_N13P_01.jpg>)
- [樓梯](<https://commons.wikimedia.org/wiki/File:Central_Building_link_to_Landmark_201903.jpg>)
- [玻璃連橋](<https://commons.wikimedia.org/wiki/File:HK_CentralBuilding.jpg>)
- [業主介紹](<https://central-development.com/zh/%E4%B8%AD%E5%BB%BA%E5%A4%A7%E5%BB%88/>)
- [樓層及落成年](<https://oir.centanet.com/property/office/central-building/detail/5107c289-810e-4cac-b7d3-e74ab344d1c8/>)
- [樓身圖徵](<https://www.openstreetmap.org/way/295407365>)
- [西橋](<https://www.openstreetmap.org/way/929729630>)
- [東南橋](<https://www.openstreetmap.org/way/1270638648>)
- [地塊](<https://www.openstreetmap.org/way/1270638646>)
- [地政總署正射影像](<https://mapapi.geodata.gov.hk/gs/api/v1.0.0/xyz/imagery/WGS84/19/428397/228843.png>)，第 19 級，圖磚格式見來源索引。

## 華人行 · China Building

- [街角分格](<https://commons.wikimedia.org/wiki/File:China_Building.jpg>)
- [光帶與扶梯](<https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E7%95%A2%E6%89%93%E8%A1%97_Pedder_Street_Pedder_Building_facade_n_China_Building_November_2022_Px3.jpg>)
- [商場入口](<https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E7%9A%87%E5%90%8E%E5%A4%A7%E9%81%93%E4%B8%AD_Queen%27s_Road_%E8%8F%AF%E4%BA%BA%E8%A1%8C_China_Building_lobby_mall_July_2022_Px3_01.jpg>)
- [商場內部](<https://commons.wikimedia.org/wiki/File:HK_Aon_China_Building_Interior.jpg>)
- [扶梯](<https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E7%9A%87%E5%90%8E%E5%A4%A7%E9%81%93%E4%B8%AD_Queen%27s_Road_%E8%8F%AF%E4%BA%BA%E8%A1%8C_China_Building_OTIS_escalators_July_2022_Px3.jpg>)
- [業主樓層](<https://www.ckah.com/zh-hant/hong-kong-properties/leasing/155>)
- [落成年](<https://www.midlandici.com.hk/zh-hk/building/-/B000007663>)
- [沿街店面](<https://commons.wikimedia.org/wiki/File:HK_Central_night_%E7%9A%87%E5%90%8E%E5%A4%A7%E9%81%93%E4%B8%AD_Queen%27s_Road_sign_view_%E8%8F%AF%E4%BA%BA%E8%A1%8C_Aon_China_Building_Tudor_Rolex_Sept-2010.JPG>)
- [側街](<https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E8%98%AD%E6%A1%82%E5%9D%8A_Lan_Kwai_Fong_%E5%BE%B7%E5%B7%B1%E7%AB%8B%E8%A1%97_D%27Aguilar_Street_Queen%27s_Road_%E5%A8%9B%E6%A8%82%E8%A1%8C_Entertainment_Building_February_2023_Px3_01.jpg>)
- [地塊](<https://www.openstreetmap.org/way/112685824>)
- [地政總署正射影像](<https://mapapi.geodata.gov.hk/gs/api/v1.0.0/xyz/imagery/WGS84/19/428397/228843.png>)，第 19 級，圖磚格式見來源索引。

## 中環中心 · `the-center`

- [塔樓全景與鋼構塔尖（2011）](<https://commons.wikimedia.org/wiki/File:The_Center_201108.jpg>)
- [皇后大道中主立面與倒錐懸挑（2024）](<https://commons.wikimedia.org/wiki/File:The_Center,_Hong_Kong_(54182354570).jpg>)
- [倒金字塔懸挑仰視（2010）](<https://commons.wikimedia.org/wiki/File:The_Centre,_Hong_Kong_-_%E4%B8%AD%E7%92%B0%E4%B8%AD%E5%BF%83_(5234982554).jpg>)
- [長發花園與圓形玻璃廳（2015）](<https://commons.wikimedia.org/wiki/File:The_Center_Cheung_Fat_Garden_2015.jpg>)
- [廣場水池與梁巨廷雙牛銅雕（2014）](<https://commons.wikimedia.org/wiki/File:HK_Central_The_Center_%E4%B8%AD%E7%92%B0%E4%B8%AD%E5%BF%83_square_pool_n_OX_sculpture_Sep-2014.JPG>)
- [夜間彩色霓虹燈帶（2011）](<https://commons.wikimedia.org/wiki/File:HK_Central_%E4%B8%AD%E7%92%B0_%E5%8A%A0%E5%86%95%E8%87%BA_%E5%A4%9C%E6%99%AFCoronation_Terrace_view_night_IFC_Feb-2011.JPG>)
- [地政總署 Z19 航拍正射圖](<https://mapapi.geodata.gov.hk/gs/api/v1.0.0/xyz/imagery/WGS84/19/428393/228839.png>)
- [OSM 塔樓與地塊輪廓](<https://www.openstreetmap.org/way/148228888>)
- [堅道高位遠眺全棟（2011）](<https://commons.wikimedia.org/wiki/File:HK_Caine_Road_%E7%BF%B0%E5%BA%AD%E8%BB%92_Honor_Villa_18C_view_Central_Sept-2011_B_IFC_The_Center.jpg>)
- [租庇利街東側入口招牌（2021）](<https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E7%A7%9F%E5%BA%87%E5%88%A9%E8%A1%97_Jubilee_Street_The_Center_September_2021_SS2_003.jpg>)
- [廣場全景與旗桿陣（2015）](<https://commons.wikimedia.org/wiki/File:The_Center_Plaza_201506.jpg>)
- [主入口不鏽鋼凹凸飾板（2022）](<https://commons.wikimedia.org/wiki/File:HK_Central_%E4%B8%AD%E7%92%B0%E4%B8%AD%E5%BF%83_The_Center_office_main_entrance_Queen%27s_Road_Central_January_2022_Px3_01.jpg>)
- [大堂內部墨綠雲石與扶手電梯（2014）](<https://commons.wikimedia.org/wiki/File:HK_Central_The_Center_%E4%B8%AD%E7%92%B0%E4%B8%AD%E5%BF%83_lobby_hall_interior_Sep-2014_Queen%27s_Road.JPG>)
- [大堂常設指示牌（2022）](<https://commons.wikimedia.org/wiki/File:HK_Central_%E4%B8%AD%E7%92%B0%E4%B8%AD%E5%BF%83_The_Center_office_entrance_signs_January_2022_Px3_01.jpg>)
- [夜間塔尖金環與冠頂燈效](<https://commons.wikimedia.org/wiki/File:The_Center_lights.JPG>)
- [CTBUH 結構與樓層資料](<https://www.skyscrapercenter.com/building/the-center/357>)

## 文武廟 · `man-mo-temple`

- [古蹟辦第 96 項法定古蹟（文武廟）](<https://www.amo.gov.hk/tc/historic-buildings/monuments/hong-kong-island/monuments_96/index.html>)
- [東華三院文武廟建築設計](<https://www.tungwah.org.hk/heritage/historic-architecture/man-mo-temple/architectural-design/>)
- [文武廟組群全景（2014）](<https://commons.wikimedia.org/wiki/File:Man_Mo_Temple_Compound.jpg>)
- [荷李活道三殿立面（2022）](<https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E8%8D%B7%E6%9D%8E%E6%B4%BB%E9%81%93_Hollywood_Road_Man_Mo_Temple_February_2022_Px3_01.jpg>)
- [樓梯街善德宮與瓦頂（2011）](<https://commons.wikimedia.org/wiki/File:%E6%96%87%E6%AD%A6%E5%BB%9F%E7%9A%84%E7%93%A6%E9%A0%82.JPG>)
- [廟內巨型盤香（2015）](<https://commons.wikimedia.org/wiki/File:Spiral_incense_in_Man_Mo_Temple,_Hollywood_Road._Aug._2015.JPG>)
- [地政總署地形圖與正射影像](<https://portal.csdi.gov.hk/>)
- [文武廟地圖輪廓](<https://www.openstreetmap.org/way/1300658311>)
- [文武廟正門與門柱對聯（2025）](<https://commons.wikimedia.org/wiki/File:20250906_Man_Mo_Temple.jpg>)
- [荷李活道街景與樓梯街鄰樓（2026）](<https://commons.wikimedia.org/wiki/File:HK_-_Man_Mo_Temple_(2026)_-_IMG_01.jpg>)
- [文武廟石匾近照（2010）](<https://commons.wikimedia.org/wiki/File:HK_Man_Mo_Temple_IMG_5276.JPG>)
- [列聖宮與步月巷近照（2015）](<https://commons.wikimedia.org/wiki/File:Man_Mo_Temple,_Hollywood_Road,_Hong_Kong_-_20151206-01.jpg>)
- [荷李活道樓梯街轉角與公所（2020）](<https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E8%8D%B7%E6%9D%8E%E6%B4%BB%E9%81%93_Hollywood_Road_near_%E6%96%87%E6%AD%A6%E5%BB%9F_Man_Mo_Temple_%E6%A8%93%E6%A2%AF%E8%A1%97_Ladder_Street_March_2020_SS2_04.jpg>)
- [四方街望善德宮側門（2017）](<https://commons.wikimedia.org/wiki/File:HK_Sheung_Wan_%E4%B8%8A%E7%92%B0_%E5%9B%9B%E6%96%B9%E8%A1%97_Square_Street_view_Man_Mo_Temple_%E5%96%84%E5%BE%B7%E5%AE%AE_Virtue_Court_May_2017_IX1.jpg>)
- [樓梯街石階與欄杆（2008）](<https://commons.wikimedia.org/wiki/File:HK_Sheung_Wan_TWGH_Man_Mo_Temple_Ladder_Street_%E4%B8%8A%E7%92%B0%E6%A8%93%E6%A2%AF%E8%A1%97a.jpg>)
- [荷李活道門前石獅（2017）](<https://commons.wikimedia.org/wiki/File:HK_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E8%8D%B7%E6%9D%8E%E6%B4%BB%E9%81%93_Hollywood_Road_%E6%96%87%E6%AD%A6%E5%BB%9F_Man_Mo_Temple_stone_lion_November_2017_IX1_01.jpg>)
- [天井銅香爐與長明燈（2016）](<https://commons.wikimedia.org/wiki/File:Man_Mo_Temple_inner_view.jpg>)
- [擋中屏風與神威普佑匾（2026）](<https://commons.wikimedia.org/wiki/File:HK_-_Man_Mo_Temple_(2026)_-_IMG_05.jpg>)
- [1847 銅鐘與大鼓（2026）](<https://commons.wikimedia.org/wiki/File:HK_-_Man_Mo_Temple_(2026)_-_IMG_08.jpg>)
- [法定古蹟銅牌（2012）](<https://commons.wikimedia.org/wiki/File:HK_Sheung_Wan_%E4%B8%8A%E7%92%B0_Hollywood_Road_%E6%96%87%E6%AD%A6%E5%BB%9F_Man_Mo_Temple_declared_Monument_sign_March-2012.jpg>)

## 恒基兆業大廈 · `the-henderson`

- [Zaha Hadid Architects 項目資料](<https://www.zaha-hadid.com/architecture/2-murray-road/>)
- [The Henderson 官方網站](<https://www.thehenderson.com.hk/>)
- [地政總署航空照片](<https://mapapi.geodata.gov.hk/gs/api/v1.0.0/xyz/imagery/WGS84/19/428404/228846.png>)
- [地圖輪廓](<https://www.openstreetmap.org/way/26434768>)
- [遮打花園西立面（2025-09）](<https://commons.wikimedia.org/wiki/File:HK_Central_Chater_Garden_view_Admiralty_The_Henderson_September_2025_N13P_02.jpg>)
- [北面拱柱與標誌（2025-05）](<https://commons.wikimedia.org/wiki/File:HK_Central_Charter_Street_n_Murray_Road_The_Henderson_facade_May_2025_R12S_04.jpg>)
- [德輔道中全景（2025-05）](<https://commons.wikimedia.org/wiki/File:The_Henderson_202505.jpg>)
- [南面環廊、斜柱與樓梯（2025-08）](<https://commons.wikimedia.org/wiki/File:HK_CH_Admiralty_Garden_Road_n_Queensway_building_The_Henderson_facade_August_2025_N13P_01.jpg>)
- [南面仰視（2025-08）](<https://commons.wikimedia.org/wiki/File:HK_CH_Admiralty_Garden_Road_n_Queensway_building_The_Henderson_facade_August_2025_N13P_06.jpg>)
- [落客處與玻璃大堂（2024-09）](<https://commons.wikimedia.org/wiki/File:The_Henderson_Lobby_Drop_off_area_2024.JPG>)
- [美利道門牌與東北天橋（2025-05）](<https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E7%BE%8E%E5%88%A9%E9%81%93_Murray_Road_%E7%90%B3%E5%AF%B3%E5%BE%91_Lambeth_Walk_The_Henderson_name_sign_May_2025_R12S_01.jpg>)
- [琳寶徑花園（2025-03）](<https://commons.wikimedia.org/wiki/File:HK_Central_The_Henderson_footbridge_view_Lambeth_Walk_Garden_March_2025_R12S_23.jpg>)
- [花園俯視（2025-03）](<https://commons.wikimedia.org/wiki/File:HK_Central_The_Henderson_footbridge_view_Lambeth_Walk_Garden_March_2025_R12S_01.jpg>)
- [花園灌木與矮樹（2025-03）](<https://commons.wikimedia.org/wiki/File:HK_Central_The_Henderson_footbridge_view_Lambeth_Walk_Garden_March_2025_R12S_20.jpg>)
- [花園東側波浪花槽（2025-08）](<https://commons.wikimedia.org/wiki/File:HK_CH_%E9%87%91%E9%90%98_Admiralty_%E7%90%B3%E5%AF%B6%E5%BE%91_Lambeth_Walk_%E8%8A%B1%E5%9C%92_Rest_Garden_green_leaves_August_2025_N13P_15.jpg>)
- [《呼吸之樹》近照（2025-08）](<https://commons.wikimedia.org/wiki/File:HK_CH_%E9%87%91%E9%90%98_Admiralty_%E7%90%B3%E5%AF%B6%E5%BE%91_Lambeth_Walk_%E8%8A%B1%E5%9C%92_Rest_Garden_green_leaves_August_2025_N13P_05.jpg>)
- [三樓大堂全景（2025-05）](<https://commons.wikimedia.org/wiki/File:The_Henderson_Lobby_2025.JPG>)
- [三樓大堂《氣球天鵝》（2026-03）](<https://commons.wikimedia.org/wiki/File:HK_CH_%E9%87%91%E9%90%98_Admiralty_The_Henderson_main_lobby_n_glass_windows_n_red_sculpture_March_2026_N13P_01.jpg>)
- [三樓大堂天花與扶手電梯（2025-05）](<https://commons.wikimedia.org/wiki/File:The_Henderson_Arabica.jpg>)
- [東南立面（2023-12）](<https://commons.wikimedia.org/wiki/File:Hong_Kong_12.jpg>)
- [Cloud 39 陽台（2025-05）](<https://commons.wikimedia.org/wiki/File:The_Henderson_Cloud_39_balcony.jpg>)
- [Cloud 39 室內天幕（2025-05）](<https://commons.wikimedia.org/wiki/File:The_Henderson_Cloud_39.jpg>)

## 香港美利酒店 · `the-murray`

- [福斯特建築事務所美利酒店項目檔案](<https://www.fosterandpartners.com/projects/the-murray/>)
- [香港美利酒店官方建築與古樹檔案](<https://www.niccolohotels.com/en/the-murray-hong-kong>)
- [美利大廈 OSM 輪廓（way/85320844）](<https://www.openstreetmap.org/way/85320844>)
- [地政總署正射航拍與數碼地圖](<https://portal.csdi.gov.hk/csdi-webpage/apidoc/ImageryMapAPI>)
- [維基共享美利大廈全景與四十五度窗實景](<https://commons.wikimedia.org/wiki/File:Murray_Building.jpg>)
- [維基共享美利酒店拱廊、前庭與節果決明實景](<https://commons.wikimedia.org/wiki/Category:The_Murray,_Hong_Kong>)
- [維基共享美利酒店節果決明花期實景（2021）](<https://commons.wikimedia.org/wiki/Category:Cassia_javanica_at_The_Murray>)
- [花園道近景（2021 年 1 月）](<https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E9%87%91%E9%90%98_Admiralty_%E8%8A%B1%E5%9C%92%E9%81%93_Garden_Road_hotel_January_2021_SS2.jpg>)
- [紅棉路近景（2020 年 5 月）](<https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E7%B4%85%E6%A3%89%E9%81%93_Cotton_Tree_Drive_near_%E7%BE%8E%E5%88%A9%E9%85%92%E5%BA%97_The_Murray_view_Mid-levels_buildings_May_2020_SS2_01.jpg>)
- [花園道路面（2018 年 9 月）](<https://commons.wikimedia.org/wiki/File:Garden_Road_2018.jpg>)
- [落客區（2018 年）](<https://commons.wikimedia.org/wiki/File:The_Murray_Drop_off_area_2018.jpg>)
- [拱廊斜道（2018 年 9 月）](<https://commons.wikimedia.org/wiki/File:The_Murray_Building_arches_view1_2018.jpg>)
- [古樹花期（2021 年 4 月）](<https://commons.wikimedia.org/wiki/File:%E9%A6%99%E6%B8%AF%E7%BE%8E%E5%88%A9%E9%85%92%E5%BA%97_The_Murray_%E7%AF%80%E6%9E%9C%E6%B1%BA%E6%98%8E_Cassia_Javanica,_2021.04.jpg>)
- [花園道正面（2022 年 7 月）](<https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E9%87%91%E9%90%98_Admiralty_%E5%8D%8A%E5%B1%B1%E5%8D%80_Mid-levels_%E8%8A%B1%E5%9C%92%E9%81%93_Garden_Road_The_Murray_July_2022_Px3_03.jpg>)
- [西北面塔頂（2022 年 7 月）](<https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E9%87%91%E9%90%98_Admiralty_%E5%8D%8A%E5%B1%B1%E5%8D%80_Mid-levels_%E8%8A%B1%E5%9C%92%E9%81%93_Garden_Road_The_Murray_July_2022_Px3_02.jpg>)
- [花園道下坡望塔身（2021 年 10 月）](<https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_Garden_Road_October_2021_SS2.jpg>)

## 中環天星碼頭 · `central-ferry`

- [七號碼頭地圖輪廓](<https://www.openstreetmap.org/way/1483823681>)
- [八號碼頭地圖輪廓](<https://www.openstreetmap.org/way/1483823685>)
- [中環碼頭連接大樓輪廓](<https://www.openstreetmap.org/way/31821670>)
- [鐘樓與連接大樓實景](<https://commons.wikimedia.org/wiki/File:Star_Ferry_Pier,_Central.JPG>)
- [海濱雙碼頭與海事博物館實景](<https://commons.wikimedia.org/wiki/File:Pier_7_-_Hong_Kong_-_Sarah_Stierch.jpg>)
- [鐘樓與海濱夜景實景](<https://commons.wikimedia.org/wiki/File:Central_Star_Ferry_Pier_Night.jpg>)
- [香港海事博物館](<https://www.hkmaritimemuseum.org/>)
- [七號碼頭東立面實景](<https://commons.wikimedia.org/wiki/File:Central_Pier_7_viewed_from_Hong_Kong_Maritime_Museum.jpg>)
- [七號碼頭與天星小輪停泊實景](<https://commons.wikimedia.org/wiki/File:Central_Star_Ferry_Pier_section.JPG>)
- [七號碼頭二樓入口與指南針地板](<https://commons.wikimedia.org/wiki/File:Central_Pier_7_Level_2_Entrance_2014.jpg>)
- [七號碼頭柱牌與轉角旋轉樓梯](<https://commons.wikimedia.org/wiki/File:HK_Central_Man_Yiu_Street_Star_Ferry_Pier_no_7_May-2013.JPG>)
- [八號碼頭海事博物館東立面實景](<https://commons.wikimedia.org/wiki/File:Hong_Kong_Maritime_Museum_14-01-2023.jpg>)
- [八號碼頭連橋入口與樓梯實景](<https://commons.wikimedia.org/wiki/File:Hong_Kong_Maritime_Museum_@_Central_Ferry_Pier_No_8_01.jpg>)
- [七號碼頭與花園（2026）](<https://commons.wikimedia.org/wiki/File:HK_Central_Star_Ferry_Pier_mall_view_Victoria_Harbour_March_2026_N13P_01.jpg>)
- [上層拱廊往尖沙咀（2026）](<https://commons.wikimedia.org/wiki/File:HK_Central_Star_Ferry_Pier_mall_March_2026_N13P_03.jpg>)
- [日星號停泊七號碼頭（2023）](<https://commons.wikimedia.org/wiki/File:Day_Star_Star_Ferry_Central_to_Tsim_Sha_Tsui_07-04-2023.jpg>)
- [八號碼頭望鐘樓（2014）](<https://commons.wikimedia.org/wiki/File:Central_Pier_%E4%B8%AD%E7%92%B0%E7%A2%BC%E9%A0%AD_-_panoramio.jpg>)
- [長廊與七號碼頭（2010）](<https://commons.wikimedia.org/wiki/File:HK_Star_Ferry_Central_Piers_facade_Sunday.jpg>)
- [八號碼頭西面（2014）](<https://commons.wikimedia.org/wiki/File:Hong_Kong_Maritime_Museum_20-12-2014.jpg>)
- [七號碼頭東面入口（2016）](<https://commons.wikimedia.org/wiki/File:East_Side_of_Central_Ferry_Pier_7.jpg>)
- [七號碼頭登船斜橋（2007）](<https://commons.wikimedia.org/wiki/File:HK_Central_Pier_view3.jpg>)
- [七號碼頭下層候船處（2026）](<https://commons.wikimedia.org/wiki/File:Central_Ferry_Pier_Star_Ferry%E2%80%99s_Water_Tour_counter_03-06-2026.jpg>)
- [上層走廊店舖（2026）](<https://commons.wikimedia.org/wiki/File:HK_Central_Star_Ferry_Pier_mall_March_2026_N13P_04.jpg>)
- [七號碼頭下層入口（2022）](<https://commons.wikimedia.org/wiki/File:Central_Ferry_Pier_(Star_Ferry)_25-12-2022.jpg>)
- [往公眾觀景層及餐廳牌（2026）](<https://commons.wikimedia.org/wiki/File:HK_Central_Star_Ferry_Pier_mall_sign_Public_Viewing_Deck_and_restaurant_March_2026_N13P.jpg>)
- [上層閘口（2010）](<https://commons.wikimedia.org/wiki/File:HK_Star_Ferry_Central_Piers_interior_exit_2_TST.jpg>)
- [八號碼頭入口橫樑（2026）](<https://commons.wikimedia.org/wiki/File:Central_Ferry_Pier_8_10-12-2026(1).jpg>)
- [連接大樓東端扶手電梯（2026）](<https://commons.wikimedia.org/wiki/File:Central_Ferry_Pier_10-12-2026.jpg>)
- [連接大樓東翼街面（2023）](<https://commons.wikimedia.org/wiki/File:2505_CTB_15C_13-07-2023.jpg>)
- [民光街夜景（2023）](<https://commons.wikimedia.org/wiki/File:8_Big_Bus_Night_Vibes_Hong_Kong(Hong_Kong_Island_Tour)_02-11-2023.jpg>)
- [地面層圍板（2015）](<https://commons.wikimedia.org/wiki/File:Cantonese_Phases_Decoration_in_Central_Star_Ferry_Pier_(1).JPG>)
- [民耀街行人天橋告示（2026）](<https://commons.wikimedia.org/wiki/File:HK_中環_Central_民耀街_Man_Yiu_Street_恒基地產_Henderson_Land_Development_Central_Yards_建築地盤_construction_site_行人天橋_footbridge_March_2026_N13P_02.jpg>)

## 益昌大廈（怪獸大廈） · `monster-bldg`

- [中庭仰望實景（2024）](<https://commons.wikimedia.org/wiki/File:Monster_Building_courtyard_upward_view_Quarry_Bay_Hong_Kong_2024_dllu.jpg>)
- [海山樓西庭院仰望（2024）](<https://commons.wikimedia.org/wiki/File:Montane_Mansion_courtyard_upward_view_Quarry_Bay_Hong_Kong_2024_dllu.jpg>)
- [益昌中庭平台與通風井（2018）](<https://commons.wikimedia.org/wiki/File:Yick_Cheong_Building_Podium_201803.jpg>)
- [英皇道東段與東匯坊轉角（2022）](<https://commons.wikimedia.org/wiki/File:Yick_Cheong_and_Yick_Fat_Building_2022_07_part1.jpg>)
- [英皇道西段與海景樓立面（2022）](<https://commons.wikimedia.org/wiki/File:Yick_Cheong_and_Yick_Fat_Building_2022_07_part2.jpg>)
- [中庭階梯與彩色凸窗立面（2015）](<https://commons.wikimedia.org/wiki/File:Yick_Cheong_Building_and_Yick_Fat_Building._Aug._2015.A.JPG>)
- [地政總署數碼正射影像](<https://portal.csdi.gov.hk/>)
- [五座連體建築輪廓（OSM way 296725043 等）](<https://www.openstreetmap.org/way/296725043>)
- [怪獸大廈平台近照（2020）](<https://commons.wikimedia.org/wiki/File:%E6%80%AA%E7%8D%B8%E5%A4%A7%E5%BB%88%E5%B9%B3%E5%8F%B0,_2020.08.22.jpg>)
- [福昌樓英皇道遠景（2018）](<https://commons.wikimedia.org/wiki/File:Fook_Cheong_Building_201803.jpg>)
- [祐民街與東匯坊近景（2020）](<https://commons.wikimedia.org/wiki/File:HK_QB_%E9%B0%82%E9%AD%9A%E6%B6%8C_Quarry_Bay_%E8%8B%B1%E7%9A%87%E9%81%93_King%27s_Road_building_facades_16pm_April_2020_SSG_24.jpg>)
- [東中庭正北立面與底層店招（2015）](<https://commons.wikimedia.org/wiki/File:Yick_Cheong_Building_and_Yick_Fat_Building._Aug._2015.C.JPG>)
- [海山樓大堂內景（2018）](<https://commons.wikimedia.org/wiki/File:Montane_Mansion_Lobby_2018.jpg>)
- [益發大廈商場通道內景（2018）](<https://commons.wikimedia.org/wiki/File:Yick_Fat_Building_Lobby_2018.jpg>)
- [東中庭萬家燈火夜景（2019）](<https://commons.wikimedia.org/wiki/File:Montane_Mansion_(Hong_Kong)_Pixel_2_Nightsight_-_Flickr_-_Studio_Incendo.jpg>)
- [祐民街金峰靚靚粥麵（2024）](<https://commons.wikimedia.org/wiki/File:HK_QB_%E9%B0%82%E9%AD%9A%E6%B6%8C_Quarry_Bay_%E7%A5%90%E6%B0%91%E8%A1%97_Yau_Man_Street_November_2024_R12S_03.jpg>)
- [祐民街街景與豐達西藥房（2024）](<https://commons.wikimedia.org/wiki/File:HK_QB_%E9%B0%82%E9%AD%9A%E6%B6%8C_Quarry_Bay_%E7%A5%90%E6%B0%91%E8%A1%97_Yau_Man_Street_November_2024_R12S_04.jpg>)
- [祐民街凱運裝修與 New Asia Mart（2024）](<https://commons.wikimedia.org/wiki/File:HK_QB_%E9%B0%82%E9%AD%9A%E6%B6%8C_Quarry_Bay_%E7%A5%90%E6%B0%91%E8%A1%97_Yau_Man_Street_November_2024_R12S_11.jpg>)
- [祐民街 Salon 與祐民五金漆油（2024）](<https://commons.wikimedia.org/wiki/File:HK_QB_%E9%B0%82%E9%AD%9A%E6%B6%8C_Quarry_Bay_%E7%A5%90%E6%B0%91%E8%A1%97_Yau_Man_Street_November_2024_R12S_12.jpg>)
- [祐民街大業特色粉麵茶餐廳（2024）](<https://commons.wikimedia.org/wiki/File:HK_QB_%E9%B0%82%E9%AD%9A%E6%B6%8C_Quarry_Bay_%E7%A5%90%E6%B0%91%E8%A1%97_Yau_Man_Street_November_2024_R12S_20.jpg>)

## 香港仔避風塘 · `aberdeen-shelter`

- [香港仔海濱公園大帆船觀景台與漁船涼亭（2026）](<https://commons.wikimedia.org/wiki/File:Aberdeen_Promenade_22-05-2026(2).jpg>)
- [香港仔海濱公園兒童遊樂場與漁民雕塑（2026）](<https://commons.wikimedia.org/wiki/File:Aberdeen_Promenade_22-05-2026(1).jpg>)
- [香港仔海濱公園象棋亭實景（2021）](<https://commons.wikimedia.org/wiki/File:A_Chinese_chess_house_in_Aberdeen,_Hong_Kong.jpg>)
- [香港仔海濱公園象棋亭正面及室內（2015）](<https://commons.wikimedia.org/wiki/File:Aberdeen_Promenade_Chess_Pavilion_201508.jpg>)
- [香港仔海濱公園青銅漁民雕塑與指示牌（2015）](<https://commons.wikimedia.org/wiki/File:Aberdeen_Promenade_Scuplture_201508.jpg>)
- [香港仔海濱公園長廊、浮雕牆與燈柱（2015）](<https://commons.wikimedia.org/wiki/File:Aberdeen_Promenade_201508.jpg>)
- [鴨脷洲街渡浮躉與往鴨脷洲大街招牌（2009）](<https://commons.wikimedia.org/wiki/File:HK_Aberdeen_Promenade_Ferry_Pier_2_Ap_Lei_Chau_Main_Street_1.JPG>)
- [香港仔舢舨公司浮躉碼頭（2009）](<https://commons.wikimedia.org/wiki/File:HK_Aberdeen_Promenade_Sampan_Services_Pier.JPG>)
- [香港仔翠華船務南丫島及蒲台島碼頭（2019）](<https://commons.wikimedia.org/wiki/File:Aberdeen_Promenade_Tsui_Wah_Ferry_board_01-11-2019.jpg>)
- [翠華船務海濱拱門招牌與船期表（2009）](<https://commons.wikimedia.org/wiki/File:HK_Aberdeen_Promenade_Tsui_Wah_Ferry_Piers_2_Lamma_Island_a.jpg>)
- [香港仔觀光舢舨與登岸梯級實景](<https://commons.wikimedia.org/wiki/File:Sightseeing_Sampan.jpg>)
- [香港仔往鴨脷洲木製街渡與避風塘漁船（2017）](<https://commons.wikimedia.org/wiki/File:A142027_Aberdeen_to_Ap_Lei_Chau_Kaito_08-06-2017.jpg>)
- [香港仔避風塘拖網漁船與住家艇（2014）](<https://commons.wikimedia.org/wiki/File:Aberdeen_Harbour_Fishing_Boats.jpg>)
- [香港仔魚類批發市場實景（2011）](<https://commons.wikimedia.org/wiki/File:Aberdeen_Wholesale_Fish_Market.jpg>)
- [香港仔海濱公園夜景與風帆遮陽棚（2015）](<https://commons.wikimedia.org/wiki/File:Aberdeen_HONG_KONG_-_panoramio.jpg>)
- [香港仔避風塘碼頭夜景（2014）](<https://commons.wikimedia.org/wiki/File:HK_aberdeen_harbour_at_night.jpg>)
- [地政總署航空正射影像（香港仔避風塘）](<https://portal.csdi.gov.hk/csdi-webpage/apidoc/ImageryMapAPI>)
- [香港仔海濱公園與各碼頭 OSM 輪廓](<https://www.openstreetmap.org/way/51801673>)

## 朗豪坊 · `langham-place`

- [辦公大樓與康得思酒店全景（2006）](<https://commons.wikimedia.org/wiki/File:Langham_Place.jpg>)
- [鳥瞰全群與弧形商場屋頂（2008）](<https://commons.wikimedia.org/wiki/File:Langham_place_hotel_birdview.jpg>)
- [亞皆老街入口與快樂人雕塑（2019）](<https://commons.wikimedia.org/wiki/File:Langham_Place_Enterance_201907.jpg>)
- [砵蘭街商場石材切角與中庭（2025）](<https://commons.wikimedia.org/wiki/File:HK_MK_%E6%97%BA%E8%A7%92_Mongkok_Portland_Street_n_Nelson_Street_Langham_Place_facade_October_2025_N13P_01.jpg>)
- [上海街雙天橋與康得思酒店（2025）](<https://commons.wikimedia.org/wiki/File:HK_MK_%E6%97%BA%E8%A7%92_Mongkok_%E6%9C%97%E8%B1%AA%E5%9D%8A_Langham_Place_office_view_Cordis_Hotel_facade_October_2025_N13P_01.jpg>)
- [康得思酒店正立面與天台頂棚（2016）](<https://commons.wikimedia.org/wiki/File:CDHKG_Exterior_Day_hires.jpg>)
- [黃昏塔頂與酒店圓頂燈飾（2008）](<https://commons.wikimedia.org/wiki/File:Langham.jpg>)
- [地政總署數碼正射影像及OSM輪廓](<https://www.openstreetmap.org/way/65259283>)
- [辦公大樓仰視與圓柱基座（2008）](<https://commons.wikimedia.org/wiki/File:Langham_Place_Office_Tower.JPG>)
- [快樂人銅像近照（2021）](<https://commons.wikimedia.org/wiki/File:HK_MK_%E6%97%BA%E8%A7%92_Mongkok_%E4%BA%9E%E7%9A%86%E8%80%81%E8%A1%97_Argyle_Street_Portland_Street_%E6%9C%97%E8%B1%AA%E5%9D%8A_Langham_Place_outdoor_artwork_bronze_sculpture_Happy_Man_by_Larry_Bell_September_2021_SS2_02.jpg>)
- [上海街路牌與商場西立面（2025）](<https://commons.wikimedia.org/wiki/File:HK_MK_%E6%97%BA%E8%A7%92_Mongkok_%E4%B8%8A%E6%B5%B7%E8%A1%97_Shanghai_Street_name_sign_November_2025_N13P.jpg>)
- [康得思大堂與上海街555號牌匾（2022–2025）](<https://commons.wikimedia.org/wiki/File:HK_MK_%E6%97%BA%E8%A7%92_Mongkok_%E4%B8%8A%E6%B5%B7%E8%A1%97_555_Shanghai_Street_Langham_Place_Cordis_Hotel_sign_November_2025_N13P_01.jpg>)
- [康得思入口直幡與旗桿（2022）](<https://commons.wikimedia.org/wiki/File:HK_MK_%E6%97%BA%E8%A7%92_Mongkok_Shanghai_Street_%E5%A5%B6%E8%B7%AF%E8%87%A3%E8%A1%97_Nelson_Street_Langham_Place_Cordis_Hotel_December_2022_Px3.jpg>)
- [亞皆老街正門深黑玻璃幕牆（2021）](<https://commons.wikimedia.org/wiki/File:HK_MK_%E6%97%BA%E8%A7%92_Mongkok_%E7%A0%B5%E8%98%AD%E8%A1%97_Portland_Street_%E4%BA%9E%E7%9A%86%E8%80%81%E8%A1%97_Argyle_Street_Langham_Place_March_2021_SSG_08.jpg>)
- [辦公大樓與康得思仰視全景（2016）](<https://commons.wikimedia.org/wiki/File:2016_-_Langham_Place_Office_Tower_Skyscraper_%E6%9C%97%E8%B1%AA%E5%9D%8A%2C_Hong_Kong_(Ank_Kumar)_02.jpg>)
- [朗豪坊公共休憩空間鳥瞰（2013）](<https://commons.wikimedia.org/wiki/File:Langham_Place_Public_Open_Space_201307.jpg>)
- [山東街休憩處現況實景（2026）](<https://commons.wikimedia.org/wiki/File:Shan_Tung_Street_Sitting-out_Area_2026.jpg>)
- [上海街沿山東街休憩處街景（2022）](<https://commons.wikimedia.org/wiki/File:HK_YTM_MK_%E6%97%BA%E8%A7%92_Mongkok_%E4%B8%8A%E6%B5%B7%E8%A1%97_Shanghai_Street_September_2022_Px3_25.jpg>)
- [山東街休憩處草坪與旋轉樓梯（2022）](<https://commons.wikimedia.org/wiki/File:HK_YTM_MK_%E6%97%BA%E8%A7%92_Mongkok_%E4%B8%8A%E6%B5%B7%E8%A1%97_Shanghai_Street_September_2022_Px3_29.jpg>)
- [維基百科：朗豪坊與辦公大樓](<https://en.wikipedia.org/wiki/Langham_Place,_Hong_Kong>)

## 九龍清真寺暨伊斯蘭中心 · `kowloon-mosque`

- [正面（2026 年 7 月，Wikimedia）](<https://commons.wikimedia.org/wiki/File:Kowloon_Masjid_and_Islamic_Centre_21-07-2026.jpg>)
- [東南面（2026 年 5 月，Wikimedia）](<https://commons.wikimedia.org/wiki/File:HK_TST_Tsim_Sha_Tsui_Nathan_Road_Kowloon_Mosque_and_Islamic_Centre_May_2026_R12S_01.jpg>)
- [大閘近照（2026 年 6 月，Wikimedia）](<https://commons.wikimedia.org/wiki/File:HK_-_Kowloon_Masjid_and_Islamic_Centre_(2026_JUN)_-_img_02.jpg>)
- [公園樓梯（2026 年 6 月，Wikimedia）](<https://commons.wikimedia.org/wiki/File:HK_-_Kowloon_Masjid_and_Islamic_Centre_(2026_JUN)_-_img_01.jpg>)
- [正面（2006，Wikimedia）](<https://commons.wikimedia.org/wiki/File:Kowloon_Masjid_and_Islamic_Centre_-_3-12-2006_1-06-52.jpg>)
- [東面鳥瞰（2003，Wikimedia）](<https://commons.wikimedia.org/wiki/File:Kowloon_Masjid_and_Islamic_Centre_from_East.jpg>)
- [東北面鳥瞰（2003，Wikimedia）](<https://commons.wikimedia.org/wiki/File:Kowloon_Masjid_and_Islamic_Centre_from_East_2.jpg>)
- [窗花與齒牆近照（2017，Wikimedia）](<https://commons.wikimedia.org/wiki/File:HK_%E5%B0%96%E6%B2%99%E5%92%80_TST_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_%E4%B9%9D%E9%BE%8D%E6%B8%85%E7%9C%9F%E5%AF%BA_Kowloon_Masjid_and_Islamic_Centre_facade_June_2017_IX1.jpg>)
- [阿拉伯文牌匾近照（2017，Wikimedia）](<https://commons.wikimedia.org/wiki/File:HK_%E5%B0%96%E6%B2%99%E5%92%80_TST_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_%E4%B9%9D%E9%BE%8D%E6%B8%85%E7%9C%9F%E5%AF%BA_Kowloon_Masjid_and_Islamic_Centre_name_sign_June_2017_IX1.jpg>)
- [入口夜景（2022，Wikimedia）](<https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_church_night_August_2022_Px3_09.jpg>)
- [對街東南面（2026 年 6 月，Wikimedia）](<https://commons.wikimedia.org/wiki/File:HK_-_Kowloon_Masjid_and_Islamic_Centre_(2026_JUN)_-_img_03.jpg>)
- [巴士上看東南面（2023，Wikimedia）](<https://commons.wikimedia.org/wiki/File:HK_YTM_%E4%B9%9D%E9%BE%8D%E5%B7%B4%E5%A3%AB_KMBus_6_tour_view_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_February_2023_Px3_12_Kowloon_Mosque_and_Islamic_Centre.jpg>)
- [北面公園樓梯（2022，Wikimedia）](<https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_church_night_August_2022_Px3_01.jpg>)
- [大閘與石級（2019，Wikimedia）](<https://commons.wikimedia.org/wiki/File:Hong_Kong_IMG_2858_(48930171656).jpg>)
- [門廳（2024，Wikimedia）](<https://commons.wikimedia.org/wiki/File:Kowloon_Masjid_and_Islamic_Centre_Ground_floor_Foyer_2024.JPG>)
- [主禮拜堂（2024，Wikimedia）](<https://commons.wikimedia.org/wiki/File:Kowloon_Masjid_and_Islamic_Centre_Main_Prayer_Hall_2024.jpg>)
- [梯級壁畫（2015，Wikimedia）](<https://commons.wikimedia.org/wiki/File:HK_%E5%B0%96%E6%B2%99%E5%92%80_TST_Nathan_Road_Kln_Park_stairs_painting_picture_%E6%9F%8F%E9%BA%97%E8%B3%BC%E7%89%A9%E5%A4%A7%E9%81%93_Park_Lane_Shopper%27s_Boulevard_Nov-2015.JPG>)
- [北立面夜景（2009，Wikimedia）](<https://commons.wikimedia.org/wiki/File:%E4%B9%9D%E9%BE%8D%E6%B8%85%E7%9C%9F%E5%AF%BA.JPG>)
- [門牌（2005，Wikimedia）](<https://commons.wikimedia.org/wiki/File:Kowloon_Masjid_and_Islamic_Centre_2005_2.jpg>)
- [建築輪廓（OSM way 149352980）](<https://www.openstreetmap.org/way/149352980>)
- [圍牆與附屬建築（OSM way 724436707）](<https://www.openstreetmap.org/way/724436707>)
- [中文維基百科：九龍清真寺](<https://zh.wikipedia.org/wiki/%E4%B9%9D%E9%BE%8D%E6%B8%85%E7%9C%9F%E5%AF%BA>)

## 雷生春 · `lui-seng-chun`

- [古物古蹟辦事處：法定古蹟雷生春](<https://www.amo.gov.hk/tc/historic-buildings/monuments/kowloon/monuments_131/index.html>)
- [古蹟辦古蹟界線圖則 KM10792（2022）](<https://www.amo.gov.hk/filemanager/amo/common/form/plan/plan_131.pdf>)
- [維基百科：雷生春](<https://zh.wikipedia.org/wiki/%E9%9B%B7%E7%94%9F%E6%98%A5>)
- [弧形正立面與塘尾道街角（2023）](<https://commons.wikimedia.org/wiki/File:Lui_Seng_Chun_in_June_2023.jpg>)
- [弧形轉角正面與拱形門楣（2022）](<https://commons.wikimedia.org/wiki/File:Lui_Seng_Chun_part_2_in_April_2022.jpg>)
- [荔枝角道三開間立面與騎樓（2020）](<https://commons.wikimedia.org/wiki/File:HK_MK_%E6%97%BA%E8%A7%92_Mongkok_%E8%8D%94%E6%9E%9D%E8%A7%92%E9%81%93_119_Lai_Chi_Kok_Road_shop_%E9%9B%B7%E7%94%9F%E6%98%A5_Lui_Seng_Chun_%E5%A1%98%E5%B0%BE%E9%81%93_Tong_Mi_Road_December_2020_SS2_05.jpg>)
- [塘尾道立面與後方活化鋼梯（2020）](<https://commons.wikimedia.org/wiki/File:HK_MK_%E6%97%BA%E8%A7%92_Mongkok_%E8%8D%94%E6%9E%9D%E8%A7%92%E9%81%93_119_Lai_Chi_Kok_Road_shop_%E9%9B%B7%E7%94%9F%E6%98%A5_Lui_Seng_Chun_%E5%A1%98%E5%B0%BE%E9%81%93_Tong_Mi_Road_December_2020_SS2_24.jpg>)
- [雷生春地圖輪廓（OSM）](<https://www.openstreetmap.org/way/746293594>)
- [古蹟辦文物價值評估報告（DM131）](<https://www.amo.gov.hk/filemanager/amo/common/form/dminfo/DM131_Related_Information_Chi.pdf>)
- [荔枝角道轉角全貌與雙山花（2018）](<https://commons.wikimedia.org/wiki/File:Lui_Seng_Chun_(20181126120037).jpg>)
- [塘尾道全立面與庭院入口牆（2020）](<https://commons.wikimedia.org/wiki/File:HK_MK_%E6%97%BA%E8%A7%92_Mongkok_%E8%8D%94%E6%9E%9D%E8%A7%92%E9%81%93_119_Lai_Chi_Kok_Road_shop_%E9%9B%B7%E7%94%9F%E6%98%A5_Lui_Seng_Chun_%E5%A1%98%E5%B0%BE%E9%81%93_Tong_Mi_Road_December_2020_SS2_37.jpg>)
- [塘尾道花崗石柱頭與舊路牌（2007）](<https://commons.wikimedia.org/wiki/File:HK_LSC_Lui_Seng_Chun_Tong_Mi_Road_1.JPG>)
- [地下涼茶舖玻璃門對聯與牌匾（2022）](<https://commons.wikimedia.org/wiki/File:HK_MK_%E6%97%BA%E8%A7%92_Mongkok_%E8%8D%94%E6%9E%9D%E8%A7%92%E9%81%93_119_Lai_Chi_Kok_Road_shop_%E9%9B%B7%E7%94%9F%E6%98%A5_Lui_Seng_Chun_%E5%A1%98%E5%B0%BE%E9%81%93_Tong_Mi_Road_December_2022_Px3_12.jpg>)
- [涼茶舖雙葫蘆銅鼎近照（2022）](<https://commons.wikimedia.org/wiki/File:HK_MK_%E6%97%BA%E8%A7%92_Mongkok_%E8%8D%94%E6%9E%9D%E8%A7%92%E9%81%93_119_Lai_Chi_Kok_Road_shop_%E9%9B%B7%E7%94%9F%E6%98%A5_Lui_Seng_Chun_%E5%A1%98%E5%B0%BE%E9%81%93_Tong_Mi_Road_December_2022_Px3_08.jpg>)
- [二樓正中階梯轉角托臂近照（2021）](<https://commons.wikimedia.org/wiki/File:%E6%97%BA%E8%A7%92_Mong_Kok_%E9%9B%B7%E7%94%9F%E6%98%A5_Lui_Seng_Chun_%E7%AA%97%E6%88%B6_Window,_2021.jpg>)
- [天台中草藥園圃與煙囪旗杆（2021）](<https://commons.wikimedia.org/wiki/File:%E6%97%BA%E8%A7%92_Mong_Kok_%E9%9B%B7%E7%94%9F%E6%98%A5_Lui_Seng_Chun_%E5%A4%A9%E5%8F%B0_Rooftop,_2021.jpg>)
- [地政總署數碼地形底圖及正射影像](<https://portal.csdi.gov.hk/>)
- [木板趟門與漆字鏡板（2020）](<https://commons.wikimedia.org/wiki/File:HK_MK_%E6%97%BA%E8%A7%92_Mongkok_%E8%8D%94%E6%9E%9D%E8%A7%92%E9%81%93_119_Lai_Chi_Kok_Road_shop_%E9%9B%B7%E7%94%9F%E6%98%A5_Lui_Seng_Chun_%E5%A1%98%E5%B0%BE%E9%81%93_Tong_Mi_Road_December_2020_SS2_16.jpg>)
- [後院閘門、街名牌與兩棵樹（2020）](<https://commons.wikimedia.org/wiki/File:HK_MK_%E6%97%BA%E8%A7%92_Mongkok_%E8%8D%94%E6%9E%9D%E8%A7%92%E9%81%93_119_Lai_Chi_Kok_Road_shop_%E9%9B%B7%E7%94%9F%E6%98%A5_Lui_Seng_Chun_%E5%A1%98%E5%B0%BE%E9%81%93_Tong_Mi_Road_December_2020_SS2_20.jpg>)
- [塘尾道廣角（2020）](<https://commons.wikimedia.org/wiki/File:HK_MK_%E6%97%BA%E8%A7%92_Mongkok_%E8%8D%94%E6%9E%9D%E8%A7%92%E9%81%93_119_Lai_Chi_Kok_Road_shop_%E9%9B%B7%E7%94%9F%E6%98%A5_Lui_Seng_Chun_%E5%A1%98%E5%B0%BE%E9%81%93_Tong_Mi_Road_December_2020_SS2_07.jpg>)
- [塘尾道木窗與水磨石（2020）](<https://commons.wikimedia.org/wiki/File:HK_MK_%E6%97%BA%E8%A7%92_Mongkok_%E8%8D%94%E6%9E%9D%E8%A7%92%E9%81%93_119_Lai_Chi_Kok_Road_shop_%E9%9B%B7%E7%94%9F%E6%98%A5_Lui_Seng_Chun_%E5%A1%98%E5%B0%BE%E9%81%93_Tong_Mi_Road_December_2020_SS2_21.jpg>)
- [弧形轉角正門（2020）](<https://commons.wikimedia.org/wiki/File:HK_MK_%E6%97%BA%E8%A7%92_Mongkok_%E8%8D%94%E6%9E%9D%E8%A7%92%E9%81%93_119_Lai_Chi_Kok_Road_shop_%E9%9B%B7%E7%94%9F%E6%98%A5_Lui_Seng_Chun_%E5%A1%98%E5%B0%BE%E9%81%93_Tong_Mi_Road_December_2020_SS2_22.jpg>)
- [轉角仰望（2022-12）](<https://commons.wikimedia.org/wiki/File:HK_MK_%E6%97%BA%E8%A7%92_Mongkok_%E8%8D%94%E6%9E%9D%E8%A7%92%E9%81%93_119_Lai_Chi_Kok_Road_shop_%E9%9B%B7%E7%94%9F%E6%98%A5_Lui_Seng_Chun_%E5%A1%98%E5%B0%BE%E9%81%93_Tong_Mi_Road_December_2022_Px3_01.jpg>)
- [古銅牌匾（2022-12）](<https://commons.wikimedia.org/wiki/File:HK_MK_%E6%97%BA%E8%A7%92_Mongkok_%E8%8D%94%E6%9E%9D%E8%A7%92%E9%81%93_119_Lai_Chi_Kok_Road_shop_%E9%9B%B7%E7%94%9F%E6%98%A5_Lui_Seng_Chun_%E5%A1%98%E5%B0%BE%E9%81%93_Tong_Mi_Road_December_2022_Px3_14.jpg>)
- [不鏽鋼牌匾（2022-12）](<https://commons.wikimedia.org/wiki/File:HK_MK_%E6%97%BA%E8%A7%92_Mongkok_%E8%8D%94%E6%9E%9D%E8%A7%92%E9%81%93_119_Lai_Chi_Kok_Road_shop_%E9%9B%B7%E7%94%9F%E6%98%A5_Lui_Seng_Chun_%E5%A1%98%E5%B0%BE%E9%81%93_Tong_Mi_Road_December_2022_Px3_16.jpg>)
- [店內燈箱與玻璃對聯（2022-12）](<https://commons.wikimedia.org/wiki/File:HK_MK_%E6%97%BA%E8%A7%92_Mongkok_%E8%8D%94%E6%9E%9D%E8%A7%92%E9%81%93_119_Lai_Chi_Kok_Road_shop_%E9%9B%B7%E7%94%9F%E6%98%A5_Lui_Seng_Chun_%E5%A1%98%E5%B0%BE%E9%81%93_Tong_Mi_Road_December_2022_Px3_15.jpg>)
- [騎樓迴廊全長（2012）](<https://commons.wikimedia.org/wiki/File:Lui_Seng_Chun_(Hong_Kong).jpg>)
- [騎樓內部（2021）](<https://commons.wikimedia.org/wiki/File:%E6%97%BA%E8%A7%92_Mong_Kok_%E9%9B%B7%E7%94%9F%E6%98%A5_Lui_Seng_Chun_%E9%A8%8E%E6%A8%93_Verandah,_2021.jpg>)
- [天台煙囪（2021）](<https://commons.wikimedia.org/wiki/File:%E6%97%BA%E8%A7%92_Mong_Kok_%E9%9B%B7%E7%94%9F%E6%98%A5_Lui_Seng_Chun_%E7%85%99%E5%9B%AA_Chimney,_2021.jpg>)
- [門內木花罩與兩塊金字匾（2020）](<https://commons.wikimedia.org/wiki/File:HK_MK_%E6%97%BA%E8%A7%92_Mongkok_%E8%8D%94%E6%9E%9D%E8%A7%92%E9%81%93_119_Lai_Chi_Kok_Road_shop_%E9%9B%B7%E7%94%9F%E6%98%A5_Lui_Seng_Chun_%E5%A1%98%E5%B0%BE%E9%81%93_Tong_Mi_Road_December_2020_SS2_35.jpg>)
- [門內全景（2022-12）](<https://commons.wikimedia.org/wiki/File:HK_MK_%E6%97%BA%E8%A7%92_Mongkok_%E8%8D%94%E6%9E%9D%E8%A7%92%E9%81%93_119_Lai_Chi_Kok_Road_shop_%E9%9B%B7%E7%94%9F%E6%98%A5_Lui_Seng_Chun_%E5%A1%98%E5%B0%BE%E9%81%93_Tong_Mi_Road_December_2022_Px3_02.jpg>)
- [院內銅像正面（2020）](<https://commons.wikimedia.org/wiki/File:HK_MK_%E6%97%BA%E8%A7%92_Mongkok_%E8%8D%94%E6%9E%9D%E8%A7%92%E9%81%93_119_Lai_Chi_Kok_Road_shop_%E9%9B%B7%E7%94%9F%E6%98%A5_Lui_Seng_Chun_%E5%A1%98%E5%B0%BE%E9%81%93_Tong_Mi_Road_December_2020_SS2_06.jpg>)
- [院內銅像與榕樹（2022-12）](<https://commons.wikimedia.org/wiki/File:HK_MK_%E6%97%BA%E8%A7%92_Mongkok_%E8%8D%94%E6%9E%9D%E8%A7%92%E9%81%93_119_Lai_Chi_Kok_Road_shop_%E9%9B%B7%E7%94%9F%E6%98%A5_Lui_Seng_Chun_%E5%A1%98%E5%B0%BE%E9%81%93_Tong_Mi_Road_December_2022_Px3_21.jpg>)
- [玻璃門與陳列櫃（2022-12）](<https://commons.wikimedia.org/wiki/File:HK_MK_%E6%97%BA%E8%A7%92_Mongkok_%E8%8D%94%E6%9E%9D%E8%A7%92%E9%81%93_119_Lai_Chi_Kok_Road_shop_%E9%9B%B7%E7%94%9F%E6%98%A5_Lui_Seng_Chun_%E5%A1%98%E5%B0%BE%E9%81%93_Tong_Mi_Road_December_2022_Px3_13.jpg>)
- [玻璃門對聯上聯（2020）](<https://commons.wikimedia.org/wiki/File:HK_MK_%E6%97%BA%E8%A7%92_Mongkok_%E8%8D%94%E6%9E%9D%E8%A7%92%E9%81%93_119_Lai_Chi_Kok_Road_shop_%E9%9B%B7%E7%94%9F%E6%98%A5_Lui_Seng_Chun_%E5%A1%98%E5%B0%BE%E9%81%93_Tong_Mi_Road_December_2020_SS2_13.jpg>)
- [玻璃門對聯下聯（2020）](<https://commons.wikimedia.org/wiki/File:HK_MK_%E6%97%BA%E8%A7%92_Mongkok_%E8%8D%94%E6%9E%9D%E8%A7%92%E9%81%93_119_Lai_Chi_Kok_Road_shop_%E9%9B%B7%E7%94%9F%E6%98%A5_Lui_Seng_Chun_%E5%A1%98%E5%B0%BE%E9%81%93_Tong_Mi_Road_December_2020_SS2_19.jpg>)
- [銅茶鼎近照（2020）](<https://commons.wikimedia.org/wiki/File:HK_MK_%E6%97%BA%E8%A7%92_Mongkok_%E8%8D%94%E6%9E%9D%E8%A7%92%E9%81%93_119_Lai_Chi_Kok_Road_shop_%E9%9B%B7%E7%94%9F%E6%98%A5_Lui_Seng_Chun_%E5%A1%98%E5%B0%BE%E9%81%93_Tong_Mi_Road_December_2020_SS2_10.jpg>)
- [左邊漆字鏡板近照（2020）](<https://commons.wikimedia.org/wiki/File:HK_MK_%E6%97%BA%E8%A7%92_Mongkok_%E8%8D%94%E6%9E%9D%E8%A7%92%E9%81%93_119_Lai_Chi_Kok_Road_shop_%E9%9B%B7%E7%94%9F%E6%98%A5_Lui_Seng_Chun_%E5%A1%98%E5%B0%BE%E9%81%93_Tong_Mi_Road_December_2020_SS2_34.jpg>)
- [花崗石柱近照（2020）](<https://commons.wikimedia.org/wiki/File:HK_MK_%E6%97%BA%E8%A7%92_Mongkok_%E8%8D%94%E6%9E%9D%E8%A7%92%E9%81%93_119_Lai_Chi_Kok_Road_shop_%E9%9B%B7%E7%94%9F%E6%98%A5_Lui_Seng_Chun_%E5%A1%98%E5%B0%BE%E9%81%93_Tong_Mi_Road_December_2020_SS2_25.jpg>)
- [行人道與迴廊燈（2022-12）](<https://commons.wikimedia.org/wiki/File:HK_MK_%E6%97%BA%E8%A7%92_Mongkok_%E8%8D%94%E6%9E%9D%E8%A7%92%E9%81%93_119_Lai_Chi_Kok_Road_shop_%E9%9B%B7%E7%94%9F%E6%98%A5_Lui_Seng_Chun_%E5%A1%98%E5%B0%BE%E9%81%93_Tong_Mi_Road_December_2022_Px3_11.jpg>)
- [路口限制牌（2020）](<https://commons.wikimedia.org/wiki/File:HK_%E5%A4%AA%E5%AD%90_Prince_Edward_near_%E8%8D%94%E6%9E%9D%E8%A7%92%E9%81%93_169_Lai_Chi_Kok_Road_December_2020_SS2_01.jpg>)
- [天台旗杆（2021）](<https://commons.wikimedia.org/wiki/File:%E6%97%BA%E8%A7%92_Mong_Kok_%E9%9B%B7%E7%94%9F%E6%98%A5_Lui_Seng_Chun_%E6%97%97%E6%9D%86_Flagpole,_2021.jpg>)
- [相鄰店舖與夜間燈光（2015）](<https://commons.wikimedia.org/wiki/File:Prince_Edward,_Hong_Kong_-_panoramio_(13).jpg>)

## 恒生銀行總行大廈 · `hang-seng`

- [基座翻新設計方：項目說明與 2025 年實景](<https://www.woodsbagot.com/projects/hang-seng-bank-headquarters/>)
- [街道圖輪廓、高度與層數](<https://www.openstreetmap.org/way/28825127>)
- [落成年份與建築師](<https://en.wikipedia.org/wiki/Hang_Seng_Bank_Headquarters_Building>)
- [正門與兩條天橋（2025-12）](<https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_HQ_%E6%81%86%E7%94%9F%E9%8A%80%E8%A1%8C_Hang_Seng_Bank_New_Headquarters_Building_name_sign_December_2025_N13P_05.jpg>)
- [租庇利街圓角與天橋（2026-03）](<https://commons.wikimedia.org/wiki/File:HK_CH_%E4%B8%AD%E7%92%B0_Central_%E5%BE%B7%E8%BC%94%E9%81%93%E4%B8%AD_Des_Voeux_Road_Central_Hang_Seng_Bank_HQ_footbridge_March_2026_N13P_01.jpg>)
- [塔身全貌（2024-07）](<https://commons.wikimedia.org/wiki/File:%E9%A6%99%E6%B8%AF_Hong_Kong_%E4%B8%AD%E7%92%B0_Central_%E6%81%92%E7%94%9F%E9%8A%80%E8%A1%8C%E7%B8%BD%E8%A1%8C%E5%A4%A7%E5%BB%88_Hang_Seng_Bank_Headquarters_Building,_2024.jpg>)
- [干諾道中一面（2021-04）](<https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_Central_Queen_Victoria_Street_Hang_Seng_Bank_HQ_footbridge_April_2021_SS2.jpg>)

## 海運大廈 · `ocean-terminal`

- [街道圖輪廓](<https://www.openstreetmap.org/way/112453139>)
- [南面全景（2017-11）](<https://commons.wikimedia.org/wiki/File:Hong_Kong_%282017%29_-_1,379.jpg>)
- [南面東段（2017-11）](<https://commons.wikimedia.org/wiki/File:Hong_Kong_%282017%29_-_1,248.jpg>)
- [擴建部分東南面（2021-05）](<https://commons.wikimedia.org/wiki/File:%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%B5%B7%E6%B8%AF%E5%9F%8E_Harbour_City_%E6%B5%B7%E9%81%8B%E5%A4%A7%E5%BB%88_Ocean_Terminal_%E6%93%B4%E5%BB%BA%E5%A4%A7%E6%A8%93_Extension,_2021.jpg>)
- [擴建部分西端（2017-05）](<https://commons.wikimedia.org/wiki/File:Ocean_Terminal_Extension_view_2018.jpg>)
- [梯級座位（2017-10）](<https://commons.wikimedia.org/wiki/File:Ocean_Terminal_Extension_Stand_201710.jpg>)
- [天台停車場（2024-04）](<https://commons.wikimedia.org/wiki/File:HK_%E5%B0%96%E6%B2%99%E5%92%80_TST_%E6%B5%B7%E6%B8%AF%E5%9F%8E_Harbour_City_%E6%B5%B7%E9%81%8B%E5%A4%A7%E5%BB%88_Ocean_Terminal_%E5%A4%A9%E5%8F%B0_roof_n_carpark_April_2024_R12S_04.jpg>)
- [北面草坪平台（2024-04）](<https://commons.wikimedia.org/wiki/File:HK_%E5%B0%96%E6%B2%99%E5%92%80_TST_%E6%B5%B7%E6%B8%AF%E5%9F%8E_Harbour_City_%E6%B5%B7%E9%81%8B%E5%A4%A7%E5%BB%88_Ocean_Terminal_%E5%A4%A9%E5%8F%B0_roof_n_carpark_April_2024_R12S_08.jpg>)
- [正門廣場（2020-11）](<https://commons.wikimedia.org/wiki/File:Ocean_Terminal_Entrance_202011.jpg>)
- [由天台望海濱大道（2017-11）](<https://commons.wikimedia.org/wiki/File:Gateway_Boulevard_viewed_from_Ocean_Terminal.jpg>)
- [海港城鳥瞰（2011-05）](<https://commons.wikimedia.org/wiki/File:Harbour_City_Overview_2011.jpg>)
- [擴建部分剖面與說明](<https://www.metalocus.es/en/news/ocean-terminal-extension-foster-partners>)
- [維基百科條目](<https://en.wikipedia.org/wiki/Ocean_Terminal,_Hong_Kong>)

## 國際金融中心一期 · `ifc-one`

- [地圖輪廓與退台高度](<https://www.openstreetmap.org/way/148554945>)
- [高度與層數](<https://www.skyscrapercenter.com/building/wd/1470>)
- [建築師：1999 年建築期刊](<https://hkapi.lib.cuhk.edu.hk/handle/msO8s77aBT/3537>)
- [石座與大堂（2018-09）](<https://commons.wikimedia.org/wiki/File:IFC_One_after_Typhoon_Mangkhut.jpg>)
- [由商場天台看塔樓（2017-12）](<https://commons.wikimedia.org/wiki/File:One_IFC_viewed_from_IFC_Mall.jpg>)
- [海旁一面與塔頂（2008-06）](<https://commons.wikimedia.org/wiki/File:HK_ifc_Phase1.jpg>)
- [民祥街看轉角（2020-02）](<https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_IFC_mall_%E6%B0%91%E7%A5%A5%E8%A1%97_Man_Cheung_Street_February_2020_SS2_03.jpg>)
- [寫字樓大堂（2022-10）](<https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_IFC_%E8%BE%A6%E5%85%AC%E5%AE%A4%E5%A4%A7%E6%A8%93_office_building_main_lobby_entrance_October_2022_Px3.jpg>)
- [寫字樓大堂（2014-01）](<https://commons.wikimedia.org/wiki/File:Ifc1_office_lobby_2014.jpg>)

## 國際金融中心商場 · `ifc-mall`

- [地圖輪廓](<https://www.openstreetmap.org/way/664250329>)
- [建築師：項目頁](<https://pcparch.com/work/ifc-hong-kong>)
- [落成年份](<https://en.wikipedia.org/wiki/International_Finance_Centre_%28Hong_Kong%29>)
- [民耀街玻璃天橋（2018-06）](<https://commons.wikimedia.org/wiki/File:AppleStoreIFCMall.jpg>)
- [玻璃天橋與車站石座（2013-08）](<https://commons.wikimedia.org/wiki/File:Exterior_of_Apple_store_at_IFC_mall,_Hong_Kong.jpg>)
- [民祥街的士站（2020-02）](<https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_IFC_mall_%E6%B0%91%E7%A5%A5%E8%A1%97_Man_Cheung_Street_February_2020_SS2_08.jpg>)
- [民祥街全長（2009-09）](<https://commons.wikimedia.org/wiki/File:Hong_Kong_Station_Outside_View_2009.jpg>)
- [港景街正門（2011-08）](<https://commons.wikimedia.org/wiki/File:IFC_Mall_from_Harbour_View_St.jpg>)
- [車站石座與綠玻璃梯間（2008-04）](<https://commons.wikimedia.org/wiki/File:HK_LaneCrawford_IFC.JPG>)
- [由碼頭看石角（2012-12）](<https://commons.wikimedia.org/wiki/File:IFC_Mall_viewed_from_Central_Piers.jpg>)
- [石牆分縫與水痕（2010-04）](<https://commons.wikimedia.org/wiki/File:HK_Airport_Express_MTR_%E9%A6%99%E6%B8%AF%E7%AB%99_Hong_Kong_Station_%E6%B8%AF%E6%99%AF%E8%A1%97_Harbour_View_Street.jpg>)
- [港景街石牆（2014-11）](<https://commons.wikimedia.org/wiki/File:Harbour_View_Street.JPG>)
- [天台花園](<https://www.hongkonghustle.com/?p=242>)

## 香港四季酒店 · 四季匯 · `four-seasons`

- [地圖輪廓：酒店](<https://www.openstreetmap.org/way/148554935>)
- [地圖輪廓：四季匯](<https://www.openstreetmap.org/way/148554936>)
- [地圖輪廓：基座](<https://www.openstreetmap.org/way/1097239635>)
- [酒店資料：建築師、層數](<https://press.fourseasons.com/hongkong/hotel-facts>)
- [高度與層數](<https://www.skyscrapercenter.com/building/wd/3022>)
- [海旁正面與基座（2010-10）](<https://commons.wikimedia.org/wiki/File:Four_Seasons_Hotel_Hong_Kong_4250.JPG>)
- [西北面（2016-05）](<https://commons.wikimedia.org/wiki/File:2016_-_Four_Seasons_Hotel_Hong_Kong_(_Ank_Kumar_)_01.jpg>)
- [城市一側（2015-12）](<https://commons.wikimedia.org/wiki/File:Four_Seasons_Hotel_Hong_Kong.jpg>)
- [維港遠看（2008-06）](<https://commons.wikimedia.org/wiki/File:HK_Four_Seasons_Hotel_2008.jpg>)
- [天台花園看四季匯（2017-12）](<https://commons.wikimedia.org/wiki/File:Four_Seasons_Hotel_Hong_Kong_viewed_from_IFC_Mall.jpg>)
- [幕牆近拍（2008-04）](<https://commons.wikimedia.org/wiki/File:Alain_Robert_ascend_of_Four_Seasons_Hotel_Hong_Kong_-_01.jpg>)
- [塔頂近拍（2008-04）](<https://commons.wikimedia.org/wiki/File:Alain_Robert_ascend_of_Four_Seasons_Hotel_Hong_Kong_-_33.jpg>)

## 中環一至六號碼頭 · `central-piers`

- [地圖輪廓：政府碼頭](<https://www.openstreetmap.org/way/1240365459>)
- [地圖輪廓：二號碼頭](<https://www.openstreetmap.org/way/44573967>)
- [地圖輪廓：三號碼頭](<https://www.openstreetmap.org/way/44574053>)
- [地圖輪廓：四號碼頭](<https://www.openstreetmap.org/way/44574055>)
- [地圖輪廓：五號碼頭](<https://www.openstreetmap.org/way/44574066>)
- [地圖輪廓：六號碼頭](<https://www.openstreetmap.org/way/44574108>)
- [地圖輪廓：橋頭平台](<https://www.openstreetmap.org/way/907227667>)
- [地圖輪廓：有蓋行人道](<https://www.openstreetmap.org/way/174870805>)
- [俯瞰 1 至 6 號碼頭（2010-07）](<https://commons.wikimedia.org/wiki/File:Central_Piers_Overview_2010.jpg>)
- [四號碼頭由維港（2010-10）](<https://commons.wikimedia.org/wiki/File:Central_Piers_no4_201111.JPG>)
- [四號碼頭側面（2026-08）](<https://commons.wikimedia.org/wiki/File:SeaStar_Central4_20260811.jpg>)
- [五、六號碼頭側面（2022-08）](<https://commons.wikimedia.org/wiki/File:09_06_August_2022_1347_Sun_Ferry_First_Ferry_XI_I.jpg>)
- [四號碼頭入口（2007-05）](<https://commons.wikimedia.org/wiki/File:HK_Central_Pier4.jpg>)
- [四號碼頭入口（2023-01）](<https://commons.wikimedia.org/wiki/File:Central_Pier_4_31-01-2023%282%29.jpg>)
- [五號碼頭入口（2026-02）](<https://commons.wikimedia.org/wiki/File:Central_Ferry_Pier_No.5_24-02-2026.jpg>)
- [六號碼頭入口（2025-03）](<https://commons.wikimedia.org/wiki/File:Central_Ferry_Pier_6_02-03-2025.jpg>)
- [三號碼頭東面（2026-11）](<https://commons.wikimedia.org/wiki/File:DiscoveryBay3_CentralPier3_20261110.jpg>)
- [三號碼頭海側（2010-10）](<https://commons.wikimedia.org/wiki/File:Central_Piers_no3_201111.JPG>)
- [二號碼頭西北面（2012-07）](<https://commons.wikimedia.org/wiki/File:Central_Ferry_Pier_2_%28Hong_Kong%29.jpg>)
- [二號碼頭東北面（2010-10）](<https://commons.wikimedia.org/wiki/File:Central_Piers_no2_201111.JPG>)
- [二號碼頭東面近看（2017-11）](<https://commons.wikimedia.org/wiki/File:Hong_Kong_%282017%29_-_1,187.jpg>)
- [五號碼頭西面與新飛（2024-01）](<https://commons.wikimedia.org/wiki/File:01012024_134039_XIN_FEI.jpg>)
- [三號碼頭東面與愉景灣 3 號（2021-05）](<https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E6%B0%91%E5%85%89%E8%A1%97_Man_Kwong_Street_%E4%B8%AD%E7%92%B0%E6%B8%A1%E8%BC%AA%E7%A2%BC%E9%A0%AD_Central_Ferry_Piers_May_2021_SS2_12.jpg>)
- [二號碼頭岸端（約 2008）](<https://commons.wikimedia.org/wiki/File:HK_Central_Pier_n_Ferry_2_Park_Island.JPG>)
- [二號碼頭岸端正面（約 2008）](<https://commons.wikimedia.org/wiki/File:HK_Central_Ferry_Pier_2_Park_Island.JPG>)
- [二號碼頭東面與海濱（2019-12）](<https://commons.wikimedia.org/wiki/File:HKKF_Sea_Superb_in_Central_Pier_2_16-12-2019.jpg>)
- [四號碼頭東面（2023-01）](<https://commons.wikimedia.org/wiki/File:Sea_Silver_HKKF_Central_to_Lamma_Island%28Yung_Shue_Wan%29_31-01-2023.jpg>)
- [五號碼頭西面與新飛船頭（2024-12）](<https://commons.wikimedia.org/wiki/File:07122024_1416_XIN_FEI_2.jpg>)
- [五號碼頭與新飛前甲板（2023-01）](<https://commons.wikimedia.org/wiki/File:02_01_2023_15_20_19_Xin_Fei_1986_-_2.jpg>)
- [維基百科：Central Piers](<https://en.wikipedia.org/wiki/Central_Piers>)
- [維基百科：中環碼頭](<https://zh.wikipedia.org/wiki/%E4%B8%AD%E7%92%B0%E7%A2%BC%E9%A0%AD>)

## 中環核心區 · 街區聯覽

- [街道、廣場、樹木與部分鄰樓平面 · © OpenStreetMap contributors](https://www.openstreetmap.org/#map=17/22.28215/114.1595) · [ODbL](https://www.openstreetmap.org/copyright)
- [香港置地中環行人網絡](https://webfile.hkland.com/assets/financial-reports-and-results/2024/en/ar2023.pdf#page=118)

### 皇后像廣場、德輔道中及步行網絡

- [廣場實景與涼亭](https://fpf.ccidahk.gov.hk/en/location/detail.php?id=1369) · [古蹟辦](https://www.amo.gov.hk/en/heritage-trails/cw-trails/central/section-a/central-a2/index.html) · [昃臣爵士銅像](https://en.wikipedia.org/wiki/Statue_of_Sir_Thomas_Jackson%2C_1st_Baronet)
- [銅像位置](https://www.openstreetmap.org/node/9705188417) · [紀念碑](https://www.openstreetmap.org/way/737551130) · [電車站](https://www.openstreetmap.org/way/242113714) · [行人橋](https://www.openstreetmap.org/way/1356576713)
- [遮打大廈](https://www.kpf.com/project/chater-house) · [高度與樓層](https://www.skyscrapercenter.com/building/chater-house/21291) · [歷山大廈](https://en.wikipedia.org/wiki/Alexandra_House) · [太子大廈](https://en.wikipedia.org/wiki/Prince%27s_Building)
- 涼亭、路軌與站台的圖徵編號見 `sources.json` 的 `cfa`，行人橋及接駁樓宇見 `landmark`。平面資料 © OpenStreetMap contributors，按 [ODbL](https://www.openstreetmap.org/copyright) 使用。

## 都爹利街石階及煤氣路燈 · `duddell`

模型開發中。

- [古物古蹟辦事處紀錄與完工照](<https://www.amo.gov.hk/en/historic-buildings/monuments/hong-kong-island/monuments_08/index.html>)
- [路政署文物影響評估，第 25–27 頁的踏步、石欄與煤氣燈量測](<https://www.amo.gov.hk/filemanager/amo/common/form/HIA_Report_Duddell_Street.pdf#page=25>)
- [修復記錄，第 177–185 頁的石牆掃描、石欄與燈具](<https://www.amo.gov.hk/filemanager/amo/common/form/2022_AMO_Summit-EN.pdf#page=177>)
- [香港電影服務統籌科實景相冊](<https://fpf.ccidahk.gov.hk/en/location/detail.php?id=146>)
- [燈具製造商的 Rochester 型號記錄](<https://williamsugghistory.co.uk/lighting/street-lamps/rochester-littleton-2/>)
- [石階地圖輪廓](<https://www.openstreetmap.org/way/995500381>)

來源索引另有 69 筆檔名與網址對照。
