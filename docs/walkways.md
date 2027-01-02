# 行人天橋

香港的行人天橋是街道的一部分。它們和[街區樓](blocks.md)一樣屬於一整片，不列入地標目錄，不能點開。現在有五片：`central-west`，中環至上環的行人天橋系統，17 段、約 1.5 公里，8 道樓梯、3 道扶手電梯，2 部升降機；`sheung-wan`，3 道橋、約 260 米、6 道樓梯；`admiralty`，11 段橋，接起太古廣場、海富中心、政府總部、中信大廈和琳寳徑；`wan-chai`，23 段、約 1.5 公里、十三款，多數共用 `level`；`east-tst`，尖沙咀東 15 段、約一公里、八款，12 道樓梯、3 部升降機。橋頭接地標時在 `joins` 寫明那一端，接街區樓時在 `doors` 開門。

## 共用的和專屬的

**共用的只有做法：** 沿線切段、截面沿線掃出、按間距排肋和柱、欄杆、花槽、樓梯、升降機，還有一種按米計算的材質。這些寫在 `src/districts/ground/walkways.js` 開頭，下一片照樣用。

**每種橋有自己的一段：** 頂蓋的形狀、怎樣承托、欄杆、地面和顏色，都按那條橋有日期的照片寫，放在同一個檔案的 `KINDS`。新的橋要寫新的一段，可以借零件，不可以借別人的樣子。找不到照片的只用 `plain`，並當作推斷。

