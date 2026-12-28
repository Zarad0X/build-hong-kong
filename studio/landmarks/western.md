# western · 工作筆記

2026-12 按今日的標準重做了外牆、門窗、入口和通風樓，見「特徵表」。更早的筆記由接入「三種細節」的那一輪開始寫。之前幾輪（主樓、室內、街道）沒有留下筆記，它們的依據只見於 `src/landmarks/western/landmark.json` 的 `sources` 和生成器開頭的註釋；這裡不替前人補寫沒有核對過的結論。

## 範圍

西港城（舊上環街市北座，1906），上環德輔道中 323 號。重現 2025 年翻修關閉之前的狀況。包括主樓四面、屋頂、地面層到大舞臺的室內、地盤鋪地、南面前地的港鐵通風樓、行人天橋的一段、電車軌和一輛電車、街燈、護柱和盆栽。

三種細節：

- `"map"`：主樓外殼、簡化的通風樓、一塊地台。沒有室內、街道和標字。
- `"mapExterior"`：單體版的全部外觀與街面，加上從街上或天窗看得見的室內（地面層攤檔和柱、入口後的扶手電梯、各層樓板、屋頂鋼桁架）。不建：布藝攤檔、大舞臺的陳設、廊台、角塔樓梯、吊燈、所有點光源、`studio_only_road_extension` 的漸隱路面。樹葉用較少面的同一批葉片。
- 不傳參數：單體版，完整。

## 證據

| 資料 | 連結 | 它能確立甚麼 | 可靠程度、年代 |
|---|---|---|---|
| OpenStreetMap way 764547825 | https://www.openstreetmap.org/way/764547825 | 通風樓的平面：6.5 × 6.6 米的方體，西北、西南、東南三個圓角，整體約 9.7 × 7.3 米，正對南面入口 | 眾包；沒有高度 |
| 通風樓，由南（2023-05-13） | https://commons.wikimedia.org/wiki/File:HK_SW_上環_Sheung_Wan_On_Tai_Street_紅磚屋_red_brick_building_西港城_Western_Market_May_2023_Px3_01.jpg | 西南高圓筒、東南矮圓筒、向南的大圓百葉風口、兩筒之間的鋼門和三級台階、灰白色牆腳與紅線、米色圓邊 | 照片 |
| 通風樓，由西南（2023-05-13） | https://commons.wikimedia.org/wiki/File:HK_SW_上環_Sheung_Wan_On_Tai_Street_紅磚屋_red_brick_building_西港城_Western_Market_May_2023_Px3_03.jpg | 同上；高圓筒西側懸出的網格風箱；「Des Voeux Road Central 323-259」路牌 | 照片 |
| 通風樓，由西（2023-05-13） | https://commons.wikimedia.org/wiki/File:HK_SW_上環_Sheung_Wan_On_Tai_Street_紅磚屋_red_brick_building_西港城_Western_Market_May_2023_Px3_02.jpg | 西面有兩個網格風箱，南高北低 | 照片 |
| 南立面連通風樓，由東南（2023-09-25，有拍攝位置） | https://commons.wikimedia.org/wiki/File:Western_Market_25-09-2023.jpg | 通風樓與主樓的相對高度；東側另有一條南北向的橫筒，南端有百葉、北端有米色圓邊；南立面石拱與「WESTERN MARKET」橫額 | 照片 |
| 同一方向（2020-07、2020-10、2021-04、2021-07） | https://commons.wikimedia.org/wiki/Category:MTR_ventilation_shaft_at_Western_Market | 2020 年起通風樓已是棗紅色素面，沒有拱門和鐘樓 | 照片，多張 |
| 舊貌：拱門與鐘樓（2006、2008、2012、2014） | https://commons.wikimedia.org/wiki/File:HK_Sheung_Wan_Western_Market_Clock_Tower_Grand_Stage_Restaurant.JPG 、 https://commons.wikimedia.org/wiki/File:HK_Sheung_Wan_Western_Market_Landmark_1.jpg 、 https://commons.wikimedia.org/wiki/File:被遺忘的西港城.JPG | 當時通風樓是米色，頂上有小鐘樓，東南角有一道刻著「WESTERN MARKET」的獨立拱門 | 照片；最晚一張是 2014-09 |
| 北立面（2021-03-18，有拍攝位置） | https://commons.wikimedia.org/wiki/File:HK_Sheung_Wan_Connaught_Road_West_March_2021_SS2_08.jpg | 干諾道西一面與南面相同：三重石拱、「WESTERN MARKET」橫額、四柱三窗的廊、拱兩旁各一支街燈和一盆植物，右側是行人天橋 | 照片 |
| 北立面（2017-11-22、2019-08-31、2010-07-03） | https://commons.wikimedia.org/wiki/File:西港城_(2017)_-_646.jpg 、 https://commons.wikimedia.org/wiki/File:HK_上環_Sheung_Wan_north_干諾道中_Connaught_Road_Central_Western_Market_facade_morning_August_2019_SSG_02.jpg 、 https://commons.wikimedia.org/wiki/File:HK_Sheung_Wan_Connaught_Road_West_Western_Market_windows.JPG | 同上，不同年份 | 照片 |

還缺：通風樓北面和頂面沒有照片；東側橫筒只有斜側面的照片；通風樓沒有任何尺寸圖；西立面（安泰街）的地面層沒有逐項核對；西面、角塔向內的後牆沒有照片。

## 特徵表

重現 2025 年翻修關閉之前的狀況；店名取 2022-09。高度由街面計。

