# Build Hong Kong — 新增 30 個地標

> 文中以 `某某-review/` 形式出現的目錄是維護者的本機工作檔（量測表、驗證腳本和截圖），沒有收錄在本倉庫。仍被引用的少量腳本存於 [studio/tools/archive/](../studio/tools/archive/)。

目標基線為站點第 17 版的 14 個地標（源碼 d2f11c6），因此至少要做到 44 個。只計入有獨立地圖條目、可打開完整模型、經實景比對和網頁驗證而且已發佈的新增地標。先核對輪廓、朝向和剖面，再製作可近看的材質、入口、天台及有照片依據的地面細節。

## 已發佈 — 22 / 30

| 序號 | 地標 | 發佈源碼 | 驗證 |
|---|---|---|---|
| 1 | [香港太空館](https://build-hong-kong.hanz183366.chatgpt.site/?building=space) | `3cacb46` | 實景與 OSM 核對，完成街面、入口、穹頂、西翼屋頂和夜景；桌面及手機通過實際穹頂點選與單體切換。 |
| 2 | [香港文化中心](https://build-hong-kong.hanz183366.chatgpt.site/?building=cultural&view=harbour) | `bcdb95e`，第 20 版 | 平面、剖面和實景比對，完成雙翼屋面、斜柱廊、梳士巴利道入口、連到鐘樓的廣場及夜景；兩種螢幕均通過屋面點選及六個視角。 |
| 3 | [西九戲曲中心](https://build-hong-kong.hanz183366.chatgpt.site/?building=xiqu&view=canton) | `14793d3`，第 21 版 | 依幕牆節點建模起伏鋁片，四個街角入口有實際通道，重建中庭座席、連廊、扶梯及燈環；七個視角和地圖實體點選通過桌面／手機驗證。 |
| 4 | [香港故宮文化博物館](https://build-hong-kong.hanz183366.chatgpt.site/?building=palace&view=plaza) | `7ae3c9b`，第 22 版 | 校準外挑鋁板、東西凹口、紅色正門與廣場，建東、南、西三座中庭；八個視角和地圖屋面點選通過桌面／手機驗證。 |
| 5 | [環球貿易廣場 ICC](https://build-hong-kong.hanz183366.chatgpt.site/?building=icc&view=harbour) | `f328d69`，第 23 版 | 校準 484 米塔身、凹角、斜疊玻璃、開放式頂部女兒牆及龍尾雨棚，建九龍站側中庭和酒店車廊；七個視角與地圖塔身點選通過桌面／手機驗證。 |
| 6 | [山頂凌霄閣與山頂纜車](https://build-hong-kong.hanz183366.chatgpt.site/?building=peak&view=ridge) | `ce706e3`，第 24 版 | 依落成剖面和露台平面建碗形鋁板、玻璃中庭與雙高台，加入第六代綠色纜車、上站月台、約 112 米斜軌和真實高程取樣；桌面及手機通過七個視角和建築點選。 |
| 7 | [大館（前中區警署建築群）](https://build-hong-kong.hanz183366.chatgpt.site/?building=taikwun&view=overview) | `0bdd6eb`，第 25 版 | 16 座歷史建築位置與兩座新館，含第 4 座殘存部分，落實檢閱廣場、監獄操場、大館里、裁判司署及立方石階的高度關係。完成樓層外牆、屋面、鑄鋁幕牆和植栽，八個視角及地圖點選通過桌面／手機驗證。 |
| 8 | [香港大學本部大樓](https://build-hong-kong.hanz183366.chatgpt.site/?building=hku&view=front) | `f1210c8`，第 26 版 | 校準鐘樓、四座角塔、紅磚翼樓和四個有實際開口的內院，並重建花崗石正門樓梯和陸佑堂。七個視角與地圖鐘樓點選通過桌面／手機驗證。 |
| 9 | [香港摩天輪與中環海濱](https://build-hong-kong.hanz183366.chatgpt.site/?building=wheel&view=harbour) | `e734e34`，第 29 版 | 60 米雙輪緣、42 個獨立吊艙、六根支腿、上客月台及雨棚。重建旋轉木馬、九號及十號碼頭和步道。八個視角、摩天輪運轉及輪緣點選通過桌面／手機驗證。 |
| 10 | [嗇色園黃大仙祠](https://build-hong-kong.hanz183366.chatgpt.site/?building=wts&view=forecourt) | `224a313`，第 30 版 | 按總平面與航照定出山門、分層參神平台、大殿與從心苑。大殿重檐、藍底彩龍陛石、十二生肖銅像、九龍壁及園內池橋已建模。桌面／手機通過十個視角與屋面點選。 |
| 11 | [石硤尾美荷樓](https://build-hong-kong.hanz183366.chatgpt.site/?building=mhh&view=overview) | `07fb14e`，第 31 版 | 依測繪圖及竣工相片重建 H 形雙翼、前後院、41 座橙色端牆、通透走廊、東側設備層與梯級，並做生活館兩個時期的示範單位。桌面／手機通過九個視角與屋頂點選。 |
| 12 | [昂坪天壇大佛](https://build-hong-kong.hanz183366.chatgpt.site/?building=tian&view=summit) | `5357cd4`，第 32 版 | 以原工程剖面、寺方近照和地形資料重建青銅坐佛、手印、蓮瓣、三層圓壇、六天母及通往廣場的 268 級石階。桌面／手機通過十個視角和佛像點選。 |
| 13 | [大澳涌棚屋與大涌橋](https://build-hong-kong.hanz183366.chatgpt.site/?building=taio&view=bridge) | `9272766`，第 34 版 | 航照與現場影像定出淺藍橋架、主跨、兩端折轉引橋、街市街一號弧形陽台、兩岸 56 座棚屋。兩個水位帶動小艇升降並露出木樁；桌面／手機通過十個視角與橋面點選。 |
| 14 | [中環街市](https://build-hong-kong.hanz183366.chatgpt.site/?building=cm&view=desvoeux) | `45f4d8d`，第 35 版 | 活化圖則與航照定位兩側不同樓層的街口、二樓行人天橋、三層天井與分岔大樓梯。重建六類共 13 個舊檔位、四處天台種植區及兩排太陽能板。桌面／手機通過 11 個視角和地圖屋面點選。 |
| 15 | [1881 Heritage 前水警總部](https://build-hong-kong.hanz183366.chatgpt.site/?building=heritage&view=overview) | `c413066`，第 36 版 | 用測繪圖、已建圖則和航照對齊五座歷史建築與海圖廣場。重建三層拱廊、報時塔、兩層弧形平台、保留的圓形樹池和樓梯／扶梯。桌面／手機通過 11 個視角和地圖屋面點選。 |
| 16 | [力寶中心](https://build-hong-kong.hanz183366.chatgpt.site/?building=lippo&view=queensway) | `ac3aac6`，第 37 版 | 依批准平面及德立街立面重建兩塔約 172／186 米塔身和錯層幕牆。航照分別定位兩側屋頂設備，重建架空柱廊、三層水池、大堂及天橋接駁。桌面／手機通過九個視角與地圖塔體點選。 |
| 17 | [上環西港城](https://build-hong-kong.hanz183366.chatgpt.site/?building=western&view=front) | `71b17d4`，第 38 版 | 測繪定位四座外突角塔及東側電車軌。建花崗石正門、側牆紅白拱券、筒瓦和角亭設備，並重建角塔樓梯、布藝商場及大舞臺。桌面／手機通過 11 個視角與地圖屋面點選。 |
| 18 | [彩虹邨](https://build-hong-kong.hanz183366.chatgpt.site/?building=choi&view=courts) | `0ab49c3`，第 39 版 | 實測八座 20 層高樓及三座 7 層折角低樓，按航拍定位兩片籃球、兩片羽毛球、天台花園和兩條連橋。另建丹鳳樓通花磚、金碧樓入口及街市。桌面／手機通過 11 個視角與地圖球場點選。 |
| 19 | [青馬大橋](https://build-hong-kong.hanz183366.chatgpt.site/?building=tsingma&view=orbit) | `863cca1`，第 40 版 | 用工程圖和政府航照對齊 1,377 米主跨、馬灣吊索側跨和青衣四段引橋。重建雙層橋面、鋼桁架、索鞍、人工島和兩岸接駁。桌面／手機通過 11 個視角及地圖橋面點選。 |
| 20 | [南蓮園池](https://build-hong-kong.hanz183366.chatgpt.site/?building=nanlian&view=lotus) | `a61e29f`，第 41 版 | 航照對齊園界、蓮池、蒼塘、松溪和遊徑，重建八角圓滿閣、子午橋、松茶榭、香海軒、烏頭門與水車磨坊。兩池有即時倒影，桌面／手機通過 11 個視角與地圖圓滿閣點選。 |
| 21 | [尖沙咀天星碼頭與北星號](https://build-hong-kong.hanz183366.chatgpt.site/?building=ferry&view=vessel) | `a7affc0`，隨 `3ac29ee` 第 42 版發佈 | 按航照對齊兩座圓頭碼頭、東西兩條登船通道及雙層浮躉。船體按船方 35.63 × 8.57 米資料建模，含兩層船艙、木座席、兩側跳板及離泊動畫。桌面及手機通過 11 個視角與碼頭屋頂點選。 |
| 22 | [灣仔合和中心](https://build-hong-kong.hanz183366.chatgpt.site/?building=hopewell&view=overlook) | `cc86b96`，第 43 版 | 對齊約 45.7 米圓塔、48 道直肋、環帶塔冠、天台圓池及前後入口約 47 米高差。完成可動雙玻璃電梯、17 樓大堂及 62 樓旋轉餐廳。桌面和手機各驗證 13 個視角與實際塔身點選。 |

太空館輪廓在 `space-museum-review/measured.json`，俯視與入口來源和驗證程式在同一目錄。穹頂約 43.8 × 49.0 米、模型高 25.04 米。屋面和入口小件按照片近似。站點以原有的私有受眾發佈。

第 19 版（`2a542b5`）處理了 K11 MUSEA 天台植栽的使用者回饋。兩層花園及退台經實景比對重新布置，已驗證「天台俯瞰」和兩層花園近景。這是原有地標修訂，不計入新增。

第 27 版（`4331051`）以 [LAAB 波希米亞花園俯拍](https://www.laab.pro/en/work/bohemian-garden/) 與 [自然探索公園實景](https://www.laab.pro/en/work/nature-discovery-park/) 再校正草坪和樹的落位。7 樓補上六角棚旁的小草坪、咖啡露台的樹槽及階梯式綠屋面。8 樓重新做海濱側抬高的花壇、蝴蝶花園和溫室旁的田圃。模型在 15 個屋頂位置核對分層，桌面及手機可打開天台俯瞰和兩層花園近景。個別樹高及樹冠按照片推估，原有地標修訂不計入新增。

第 33 版（`a825699`）按航照重畫 7 樓主草坪和遊樂場，校正草坪東端樹的位置，依設計方俯拍把兩個橢圓棚放回西側。在 8 樓按海濱一側的斜邊重畫屋頂邊界，拆分海濱側兩個抬高花池及通道，重新定出溫室、種植列和蝴蝶花園。19 個位置確認地面、草坪、屋頂和花池高度；桌面／手機通過八個視角。樹高、樹冠及花草配植依照片估算。原有地標修訂不計入新增。

第 42 版（`3ac29ee`）重新配準 K11 MUSEA 的 8 樓景觀平面與航拍。溫室西面為階梯綠屋頂，東面為菜圃和天窗，兩座抬高的樹園在梳士巴利道一側，海濱邊使用較矮的連續花槽。7 樓按近照處理主草坪東端的兩棵樹及鄰接遊樂場的兩座綠屋頂。15 個控制點核對各面的幾何與分層，桌面及手機通過 8 個視角和地圖重新進入模型。個別樹高、樹冠和路徑寬度按照片近似。此修訂不計入新增地標。參考 [景觀設計方提交的平面、航拍與完工照片](https://iflaapr.org/sites/default/files/content-files/2021%20LA%20%26%20Luminary%20Awards/IFLA%20LA%20Awards%202021%20e-publication_compressed.pdf#page=188)、[香港旅發局波希米亞花園照片](https://www.discoverhongkong.com/tc/place-to-go/travel.guide-k11-musea.html) 和 [LAAB 完工照片](https://www.laab.pro/en/work/nature-discovery-park/)。

第 44 版（`ecff44f`）修整 K11 MUSEA 高處植栽。7 樓主草坪的兩棵樹前後錯開，依俯拍重建遊樂場與草坪間的玻璃棚、弧形花槽和咖啡露台的樹槽。海濱退台按航拍補回長天窗及其兩側花槽。8 樓把菜圃按實景拆成小格，天窗旁的樹落在花槽內。個別樹高、樹冠和花槽深度依照片估算。23 個控制點、桌面及手機各 8 個視角與地圖重新開啟通過，發佈權限為僅擁有者。修訂不計入新增地標。


## 香港文化中心核對資料

主樓輪廓為 [OSM 37664345](https://www.openstreetmap.org/way/37664345)，包含在 `cultural-centre-review/footprints.json`。同檔的 OSM 16456854 是公共交通停靠區。模型最高約 42.30 米，為圖面和實景推估，斜向天窗端點依航拍。單體廣場沿用原有鐘樓模型，地圖仍各自點選。驗證紀錄和各視角在 `cultural-centre-review/`。

- [主樓、劇院和廣場平面](https://www.lcsd.gov.hk/en/hkcc/common/b5/hiring/files/HKCC%20Site%20Map%20%28Jun%202024%29.pdf#page=1)
- [音樂廳剖面](https://www.lcsd.gov.hk/en/tech/common/venue_drawing/hkcc-ch-dwg.pdf#page=2)
- [大劇院剖面](https://www.lcsd.gov.hk/en/tech/common/venue_drawing/hkcc-gt-dwg.pdf#page=2)
- [館方外觀相冊](https://www.lcsd.gov.hk/en/hkcc/aboutus/asketchofthecentre.html)

館方圖紙可用 `www2.lcsd.gov.hk` 的網頁索引查看。本地保存較清楚的航拍、可達性圖冊和節目圖冊中的建築剖切圖。

## 西九戲曲中心核對資料

主樓採 [OSM 545997140](https://www.openstreetmap.org/way/545997140)，定位及航拍在 `xiqu-centre-review/`。剖面整合後最高約 58.30 米，四個門洞獨立核對，館方中庭平面標示的約 25 米 × 17 米核心區用於下沉座席。單體使用完整鋁片曲面，地圖使用較少曲面分段，兩者保留逐片模型和真實開口。幕牆反光、局部植栽和兩處上層露台為按實景估算。

- [Revery Architecture 項目資料](https://reveryarchitecture.com/projects/xiqu-centre/)
- [呂元祥建築師事務所的項目資料](https://rlp.asia/en/project/xiqu-centre/)
- [幕牆工程圖與節點](https://www.usmodernist.org/AJ/A-2019-05.pdf#page=68)

## 香港故宮文化博物館核對資料

主樓屋面配準至 [OSM 791245504](https://www.openstreetmap.org/way/791245504)，場地及曲線接駁參考 `1068799361` 的露台線，資料在 `palace-museum-review/`。主屋簷高約 42.8 米，兩翼屋面連設備屏約 46.75 米；屋簷輪廓約 77.76 × 66.26 米。曲面鋁板按相片分割為 3,577 片，接縫排列、設備細節及植栽為實景推估。三座中庭以落成版本平剖面為準。

- [環評附圖，PDF 第 41–46 頁](https://www.epd.gov.hk/eia/files/applications/en/pp_237/eia_1820/progress/action_170812/HKPM.pdf#page=42)
- [館方建築介紹](https://www.hkpm.org.hk/en/about/the-building)
- [落成圖集與建築師提交的平剖面](https://www.archdaily.com/993693/hong-kong-palace-museum-rocco-design-architects-associates)

## 環球貿易廣場（ICC）核對資料

以 [OSM 25590249](https://www.openstreetmap.org/way/25590249) 和 KPF 地面及屋頂平面定位塔身和龍尾。最長雨棚朝九龍站方向伸展，酒店落客點在另一端。模型最高 484.001 米，樓頂外緣寬約 54.72 米，塔身玻璃和設備帶依立面估算分段。夜間窗光和設備佈置為照片推估。定位、圖紙、桌面手機畫面及幾何驗證在 `icc-references/`。

- [KPF 建築師圖集](https://www.kpf.com/project/international-commerce-centre)
- [Arup 工程資料](https://www.arup.com/en-us/projects/international-commerce-center/)
- [剖面、入站層與屋頂平面](https://www.architecturalrecord.com/articles/7887-international-commerce-centre)

## 山頂凌霄閣與纜車核對資料

主殼約 68.84 米長，以 [OSM 143716612](https://www.openstreetmap.org/way/143716612) 與現況航拍配準。公共露台建了北側東／西兩個高台及下層連續環道，南側設備區和玻璃頂棚按露台平面、航拍佈置。上站以 [OSM 1117280223](https://www.openstreetmap.org/way/1117280223) 接 [OSM 4338940](https://www.openstreetmap.org/way/4338940)，隧道式車站到斜軌為 111.92 米，左右軌中心距以營運方工程簡報的 1.575 米建模。山坡採樣間距 5 米，廣場邊界和軌床局部調整以銜接建築。車身長度、車站室內細部和個別樹位依照片近似。照片、剖面、高程取樣程式、QA 及各角度畫面在 `peak-tower-review/`。

- [Farrells 項目圖集](https://farrells.com/project/peak-tower/)
- [《Building Journal》露台平面與改建記錄](https://www.building.hk/feature/2007_0618peaktower.pdf#page=5)
- [營運方工程簡報，第六代纜車及軌道規格](https://oitaf2024.com/wp-content/uploads/2024/07/OITAF-Congress-2024_Samuel-LEE_presentation-powerpoint-LOW.pdf#page=22)
- [Esri WorldElevation3D 高程服務](https://elevation3d.arcgis.com/arcgis/rest/services/WorldElevation3D/Terrain3D/ImageServer)

## 大館核對資料

以 [OSM 591035975](https://www.openstreetmap.org/way/591035975) 與建築師總平面對齊用地，模型沿營房方向配置，朝向 23.30°。兩座廣場高度差約 9.80 米，依剖面比例推算。新館按工程資料採 1.20 米寬的四類開孔鑄鋁構件，完整單體兩館合計 7,720 塊，開孔及排布依照片近似。第 4 座已婚督察宿舍採保育工作報告中的殘存狀態，未把方案中的新雨篷當成現況。歷史建築以外立面、屋頂和公共動線為重點，個別窗格、石階及植栽細部為實景推估。資料、地圖配準、QA 腳本和八個桌面／手機預覽在 `tai-kwun-review/`。

- [Herzog & de Meuron 的平面、剖面與落成相片](https://www.herzogdemeuron.com/projects/296-tai-kwun-centre-for-heritage-art/)
- [大館十八座建築和現場照片](https://app.taikwun.hk/en/about/heritage-conservation/buildings)
- [Arup 鑄鋁構件尺寸與四種開孔](https://www.arup.com/globalassets/downloads/arup-journal/arup-journal-2020-issue-2.pdf#page=6)
- [古物諮詢委員會 2026 年 2 月工程進度](https://www.aab.gov.hk/filemanager/aab/common/212meeting/aab_17_2025-26-a-en.pdf#page=1)

## 香港大學本部大樓核對資料

主樓與四個開口以 [OSM 2424275](https://www.openstreetmap.org/relation/2424275)、校方一樓平面及航拍配準。北立面約 84 米寬，中央鐘樓連頂桅模型高約 36.10 米，依歷史立面與近年照片推估；鐘面有四面。模型使用實際開口的四院，1920 年代以前的兩院和戰後增建的兩院在現況輪廓內。陸佑堂重建了木地板、壁板、舞台、後方樓座及格狀天花。周邊高差參考了 Esri WorldElevation3D 局部採樣；地坪轉折、窗框、植栽和室內裝飾採實景近似。資料、量測和 QA 在 `hku-main-review/`。

- [1910 年北立面與原始一樓平面](https://www.alumni.hku.hk/gwhk/ch2.pdf#page=9)
- [校方現行一樓平面與四個內院](https://www.civil.hku.hk/cpd/laram/Innotech_Forum_Venue_New.pdf#page=1)
- [香港古物古蹟辦事處港大古蹟資料與內院照片](https://www.amo.gov.hk/en/heritage-trails/hku-heritage-sights-and-sites/hku-heritage/index.html)
- [花崗石正門樓梯](https://www.cedars.hku.hk/registration-and-induction/files/Registration_Route.pdf#page=2)
- [陸佑堂現況照片](https://caes.hku.hk/conference2026/files/2026/05/LYH-1024x768.jpeg)

## 香港摩天輪核對資料

以 [OSM 323202868](https://www.openstreetmap.org/way/323202868) 為基座中心，沿輪面對應約 70.27 度方位，九、十號公共碼頭輪廓取自 OSM 389896949 和 389896948。工程立面定出輪軸離模型地面約 31.03 米，外輪緣最高約 59.92 米。42 個獨立吊艙都隨外輪移動，實例矩陣驗證移動時不傾斜，固定輪軸保持靜止。車廂近景依現況 AIA 紅色漆面、弧形玻璃與窗框製作。公園、月台配件、燈色及水晶吊艙的位置按照片推估。相片、各視角與瀏覽器驗證在 `wheel-review/`。

- [製造商尺寸與輪組照片](https://www.dutchwheels.com/en/portfolio/hong-kong-observation-wheel)
- [海濱事務委員會的輪組工程圖](https://www.hfc.org.hk/filemanager/files/TFHK_20140519_ppt_item4.pdf#page=9)
- [海濱用地與登艙月台平面](https://www.hfc.org.hk/filemanager/files/TFHK_20160525_ppt_item5.pdf#page=37)
- [第九號公共碼頭雨棚](https://www.canon.com.hk/en/club/article/itemDetail.do?itemId=10316)
- [第十號公共碼頭現況照片](https://commons.wikimedia.org/wiki/File:Hong_Kong_Public_Pier_10,_Central_2025.jpg)
- [實景夜間照明](https://www.geg.asia/aboutus)

## 嗇色園黃大仙祠核對資料

以 [OSM 264463013](https://www.openstreetmap.org/way/264463013) 的大殿輪廓、園方平面和航照配準，主殿底座約 28.35 × 20.66 米。龍翔道牌坊和內山門分別定位，參神平台、陛石兩側階級及大殿入口按實景處理高差。雲龍陛石採園方上彩後的藍底彩龍，九龍壁依照片保留石色。從心苑包括三段水面、石橋及白衣觀音。高程、個別雕塑與部分池岸細節按實景估算。資料、桌面／手機視角與 QA 在 `wong-tai-sin-review/`。

- [香港教育大學平面、現場照片及建築測繪](https://www.eduhk.hk/religious-buildings/ssy-teachers.html)
- [嗇色園工地總平面](https://www.tichk.org/sites/default/files/2021-03/2018_12_03c.pdf#page=2)
- [嗇色園彩繪雲龍陛石紀錄](https://www.youtube.com/watch?v=TKKSouWYZaM)
- [從心苑白衣觀音揭幕紀錄](https://www2.siksikyuen.org.hk/religious-affairs/news/content/2024/01/30/6ab212ca-fa8e-4538-9f76-042191b91c85)

## 石硤尾美荷樓核對資料

用 [OSM 151356145](https://www.openstreetmap.org/way/151356145) 和航照配準，模型朝向參數為 39.9853°，主翼依圖面採 52.00 × 10.22 米及 2.60 米層高。屋面外沿含挑邊尺吋。巴域街、前後院與東側低層參考測繪高程及更新后的保育圖則，沿東樓梯分別量得模型高度 0.35、0.52、2.39、4.60 米。現況玻璃轉角和三道金屬欄杆分別建模，前立面保留兩側「41」、窄窗花和中英文字樣。周邊坡面、個別花槽植栽及示範單位小件依照片近似。資料、畫面與驗證在 `mei-ho-house-review/`。

- [屋宇署的竣工照片、中央連接與走廊剖面](https://www.bd.gov.hk/doc/en/resources/codes-and-references/code-and-design-manuals/heritage_2021.pdf#page=136)
- [建築署 2008 年測繪平面及立面](https://www.heritage.gov.hk/filemanager/heritage/sc/content_56/Resource_kit_Mei_Ho_House.pdf#page=38)
- [活化地下、低層和標準層圖則](https://www.amo.gov.hk/filemanager/amo/common/form/MHH-HIA.pdf#page=69)
- [青年旅舍協會的五十與七十年代示範單位](https://www.yha.org.hk/zh/our-services/mei-ho-house-revitalisation-project/exhibition/)
- [庭院、茶座和花槽實景](https://fpf.ccidahk.gov.hk/tc/location/detail.php?id=1654)

## 昂坪天壇大佛核對資料

中心以 [OSM 45659816](https://www.openstreetmap.org/way/45659816) 和雕像節點定址，樓梯雙線取 [224759250](https://www.openstreetmap.org/way/224759250) 與 [1445426652](https://www.openstreetmap.org/way/1445426652)。石階中軸方位約 42.85°，主梯依地圖輪廓構建 250 個踏步，接上前壇 18 級。模型從昂坪地台至外壇升高約 41.2 米，外壇直徑約 52.53 米，含石邊約 53 米。佛身設定高 26.40 米，連螺髮的量測約 26.47 米。坡形以地政總署 5 米地形模型配準。佛面、衣紋、六天母姿態、分段踏步與植被密度按工程剖面和照片重建，細部近似。地圖西界已擴到大嶼山。資料、畫面及 QA 在 `tian-tan-buddha-review/`。

- [寺方佛像造型、手印近照及修復紀錄](https://www.plm.org.hk/eng/buddha.php)
- [工程師學會剖面和保養工程相片](https://www.hkengineer.org.hk/upload/issue/13864/pdf/60ed3bac92279.pdf#page=37)
- [地政總署 5 米數碼地形模型](https://data.gov.hk/en-data/dataset/hk-landsd-openmap-5m-grid-dtm)
- [昂坪廣場、地壇與中軸施工設計圖](https://www.tourism.gov.hk/resources/tc_chi/paperreport_doc/legco/2008-01-09/PWSC_2007-08_67_tchi.pdf#page=9)
- [修復後的佛身、圓壇及山坡實景](https://commons.wikimedia.org/wiki/File:Tian_Tan_Buddha_2023081302.jpg)

## 大澳涌棚屋與大涌橋核對資料

以 [大涌橋 OSM 507688251](https://www.openstreetmap.org/way/507688251) 的兩端接街位置及地政總署航照配準。主跨兩道門架中心距約 14.71 米，寬約 4.04 米，與折轉引橋分開建模。按近照重建開合鏈條、回紋欄杆、警示牌、護舷輪胎、街市街一號的弧形陽台及毗連黃樓。河段以 56 座棚屋、167 個周邊街屋輪廓和 32 艘小艇呈現，橋位和屋頂輪廓可在地圖核對。個別屋內、立面高度、店面陳設、船泊位和兩個潮位按實景近似。驗證含舞台水面投影、退潮水位差 1.8 米、橋面高度、兩端引橋、地圖實體點選及桌面和手機全部預設視角。資料與畫面在 `tai-o-review/`。

- [離島區橋架與兩端實景](https://www.islands.gov.hk/en/explores-tai-o-tai-chung-bridge-tai-o-creek-pedestrian-bridge.php)
- [地政總署大澳地形圖](https://www.landsd.gov.hk/doc/en/mapping/ehkg/MapPages/GeoPDF/IS08_TaiO.pdf)
- [地政總署航照](https://portal.csdi.gov.hk/csdi-webpage/apidoc/ImageryMapAPI)
- [地政總署 5 米數碼地形模型](https://data.gov.hk/en-data/dataset/hk-landsd-openmap-5m-grid-dtm)
- [大澳棚屋數碼測繪及研究](https://ira.lib.polyu.edu.hk/handle/10397/112613)
- [大澳街市街一號歷史建築評估](https://www.aab.gov.hk/filemanager/aab/en/content_4/20130627_en.pdf#page=6)

## 中環街市核對資料

以 [OSM 988672084](https://www.openstreetmap.org/way/988672084) 和正俯拍對齊地塊，沿牆直線寬約 98.44 米，進深約 39.53 米。皇后大道中入口到德輔道中場內兩個標高在模型相差 4.94 米，接駁恒生銀行的兩條橋及半山扶梯連廊進入同一上層。保留露天天井，重建主樓梯的混凝土梯底、水磨石踏面、欄杆及檔位的瓷磚、櫃台與掛鈎。屋頂綠化分成四片，西南角按俯拍補回轉折段，管線按相片可見部分重建。樓層絕對標高、個別檔位隔斷與店鋪陳設依照片近似。定位、測量、11 個桌面／手機視角和 QA 在 `central-market-review/`。

- [市建局活化後各立面與中庭](https://www.ura.org.hk/en/project/heritage-preservation-and-revitalisation/central-market)
- [營運方帶比例的中庭、樓梯與行人天橋平面](https://www.centralmarket.hk/data/data-local/download/Central%20Market%20Event%20Venue%20Application%20Form%20-%2020250731.pdf#page=9)
- [保留檔位數量、組別與活化審議紀錄](https://www.tpb.gov.hk/en/meetings/MPC/Minutes/m565mpc_e.pdf#page=30)
- [設計方發布的天台正俯拍](https://www.archify.com/hk/archifynow/green-property-developers-environmental-design-green-building-central-market-shadow-design)
- [水磨石大樓梯修復紀錄](https://www.chinachemgroup.com/news/lifeplus-magazine/issue/02/central-markets-restoration/)

## 1881 Heritage 前水警總部核對資料

主樓朝向約 −5.4°，局部尺度用地政總署正射影像及古蹟測繪圖配準。按已建方案定位主樓、馬廄、報時塔、舊消防局和宿舍，保留 2020 年規劃圖所示的圓形樹池。由海圖廣場 +3.2 mPD 起算，上兩級弧形平台為 +6.9 和 +10.3 mPD，主樓高台為 +14.5 mPD。場景加入三層白色柱廊和八個主拱、可見內腔的報時塔、連接台階和環形樹池樓梯。窗格、海圖線條、樹冠、個別店面及裝飾尺寸以實景作近似；位置和樓層高差有圖則依據。航照配準、11 個桌面／手機視角、量測及驗證在 `1881-heritage-review/`。

- [古物古蹟辦事處法定古蹟測繪圖](https://www.amo.gov.hk/filemanager/amo/common/form/plan/plan_51.pdf)
- [已建各層及景觀、立面對照，第 3–8 頁](https://www.tpb.gov.hk/en/papers/MPC/TWK/A_K1_260/A_K1_260_Plans.pdf#page=6)
- [2025 年城規會綜合發展區檢討](https://www.tpb.gov.hk/uploads/page/meetings/20250523/2025_CDA_Review_MPC_Appendix.pdf#page=15)
- [報時塔與馬廄近照](https://www.amo.gov.hk/en/heritage-trails/maritime-silk-road-trail/theme-2/former-marine-police-headquarters-compound/index.html)
- [大樓梯、圓形樹池和廣場實景](https://fpf.ccidahk.gov.hk/en/location/detail.php?id=1546)
- [舊九龍消防局主樓與宿舍的評估](https://www.aab.gov.hk/filemanager/aab/common/historicbuilding/en/360_Appraisal_En.pdf)

## 金鐘力寶中心核對資料

地政總署建築輪廓和航照定出約 49.01 米核心間距、39.46° 朝向，兩塔幕牆外緣模型約 39.82 × 42.99 米。德立街立面決定懸挑分段與服務層退縮。選取核准的一、二座平面定出典型凹口，再按立面補齊其餘樓層。屋頂風機、機房及成排格柵按配準俯拍落位，設備高度、玻璃反射、部分室內裝飾和天橋遠端按實景近似。兩個建築高度、三段水位、四條天橋及十段梯級／扶梯都通過場景量測。圖紙、俯視配準、桌面／手機九個視角與測量紀錄在 `lippo-centre-review/`。

- [Paul Rudolph Institute 收藏的批准圖、德立街立面及落成實景](https://www.paulrudolph.institute/198406-lippo)
- [M+ 館藏四樓柱網圖](https://www.mplus.org.hk/en/collection/objects/fourth-floor-plan-bond-centre-now-lippo-centre-19841988-queensway-admiralty-hong-kong-ca16-7-10/)
- [M+ 館藏二座 22–25 樓平面](https://www.mplus.org.hk/en/collection/objects/twenty-second-to-twenty-fifth-floor-plan-tower-two-bond-centre-now-lippo-centre-19841988-queensway-admiralty-hong-kong-ca16-7-29/)
- [王歐陽項目與金鐘道側照片](https://www.wongouyang.com/projects/lippo-centre/)
- [地政總署地形圖](https://static.csdi.gov.hk/csdi-webpage/apidoc/TopographicMapAPI)

## 上環西港城核對資料

模型呈現 2025 年翻修前的活化狀態。古蹟的外接輪廓約 26.3 × 48.6 米，東西長邊在角塔之間內縮約 1.4 米。依地政總署地形定位西側天橋、中央廣場通風設施及電車轉彎，路段兩端漸淡。筒瓦與天窗按航拍，四座角亭的設備量體各自布置。部分後牆窗洞與店內陳設依照片估算。

- [2024 年古蹟範圍與街道 1:500 測繪圖](https://www.epd.gov.hk/eia/files/applications/en/pp_991/dir_6172/profile/2254%20Western%20Market_PP_Final_ENG%20text_20250627_FULL%20clean.pdf#page=37)
- [古物古蹟辦事處資料與俯拍](https://www.amo.gov.hk/en/historic-buildings/monuments/hong-kong-island/monuments_42/index.html)
- [市區重建局保育記錄及實景](https://www.ura.org.hk/en/project/heritage-preservation-and-revitalisation/western-market)
- [市區重建局翻修前航拍](https://www.ura.org.hk/f/publication/8640/Operating%20Review.pdf#page=29)
- [大舞臺場地照片](https://www.clubone.com.hk/tgs.html)

驗證和畫面在 `western-market-review/`。兩條入口射線穿過拱洞，外側石拱和門邊射線命中相應立面。核對四座角亭、三層樓板、內縮側牆及天窗高度，室內分層後可復位。桌面與手機各走完 11 個視角、以滑鼠和觸控在地圖上選中建築。以原有私人設定發佈。

## 彩虹邨核對資料

地政總署建築資料依屋邨 11 座住宅、停車場與學校選取；樓座外輪廓、樓數和標高在 `choi-hung-review/measured.json`。方向取自停車場與樓座長邊，局部高度採相對 6.10 米主水平基準。各樓座屋面高度由射線比對；停車場天台模型高度 5.70 米，對應 11.80 米主水平基準。兩片籃球、兩片羽毛球和北端兩塊花園各自按航拍定位，天橋離開球場與街道在不同標高。公用地面小件、店舖陳設及住戶窗台按照片近似。

- [地政總署建築物輪廓與標高](https://portal.csdi.gov.hk/csdi-webpage/metadata/landsd_rcd_1637211194312_35158/html)
- [M+ 收藏的巴馬丹拿屋邨檔案](https://www.mplus.org.hk/en/collection/archives/drawings-and-photographic-materials-choi-hung-estate-19591964-clear-water-bay-road-wong-tai-sin-hong-kong-ca71-2/)
- [規劃署實測場地、停車場及金碧樓臨街照片](https://www.tpb.gov.hk/en/papers/MPC/K/A_K_18/A_K_18_plans.pdf#page=3)
- [球場、丹鳳樓、金碧街市與邨口的照片](https://tyr-jour.hkbu.edu.hk/2023/12/12/a-glimpse-inside-hong-kongs-iconic-choi-hung-estate-amidst-redevelopment-talks/)
- [地政總署航空影像](https://portal.csdi.gov.hk/csdi-webpage/apidoc/ImageryMapAPI)

桌面和 390 像素寬的手機視窗走完全部 11 個視角，從地圖直接點選上層球場，並驗證桌面拖動會旋轉單體。數值測試核對 11 個住宅屋頂、四片球場、停車場可用層及兩條連橋。以原有私人設定發布。

## 青馬大橋核對資料

由地政總署地形圖分別定位兩座塔腳，中心距量得約 1,377.27 米。模型在橋軸局部坐標使用路政署公布的 1,377 米主跨、馬灣側 495 米及青衣側 288 米，總長 2,160 米。馬灣側依次為 63、76.5、355.5 米，青衣側有四段 72 米引橋。高度以 +1.4 米主水平基準作畫面海平面。按原工程剖面建兩層中央通風縫、兩條軌道及兩條遮蔽車道，並以 36 米節段作獨立剖面。人工島的高程移除橋面讀數，護岸、北端登岸位和可見植栽依航拍與低視點原景。路牌版面、個別樹木、背景建物細節、部分引道高度、船車及夜景光照按現有照片近似。

- [路政署工程數據與標註跨距的全橋立面](https://www.hyd.gov.hk/tc/information_corner/hyd_factsheets/doc/C_Tsing_Ma_Bridge.pdf)
- [原工程團隊的橋塔立面和典型剖面](https://www.wcu.edu/pmi/1997/97CO02.PDF#page=3)
- [Yee Associates 日夜照片](https://yee.co.uk/tsing-ma-bridge-hong-kong/)
- [地政總署高程採樣](https://portal.csdi.gov.hk/csdi-webpage/dataset/landsd_rcd_1638158088368_93806)
- [地政總署地形圖](https://static.csdi.gov.hk/csdi-webpage/apidoc/TopographicMapAPI)與[航空影像](https://portal.csdi.gov.hk/csdi-webpage/apidoc/ImageryMapAPI)

驗證紀錄與 22 張桌面／手機視角在 `tsing-ma-review/`。射線核對橋面兩層、雙軌和中央通風縫，並檢查人工島的平緩標高。桌面模型可拖曳，桌面及觸控可從地圖點選橋面。第 40 版的部署及提交已核對，僅擁有者有存取權限。

## 南蓮園池核對資料

以地政總署航空影像及 1:1,000 細節級地形底圖配準，由 OpenStreetMap 的園徑、連橋和建築輪廓交叉校對。圓滿閣中心在本地座標約 (-6.59, 22.32)，八角簷口外徑約 11 米。依教育局木構資料區分子橋與午橋的弧高、橋長和柱頂飾件，以及松茶榭的臨水迴廊與香海軒的內院。地面採地政總署 5 米高程，以 +16 米主水平基準作局部零點。蓮池、蒼塘、磨坊池在模型內分層，圓滿閣置於蓮池內獨立的蓮瓣形小島。外圍林帶的位置依航照、樹種分區採發展局景觀地圖。個別樹冠、池岸置石、木構高度和夜間燈光按照片及局部地圖近似。北側範圍至志蓮淨苑山門。

- [教育局圓滿閣、子午橋與園中木構資料](https://www.edb.gov.hk/attachment/tc/curriculum-development/kla/pshe/references-and-resources/ethics-and-religious-studies/Nan_Lian_Garden/3iv.pdf)
- [志蓮淨苑文化部的園池軸線說明](https://www.edb.gov.hk/attachment/tc/curriculum-development/kla/pshe/references-and-resources/ethics-and-religious-studies/Nan_Lian_Garden/data1.pdf#page=5)
- [發展局園中的樹木及步行路線圖](https://www.greening.gov.hk/filemanager/greening/en/content_94/Kln4_20150202_d.pdf#page=10)
- [承建商的園池、蓮池和松茶榭照片](https://www.hiphing.com.hk/en/projects/details.php?id=6)
- [地政總署航空影像](https://portal.csdi.gov.hk/csdi-webpage/apidoc/ImageryMapAPI)及[五米高程](https://portal.csdi.gov.hk/csdi-webpage/dataset/landsd_rcd_1638158088368_93806)

驗證、來源與 22 張模型畫面在 `nan-lian-review/`。射線核對三池水面、小島開口、圓滿閣頂點及兩道橋拱。另核對互動旋轉、水車的動畫、大澳既有倒影、桌面滑鼠與手機觸控從地圖選取圓滿閣。合併近景植栽和小木構的繪製批次，模型細節保留。第 41 版已發佈，存取限擁有者。

## 尖沙咀天星碼頭核對資料

地政總署地形圖及航照核對兩翼圓頭、外牆與靠泊線。模型局部方位約 36.95°，兩翼中心橫向距離約 75.6 米。西翼往中環，東翼往灣仔。兩層碼頭平台及跳板的高差按公開剖面與實景估算；遊船及碼頭細節如舷外管線、替換式座椅局部、店面及屋頂小件按照片近似。北星號的上下層可分開查看。浮躉近景可卸下船身遮擋，離泊動畫可回到靠泊初始狀態。驗證紀錄與桌面／手機畫面在 `star-ferry-review/`。第 42 版已發佈，存取限擁有者。

- [碼頭活化會議中整理的既有外觀及圖則](https://www.hfc.org.hk/filemanager/files/TFKLN_20110531_ppt_item3b.pdf#page=6)
- [天星小輪公司提交的北星號實測資料及船照](https://www.eeb.gov.hk/sites/default/files/en/node5762/0236_StarFerry_FR_ES_ENG.pdf#page=9)
- [地政總署數碼地圖](https://static.csdi.gov.hk/csdi-webpage/apidoc/TopographicMapAPI)及[航空影像](https://portal.csdi.gov.hk/csdi-webpage/apidoc/ImageryMapAPI)

## 灣仔合和中心核對資料

以測繪底圖、航拍、[OSM 圓塔](https://www.openstreetmap.org/way/88391069)和屋宇署圖校準位置。圓塔中心 114.1715879°E、22.2746705°N。辦公塔模型在直肋處直徑約 45.7 米；典型平面角向取樣的最大重複頻率是 48。低街入口模型標高 0，堅尼地道平台 46.83 米，7 樓採鄰地圖上 28.652 mPD（本模型以皇后大道東附近 7 mPD 為零點）。17 樓高程結合道路高程作近似。工程資料用 216 米，CTBUH 記錄 222 米。模型採後者為建築最上端標高，屋面與屋頂圓池按航拍和立面估計拆層。廊橋、機房、室內佈置和餐廳窗外背景均按可見照片與地圖重建。雙觀景電梯模擬 17 至 56 樓往返，椅桌環轉動時餐台、幕牆維持固定。詳細驗證與 26 張畫面在 `hopewell-centre-review/`。第 43 版存取限擁有者。

- [業主建築立面與樓層表](https://hopewellcentre.com/eng/pdf/HC_Brochure.pdf#page=7)及[典型辦公層平面](https://www.hopewellcentre.com/eng/pdf/HC_Floorplan_Office_Eng.pdf)
- [2025 年屋宇署公共通道圖](https://www.bd.gov.hk/doc/tc/resources/codes-and-references/public-open-space/HK/HKE95-map.pdf)以及[7 樓高程](https://www.tpb.gov.hk/en/papers/MPC/HK/A-H5-412/A-H5-412B%20Appendix-b.pdf#page=36)
- [工程師結構資料](https://www.istructe.org/journal/volumes/volume-59-(published-in-1981)/issue-1/hopewell-centre,-hong-kong/)及[CTBUH 高度](https://www.skyscrapercenter.com/building/id/1325)
- [旅發局塔冠航拍](https://www.discoverhongkong.com/eng/place-to-go/travel.guide-hopewell-centre.html)及[餐廳實景](https://www.discoverhongkong.com/eng/place-to-go/travel.guide-the-grand-buffet.html)
- [2026 年皇后大道東入口照片](https://commons.wikimedia.org/wiki/File:HK_WC_灣仔_Wan_Chai_合和中心_Hopewell_Centre_mall_ground_floor_entrance_January_2026_N13P_01.jpg)

## 下一座 — 中環都爹利街石階與煤氣路燈

用測量評估報告和修復報告重建三段合計 56 級花崗石階、兩道平台、12 座欄杆柱及四盞 Rochester 煤氣燈。先把階梯、石牆、相鄰街面與冰屋街高低關係對準，再做逐塊花崗石和復修痕跡。在 `duddell-review/` 已取得下列資料和文字摘錄。

- [古物古蹟辦事處的古蹟資料](https://www.amo.gov.hk/en/historic-buildings/monuments/hong-kong-island/monuments_08/index.html)
- [路政署文物影響評估與實測](https://www.amo.gov.hk/filemanager/amo/common/form/HIA_Report_Duddell_Street.pdf)
- [古物古蹟辦事處的修復報告](https://www.amo.gov.hk/filemanager/amo/common/form/2022_AMO_Summit-EN.pdf#page=177)