| 橋 | 只有它才有的 | 依據 |
|---|---|---|
| 上環海濱段 | 淺色光滑的殼形頂蓋；中間一條扁平的金屬燈槽，單排圓柱直入其中，柱旁的頂殼有橢圓形凹位；黃綠色植物掛在欄外 | [照片 1](https://commons.wikimedia.org/wiki/File:Central_Elevated_Walkway_Sheung_Wan_Section_2015.jpg)、[照片 2](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_footbridge_November_2020_SS2_01.jpg) |
| 干諾道中主線、交易廣場段和過街支線 | 混凝土頂蓋由中間一對包金屬的樑承托，兩邊伸出三角肋；橋底也有同樣的肋；深淺三色的花崗石斜鋪；銅色欄杆，柱頭有圓球；欄外掛花槽 | [照片 1](https://commons.wikimedia.org/wiki/File:Central_Elevated_Walkway_Sheung_Wan_Section_view1_2015.jpg)、[照片 2](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_%E8%A1%8C%E4%BA%BA%E5%A4%A9%E6%A9%8B_footbridge_Harbour_Building_October_2022_Px3.jpg)、[照片 3](https://commons.wikimedia.org/wiki/File:HK_Central_Connaught_Road_Exchange_Square_footbridge_n_sign_October_2016_DSC.jpg) |
| 環球大廈玻璃橋 | 整塊綠玻璃頂，向西翹起，深色鋼肋橫過；斜撐的玻璃欄；弧形橋腹，成對圓柱 | [照片 1](https://commons.wikimedia.org/wiki/File:HK_CH_Central_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_footbridge_September_2025_N13P_02.jpg)、[照片 2](https://commons.wikimedia.org/wiki/File:HK_CH_Central_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_footbridge_September_2025_N13P_01.jpg) |
| 國金至碼頭 | 中間一排灰色鋼柱和箱樑，兩翼玻璃向外升起；淺色窄條地磚；欄外是連續的花槽 | [照片 1](https://commons.wikimedia.org/wiki/File:Central_Elevated_Walkway_Near_ifc_2015.jpg)、[照片 2](https://commons.wikimedia.org/wiki/File:HK_IFC_Roof_view_Man_Po_Street_Footbridge_Central_Pier_4.JPG) |
| 遮打大廈至郵政總局 | 實心矮牆、上闊下窄的斜柱；窗洞上方一列屏幕（只畫空白屏幕）；有折角的金屬天花、一條長燈帶、牆腳暖光；黑色圓點膠地面 | [照片 1](https://commons.wikimedia.org/wiki/File:HK_Central_Connaught_Road_footbridge_interior_June_2026_N13P_01.jpg)、[照片 2](https://commons.wikimedia.org/wiki/File:HK_Central_Connaught_Road_footbridge_interior_June_2026_N13P_02.jpg)、[照片 3](https://commons.wikimedia.org/wiki/File:HK_Central_footbridge_to_Charter_House_December_2025_N13P.jpg) |
| 四季酒店接駁橋 | 闊約 15 米，兩個平行的頂蓋，中間露天，合共四排圓柱；頂底有弧形橫肋，邊緣有圓管；金屬板橋邊，欄外有帶狀葉和修剪成球的紫紅灌木 | [照片 1](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_%E8%A1%8C%E4%BA%BA%E5%A4%A9%E6%A9%8B_footbridge_view_Four_Seasons_Hotel_passageway_%E5%90%B8%E7%85%99%E5%8D%80_October_2022_Px3.jpg) |
| 郵政總局至國金商場 | 兩排白圓柱；灰色頂板向中間彎起，托着一條玻璃天窗；柱外是木格柵；玻璃欄和修剪過的灌木；郵政總局一端有一段闊梯級 | [照片 1](https://commons.wikimedia.org/wiki/File:HK_Central_Man_Yiu_Street_n_Harbour_View_Street_footbridge_stairs_to_IFC_Mall_March_2026_N13P_01.jpg)、[照片 2](https://commons.wikimedia.org/wiki/File:HK_Central_Man_Yiu_Street_footbridge_n_construction_site_in_progress_December_2025_N13P.jpg) |
| 東慶里（干諾道西） | 淺色浪板拱頂，藍色圓柱，淺綠欄杆、深綠扶手，橋面兩旁有花盆 | [照片](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E5%B9%B2%E8%AB%BE%E9%81%93%E8%A5%BF_Connaught_Road_West_footbridge_February_2020_SS2_03.jpg)（2020-02） |
| 摩利臣街 | 同樣的拱頂，朱紅柱、深藍欄杆、米色扶手；樓梯分三段，斜拱頂 | [照片](https://commons.wikimedia.org/wiki/File:HK_SW_Sheung_Wan_%E5%B9%B2%E8%AB%BE%E9%81%93%E8%A5%BF_Connaught_Road_West_footbridge_stairs_November_2022_Px3.jpg)（2022-11） |
| 尖東麼地道至海濱 | 白色鋼桁架和斜撐，灰白平頂中間一列天窗，深色直條欄杆夾着綠玻璃，米灰地磚 | [照片 1](https://commons.wikimedia.org/wiki/File:HK_TST_尖沙咀東海濱_Tsim_Sha_Tsui_East_Waterfront_Promenade_梳士巴利道_Salisbury_Road_buildings_March_2020_SS2_06.jpg)、[照片 2](https://commons.wikimedia.org/wiki/File:HK_TST_尖沙咀東_Tsim_Sha_Tsui_East_海濱公園_Promenade_Waterfront_梳士巴利道_Salisbury_Road_footbridge_interior_March_2023_Px3.jpg) |
| 尖東帝苑酒店兩道橋 | 密封的玻璃通道，金褐窗框，上下各一條米色石面大樑 | [照片 1](https://commons.wikimedia.org/wiki/File:HK_TST_尖東_East_麼地道_Mody_Road_footbridge_The_Royal_Garden_March_2023_Px3_01.jpg)、[照片 2](https://commons.wikimedia.org/wiki/File:The_Royal_Garden_202004.jpg) |
| 尖東麼地里拱橋 | 深框玻璃和深色頂，兩邊各有一道由頭到尾的扁平金色拱 | [照片 1](https://commons.wikimedia.org/wiki/File:HK_YTMD_尖沙咀_TST_East_麼地道_Mody_Road_帝國中心_Empire_Centre_麼地里_Mody_Lane_footbridge_May_2022_Px3_01.jpg)、[照片 2](https://commons.wikimedia.org/wiki/File:HK_TST_尖沙咀東海濱_Tsim_Sha_Tsui_East_Waterfront_Promenade_梳士巴利道_Salisbury_Road_buildings_March_2020_SS2_08.jpg) |
| 科學館徑（暢運道） | 天藍色柱和橋邊，兩條芥黃扶手夾着藍色直條，薄頂、褐色天花和燈 | [照片 1](https://commons.wikimedia.org/wiki/File:Science_Museum_Path_2026.jpg)、[照片 2](https://commons.wikimedia.org/wiki/File:HK_TST_尖沙咀_Tsim_Sha_Tsui_暢運道_Cheong_Wan_Road_footbridge_December_2021_SS2_01.jpg) |
| 漆咸道南歷史博物館 | 藍綠色鋼柱，薄平頂，欄杆旁有花槽 | [照片 1](https://commons.wikimedia.org/wiki/File:HK_TST_Tsim_Sha_Tsui_Chatham_Road_Hong_Kong_Museum_of_History_footbridge_view_October_2026_N13P_03.jpg)、[照片 2](https://commons.wikimedia.org/wiki/File:HK_TST_尖沙咀_Tsim_Sha_Tsui_漆咸道南_Chatham_Road_South_n_加連威老道_Granville_Road_office_building_facades_March_2025_R12S_01.jpg) |
| 漆咸道南環形坡道 | 同一套欄杆和薄頂；圈數和斜度由長度推斷 | [照片 1](https://commons.wikimedia.org/wiki/File:HK_TST_Tsim_Sha_Tsui_Chatham_Road_Hong_Kong_Museum_of_History_footbridge_view_October_2026_N13P_03.jpg)、[照片 2](https://commons.wikimedia.org/wiki/File:HK_TST_尖沙咀_Tsim_Sha_Tsui_漆咸道南_Chatham_Road_South_n_加連威老道_Granville_Road_office_building_facades_March_2025_R12S_01.jpg) |
| 千禧新世界酒店至海濱 | 無頂，淺藍綠色細直條欄杆；橋身和橋柱屬推斷 | [照片](https://commons.wikimedia.org/wiki/File:HK_TST_尖沙咀東海濱_Tsim_Sha_Tsui_East_Waterfront_Promenade_梳士巴利道_Salisbury_Road_footbridge_view_New_World_Millennium_Hotel_March_2020_SS2_05.jpg) |
| 尖東海濱平台和體育館平台的接駁 | 無頂，米色矮牆加白扶手 | [照片 1](https://commons.wikimedia.org/wiki/File:HK_Hung_Hom_Hong_Kong_Coliseum_July_2026_N13P_205.jpg)、[照片 2](https://commons.wikimedia.org/wiki/File:HK_Hung_Hom_Hong_Kong_Coliseum_July_2026_N13P_201.jpg) |
| 其餘短接駁 | 沒有照片。只有橋板、平頂和欄杆，屬推斷 | 無 |

信德方向支線、南豐大廈支線和交易廣場過街支線接着干諾道中主線，用同一種設計；它們各自沒有近看的照片，屬推斷。

樓梯也一樣，有照片的各有樣子（`STAIRS`）：環球大廈是淺色瓷磚實心牆配綠玻璃頂（[2025-09](https://commons.wikimedia.org/wiki/File:HK_CH_Central_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_footbridge_September_2025_N13P_02.jpg)），海港政府大樓是白色折板頂和紫色扶手（2022-10），郵政總局是蓋住樓梯和扶手電梯的白色大折板（2025-12）。其餘的樓梯屬推斷。

## 哪些是真的，哪些是推斷

| 項目 | 依據 |
|---|---|
| 走線、樓梯和升降機的位置、有沒有上蓋 | OpenStreetMap；林士街升降機的外形按 2022-10 照片；交易廣場前的一部只知道是橋旁的白色小塔（2025-12），外形借用前者，屬推斷 |
| 闊度 | 衛星圖上量，誤差約半米 |
| 走線的誤差 | 衛星圖上，國金至碼頭的頂蓋比 OSM 走線偏東約 3 至 5 米，海濱段偏約 2 至 3 米。衛星圖可能有傾斜，未核實前沒有移線 |
| 照片的年代 | 國金至碼頭只有 2009 和 2015 年的照片，海濱段是 2015 和 2020 年；現況可能有變 |
| 橋頭的門 | 四季酒店橋的玻璃門見於照片；主線東端和國金商場一端的門是推斷 |
| 橋面高度 | 地政總署架空測高點有兩個落在橋上：干諾道中主線中段的頂蓋高出街面 9.8 米（橋面約 6 米），交易廣場前的橋面高出街面約 7.6 米。恒生銀行的橋口 9.3 米、碼頭平台 10.2 米取自地標模型。中間的坡度是推斷 |
| 柱位、柱距、梯級數目 | 推斷；工具會避開車道和樓宇 |
| 燈、花槽的間距和植物 | 照片上的樣子，位置不是逐個記錄 |

信德方向支線在這一片的邊緣截斷，南端用欄杆封口；真橋繼續往信德中心。

未做：郵政總局旁的藍色桁架舊橋（2026-02 的照片見它已圍封）、國金經 Central Yards 往碼頭的新橋（2026-02 啟用，大半在未建模的新樓裏面）、中環至半山自動扶梯、信德中心一帶的紅柱天橋、橋上的指示牌。

## 怎樣做

```sh
npm run walkways -- <id> <overpass.json> studio/districts/<id>-walkways.json
```

那份 JSON 逐條寫：用哪些 OSM 路線、哪一種設計、闊度、高度和照片。工具會把相接的橋剪到對方的邊緣、接平高度，欄杆和邊石在接口斷開，再排柱位；樓梯不論 OSM 線畫的方向，都以近橋的一端作梯頂，和橋之間鋪好梯台，並排的梯共用一個。橋頭要有去處：接到地標的寫 `joins`，進樓的寫 `doors`（一端、半闊、退入）讓工具開門，樓的立面自己畫了開口的寫 `through`，查過確實到此為止的寫 `shut` 加欄杆封口（0 是起點，1 是終點），要接的地標還未做好的寫 `awaits`，地標會在那裏畫門的同時寫 `doors`（橋不再畫門，地標出現後量它的牆有沒有蓋滿門闊）。兩橋在轉角相遇，用 `landings` 補一塊連上蓋的平台；地標自己畫的橋寫在 `kept`，它上面的空間一樣要清。

下列情況它會停下，不寫檔案；測試也檢查同樣的事：橋撞上高架路、穿過樓宇或斜過 1:12；由梯頂走到橋面有一步踏空；樓梯倒轉、太斜、撞樓或有高架路的橋墩穿過；一條橋的欄杆橫過另一條橋；升降機和橋不相連；梯腳落在車路、巴士灣或瀝青場地；橋頭撞牆或懸空而沒有寫明；照成品逐面量度，橋頭不是整個闊度接上橋面、樓梯或門口，或者橋面以上 2.5 米內有別的東西（`node tools/walk-ends.mjs <id>` 可以單獨看）。最後三項對較早做的三片（`"ends":"unchecked"`）只提示，未逐個查證。寫好之後重跑 `npm run blocks`，擋着橋的街樹會讓開。

地標自己畫的公共天橋，由這一片接手後，地標在地圖上就不再畫（交易廣場、置地廣場已經這樣做；沿畢打街的通道仍屬置地廣場）；地標的矮牆正對橋口的，也要在地圖上開口（中環碼頭、恒生銀行），否則會疊在一起。