| 特徵 | 必須做到 | 出處 | 依據 | 做法 | 結果 |
|---|---|---|---|---|---|
| ★ 南北立面的組成 | 左右兩座四層角塔夾中央三格柱廊，柱廊下一道大石拱，額板刻「WESTERN MARKET」；兩面相同 | [2020-02](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_%E7%B4%85%E7%A3%9A%E5%B1%8B_red_brick_building_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_Central_morning_February_2020_SS2_02.jpg)、[2025-08](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E5%B9%B2%E8%AB%BE%E9%81%93%E8%A5%BF_Connaught_Road_Central_tram_tour_view_Western_Market_red_brick_building_August_2025_N13P_01.jpg)、[2023-05](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_On_Tai_Street_%E7%B4%85%E7%A3%9A%E5%B1%8B_red_brick_building_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_May_2023_Px3_01.jpg) | 照片 | `towerFront` 與中央部分按已解機位的高度 | 符合 |
| ★ 角塔頂層 | 四個圓拱開口，奶白圓拱與長拱心石；兩旁奶白石帶與紅磚相間的角柱、柱帽；半圓山花與反弧肩；南面是敞開的廊，北面裝窗並有斜雨篷 | [2025-08](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_Des_Voeux_Road_Central_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_Western_Market_August_2025_N13P.jpg)、[2022-11](https://commons.wikimedia.org/wiki/File:HK_SW_Sheung_Wan_%E5%B9%B2%E8%AB%BE%E9%81%93%E8%A5%BF_Connaught_Road_West_Morrison_Street_Western_Market_Kai_Tak_Commercial_Building_November_2022_Px3.jpg)、[2020-02](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_%E7%B4%85%E7%A3%9A%E5%B1%8B_red_brick_building_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_Central_morning_February_2020_SS2_02.jpg) | 照片 | `crest`、`pier`；廊內有天花、側牆和後窗 | 近似：北面雨篷只按輪廓做，山花線腳較簡 |
| ★ 摩利臣街紅白拱 | 五個開間一連，每個闊 3.5 米的圓拱，外圈放射紅白相間的石條，上接窗的階梯形奶油色窗楣和品紅色氣窗 | [2022-09](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_%E7%B4%85%E7%A3%9A%E5%B1%8B_red_brick_building_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_Central_morning_September_2022_Px3_04.jpg)、[2022-09](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_%E7%B4%85%E7%A3%9A%E5%B1%8B_red_brick_building_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_Central_morning_September_2022_Px3_03.jpg) | 照片 | `HK_PROPS.cladding` 磚面，石條與窗楣用幾何 | 近似：石條闊度平均分，實物略有大小 |
| ★ 角塔窗 | 淡紫粉色木框，百葉扇；弓形拱，拱頂長拱心石；底層窗上是三重石拱 | [2025-08](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_Des_Voeux_Road_Central_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_Western_Market_August_2025_N13P.jpg)、[2025-08](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E5%B9%B2%E8%AB%BE%E9%81%93%E8%A5%BF_Connaught_Road_Central_tram_tour_view_Western_Market_red_brick_building_August_2025_N13P_01.jpg) | 照片 | `leaf` 小格與百葉、`trim` 三重石拱 | 近似：打開的窗扇是示意，不是逐扇對應 |
| ★ 底層門 | 南面西塔一道大紅百葉門（四扇，上有氣窗），旁邊黑框門配布篷；東面北端暗木門嵌紅玻璃，門額「大舞臺」 | [2025-08](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_Des_Voeux_Road_Central_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_Western_Market_August_2025_N13P.jpg)、[2022-09](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_%E7%B4%85%E7%A3%9A%E5%B1%8B_red_brick_building_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_Central_morning_September_2022_Px3_02.jpg) | 照片 | `doorway` 按每個開口的種類 | 符合 |
| ★ 南北入口 | 石拱退入約 2.3 米，後面兩道圓拱門，彩色小格玻璃，內開木門，燈箱「西港城・大舞臺」「The Grand Stage」 | [2022-09](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_%E7%B4%85%E7%A3%9A%E5%B1%8B_red_brick_building_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_Central_morning_September_2022_Px3_06.jpg)、[2023-01](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_Central_January_2023_Px3_02.jpg)、[2020-05](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_mall_May_2020_SS2_03.jpg) | 照片 | `HK_PROPS.rooms` 與真的室內；門扇摺入 | 近似：彩色玻璃的格色按照片大意排，不是逐格 |
| ★ 港鐵通風樓 | 棗紅批盪、灰白牆腳頂有紅線；矮機房上三個圓筒；兩條橫筒向南一端是圓百葉；兩個網箱朝西南 | [2023-05](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_On_Tai_Street_%E7%B4%85%E7%A3%9A%E5%B1%8B_red_brick_building_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_May_2023_Px3_01.jpg)、[2025-10](https://commons.wikimedia.org/wiki/File:HK_SW_Sheung_Wan_Morrison_Street_Western_Market_n_Hongway_Garden_October_2025_R13P.jpg) | 照片 | `western-market-vent.js`，由兩張已解機位的照片擬合 | 近似：西北圓筒和北面按對稱估計 |
| 位置與輪廓 | 東西 26.3 米（角塔正面），南北 48.6 米；側牆 x −11.8 至 11.4 米 | https://portal.csdi.gov.hk/ 地政總署建築物輪廓，`npm run outline -- western` | 量度 | 基線常數 | 符合 |
| 高度 | 主檐口 12.4 至 12.95 米，柱帽 17.65 米，山花頂 17.75 米 | `npm run match -- western --look`，[2020-02](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_%E7%B4%85%E7%A3%9A%E5%B1%8B_red_brick_building_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_Central_morning_February_2020_SS2_02.jpg) 解出的機位；https://portal.csdi.gov.hk/ 地政總署建築物輪廓 的頂高 16.9 米 | 量度 | 由牆角和窗角解機位，再讀高度 | 近似：官方頂高比照片低約 0.8 米，採用照片 |
| 樓層與窗 | 窗台 5.79、9.66、13.62 米，拱頂 7.72、11.5、15.57 米；底層拱頂 3.52 米 | `npm run match -- western --look`，[2020-02](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_%E7%B4%85%E7%A3%9A%E5%B1%8B_red_brick_building_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_Central_morning_February_2020_SS2_02.jpg)、[2025-08](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E5%B9%B2%E8%AB%BE%E9%81%93%E8%A5%BF_Connaught_Road_Central_tram_tour_view_Western_Market_red_brick_building_August_2025_N13P_01.jpg)、[2025-08](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_Des_Voeux_Road_Central_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_Western_Market_August_2025_N13P.jpg) | 量度 | 四張照片互相核對，誤差約 0.1 米 | 符合 |
| 大石拱 | 內拱頂 4.88 米，外圈頂 5.96 米，起拱 2.73 米 | `npm run match -- western --look`，[2020-02](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_%E7%B4%85%E7%A3%9A%E5%B1%8B_red_brick_building_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_Central_morning_February_2020_SS2_02.jpg) | 量度 | 三層拱石，逐塊分縫 | 符合 |
| 側面開間 | 開間 5.98 米；底層拱頂 5.1 米，束帶 6.15 至 6.65 米，窗拱頂 10.25 米，女兒牆頂 12.95 米 | `npm run match -- western --look`，[2022-09](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_%E7%B4%85%E7%A3%9A%E5%B1%8B_red_brick_building_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_Central_morning_September_2022_Px3_04.jpg)、[2022-09](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_%E7%B4%85%E7%A3%9A%E5%B1%8B_red_brick_building_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_Central_morning_September_2022_Px3_02.jpg) | 量度 | `wallRun` 由尺寸生成 | 符合 |
| 磚牆 | 粉棕紅，不是鮮紅：照片中間色 #92655d（2025-08）與 #815653（2023-05）；英式磚層、淡色補塊、雨痕 | [2025-08](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_Des_Voeux_Road_Central_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_Western_Market_August_2025_N13P.jpg)、[2023-05](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_On_Tai_Street_%E7%B4%85%E7%A3%9A%E5%B1%8B_red_brick_building_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_May_2023_Px3_01.jpg) | 照片 | `clad.tile`、`HK_PROPS.weather` | 近似：2025-10 晨光下更橙、舊痕更重 |
| 花崗石牆腳 | 牆腳頂 1.68 米（南）、1.95 米（北），淺米灰，暖色水漬 | [2025-08](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_Des_Voeux_Road_Central_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_Western_Market_August_2025_N13P.jpg)、[2020-02](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_%E7%B4%85%E7%A3%9A%E5%B1%8B_red_brick_building_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_Central_morning_February_2020_SS2_02.jpg) | 照片 | `clad.tile` 大塊石 | 近似：實物石塊大小不一、鑿面更粗 |
| 店名 | 只用 2022-09-24 照片看得清的：HONEYMOON DESSERT、滿記甜品、西貢滿記出品、Journal de Chic | [2022-09](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_%E7%B4%85%E7%A3%9A%E5%B1%8B_red_brick_building_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_Central_morning_September_2022_Px3_03.jpg)、[2022-09](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_%E7%B4%85%E7%A3%9A%E5%B1%8B_red_brick_building_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_Central_morning_September_2022_Px3_04.jpg) | 照片 | 貼圖字 | 符合 |
| 西面（安泰街） | 與東面同樣五個開間，底層窗台以下是石牆，不寫店名 | 沒有照片；按東面和對稱推斷 | 推斷 | `wallRun` 同一做法 | 近似：全面未核實 |
| 屋頂 | 中式黑瓦雙坡、中央天窗；角塔平台上有冷氣機 | [古物古蹟辦事處資料](https://www.amo.gov.hk/)，[2022-11](https://commons.wikimedia.org/wiki/File:HK_SW_Sheung_Wan_%E5%B9%B2%E8%AB%BE%E9%81%93%E8%A5%BF_Connaught_Road_West_Morrison_Street_Western_Market_Kai_Tak_Commercial_Building_November_2022_Px3.jpg) | 照片 | 保留原有屋頂 | 近似：平台的機組是估計 |
| ★ 地面層中庭與布匹檔 | 兩層高的中庭：奶油白天花與縱向燈槽、奶油色柱身配深色柱頭、圓孔鐵欄杆配木扶手、紅篷、扶手電梯；一樓檔口是米色招牌、直立布匹 | [2019-01](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_January_2019_SSG_09.jpg)、[2019-01](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_January_2019_SSG_23_door.jpg)、[2020-11](https://commons.wikimedia.org/wiki/File:Clothes_Street_in_Western_Market.jpg) | 照片 | `close/western-market-interior.js`；欄杆、布匹、貨架用貼圖加少量立體 | 近似：中庭長度、扶手電梯和南面弧形露台的位置按照片目測 |
| 大舞臺 | 深色木地板、灰色鋼架、兩肩方中間圓拱的燈泡台框、深紅與白檯布 | [2023-04](https://commons.wikimedia.org/wiki/File:Classical_dining_hall_in_The_Grand_Stage_Western_Market_by_Club_one.jpg)、[2019-01](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_January_2019_SSG_19_restaurant.jpg) | 照片 | 保留原有佈局，改色和台框 | 近似：廳內通往中庭的開口沒有做，樓面是整片的 |

## 事實清單

只列這一輪核對或改動過的項目。

| 事實 | 出處 | 模型是否符合 |
|---|---|---|
| 南面前地正中有港鐵通風樓，平面如 OSM 輪廓 | OSM way 764547825；2020 至 2025 年多張照片 | 符合。此前模型把它做成 0.46 米高的平台加兩個圓格柵，已重建 |
| 通風樓：棗紅色批盪，約 1.63 米高的灰白牆腳，牆腳頂有一條紅線 | 2023-05 三張照片 | 符合。牆腳高度由兩張已解機位的照片擬合 |
| 西南圓筒最高 9.2 米（半徑 1.65），東南 8.15 米（半徑 2.24），矮機房 3.2 米 | 2023-05-13 與 2025-10-18 兩張已解機位的照片，像素誤差約 5；地政總署頂高約 9.3 米 | 符合。西北圓筒 8.7 米是估計 |
| 南面橫筒：圓百葉向南，半徑 2.27 米，中心高 5.47 米，端面 z = 34.6 | 同上 | 符合 |
| 東面橫筒：中心 x = 3.42、高 5.5 米，南端百葉、北端米色圓邊 | 同上 | 符合；北端是否有百葉未核實 |
| 兩個懸出的網箱，網面朝西南（西偏南約 25 度） | 2023-05 由南和西南、2021-03 由西的照片 | 有。角度與深度是估計 |
| 兩個圓筒之間朝南有一道雙扇鋼門和三級台階 | 2023-05 由南的照片 | 有 |
| 2020 年以後前地沒有「WESTERN MARKET」拱門，通風樓上也沒有鐘樓 | 2020-07 至 2025-10 的照片都沒有；2014-09 仍有 | 沒有建。模型重現的是 2025 年翻修前的狀況，拱門和鐘樓屬於更早的面貌。拆除的確切年份未查到 |
| 北立面（干諾道西）與南立面同樣有石拱、橫額和柱廊 | 2010、2017、2019、2021 年四張照片 | 已改。此前北面是三道小拱門，與照片不符 |
| 北面石拱兩旁各有一支街燈、一盆植物 | 2017、2021 年照片 | 有。植物的品種和高度是目測 |
| 入口門上的燈箱 | 2022-09、2023-01 照片：「西港城・大舞臺」「The Grand Stage」 | 有 |

資料之間的衝突：最初的提示來自一張有拱門和鐘樓的街景照片。按拍攝日期排列後，那是 2014 年或以前的面貌，與模型重現的年代不符，所以沒有採用。

## 對照記錄

| 與甚麼比、哪個方向 | 怎麼比的（命令或方法） | 發現的差異 | 處理結果 |
|---|---|---|---|
| 南立面連通風樓，由東南（2023-09） | `npm run compare -- western <照片> --bearing 165 --distance 53 --fov 69 --aim 9 --pan -8` | 相機沒有完全對上（模型偏大）。通風樓的組成一致：左邊是朝南的百葉圓面，右邊是橫筒，南端百葉、北端圓邊 | 只作構成上的核對，沒有用來量尺寸 |
| 北立面，由北（2021-03） | `npm run compare -- western <照片> --bearing 5 --distance 44 --fov 100 --aim 8` | 構成一致。照片是超廣角，輪廓沒有疊準。差異：真實窗框是粉紫色；牆腳石比模型高；頂層窗有百葉 | 2026-12 已改：窗框、牆腳與頂層窗都按照片重做 |
| 地圖近景與單體 | 同一頁面用 `#@經度,緯度,縮放,方位,俯仰` 從北、東南和正上方截圖，與 `?building=western&view=…` 對照 | 見「現況」 | |

## 差異清單

由沒有參與建模的複核者，把模型和這裡有日期的實景照片並排比對後填寫（`npm run match`，標準見 studio/QUALITY.md）。

實景狀態 2025-08

建模者 製作子代理（Claude Opus 5.6）

草模對照 2026-12-27，8 張照片：草模比對的命令補在細節之後才跑；之前已用同一組機位逐次疊看。改了：窗台與拱頂高度、檐口與柱帽、石拱外圈（原先太闊）、行人天橋位置、通風樓圓筒與橫筒的位置和半徑；這次再改花崗石的色相與色差、磚牆補塊和奶白批盪的水痕。

交付版本 534eba9bf3ed296f8bfc：#33 #34 #35 #36

### 複核輪次

| 輪次 | 複核者 | 模型版本 | 行人視角 |
|---|---|---|---|
| 1 | 獨立複核子代理（Claude Opus 5.6） | a57c541338bea2990625 | 街上 8、近牆 8、登記視角 1 |
| 2 | 獨立複核子代理（Claude Opus 5.6） | 2ec1d93c430bbc327647 | 街上 8、近牆 8 |
| 3 | 獨立複核子代理（Claude Opus 5.6） | a1a2e0012fa5b7497297 | 街上 8、近牆 8 |
| 4 | 獨立複核子代理（claude-opus-5-6，第 4 輪） | d52fd3809d3d79caca13 | 街上 8、近牆 8 |
| 5 | 第 5 輪複核子代理（Claude Opus 5.6） | fbf8f03014be3db94847 | 街上 8、近牆 8 |
| 6 | 第 6 輪複核子代理（Claude Opus 5.6，與第 5 輪同一個） | 534eba9bf3ed296f8bfc | 街上 8、近牆 8 |

### 逐項結論

| 標準 | 結論 | 依據 |
|---|---|---|
| 地圖遠看 | 合格 | [2025-10-18](https://commons.wikimedia.org/wiki/File:HK_SW_Sheung_Wan_Morrison_Street_Western_Market_n_Hongway_Garden_October_2025_R13P.jpg) 紅磚樓身、淺色橫條轉角、四座角樓和南面圓筒通風樓的輪廓與照片一致，不看名字也認得出；屋面沒有航拍照片可核對（沿用第 1 輪） |
| 街上看 | 合格 | [2023-05-13](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_On_Tai_Street_%E7%B4%85%E7%A3%9A%E5%B1%8B_red_brick_building_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_May_2023_Px3_01.jpg) 黃磚圍着通風樓腳、向外漸疏，磚縫清楚，路邊石變矮並有舊痕，南面黃線、灰燈柱和橙色垃圾桶都有了；只餘行人燈圖案等小處 |
| 走近看 | 合格 | [2022-09-24](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_%E7%B4%85%E7%A3%9A%E5%B1%8B_red_brick_building_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_Central_morning_September_2022_Px3_04.jpg) 地磚有了磚縫和逐塊色差，護柱有銅色帶和雙鏈，走近看比上一輪好，沒有見到變差的地方 |
| 體量與比例 | 合格 | [2025-08-27](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E5%B9%B2%E8%AB%BE%E9%81%93%E8%A5%BF_Connaught_Road_Central_tram_tour_view_Western_Market_red_brick_building_August_2025_N13P_01.jpg) 北面兩座角樓夾敞廊，每座兩開間、三排大窗加頂層四個小拱；東面五個拱開間，與照片逐排數一致（沿用第 1 輪） |
| 金屬 | 合格 | [2023-05-13](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_On_Tai_Street_%E7%B4%85%E7%A3%9A%E5%B1%8B_red_brick_building_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_May_2023_Px3_01.jpg) 側筒紅邊、密百葉、鐵門告示和筒身接縫都對上（沿用第 2 輪） |
| 玻璃 | 合格 | [2022-09-24](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_%E7%B4%85%E7%A3%9A%E5%B1%8B_red_brick_building_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_Central_morning_September_2022_Px3_04.jpg) 右端櫥窗有人偶、衣架和進深，玻璃偏暗；甜品店陳設仍相近，屬小處（沿用第 3 輪） |
| 石材磚瓦 | 合格 | [2025-08-09](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_Des_Voeux_Road_Central_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_Western_Market_August_2025_N13P.jpg) 花崗石變回細粒米灰石，分縫清楚，頂邊有鏽漬；量色 #c2ac9a → #c0b1a4。磚牆大片水漬仍少於照片，窗楣略灰，屬小處（沿用第 3 輪） |
| 標誌構件 | 合格 | [2025-08-27](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E5%B9%B2%E8%AB%BE%E9%81%93%E8%A5%BF_Connaught_Road_Central_tram_tour_view_Western_Market_red_brick_building_August_2025_N13P_01.jpg) 石刻字、簷篷和轉角石條對；角樓內側圓弧對照 29.jpg 也對（沿用第 2 輪） |
| 入口與地面層 | 合格 | [2022-09-24](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_%E7%B4%85%E7%A3%9A%E5%B1%8B_red_brick_building_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_Central_morning_September_2022_Px3_06.jpg) 門扇雜色玻璃、招牌、灰白方格頂和台階一致；門內仍偏亮（沿用第 2 輪） |
| 室內 | 合格 | [2024-02-08](https://commons.wikimedia.org/wiki/File:%E8%A5%BF%E6%B8%AF%E5%9F%8E%E5%86%85%E6%99%AF_20240208.jpg) 兩層中庭、扶手電梯、欄杆、紅篷和奶油色柱都認得出；只剩小處（沿用第 2 輪） |
| 綠植 | 合格 | [2022-09-24](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_%E7%B4%85%E7%A3%9A%E5%B1%8B_red_brick_building_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_Central_morning_September_2022_Px3_04.jpg) 棕竹是直身一叢，由盆面到頂都有窄長葉，向外散開下垂；北門兩盆對照 24.jpg 也對（沿用第 3 輪） |
| 周邊 | 合格 | [2025-08-27](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E5%B9%B2%E8%AB%BE%E9%81%93%E8%A5%BF_Connaught_Road_Central_tram_tour_view_Western_Market_red_brick_building_August_2025_N13P_01.jpg) 四周改成紅磚行人路，南面混黃磚；方框寫法仍有小差別（沿用第 2 輪） |

### 差異

| 部位 | 項目 | 照片 | 實景 | 模型 | 嚴重度 | 處理 | 輪次 | 狀態 |
|---|---|---|---|---|---|---|---|---|
| 地下大堂：中庭、扶手電梯、天花、柱 | 室內 | [2024-02-08](https://commons.wikimedia.org/wiki/File:%E8%A5%BF%E6%B8%AF%E5%9F%8E%E5%86%85%E6%99%AF_20240208.jpg) | 2024-02：兩層高的中庭，望上去見一樓欄杆和布檔；扶手電梯斜上；白色斜底板和天花、一條條暖白燈槽；奶油色柱身配深色花飾柱頭；淺色石地。整體明亮 | 中庭、扶手電梯、紅底天花、欄杆和明亮的色調都有了；但中庭空蕩，地面偏白而乾淨，樓板邊是平塗米色，沒有照片裏的深色雕花飾帶 | 輕微 | 樓板邊加深棕雕花飾帶貼圖；地面壓暗少許並加磨痕 | 1 | 未處理 |
| 一樓布檔：天花、欄杆、柱、招牌 | 室內 | [2020-11-20](https://commons.wikimedia.org/wiki/File:Clothes_Street_in_Western_Market.jpg) | 2020-11：奶油白天花分成一格格，凹槽裏有長條暖白燈；圍着中庭是黑鐵欄杆（上排圓孔）配金棕木扶手，轉角是圓弧；柱身奶油白、柱頭深色；布匹直立密排，檔口是米色底的橫招牌 | 中庭開口、圓孔欄杆、奶油白柱、直立布匹、米色招牌都有了；天花凹槽是灰白平板，不發光，沒有弧形；扶手是平塗鮮橙；布匹過於整齊 | 輕微 | 凹槽內加暖白發光漸變；扶手改金棕木紋；檔前加幾堆掛布 | 1 | 未處理 |
| 北門裏面：彩色玻璃和水晶球燈 | 入口與地面層 | [2024-02-08](https://commons.wikimedia.org/wiki/File:%E8%A5%BF%E6%B8%AF%E5%9F%8E%E5%85%A5%E5%8F%A3_20240208.jpg) | 2024-02：門內高身，兩個拱窗完整可見；兩側玻璃洋紅，中間黃綠和藍，光線透入；兩拱之間掛着一個大金色水晶球燈；窗框和門裏面是深紅褐 | 天花壓低，由門內望把兩個拱頂切去；玻璃是平塗的深紅、草綠、橙黃，沒有洋紅；沒有球燈；門裏面仍是粉紫 | 一般 | 把門口一段天花升到拱頂之上；玻璃按照片逐格改色（洋紅、黃綠、藍、青綠）並透光；加一個金色球燈（鏤空貼圖球體加自發光）；門內側改深紅褐 | 1→2 | 複核者確認已修正 |
| 北門：門扇玻璃、門廊 | 入口與地面層 | [2022-09-24](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_%E7%B4%85%E7%A3%9A%E5%B1%8B_red_brick_building_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_Central_morning_September_2022_Px3_06.jpg) | 2022-09：每邊四扇粉紅門，門上六格玻璃顏色混雜（綠、藍、黃、暗色）；拱下的牆是暗紅褐；門廊頂是灰白方格板；台階灰而舊（c029.jpg 2025-08 整個門洞很暗） | 門扇玻璃、灰白方格頂、灰台階已改好；但由門外望入去仍是一片白亮，照片 c029.jpg 整個門洞很暗 | 輕微 | 壓暗門內近門一段的亮度或加深玻璃反光 | 1 | 未處理 |
| 北面三層半圓窗和敞廊三個窗 | 玻璃 | [2025-08-27](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E5%B9%B2%E8%AB%BE%E9%81%93%E8%A5%BF_Connaught_Road_Central_tram_tour_view_Western_Market_red_brick_building_August_2025_N13P_01.jpg) | 2025-08：窗框和窗扇是淺粉紫，每扇分成小格，格條粗而顯眼；玻璃深色，部分窗扇推開 | 格子加密、玻璃變深、有幾扇推開，不再像看穿；但格條仍幼而偏暗，黑框比照片顯眼，遠看不及照片淺亮 | 輕微 | 粉紫格條再加粗並提亮，黑框再收窄 | 1 | 建模者稱已處理 |
| 東面地下五個櫥窗 | 玻璃 | [2022-09-24](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_%E7%B4%85%E7%A3%9A%E5%B1%8B_red_brick_building_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_Central_morning_September_2022_Px3_04.jpg) | 2022-09：每間不同：Journal de Chic 是一排晚裝和兩個人偶，甜品店是深色玻璃門和貼紙，拱窗裏有深色海報 | Journal de Chic 已像樣：暗底、有頸肩腰的人偶、垂褶裙和兩排衣架；滿記甜品做成玻璃門。但三間甜品店裏面仍是同一種吊燈、長檯和彩色方塊，拱窗海報全是同一類橢圓光斑 | 輕微 | 三間的檯、燈和色塊各改一種；海報分別用不同的原創構圖和底色 | 1 | 未處理 |
| 窗楣、簷口、轉角石條、敞廊的奶油色 | 石材磚瓦 | [2025-08-27](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E5%B9%B2%E8%AB%BE%E9%81%93%E8%A5%BF_Connaught_Road_Central_tram_tour_view_Western_Market_red_brick_building_August_2025_N13P_01.jpg) | 2025-08：簷口、轉角石條、拱心石近乎白色，只有敞廊是淺奶油黃；污漬集中在簷口頂和名牌下的線腳 | 全部偏卡其黃褐。量色 #ccbfa9 → #a59980，亮度 63，照片 78；大片深淺起伏 13.8，照片 2.8 | 一般 | 亮度提到約 75 至 78，石條和簷口改近白，敞廊另用淺奶油黃；減去大片黃褐斑，水漬只留在簷口頂、窗台下和名牌下 | 1→2 | 複核者確認已修正 |
| 紅磚牆面 | 石材磚瓦 | [2025-08-09](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_Des_Voeux_Road_Central_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_Western_Market_August_2025_N13P.jpg) | 2025-08：顏色均勻的橙紅磚，橫縫深而幼、有陰影，間中有破損；簷口下和牆身右側有淺色風化 | 磚偏粉紫，磚縫淺而平；深色磚隨機散佈成花點，遠看像馬賽克。大片深淺起伏 5.6，照片 1.6；東面細紋理 0.9，照片 5.7 | 一般 | 磚與磚的色差減到約三分之一；磚縫改深並用法線做凹陷；色相向橙紅移少許；風化和水痕放在簷口下和牆角 | 1 | 建模者稱已處理 |
| 花崗石牆腳 | 石材磚瓦 | [2025-08-09](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_Des_Voeux_Road_Central_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_Western_Market_August_2025_N13P.jpg) | 2025-08：石面粗，灰白夾橙褐鏽漬，近磚牆底和窗邊最明顯（c029.jpg 北面同樣有） | 鏽漬有了，但石面變成粗大的黑白麻點，像水磨石，走近和對街都看得到；石塊之間的分縫反而不明顯。照片是細粒的米灰石，逐塊分明 | 一般 | 麻點對比減到約三分之一、顆粒縮小；分縫加深，保留少許逐塊色差和現有鏽漬 | 1→3 | 複核者確認已修正 |
| 敞廊、門廊頂和窗心石的表面 | 走近看 | [2010-07-03](https://commons.wikimedia.org/wiki/File:HK_Sheung_Wan_Connaught_Road_West_Western_Market_windows.JPG) | 2010（舊照，形狀和材質未變）：石柱和拱是平滑的髹漆灰泥，柱身渾圓，名牌有剝漆 | 近看是粗麻點加黃褐斑，像刨花板；柱顯得瘦 | 一般 | 改用平滑灰泥材質，只留細裂和剝漆；敞廊柱略加粗 | 1→2 | 複核者確認已修正 |
| 拱窗頂和門扇邊的縫隙 | 走近看 | [2022-09-24](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_%E7%B4%85%E7%A3%9A%E5%B1%8B_red_brick_building_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_Central_morning_September_2022_Px3_04.jpg) | 窗框緊貼拱底，沒有縫 | 拱窗頂的漏光已封好；但南門彩色玻璃和木格條之間仍有光亮縫隙，門板上仍有零碎白線 | 輕微 | 玻璃片放大到壓入格條；刪去或壓暗門板的白線 | 1 | 未處理 |
| 角樓向內一面的女兒牆 | 標誌構件 | [2017-11-22](https://commons.wikimedia.org/wiki/File:%E8%A5%BF%E6%B8%AF%E5%9F%8E_(2017)_-_646.jpg) | 2017（舊照；08.jpg 2023 同樣看到）：由石柱向內捲一個渦形，再升成一道平順圓弧，整條有白色壓頂 | 圓弧中間多了一塊高出的方磚板，沒有壓頂，像插了一塊牌 | 一般 | 向內兩面改用和正面相近的渦形圓弧並加連續壓頂；中間的方墩只留在外側兩面 | 1→2 | 複核者確認已修正 |
| 大堂屋頂的山牆 | 標誌構件 | [2017-11-22](https://commons.wikimedia.org/wiki/File:%E8%A5%BF%E6%B8%AF%E5%9F%8E_(2017)_-_646.jpg) | 2017（舊照）：山牆頂有白色壓頂，三聯窗有拱心石、小柱和白色橫楣；角樓內牆有兩盞舊式壁燈 | 淺色壓頂、三聯窗的橫楣和小柱已做；但山牆上有一條斜的橙色線穿出牆面，窗飾偏黃，壁燈是簡單方筒 | 輕微 | 把瓦面或木條退到牆後；窗飾改近白；壁燈換舊式燈籠形 | 1 | 未處理 |
| 「WESTERN MARKET」石刻字 | 標誌構件 | [2025-08-27](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E5%B9%B2%E8%AB%BE%E9%81%93%E8%A5%BF_Connaught_Road_Central_tram_tour_view_Western_Market_red_brick_building_August_2025_N13P_01.jpg) | 2025-08：幼細的羅馬大寫，字距寬，刻得淺；下面線腳發黑長草 | 字形、字距和刻淺都對了；名牌下是兩條筆直黑線，像用尺畫上去 | 輕微 | 改成斷續、深淺不一的黑霉和垂痕 | 1 | 建模者稱已處理 |
| 通風樓的圓形百葉和鐵門 | 金屬 | [2023-05-13](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_On_Tai_Street_%E7%B4%85%E7%A3%9A%E5%B1%8B_red_brick_building_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_May_2023_Px3_01.jpg) | 2023-05：前面大圓筒有奶油色邊，側面圓筒的邊是紅色；百葉密，直條幼而黑；不鏽鋼雙門有反光和告示；筒身有橫向接縫和修補色帶 | 兩個圓筒都有粗奶油色邊；百葉疏，三條粗米色直條；鐵門是一塊平灰；筒身沒有接縫 | 一般 | 側面圓筒改紅邊；百葉加密，直條改幼黑；鐵門用拉絲不鏽鋼材質加門縫、把手和告示佔位；筒身加橫縫和下截較鮮的紅色帶 | 1→2 | 複核者確認已修正 |
| 四周行人路 | 周邊 | [2025-08-27](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E5%B9%B2%E8%AB%BE%E9%81%93%E8%A5%BF_Connaught_Road_Central_tram_tour_view_Western_Market_red_brick_building_August_2025_N13P_01.jpg) | 2025-08：紅磚鋪地，用米色和灰色磚砌出方框；南面（c008.jpg 2025-10）同樣是紅磚，08.jpg 夾有黃磚 | 紅磚已鋪好，南面混黃磚；但北面的米色和藍灰色是闊帶橫過路面，照片是幼的米色長方框、灰色走道和方井蓋 | 輕微 | 照 c029.jpg 改成幼框，灰帶改中性灰，加井蓋 | 1 | 建模者稱已處理 |
| 東面雨水管 | 街上看 | [2022-09-24](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_%E7%B4%85%E7%A3%9A%E5%B1%8B_red_brick_building_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_Central_morning_September_2022_Px3_04.jpg) | 2022-09：黑色雨水管由簷口直落地面，經過線腳沒有斷 | 上下兩截在線腳處斷開，上截下端停在半空，下截每條另加方斗 | 一般 | 上下兩截接通，繞過線腳；方斗只留照片裏右端那一個 | 1→2 | 複核者確認已修正 |
| 一樓 26 個布檔招牌 | 街上看 | [2020-11-20](https://commons.wikimedia.org/wiki/File:Clothes_Street_in_Western_Market.jpg) | 2020-11：招牌是商號，例如「祐昌疋頭公司」「YAU CHEONG PIECE GOODS」「利來」，連 109、110 等檔號 | 自編編號已刪，「祐昌疋頭公司」「YAU CHEONG PIECE GOODS」對；「永發疋頭 WING FAT PIECE GOODS」在照片裏首字被布遮住、英文模糊，不能確認；照片讀得到的「LEE LOY PIECE GOODS CO」和「大發行疋頭」仍留空 | 輕微 | 補上讀得到的兩塊；「永發」一塊留空或找更清的照片 | 1 | 未處理 |
| 「大舞臺」紅招牌和旁邊的店 | 街上看 | [2022-09-24](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_%E7%B4%85%E7%A3%9A%E5%B1%8B_red_brick_building_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_Central_morning_September_2022_Px3_02.jpg) | 2022-09：「大舞臺」是毛筆字，下面有黑底「THE GRAND STAGE」；左邊拱門黑底寫「Lifestyle Gallery」；牆角有「Morrison Street 摩利臣街」路牌 | 「大舞臺」是印刷體，沒有英文；左邊招牌空白；沒有路牌 | 一般 | 換毛筆風格的字並補英文；加摩利臣街路牌；左邊店名 2025 年未核實，可留空但改深色玻璃和陳設 | 1→2 | 複核者確認已修正 |
| 南面右邊兩個店門 | 街上看 | [2025-10-18](https://commons.wikimedia.org/wiki/File:HK_SW_Sheung_Wan_Morrison_Street_Western_Market_n_Hongway_Garden_October_2025_R13P.jpg) | 2025-10：左門是深色門連小雨棚，右門是深紅褐圍板或門扇，沒有亮着的店 | 兩個門都改成深褐門扇，白色櫥窗已去掉；左門沒有照片裏的小雨棚 | 輕微 | 左門加一個小平雨棚 | 1→5 | 複核者確認已修正 |
| 電車車身的字和模型上的分類字 | 街上看 | [2022-09-24](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_%E7%B4%85%E7%A3%9A%E5%B1%8B_red_brick_building_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_Central_morning_September_2022_Px3_03.jpg) | 2022-09：路過的電車是整車廣告，讀不到「HONG KONG TRAMWAYS」；各照片也沒有「ART 藝」「FOOD 食」「CLOTH 布」「SHOP 鋪」 | 綠色電車寫「HONG KONG TRAMWAYS」；另有四組分類字 | 輕微 | 找到有日期的照片才保留，否則刪去 | 1→2 | 複核者確認已修正 |
| 南門招牌和門牌 | 入口與地面層 | [2023-01-02](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_Central_January_2023_Px3_02.jpg) | 2023-01：燈箱有會所和周年標誌位置，英文下有「Western Market」；兩門之間有「WESTERN MARKET 西港城」和「323 德輔道中」牌，黃銅牌上有紅色圖案；拱窗貼着宴會海報，門前沒有盆栽 | 兩塊牌、「Western Market」小字已補，盆栽已除；牌上中英文擠成一行，照片是分兩行；黃銅牌仍空白 | 輕微 | 牌面改兩行；黃銅牌加淡紅樓形圖案 | 1 | 未處理 |
| 東面和北門的棕竹 | 綠植 | [2022-09-24](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_%E7%B4%85%E7%A3%9A%E5%B1%8B_red_brick_building_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_Central_morning_September_2022_Px3_04.jpg) | 2022-09：密而高的一叢，由盆面到頂都有葉，葉片窄長下垂 | 由盆面到頂都有葉，不再是傘形；但一層層尖葉疊成聖誕樹形，葉片仍是寬大的三角片。照片是直身圓頂，掌狀葉窄長、向外散開下垂 | 一般 | 整叢改成上下差不多闊的圓柱形；用掌狀窄葉的透明貼圖，方向和長短隨機，不要分層 | 1→3 | 複核者確認已修正 |
| 二樓大舞臺宴會廳 | 室內 | [2023-01-02](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_Central_January_2023_Px3_02.jpg) | 2023-01 門口海報：暗場，深色地板，灰色鋼架和淺灰屋面；階梯形燈泡台框；深紅檯布 | 整體變暗，鋼架淺灰，台框兩肩方中間拱，檯布有深紅，和海報接近；屋面仍是棕木，海報看似淺灰；燈泡細而白，海報是大粒金黃；椅套全紅，海報有淺紫 | 輕微 | 燈泡加大改金黃，椅套混淺紫；屋面顏色待有日期的廳內照片再定 | 1 | 未處理 |
| 北面菱形磚飾和簷篷 | 標誌構件 | [2025-08-27](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E5%B9%B2%E8%AB%BE%E9%81%93%E8%A5%BF_Connaught_Road_Central_tram_tour_view_Western_Market_red_brick_building_August_2025_N13P_01.jpg) | 2025-08：北面兩層窗之間看不到菱形；頂層簷篷是淺奶油色，底下有彎托架 | 北面每個窗間都有三個淺色菱形；簷篷是灰藍薄鐵片 | 輕微 | 北面菱形改成和牆同色或刪去（南面保留）；簷篷改奶油色並加彎托架 | 1→2 | 複核者確認已修正 |
| 二樓宴會廳走道 | 室內 | [2023-01-02](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_Central_January_2023_Px3_02.jpg) | 2023-01 海報：台前是空的舞池，沒有柱狀物 | 台前紅地毯和旁邊豎着兩支黑色短柱，附近還有零碎白塊 | 輕微 | 查明是哪個部件跑了位，移走 | 2 | 建模者稱已處理 |
| 窗楣和簷口的底色 | 石材磚瓦 | [2025-08-09](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_Des_Voeux_Road_Central_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_Western_Market_August_2025_N13P.jpg) | 2025-08 南面：窗楣是淺奶油色，量色 #ccbfa9，飽和度 13 | 改成近灰白，#b9b6ad，飽和度 5；大片深淺起伏 13.7，照片 2.8 | 輕微 | 加回少許奶油黃，飽和度到約 10 至 13，並減淡大片深淺 | 3 | 建模者稱已處理 |
| 東面店門開口兩側的磚石邊 | 走近看 | [2022-09-24](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_%E7%B4%85%E7%A3%9A%E5%B1%8B_red_brick_building_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_Central_morning_September_2022_Px3_04.jpg) | 開口邊的磚和石條平整，顏色分明 | 近看開口外緣有一小片紅白雜點，像兩個面疊在一起 | 輕微 | 兩個重疊的面拉開少許或刪去其中一個 | 3 | 建模者稱已處理 |
| 北面正門兩旁 | 街上看 | [2025-08-27](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E5%B9%B2%E8%AB%BE%E9%81%93%E8%A5%BF_Connaught_Road_Central_tram_tour_view_Western_Market_red_brick_building_August_2025_N13P_01.jpg) | 2025-08-27 門口兩旁沒有盆栽，只有燈柱 | 梯級兩邊各有一盆高棕竹，連紅色圓盆 | 一般 | 移走北門兩盆棕竹；東面店前的盆栽在 c046 看得到，保留 | 4→5 | 複核者確認已修正 |
| 北面行人路 | 街上看 | [2025-08-27](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E5%B9%B2%E8%AB%BE%E9%81%93%E8%A5%BF_Connaught_Road_Central_tram_tour_view_Western_Market_red_brick_building_August_2025_N13P_01.jpg) | 紅磚分成一格格，每格一圈細黃邊；牆腳和格與格之間是灰色石板，路邊石深灰 | 整片紅磚，斜過幾道黃色和藍灰色的鋸齒寬帶；沒有灰石板，路邊石米白色 | 一般 | 北面改成黃邊方格，牆腳和正門左邊加灰石板帶，刪去黃藍斜帶，路邊石調成深灰；只改貼圖 | 4→5 | 複核者確認已修正 |
| 南面右墩的舊磚 | 走近看 | [2025-08-09](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_Des_Voeux_Road_Central_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_Western_Market_August_2025_N13P.jpg) | 舊磚仍是暗紅帶紫，只是較深，有零星剝落 | 中上段一大片藍灰色磚，和旁邊的紅磚分得很開 | 輕微 | 這片的色相拉回暗紅紫，減少灰藍，邊緣漸變 | 4 | 建模者稱已處理 |
| 花崗石牆腳 | 走近看 | [2025-08-27](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E5%B9%B2%E8%AB%BE%E9%81%93%E8%A5%BF_Connaught_Road_Central_tram_tour_view_Western_Market_red_brick_building_August_2025_N13P_01.jpg) | 石面有大片深淺和水漬，看不到成團的麻點 | 石塊角上有一小團一小團黑白麻點，樣子相同，在幾塊石上重複（行人視角 285°、240° 也見到） | 輕微 | 刪去麻點，或改成大小不一的淺崩口，不要重複 | 4 | 建模者稱已處理 |
| 南面通風樓四周的行人路 | 街上看 | [2023-05-13](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_On_Tai_Street_%E7%B4%85%E7%A3%9A%E5%B1%8B_red_brick_building_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_May_2023_Px3_01.jpg) | 2023-05：紅磚地上，黃磚夾着紅磚圍住通風樓腳，向外漸少；路邊石是灰色，路邊有黃線 | 這一輪整片淨紅，看不到黃磚，磚紋糊成一片；路邊石是米棕色，路邊沒有黃線。上一輪還有黃磚，但排成斜帶，也不對 | 一般 | 只改貼圖：通風樓腳外圍加一圈黃紅混鋪的磚，向外漸疏，不要做回斜帶；貼圖加清磚縫；路邊石改灰；補南面路邊黃線 | 5→6 | 複核者確認已修正 |
| 紅磚鋪地 | 走近看 | [2022-09-24](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_%E7%B4%85%E7%A3%9A%E5%B1%8B_red_brick_building_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_Central_morning_September_2022_Px3_04.jpg) | 逐塊磚深淺不同，有磚縫和污漬 | 顏色偏鮮，表面乾淨，磚縫幾乎看不到；南面近看更糊 | 輕微 | 降低飽和度，加深色磚縫、污漬和修補色差 | 5 | 建模者稱已處理 |
| 東北角過路處 | 街上看 | [2022-09-24](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_%E7%B4%85%E7%A3%9A%E5%B1%8B_red_brick_building_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_Central_morning_September_2022_Px3_02.jpg) | 2022-09：大舞臺門前和轉角各有一支行人過路燈 | 大舞臺門前和轉角的燈柱、燈箱都有了，位置大致對；但綠燈是一個淨色圓點，沒有行人圖案，紅燈也一直是暗紅色圓點 | 輕微 | 綠燈改成黑底上的綠色行人圖案，未亮的紅燈改成深灰；只改貼圖 | 5 | 未處理 |
| 路邊石 | 街上看 | [2022-09-24](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_%E7%B4%85%E7%A3%9A%E5%B1%8B_red_brick_building_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_Central_morning_September_2022_Px3_02.jpg) | 路邊石矮，邊緣磨舊，和路面差不多平 | 路邊石較高，一節節深淺分明，稜角很新 | 輕微 | 減低露出的高度，收窄每節的色差，加污漬 | 5→6 | 複核者確認已修正 |
| 通風樓旁的垃圾桶 | 街上看 | [2023-05-13](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_On_Tai_Street_%E7%B4%85%E7%A3%9A%E5%B1%8B_red_brick_building_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_May_2023_Px3_01.jpg) | 橙紅桶身，灰色圓拱頂蓋，桶身有黃色圓標 | 橙紅方箱，黑色平頂，正面一個黑色長方口，沒有圓標 | 輕微 | 頂蓋改成灰色圓拱形，桶身加淨黃色圓點，不畫標誌 | 6 | 未處理 |

### 招牌和文字

| 模型上的文字 | 結論 | 依據 |
|---|---|---|
| Lifestyle Gallery | 照片讀得到 | [2022-09-24](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_%E7%B4%85%E7%A3%9A%E5%B1%8B_red_brick_building_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_Central_morning_September_2022_Px3_02.jpg) |
| Journal de Chic | 照片讀得到 | [2022-09-24](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_%E7%B4%85%E7%A3%9A%E5%B1%8B_red_brick_building_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_Central_morning_September_2022_Px3_04.jpg) |
| 大舞臺 | 照片讀得到 | [2022-09-24](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_%E7%B4%85%E7%A3%9A%E5%B1%8B_red_brick_building_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_Central_morning_September_2022_Px3_02.jpg) |
| THE GRAND STAGE | 照片讀得到 | [2022-09-24](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_%E7%B4%85%E7%A3%9A%E5%B1%8B_red_brick_building_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_Central_morning_September_2022_Px3_02.jpg) |
| Morrison Street | 照片讀得到 | [2022-09-24](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_%E7%B4%85%E7%A3%9A%E5%B1%8B_red_brick_building_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_Central_morning_September_2022_Px3_02.jpg) |
| 摩利臣街 | 照片讀得到 | [2022-09-24](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_%E7%B4%85%E7%A3%9A%E5%B1%8B_red_brick_building_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_Central_morning_September_2022_Px3_02.jpg) |
| WESTERN MARKET | 照片讀得到 | [2025-08-27](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E5%B9%B2%E8%AB%BE%E9%81%93%E8%A5%BF_Connaught_Road_Central_tram_tour_view_Western_Market_red_brick_building_August_2025_N13P_01.jpg) |
| 西港城・大舞臺 | 照片讀得到 | [2023-01-02](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_Central_January_2023_Px3_02.jpg) |
| The Grand Stage | 照片讀得到 | [2023-01-02](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_Central_January_2023_Px3_02.jpg) |
| Western Market | 照片讀得到 | [2023-01-02](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_Central_January_2023_Px3_02.jpg) |
| WESTERN MARKET 西港城 | 照片讀得到 | [2023-01-02](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_Central_January_2023_Px3_02.jpg) |
| 323 德輔道中 DES VOEUX ROAD C. | 照片讀得到 | [2023-01-02](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_Central_January_2023_Px3_02.jpg) |
| HONEYMOON DESSERT | 照片讀得到 | [2022-09-24](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_%E7%B4%85%E7%A3%9A%E5%B1%8B_red_brick_building_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_Central_morning_September_2022_Px3_04.jpg) |
| 滿記甜品 | 照片讀得到 | [2022-09-24](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_%E7%B4%85%E7%A3%9A%E5%B1%8B_red_brick_building_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_Central_morning_September_2022_Px3_04.jpg) |
| 西貢滿記出品 | 照片讀得到 | [2022-09-24](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_%E7%B4%85%E7%A3%9A%E5%B1%8B_red_brick_building_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_Central_morning_September_2022_Px3_04.jpg) |
| 西港城 | 照片讀得到 | [2023-01-02](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_Central_January_2023_Px3_02.jpg) |
| 祐昌疋頭公司 | 照片讀得到 | [2020-11-20](https://commons.wikimedia.org/wiki/File:Clothes_Street_in_Western_Market.jpg) |
| YAU CHEONG PIECE GOODS | 照片讀得到 | [2020-11-20](https://commons.wikimedia.org/wiki/File:Clothes_Street_in_Western_Market.jpg) |

### 量色

| 材料 | 照片 | 照片顏色 | 模型顏色 | 差別 | 說明 |
|---|---|---|---|---|---|
| 磚牆（北面） | [2025-08-27](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E5%B9%B2%E8%AB%BE%E9%81%93%E8%A5%BF_Connaught_Road_Central_tram_tour_view_Western_Market_red_brick_building_August_2025_N13P_01.jpg) | #885765 | #664444 | 太灰：飽和度 16，照片 23；色相偏橙紅，照片偏紅；太暗：亮度 32，照片 43（先確認兩邊同是受光面或同是陰影） | 照片整張偏藍紫（陰影、手機白平衡），同一天的 c014 南面是中性 |
| 紅磚鋪地（北面） | [2025-08-27](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E5%B9%B2%E8%AB%BE%E9%81%93%E8%A5%BF_Connaught_Road_Central_tram_tour_view_Western_Market_red_brick_building_August_2025_N13P_01.jpg) | #8d7879 | #886a5e | 太鮮豔：飽和度 15，照片 9；色相偏橙紅，照片偏紅 | — |
| 灰色石板（北面） | [2025-08-27](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E5%B9%B2%E8%AB%BE%E9%81%93%E8%A5%BF_Connaught_Road_Central_tram_tour_view_Western_Market_red_brick_building_August_2025_N13P_01.jpg) | #8b908d | #8f8b88 | 太乾淨：大片深淺起伏 5.8，照片 13.9，缺污漬、水痕或修補的色差 | — |
| 路緣石（北面） | [2025-08-27](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E5%B9%B2%E8%AB%BE%E9%81%93%E8%A5%BF_Connaught_Road_Central_tram_tour_view_Western_Market_red_brick_building_August_2025_N13P_01.jpg) | #5d5a4e | #584f3f | 接近 | — |
| 磚牆 | [2025-08-09](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_Des_Voeux_Road_Central_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_Western_Market_August_2025_N13P.jpg) | #92655d | #7e524f | 太花：大片深淺起伏 5.5，照片 1.6 | 框的左邊在模型上落到壁柱側面的影裏，見左墩淨面 |
| 花崗石牆腳 | [2025-08-09](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_Des_Voeux_Road_Central_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_Western_Market_August_2025_N13P.jpg) | #c2ac9a | #b09e89 | 接近 | — |
| 磚牆（左墩淨面） | [2025-08-09](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_Des_Voeux_Road_Central_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_Western_Market_August_2025_N13P.jpg) | #9c716a | #90615e | 接近 | — |
| 灰色石板（東面） | [2022-09-24](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_%E7%B4%85%E7%A3%9A%E5%B1%8B_red_brick_building_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_Central_morning_September_2022_Px3_04.jpg) | #bac2c2 | #9b9b98 | 太暗：亮度 64，照片 78（先確認兩邊同是受光面或同是陰影）；太花：大片深淺起伏 5.3，照片 1.6 | — |
| 磚牆（東面樓上） | [2022-09-24](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_%E7%B4%85%E7%A3%9A%E5%B1%8B_red_brick_building_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_Central_morning_September_2022_Px3_04.jpg) | #8f7177 | #704a49 | 太暗：亮度 36，照片 51（先確認兩邊同是受光面或同是陰影） | 照片右上受天空眩光沖淡，整張偏淺；色相以四張照片合計差最小的一個值為準 |
| 磚牆（東面陰天） | [2022-09-24](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_%E7%B4%85%E7%A3%9A%E5%B1%8B_red_brick_building_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_Central_morning_September_2022_Px3_02.jpg) | #512b29 | #744f4d | 太亮：亮度 38，照片 22（先確認兩邊同是受光面或同是陰影） | 照片正對天空逆光，整面牆在陰影裏曝光不足；模型同一面受天空光 |
| 花崗石（東面） | [2022-09-24](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_%E7%B4%85%E7%A3%9A%E5%B1%8B_red_brick_building_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_Central_morning_September_2022_Px3_02.jpg) | #b4a898 | #a0907c | 接近 | — |
| 車路混凝土 | [2022-09-24](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_%E7%B4%85%E7%A3%9A%E5%B1%8B_red_brick_building_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_Central_morning_September_2022_Px3_02.jpg) | #92908e | #908f8a | 太花：大片深淺起伏 5.2，照片 1.4 | — |
| 軌道混凝土 | [2022-09-24](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_%E7%B4%85%E7%A3%9A%E5%B1%8B_red_brick_building_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_Central_morning_September_2022_Px3_02.jpg) | #8c8e8a | #949590 | 太平滑：細紋理 2.8，照片 9.0 | — |
| 紅磚鋪地（東面） | [2022-09-24](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_%E7%B4%85%E7%A3%9A%E5%B1%8B_red_brick_building_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_Central_morning_September_2022_Px3_02.jpg) | #7b6258 | #5b453d | 太暗：亮度 31，照片 44（先確認兩邊同是受光面或同是陰影） | — |
| 通風樓批盪 | [2023-05-13](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_On_Tai_Street_%E7%B4%85%E7%A3%9A%E5%B1%8B_red_brick_building_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_May_2023_Px3_03.jpg) | #7d4f50 | #7d5153 | 接近 | — |
| 磚牆（南面） | [2023-05-13](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_On_Tai_Street_%E7%B4%85%E7%A3%9A%E5%B1%8B_red_brick_building_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_May_2023_Px3_03.jpg) | #815653 | #855856 | 接近 | — |
| 磚牆（日照） | [2025-10-18](https://commons.wikimedia.org/wiki/File:HK_SW_Sheung_Wan_Morrison_Street_Western_Market_n_Hongway_Garden_October_2025_R13P.jpg) | #b07666 | #70474a | 大：太灰：飽和度 19，照片 27；色相偏紅，照片偏橙紅；太暗：亮度 35，照片 55（先確認兩邊同是受光面或同是陰影）；太乾淨：大片深淺起伏 1.5，照片 7.0，缺污漬、水痕或修補的色差；太平滑：細紋理 0.9，照片 5.7 | 照片是清晨七時五十八分的直射暖光，模型此面在陰影裏 |
| 黃磚（通風樓腳） | [2023-05-13](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_On_Tai_Street_%E7%B4%85%E7%A3%9A%E5%B1%8B_red_brick_building_%E8%A5%BF%E6%B8%AF%E5%9F%8E_Western_Market_May_2023_Px3_01.jpg) | #d3bea2 | #ceb998 | 接近 | — |

## 空間抽查

| 判據 | 起點 x,y,z | 方向 x,y,z | 最短米 | 最長米 |
|---|---|---|---|---|
| 北面石拱正中，入口退入後才碰到門面 | 0,2,-60 | 0,0,1 | 37.2 | 37.8 |
| 南面前地正中是港鐵通風樓的鋼門，不是空地 | 0,2,60 | 0,0,-1 | 26.4 | 26.9 |
| 南面檐口下的正立面 | 0,12,60 | 0,0,-1 | 35.1 | 35.7 |
| 通風樓向南的圓百葉 | 1.7,6.2,60 | 0,0,-1 | 25.0 | 25.5 |
| 由北面打開的門望入，碰到一樓扶手電梯腳，不是假板 | 1.5,1.6,-30 | 0,0,1 | 22.4 | 23.0 |
| 地面中庭向上望，一直到二樓底的天花 | 3.6,1.6,0 | 0,1,0 | 5.7 | 6.4 |

2026-12 改了第二行：機房正面按已解機位的照片後移 1.3 米。第二輪改了第五行：中庭加了扶手電梯，原來望穿大堂的視線（44.3–45.3 米）現在在門內十五米左右碰到它。

## 現況

- 建於 2026-12 的一輪：外牆、門窗、入口、柱廊、角塔、通風樓、盆栽和護柱重做；室內的布局保留，欄杆與燈珠減面，地面和天花避開新的入口。
- 獨立複核做了兩輪（都是 3 分），第二輪已沒有嚴重差異。第三輪只改花崗石顆粒、東面櫥窗、棕竹和宴會廳台前露出樓面的扶手電梯欄杆，等複核者確認；其餘輕微差異未改。
- 檔案：`western-market.js`（三種細節共用的外殼）、`western-market-vent.js`（通風樓）；`close/` 內是街道、室內和貼圖，遠景不載入。
- 第三輪之後的改動，未經複核。表面：磚縫和石縫用 `clad.tile` 的 `relief` 凹入，磚改英式砌法；`close/western-market-details.js` 在 `weather` 之上另加這座樓獨有的舊痕，都照有日期的照片放：磚漆流到花崗石頂一皮的橙紅漬（2025-08 南、北面）、簷口和線腳唇邊的黑霉和長短不一的垂痕、簷口剝漆露灰、拱腳的灰褐污漬、西南角樓右墩褪成暗紫紅和南面頂層的褪色。凹處的暗由 `occlusion` 按形狀算，拱底和窗側的磚用回牆面的顏色，不再用深色漆。
- 形狀：角塔窗拱是和牆齊平的豎磚圈，三樓五圈、二樓四圈（數自 2025-08 南面照片），由牆面到百葉只退一級，磚縫由 `turnWesternMarketArch` 順弧長鋪；簷口、名牌下的線腳、側面線腳、窗台帶和側簷口共用 `cutWesternMarketCornice` 的一條斷面：平帶、微凹、滴水、寬弧，凸出多少是照片推斷，不是量度；遠景只用兩個方塊。花崗石拱的縫填灰色砂漿。
- 街面：車路是混凝土板，西南面是柏油，由 `HK_PROPS.roadside` 的 `concrete` 和 `asphalt` 鋪；路軌中線取自 OpenStreetMap，和 c008、c044、c046 三張照片的路軌相差半米內。路邊石、雙黃線、停車線、行人過路處、黃格、井蓋和紅磚格子，都是由照片已解出的機位射線落地量得，誤差約半米；路邊石因此外移（北面離牆 4.2 米，東面離近軌約 1 米），之前按地形圖放得太近牆。路面標線只在單體版，地圖上由街區的路面負責。
- 北門兩盆棕竹按 2025-08 的照片移走（較早的 c038 仍有兩盆）；東面的保留。
- 櫥窗：摩利臣街北端是 2022-09 的「Lifestyle Gallery」，白紗裙、舊窗扇、半身像、花邊布箱照 c044 放，物件是原創簡化件；深色玻璃和店面玻璃用 `cladding.glass` 映出對面。南端兩門照 2025-10 改回深紅木門，沒有店名。
- 角塔地下的三重石拱由 `mouldWesternMarketArch` 掃出：每圈下邊斜削，最外一圈向外凸、頂面斜回牆身（c014、c044）；凸出多少是照片推斷。
- 第五輪之後（未經複核）：08.jpg 的機位用 17 點解出（誤差約 18 像素，照片有鏡頭變形），南面路邊石、黃磚圈、黃線、垃圾桶和燈柱據此和 09.jpg、c008 取中，約半米內。牆磚由 `#97685e` 改 `#916665`：四張照片各以同圖花崗石校正曝光，取合計色差接近最小而 c014 不偏紫的值；不校正的話照片多數比模型亮。
- 鐵件：水管、管箍、護柱是深灰漆，`ageWesternMarket` 按視線在管身加一條柔和反光、少量淺色擦痕和管箍的鏽；高架電線改回約 1.2 厘米粗。Journal de Chic 的扇窗後面是按視線算出的天花燈條；南北門彩色玻璃由街上看壓暗，由室內看不變。
- 與照片不似的地方：簷口底和拱底比照片暗（照片有地面反光）；二樓以下東面紅白放射石拱裏的磚仍是平排，照片是順着放射方向砌；正門大石拱每圈之間仍是直角；過路處旁的交通燈、街道變壓箱和四周樓宇沒有做；門窗彩色玻璃比 2022 年照片鮮；二樓木屋面仍偏暖；店舖貨品是原創貼圖。
- 顏色在三種光下量過（2025-08 南面、2023-05 南面陰天、2022-09 東面）。北面照片偏藍紫，沒有照抄。
- 估計或未核實：西面全部；角塔後牆；通風樓西北圓筒、頂面和北面；屋頂平台機組；中庭長度、扶手電梯位置和通往角樓的門洞；二樓樓面與中庭之間的開口；2025 年八月東面店舖的陳設（照片是 2022 年）；「Lifestyle Gallery」2025 年是否仍在（照片是 2022 年）；南門宴會海報；行人天橋只做一段，橋面高度由照片機位推得，與街區記錄的 5.6 米不同，只見於單體。
- 2025 年八月的照片已見店舖結業，模型保留 2022 年的店名。
- 南面入口的宣傳海報沒有做。布檔招牌只寫照片讀得清的兩個，其餘留空（「永發疋頭」首字被布遮住，已刪；「LEE LOY PIECE GOODS CO」和「大發行疋頭」未補）；電車不寫字。
- 草模比對（`match --rough`）的命令在細節之後才跑，之前是用同一組機位逐次疊看。航拍伺服器沒有回應，平面只和地政總署輪廓核對。
- 沒有做的檢查：真機；第五輪之後的改動未經獨立複核。

## 學到甚麼

- 引用一張照片之前先按拍攝日期把同一地點的照片排一次。這裡的拱門和鐘樓在 2014 年仍在，2020 年已拆，只看一張會把兩個年代混在一起。
- 維基共享資源的子分類比 `npm run references` 自動選的照片有用得多：`Category:MTR ventilation shaft at Western Market` 和 `Category:Exterior of Western Market` 各有幾十張，標題裏的街名可以用來判斷拍的是哪一面。
- 底圖會把地標範圍以外的 OSM 輪廓拉成灰色體塊。前地上的構築物如果只在近景模型裏建，灰色體塊會把它蓋住；要在 `"map"` 模型裏也放一個簡化的、可點選的版本，底圖才會讓位。
- `npm run context` 的 `neighbours` 已經把這類小構築物的輪廓換算成模型座標，可以直接用來定位。
- 店名、百葉和顏色都可由已解機位的照片讀出；先用牆角解機位，再量高度和擬合圓筒，比逐次目測快，也可以互相核對。
