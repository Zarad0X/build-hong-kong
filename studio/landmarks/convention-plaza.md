# convention-plaza · 工作筆記

流程見 [AGENTS.md](../../AGENTS.md)。未核實的寫「未核實」，不要填造數字。

## 範圍

會展廣場，港灣道 1 號，即香港會議展覽中心舊翼和它上面的四座樓：君悅酒店、萬麗海景酒店、會展廣場辦公大樓、會景閣（官方記錄寫 The Dynasty Club）。重現 2021 至 2026 年的樣子。包括基座、兩個大門廊、平台花園、自己的車道，以及與新翼之間的中庭連接段；新翼是另一個地標（hkcec），街道和天橋由灣仔區做。

體量、外牆、室內、入口、平台花園、夜景都已做；兩輪獨立複核後已收尾。

## 證據

| 資料 | 連結 | 它能確立甚麼 | 可靠程度、年代 |
|---|---|---|---|
| 官方三維模型（11-SW-9D） | [Open3Dhk](https://3d.map.gov.hk/)，`npm run ruler -- convention-plaza --datum 3.9 --faces` | 輪廓、各層高度、石帶、平台佈局 | 高；約 0.1 至 0.5 米 |
| 建築物記錄 | [地政總署建築物記錄](https://www.arcgis.com/home/item.html?id=2163df5803044dc3a8f6b6054092fc71) | 各座輪廓、頂高 | 高 |
| 東南面全景 | [2026-09-11](https://commons.wikimedia.org/wiki/File:Convention_Plaza_11-09-2026%281%29.jpg) | 辦公樓、萬麗、基座東面和主色 | 高 |
| 西南面 | [2023-03-05](https://commons.wikimedia.org/wiki/File:HK_WCN_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_Harbour_Road_bus_stop_n_hotel_facade_March_2023_Px3_02.jpg) | 會景閣、君悅、西縫、基座西南 | 高 |
| 基座南牆近景 | [2021-08-06](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_North_Harbour_Road_Central_Plaza_flagpoles_HKCEC_Convention_Tower_%E8%8F%B2%E6%9E%97%E6%98%8E%E9%81%93_Fleming_Road_North_August_2021_SS2.jpg) | 石框、石帶、百葉、倒階 | 高 |
| 西北面 | [2019-01-30](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_%E7%81%A3%E4%BB%94%E5%8C%97_HKCEC_%E9%A6%99%E6%B8%AF%E6%9C%83%E5%B1%95_Convention_Road_Expo_Drive_January_2019_SSG_01.jpg) | 北面大玻璃牆、君悅、連接段西面 | 中，天色暗 |
| 西北遠景 | [2015-07-17](https://commons.wikimedia.org/wiki/File:Grand_Hyatt_Hong_Kong_%28clear_view%29.JPG)、[2015-07-17](https://commons.wikimedia.org/wiki/File:Convention_Plaza_Apartments_%28clear_view%29.JPG) | 塔頂、石帶粗細 | 高 |
| 西北、西南角仰望 | [2014-08-22](https://commons.wikimedia.org/wiki/File:Grand_Hyatt_Hong_Kong.JPG)、[2014-08-22](https://commons.wikimedia.org/wiki/File:Convention_Plaza_Apartments.JPG) | 柱廊、黑框、切角 | 中，較舊 |
| 港灣道入口 | [2005-11-27](https://commons.wikimedia.org/wiki/File:HKCEC,_Harbour_Road_Entrance.jpg)、[2021-07-16](https://commons.wikimedia.org/wiki/File:HK_WCD_WCN_%E7%81%A3%E4%BB%94_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_Harbour_Road_July_2021_S64_05.jpg)、[2021-07-16](https://commons.wikimedia.org/wiki/File:HK_WCD_WCN_%E7%81%A3%E4%BB%94_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_Harbour_Road_July_2021_S64_04.jpg)、[2021-07-16](https://commons.wikimedia.org/wiki/File:HK_WCD_WCN_%E7%81%A3%E4%BB%94_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_Harbour_Road_Hong_Kong_Convention_and_Exhibition_Centre_sculpture_July_2021_S64.jpg) | 弧形玻璃、石樑、柱、斜牆；2021 年與 2005 年格局相同 | 高 |
| 中庭連接段東面 | [2016-06-18](https://commons.wikimedia.org/wiki/File:HKCEC_New_Wing_in_Jun_2016.jpg)、[2021-03-23](https://commons.wikimedia.org/wiki/File:HK_WCN_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_%E6%9C%83%E8%AD%B0%E9%81%93_Convention_Avenue_Expo_Drive_construction_site_March_2021_SS2.jpg)、[2021-03-23](https://commons.wikimedia.org/wiki/File:HK_WCN_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_%E6%9C%83%E8%AD%B0%E9%81%93_Convention_Avenue_Expo_Drive_HKCEC_March_2021_SS2.jpg)、[2021-07-28](https://commons.wikimedia.org/wiki/File:HK_WCD_Wan_Chai_North_Waterfront_Promenade_Central_Plaza_HKCEC_Great_Eagle_Centre_Harbour_Centre_Convention_Avenue_July_2021_SS2_01.jpg) | 石牆轉橫百葉、兩層灰牆和窗帶、拱形桁架 | 高 |
| 萬麗酒店東北角 | [2021-07-28](https://commons.wikimedia.org/wiki/File:HK_WCD_Wan_Chai_North_Renaissance_Harbour_View_Hotel_n_red_flagpole_July_2021_SS2.jpg) | 大堂吧一整層高玻璃、石樑、銀色橫條門框、酒店名、三支旗杆 | 高 |
| 辦公樓東南角 | [2021-07-16](https://commons.wikimedia.org/wiki/File:HK_WCD_WCN_%E7%81%A3%E4%BB%94_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_Harbour_Road_July_2021_S64_01.jpg)、[2020-07-14](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_1_Harbour_Road_%E8%8F%B2%E6%9E%97%E6%98%8E%E9%81%93_Fleming_Road_%E6%9C%83%E5%B1%95%E5%BB%A3%E5%A0%B4%E8%BE%A6%E5%85%AC%E5%A4%A7%E6%A8%93_Convention_Plaza_Office_Tower_name_sign_July_2020_SS2.jpg) | 圓柱承托的切角、柱後的玻璃和石帶、柱上的樓名 | 高 |
| 港灣道入口的花槽、雕塑、牆字 | [2021-07-16](https://commons.wikimedia.org/wiki/File:HK_WCD_WCN_%E7%81%A3%E4%BB%94_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_Harbour_Road_Hong_Kong_Convention_and_Exhibition_Centre_sculpture_July_2021_S64.jpg)、[2021-07-16](https://commons.wikimedia.org/wiki/File:HK_WCD_WCN_%E7%81%A3%E4%BB%94_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_Harbour_Road_July_2021_S64_03.jpg)、[2021-07-16](https://commons.wikimedia.org/wiki/File:HK_WCD_WCN_%E7%81%A3%E4%BB%94_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_Harbour_Road_July_2021_S64_04.jpg)、[2021-07-16](https://commons.wikimedia.org/wiki/File:HK_WCD_WCN_%E7%81%A3%E4%BB%94_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_Harbour_Road_July_2021_S64_05.jpg) | 「港灣道入口 Harbour Road Entrance」、弧形石樑上的中英文名、矮牆上的英文名 | 高 |
| 天橋東門的指示牌 | [2020-07-10](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_Fleming_Road_footbridge_Convention_Plaza_entrance_MTR_sign_July_2020_SS2.jpg)、[2021-02-25](https://commons.wikimedia.org/wiki/File:HK_WCN_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_%E6%9C%83%E5%B1%95%E5%BB%A3%E5%A0%B4%E5%A4%A7%E6%A8%93_Convention_Plaza_sign_%E8%8F%B2%E6%9E%97%E6%98%8E%E9%81%93_Fleming_Road_February_2021_SS2_01.jpg)、[2026-09-11](https://commons.wikimedia.org/wiki/File:Convention_Plaza_11-09-2026%282%29.jpg) | 牌上文字，六年不變 | 高 |
| 君悅大堂 | [2024-04-06](https://commons.wikimedia.org/wiki/File:HK_WCN_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_%E5%90%9B%E6%82%85%E9%85%92%E5%BA%97_Grand_Hyatt_Hotel_main_lobby_April_2024_R12S_01.jpg)、[2024-05-26](https://commons.wikimedia.org/wiki/File:HK_WCN_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_%E5%90%9B%E6%82%85%E9%85%92%E5%BA%97_Grand_Hyatt_Hotel_main_lobby_May_2024_R12S_01.jpg) | 黑色雲石、圓毯、拱門、金色環 | 高，由室內看 |
| 南牆底 | [2016-05-16](https://commons.wikimedia.org/wiki/File:Harbour_Road_Roadblock_20160516.jpg) | 停車場口、花槽 | 中 |
| 酒店入口 | [2007-06-23](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_Grand_Hyatt_Hong_Kong_JJ.JPG)、[2008-05-18](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_Renaissance_Harbour_View_Hotel_Frontdoor_2.JPG) | 兩間酒店的門口 | 低，近二十年前 |
| 擴建工程 | [2008-10](https://commons.wikimedia.org/wiki/File:HKCEC_Expansion_Project_200810.jpg) | 連接段未封前的北面石框 | 中 |
| 百科 | https://zh.wikipedia.org/wiki/香港會議展覽中心 、https://zh.wikipedia.org/wiki/會展廣場辦公大樓 | 1988 年 11 月 25 日開幕；伍振民建築師事務所設計 | 中 |

還缺甚麼：君悅入口外面的近年照片；連接段底下和天台的近照；平台花園的近照；北面玻璃牆後面的照片；西面車道的高度。

## 特徵表

單位是米，x、z 是模型座標（+X 沿港灣道向東，+Z 向港灣道，−Z 向海）。

| 特徵 | 必須做到 | 出處 | 依據 | 做法 | 結果 |
|---|---|---|---|---|---|
| ★ 一座基座、四座削角塔 | 基座 211 × 98 米，頂 52 米；西南會景閣 164.7 米（西段只到 147.5 米）、西北君悅 132.4 米（東段 115.8 米）、東北萬麗 149.0 米（西段 121.3 米）、東南辦公樓 181.3 米；每座的角都切 45 度 | [地政總署建築物記錄](https://www.arcgis.com/home/item.html?id=2163df5803044dc3a8f6b6054092fc71)；`npm run ruler -- convention-plaza --datum 3.9 --faces`；[2026-09-11](https://commons.wikimedia.org/wiki/File:Convention_Plaza_11-09-2026%281%29.jpg) | 量度 | 輪廓逐點輸入，牆由共用的分條牆工法生成 | 符合：牆面與官方模型相差 0.2 米以內 |
| ★ 粗細相間的石帶 | 同一面牆上，石帶一段厚 1.3 米，另一段只厚 0.75 米，上面多一條窄玻璃；轉換位：會景閣南面 x −62、辦公樓南面 x 79 及東面 z 9.5、君悅西面 z −12.5、萬麗東面 z −15 | `npm run ruler -- convention-plaza --datum 3.9 --faces`；[2015-07-17](https://commons.wikimedia.org/wiki/File:Convention_Plaza_Apartments_%28clear_view%29.JPG)、[2023-03-05](https://commons.wikimedia.org/wiki/File:HK_WCN_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_Harbour_Road_bus_stop_n_hotel_facade_March_2023_Px3_02.jpg)、[2026-09-11](https://commons.wikimedia.org/wiki/File:Convention_Plaza_11-09-2026%281%29.jpg) | 量度 | 分條牆工法：每段牆有「薄」旗標 | 符合：轉換位按立面量度；萬麗北面的轉換位是推斷 |
| ★ 北面大玻璃牆與石框 | 石框 x −66.1 至 71.4 米，頂 49.4 米，向內退三級；玻璃由 12.7 米至 38 米，四條淺色橫線在 19、24、30、35 米；框腳逐級收窄 | [2019-01-30](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_%E7%81%A3%E4%BB%94%E5%8C%97_HKCEC_%E9%A6%99%E6%B8%AF%E6%9C%83%E5%B1%95_Convention_Road_Expo_Drive_January_2019_SSG_01.jpg)、[2008-10](https://commons.wikimedia.org/wiki/File:HKCEC_Expansion_Project_200810.jpg)；`npm run ruler -- convention-plaza --datum 3.9 --faces` | 量度 | 石框各級分別做；玻璃後面有深色襯底和燈 | 近似：石框、橫線和倒階都有；玻璃後面做了五層樓面、扶手電梯、柱和燈，陳設是推斷（沒有室內照片） |
| ★ 港灣道入口大門廊 | 門洞 x −20.7 至 26.7 米，底面 22.9 米高，兩側牆斜收；中間一幅闊 22 米、向外拱 2.6 米的弧形玻璃（x −8.6 至 13.6，窗台 10.1 米），兩旁玻璃窗台 15.5 米；下面石樑跟着弧，底 7.5 米；地面由街上升約 1.6 米到柱腳；上面大玻璃牆 23 至 43 米、百葉 45 至 48 米；石框腳有四級倒階；天花有深色雙線曲尺紋 | [2005-11-27](https://commons.wikimedia.org/wiki/File:HKCEC,_Harbour_Road_Entrance.jpg)、[2021-07-16](https://commons.wikimedia.org/wiki/File:HK_WCD_WCN_%E7%81%A3%E4%BB%94_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_Harbour_Road_July_2021_S64_05.jpg)、[2021-07-16](https://commons.wikimedia.org/wiki/File:HK_WCD_WCN_%E7%81%A3%E4%BB%94_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_Harbour_Road_Hong_Kong_Convention_and_Exhibition_Centre_sculpture_July_2021_S64.jpg)、[2021-08-06](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_North_Harbour_Road_Central_Plaza_flagpoles_HKCEC_Convention_Tower_%E8%8F%B2%E6%9E%97%E6%98%8E%E9%81%93_Fleming_Road_North_August_2021_SS2.jpg)、[2017-01-09](https://commons.wikimedia.org/wiki/File:Harbour_Road_Hong_Kong.jpg)；`npm run ruler -- convention-plaza --datum 3.9 --faces` | 量度 | 專門做：弧面逐段、斜牆、倒階 | 近似：弧形玻璃照 2005 年照片量，2021 年照片核對；大堂、金色天花、車道燈、花槽、水池、雕塑、五支旗杆、牆字按 2021 年照片。深度誤差約 1 米；旗杆沒有掛旗，雕塑是近似的形 |
| ★ 塔與塔之間的深縫 | 西面 z −3.8 至 −2.7 米、東面 z −3.4 至 −2.1 米，各一條深縫，深 2.2 米；西面 105 米、東面 117 米以下縫口斜開到約 5.3 米，斜面上窗帶和石帶照樣一層層接過去，縫底兩邊是石柱，中間一條約 0.4 米的深縫，轉換位底面是深色三角；基座只淺淺凹入約 1.1 米，石帶和玻璃貫通，頂行前有一個石箱 | [2015-07-17](https://commons.wikimedia.org/wiki/File:Grand_Hyatt_Hong_Kong_%28clear_view%29.JPG)、[2023-03-05](https://commons.wikimedia.org/wiki/File:HK_WCN_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_Harbour_Road_bus_stop_n_hotel_facade_March_2023_Px3_02.jpg)、[2014-08-22](https://commons.wikimedia.org/wiki/File:Grand_Hyatt_Hong_Kong.JPG)、[2026-09-11](https://commons.wikimedia.org/wiki/File:Convention_Plaza_11-09-2026%281%29.jpg)；`npm run ruler -- convention-plaza --datum 3.9 --faces` | 量度 | 輪廓分上下兩段；縫底深色 | 近似：西面闊度按 2015 年照片的窗格數；東面只做萬麗一側的斜面，辦公樓一側看不到，留直；基座凹入的深度是估計 |
| ★ 西面柱廊與君悅車道 | 基座在 19.1 米以上挑出，下面一排圓柱，柱徑 1.6 米，約 8 條，間距約 11 米；車道在柱後穿過，次層石帶約 10.6 至 12.4 米 | [2014-08-22](https://commons.wikimedia.org/wiki/File:Grand_Hyatt_Hong_Kong.JPG)、[2019-01-30](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_%E7%81%A3%E4%BB%94%E5%8C%97_HKCEC_%E9%A6%99%E6%B8%AF%E6%9C%83%E5%B1%95_Convention_Road_Expo_Drive_January_2019_SSG_01.jpg)；`npm run ruler -- convention-plaza --datum 3.9 --faces` | 量度 | 圓柱、石帶、退入的玻璃 | 近似：柱位按官方模型；君悅拱門和大堂按 2007 及 2024 年照片；次層玻璃的曲折和車道高度是推斷 |
| ★ 平台西北角的斜置黑框 | 君悅西北切角前的平台邊，一排約 6 個深色斜置的框，約 53 至 58 米高 | [2014-08-22](https://commons.wikimedia.org/wiki/File:Grand_Hyatt_Hong_Kong.JPG)、[2019-01-30](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_%E7%81%A3%E4%BB%94%E5%8C%97_HKCEC_%E9%A6%99%E6%B8%AF%E6%9C%83%E5%B1%95_Convention_Road_Expo_Drive_January_2019_SSG_01.jpg) | 照片 | 專門做：斜板與支架；用途未核實 | 近似：數目 8 個按 2015 年照片，尺寸是估計 |
| ★ 平台花園、泳池、網球場 | 湖形泳池 x −17 至 29 米、z −37 至 −26 米；兒童水池 x −13 至 40 米、z 0 至 20 米；藍色腰果形泳池 x −51 至 −34 米；兩個網球場 x −9 至 65 米、z 24 至 43 米；中間木條頂涼亭；其餘是樹 | `npm run ruler -- convention-plaza --datum 3.9 --faces` 的屋頂圖；[2026-09-11](https://commons.wikimedia.org/wiki/File:Convention_Plaza_11-09-2026%281%29.jpg) | 量度 | 輪廓由屋頂正射圖讀出；樹用共用零件 | 近似：輪廓和綠地範圍按官方屋頂圖（沒有日期，找不到有日期的花園照片）；池深、樹種、灌木、滑梯、躺椅和傘是推斷 |
| 位置與朝向 | 原點 114.1729, 22.2811；+X 沿港灣道，方位 85.4 度；y 0 是街面，主水平基準以上 3.9 米 | [地政總署建築物記錄](https://www.arcgis.com/home/item.html?id=2163df5803044dc3a8f6b6054092fc71)；https://www.openstreetmap.org/#map=18/22.2811/114.1729 | 量度 | landmark.json | 符合 |
| 層高、層數 | 會景閣 3.029 米、36 條石帶；君悅 3.029 米；萬麗 3.02 米；辦公樓 3.221 米、39 條石帶 | `npm run ruler -- convention-plaza --datum 3.9 --faces`；[2026-09-11 辦公樓數到 38 至 39 條](https://commons.wikimedia.org/wiki/File:Convention_Plaza_11-09-2026%281%29.jpg) | 量度 | 石帶按層高生成 | 符合 |
| 基座石帶 | 東、南兩面由下至上 11 條，每條約 2.1 米，腳在 4.2、8.1、11.8、15.6、20.0、24.0、29.7、36.0、42.1、46.4、49.9 米；西面 7 條；頂上一格是深色直百葉；南牆 x 57.8 至 67 米全是橫百葉 | `npm run ruler -- convention-plaza --datum 3.9 --faces`；[2023-03-05](https://commons.wikimedia.org/wiki/File:HK_WCN_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_Harbour_Road_bus_stop_n_hotel_facade_March_2023_Px3_02.jpg)、[2021-08-06](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_North_Harbour_Road_Central_Plaza_flagpoles_HKCEC_Convention_Tower_%E8%8F%B2%E6%9E%97%E6%98%8E%E9%81%93_Fleming_Road_North_August_2021_SS2.jpg) | 量度 | 分條牆工法，東西兩張表 | 符合：西南角三行近黑百葉按 2014 年照片；南牆頂一行和右段三行的上半截百葉按 2021 年照片 |
| 主色 | 石：灰褐 #a8a29c，有黑、灰、白晶點；圓柱 #d3d0cb；門廊圓柱淺白灰；塔身玻璃：灰中帶米的銀灰，陰天遠看 #babebe；連接段綠玻璃 #75837d；百葉 #676567 | [2015-07-17](https://commons.wikimedia.org/wiki/File:Grand_Hyatt_Hong_Kong_%28clear_view%29.JPG)、[2023-03-05](https://commons.wikimedia.org/wiki/File:HK_WCN_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_Harbour_Road_bus_stop_n_hotel_facade_March_2023_Px3_02.jpg)、[2026-09-11](https://commons.wikimedia.org/wiki/File:Convention_Plaza_11-09-2026%281%29.jpg)、[2021-08-06](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_North_Harbour_Road_Central_Plaza_flagpoles_HKCEC_Convention_Tower_%E8%8F%B2%E6%9E%97%E6%98%8E%E9%81%93_Fleming_Road_North_August_2021_SS2.jpg) | 照片 | 共用幕牆 cladding.glass；石用 cladding.tile，顏色由照片讀取 | 近似：塔身、連接段、石、百葉的平均色與照片接近；石面和百葉比照片乾淨 |
| 玻璃分格 | 辦公樓東南切角一層 18 格，每格約 1.34 米；會景閣西面約 23 格，每格約 1.14 米；酒店未數 | [2026-09-11](https://commons.wikimedia.org/wiki/File:Convention_Plaza_11-09-2026%281%29.jpg)、[2015-07-17](https://commons.wikimedia.org/wiki/File:Convention_Plaza_Apartments_%28clear_view%29.JPG) | 量度 | cladding.glass 的 pane | 近似：辦公樓、會景閣按照片數格，酒店借用會景閣的格距；玻璃退入 12 厘米，有豎框、窗簾和燈；四個朝向各有天空色和對面樓的深色倒影 |
| ★ 與新翼之間的中庭連接段 | 由舊翼北牆到新翼外牆全條；離地 8.6 米；西退級 37.4、40.4、47.9、52 米，外牆女兒牆頂 38.5 米，東面向海弧出至 x 109 米；屋頂花園 52 米，草地圍成兩道弧；兩條拱形桁架相隔 27 米，頂約 67.9 米。西面白板 15 行，行距 1.335 米，缺第 10 行；三片翼形白簷厚 0.8 米、邊緣圓渾，各由一條白板離牆伸出，板間玻璃綠色貼面和深色退入相間，北端收回連接段的短北牆，離新翼玻璃約 3 米；z −114 以北有石和深色玻璃的基座，中間兩道橫檔，一直收窄到新翼西廳的玻璃，末端闊約 0.7 米。東面每兩層 7.5 米一組：兩條白色薄簷夾一行深綠玻璃（16.5、24.1、31.5 米），其下深色百葉前橫着白圓條、灰綠細條板、白帶，再重複；z −109 以南綠玻璃改為白帶；下緣兩級淺色收邊，下級縮入 0.65 米、底 7.75 米；北端 31 米以上多伸約 1 米，交界一道黑色凹縫。底下：官方模型的柱、牆和房間，東端斜牆淺色，旁邊是暗通道，吊燈六盞（遠近是推斷）；舊翼旁一塊灰色低懸體，底 5.2 米 | [2016-06-18](https://commons.wikimedia.org/wiki/File:HKCEC_New_Wing_in_Jun_2016.jpg)、[2019-01-30](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_%E7%81%A3%E4%BB%94%E5%8C%97_HKCEC_%E9%A6%99%E6%B8%AF%E6%9C%83%E5%B1%95_Convention_Road_Expo_Drive_January_2019_SSG_01.jpg)、[2021-03-23](https://commons.wikimedia.org/wiki/File:HK_WCN_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_%E6%9C%83%E8%AD%B0%E9%81%93_Convention_Avenue_Expo_Drive_construction_site_March_2021_SS2.jpg)、[2021-03-23](https://commons.wikimedia.org/wiki/File:HK_WCN_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_%E6%9C%83%E8%AD%B0%E9%81%93_Convention_Avenue_Expo_Drive_HKCEC_March_2021_SS2.jpg)、[2020-10-22](https://commons.wikimedia.org/wiki/File:HK_WCN_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_Expo_Drive_Central_evening_October_2020_SS2_HKCEC.jpg)；`npm run ruler -- hkcec --faces` | 量度 | 專門做：`link.js` 一個檔做全條，在新翼外牆線自己封口 | 近似：白板、斜撐、玻璃後的樓面和燈、底下車道燈都有；靠舊翼一段疏密、北端封口牆、地面樓梯間外觀為推斷 |
| 天橋接口 | 南門 x 78.3 至 86.2 米、橋面 6.1 米；東門 z 18.7 至 24.6 米、橋面 7.5 米；西面接花園，3.6 米 | `npm run ruler -- convention-plaza --datum 3.9 --faces`；[2023-03-05](https://commons.wikimedia.org/wiki/File:HK_WCN_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_Harbour_Road_bus_stop_n_hotel_facade_March_2023_Px3_02.jpg) | 量度 | 牆上開洞，門後有過廳；橋由灣仔區做 | 符合：三個接口已寫給灣仔區；西面接口闊度是推斷 |
| 萬麗入口（東北角底） | 東北切角：15.7 米以上挑出，兩支高圓柱承托；6.3 至 12 米一整層高玻璃的大堂吧，下面石樑 4.2 至 6.3 米，樑上有酒店名；入口門框用銀色橫條，向東 | [2021-07-28](https://commons.wikimedia.org/wiki/File:HK_WCD_Wan_Chai_North_Renaissance_Harbour_View_Hotel_n_red_flagpole_July_2021_SS2.jpg)、[2008-05-18](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_Renaissance_Harbour_View_Hotel_Frontdoor_2.JPG) | 照片 | 專門做：石樑、柱廊、退入的大堂、門框、三支旗杆 | 近似：大堂吧、石樑、門框、酒店名、旗和路牌按 2021 年照片；大堂內的陳設是推斷 |
| 塔頂 | 四座頂上都有一圈約 2.5 米闊的黃灰色走道，中間較低；辦公樓中央機房頂 181.3 至 182.8 米 | `npm run ruler -- convention-plaza --datum 3.9 --faces` 的屋頂圖 | 量度 | 邊環、低一級的天台面、機房 | 近似：高度符合；邊溝、橫樑、綠色防水面、機組、天線按屋頂圖，位置和數目是推斷；吊船臂只做 2015 年 7 月照片見到的一台 |
| 周邊 | 灣仔區（n-wanchai）負責路、人行道、樹和天橋；這裏只做車道、門前地面、平台花園 | [地政總署建築物記錄](https://www.arcgis.com/home/item.html?id=2163df5803044dc3a8f6b6054092fc71)；https://www.openstreetmap.org/#map=18/22.2811/114.1729 | 推斷 | 地面只到 z 49.5、z −52、x 108.5 | 近似：等灣仔區的路面接上 |

## 差異清單

由沒有參與建模的複核者，把模型和這裡有日期的實景照片並排比對後填寫（`npm run match`，標準見 studio/QUALITY.md）。

實景狀態 2026-09

建模者 建模子代理（會展廣場）

草模對照 2027-01-01，7 張照片：中庭連接段改為全條到新翼外牆：官方退級、屋頂花園、兩條拱形桁架、西面白板和三片翼形白簷、東面弧形百葉牆；港灣道入口弧形玻璃加闊到 22 米，石樑跟弧，柱移到兩旁，地面起坡；nw19a 和 ent 機位重解

交付版本 f49c973b537f7b9c6200：#4 #5 #6 #8 #10 #11 #13 #14 #15 #16 #17 #19 #20 #21 #22 #28 #29 #30 #31 #32 #33

### 複核輪次

| 輪次 | 複核者 | 模型版本 | 行人視角 |
|---|---|---|---|
| 1 | 獨立複核子代理（Claude Opus 5.6） | 9d847b4ec6a43724948d | 街上 2、近牆 1 |
| 2 | 第 2 輪獨立複核子代理（Claude Opus 5.6） | e910a0a4d51fb29dfd39 | 街上 2、近牆 1 |

### 逐項結論

| 標準 | 結論 | 依據 |
|---|---|---|
| 地圖遠看 | 不合格 | [2026-09-11](https://commons.wikimedia.org/wiki/File:Convention_Plaza_11-09-2026%281%29.jpg) 體量、切角和玻璃顏色已經認得出；但每座樓頂多了一圈吊臂，東南面標誌性的黑色直縫斷斷續續，遠看仍不對 |
| 街上看 | 不合格 | [2021-07-28](https://commons.wikimedia.org/wiki/File:HK_WCD_Wan_Chai_North_Renaissance_Harbour_View_Hotel_n_red_flagpole_July_2021_SS2.jpg) 會展標誌、R 招牌和柱上字都對了；餘下是區旗花徽畫錯、藍牌被旗杆遮住、百葉像封窗石板。沿街看過港灣道（se21、hr21c、ent）、東南角和東面柱廊、西面車道（gh14）和北面接合處；北面接合處沒有同角度照片 |
| 走近看 | 不合格 | [2020-07-14](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_1_Harbour_Road_%E8%8F%B2%E6%9E%97%E6%98%8E%E9%81%93_Fleming_Road_%E6%9C%83%E5%B1%95%E5%BB%A3%E5%A0%B4%E8%BE%A6%E5%85%AC%E5%A4%A7%E6%A8%93_Convention_Plaza_Office_Tower_name_sign_July_2020_SS2.jpg) 花崗石晶點是一格格方塊，和 on20 並排一看就知是貼圖 |
| 體量與比例 | 不合格 | [2026-09-11](https://commons.wikimedia.org/wiki/File:Convention_Plaza_11-09-2026%281%29.jpg) 挑簷空檔已封好，輪廓和層數對；只差東南面的塔樓直縫沒有連成一條 |
| 金屬 | 不合格 | [2021-08-06](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_North_Harbour_Road_Central_Plaza_flagpoles_HKCEC_Convention_Tower_%E8%8F%B2%E6%9E%97%E6%98%8E%E9%81%93_Fleming_Road_North_August_2021_SS2.jpg) 塔腳三道黑百葉已對；港灣道的百葉仍是平滑灰板 |
| 玻璃 | 不合格 | [2026-09-11](https://commons.wikimedia.org/wiki/File:Convention_Plaza_11-09-2026%281%29.jpg) 塔樓和君悅柱廊的玻璃已大致對；入口上方大玻璃仍近乎全透明，看見一層層空樓板 |
| 石材磚瓦 | 合格 | [2021-07-28](https://commons.wikimedia.org/wiki/File:HK_WCD_Wan_Chai_North_Renaissance_Harbour_View_Hotel_n_red_flagpole_July_2021_SS2.jpg) 水痕已去，石帶顏色接近（照片 164,158,155；模型 153,151,148）。線腳和圓孔也對。晶點和石縫的問題記在 #10 |
| 標誌構件 | 不合格 | [2021-07-16](https://commons.wikimedia.org/wiki/File:HK_WCD_WCN_%E7%81%A3%E4%BB%94_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_Harbour_Road_Hong_Kong_Convention_and_Exhibition_Centre_sculpture_July_2021_S64.jpg) 會展標誌已做對；水池雕塑遠看認得，近看形體和材質仍粗糙 |
| 入口與地面層 | 不合格 | [2021-07-16](https://commons.wikimedia.org/wiki/File:HK_WCD_WCN_%E7%81%A3%E4%BB%94_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_Harbour_Road_July_2021_S64_04.jpg) 港灣道入口的玻璃已頂到天花；門廊圓柱仍偏暗，萬麗門右的暗落客通道做成了光亮玻璃大堂 |
| 室內 | 不合格 | [2021-07-16](https://commons.wikimedia.org/wiki/File:HK_WCD_WCN_%E7%81%A3%E4%BB%94_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_Harbour_Road_Hong_Kong_Convention_and_Exhibition_Centre_sculpture_July_2021_S64.jpg) 門廊天花已像；大玻璃後仍是一條懸空黃樑，沒有暖光弧邊和反射 |
| 綠植 | 合格 | [2021-07-16](https://commons.wikimedia.org/wiki/File:HK_WCD_WCN_%E7%81%A3%E4%BB%94_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_Harbour_Road_July_2021_S64_03.jpg) 石牆葉叢和平台花園已成形，餘下都是輕微；花園沒有有日期的照片 |
| 周邊 | 合格 | [2026-09-11](https://commons.wikimedia.org/wiki/File:Convention_Plaza_11-09-2026%282%29.jpg) 只計門口：兩個門口都在天橋層，門面朝向對。天橋由別人做，橋面是否齊平未能核對 |

### 差異

| 部位 | 項目 | 照片 | 實景 | 模型 | 嚴重度 | 處理 | 輪次 | 狀態 |
|---|---|---|---|---|---|---|---|---|
| 港灣道入口弧形大玻璃的上沿 | 入口與地面層 | [2005-11-27](https://commons.wikimedia.org/wiki/File:HKCEC,_Harbour_Road_Entrance.jpg) | 弧形玻璃、兩側玻璃和圓柱都一直頂到凹位天花，貼合處只有一道深色收邊 | 玻璃和圓柱頂離天花有一道空隙，看得見後面的天空色和綠色樹冠，整個入口像穿了 | 嚴重 | 玻璃、豎框和圓柱向上延到天花底，加一道深色收邊；天花後面補實牆或樓板。由對面行人路抬頭再看一次，不應見到天色 | 1→2 | 複核者確認已修正 |
| 萬麗酒店東北角挑簷下 | 體量與比例 | [2021-07-28](https://commons.wikimedia.org/wiki/File:HK_WCD_Wan_Chai_North_Renaissance_Harbour_View_Hotel_n_red_flagpole_July_2021_SS2.jpg) | 挑簷底緊接在淡綠玻璃帶上方，後面是連續的牆和玻璃，沒有空檔 | 玻璃帶頂上是一個開口的平台，挑簷下露出一排植物和空隙 | 嚴重 | 刪去挑簷下的植物，把淡綠玻璃帶和牆身向上接到挑簷底；先封好空檔再調玻璃 | 1→2 | 複核者確認已修正 |
| 港灣道入口石牆上的會展標誌 | 標誌構件 | [2021-07-16](https://commons.wikimedia.org/wiki/File:HK_WCD_WCN_%E7%81%A3%E4%BB%94_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_Harbour_Road_July_2021_S64_05.jpg) | 「港灣道入口 Harbour Road Entrance」上方有一個大的金屬弧線標誌（展翅形屋頂），和字同寬 | 只有四行字，標誌沒有做 | 嚴重 | 按 hr21e 描出兩道弧線，做成離牆數厘米的深色金屬立體件，放在中文字上方；字和標誌都要有落影 | 1→2 | 複核者確認已修正 |
| 入口水池雕塑 | 標誌構件 | [2021-07-16](https://commons.wikimedia.org/wiki/File:HK_WCD_WCN_%E7%81%A3%E4%BB%94_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_Harbour_Road_Hong_Kong_Convention_and_Exhibition_Centre_sculpture_July_2021_S64.jpg) | 厚重的橫臥形體：左邊粗圓弧落地，右邊是拉長、尖頭的大塊，中間洞很小，面滑而有高光；座落在淺水石台上 | 已加厚、有層次，遠看認得是同一件；近看仍不像：左腳是圓滾的胖拱，右邊頭和腳黏成一團，接縫有鋸齒，面上有斜紋，顏色近黑藍；池水是一塊不透光的平塗灰綠色 | 一般 | 左腳改成有稜邊的方截面；右腳做成一節獨立斜放圓筒，左端是平切口，頭部明顯伸出腳外；洞壓扁；刪去斜紋和鋸齒，顏色提亮到中灰帶少許銅綠；池面加透明度、反光和石台邊的水膜 | 1 | 建模者稱已處理 |
| 港灣道入口門廊的圓柱 | 入口與地面層 | [2021-07-16](https://commons.wikimedia.org/wiki/File:HK_WCD_WCN_%E7%81%A3%E4%BB%94_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_Harbour_Road_July_2021_S64_04.jpg) | 圓柱是光滑的淺白灰色，在暗的門廊裏最亮，是入口的主要標記（2005 年照片同樣是淺色） | 已由深灰改為光身灰柱，方向對，但仍是中灰：hr21d 照片 RGB 174,176,180（明度 70），模型 120,120,118（明度 47）；柱頂多了一圈粗黑環，後排柱仍近黑 | 一般 | 柱身明度再提到約 60 至 70，讓廊內環境光照到後排；黑環收窄成一條幼縫 | 1 | 建模者稱已處理 |
| 三座塔樓和裙樓的玻璃 | 玻璃 | [2026-09-11](https://commons.wikimedia.org/wiki/File:Convention_Plaza_11-09-2026%281%29.jpg) | 晴天下是深藍灰反光玻璃，和淺石帶對比清楚，反映天空和鄰樓 | 已轉藍，正面 RGB 99,117,139（飽和度 28、明度 54）接近照片 74,100,130；但斜面和西座仍是淺灰紫，米色橫線比照片搶眼，照片裏橫線在晴天幾乎隱去 | 輕微 | 斜面玻璃再加深和偏青藍，少一點灰紫；塔樓石帶在遠景稍為調暗，反射隨角度加強 | 1 | 建模者稱已處理 |
| 塔樓腳下的百葉機房層 | 金屬 | [2014-08-22](https://commons.wikimedia.org/wiki/File:Convention_Plaza_Apartments.JPG) | 塔樓和裙樓之間有三道近黑色百葉：最上一道粗、第二道幼，隔一排玻璃後再有一道粗；可見直向分格 | 西南斜角只有兩道，棕灰色，像污糟的石板，看不出百葉。明度：照片約 20，模型約 42 | 一般 | 補回缺的一道，三道按 ap14 的粗幼和間隔排；換深古銅色百葉貼圖（橫葉片加直框），明度減一半 | 1→2 | 複核者確認已修正 |
| 港灣道立面的百葉窗格 | 金屬 | [2021-08-06](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_North_Harbour_Road_Central_Plaza_flagpoles_HKCEC_Convention_Tower_%E8%8F%B2%E6%9E%97%E6%98%8E%E9%81%93_Fleming_Road_North_August_2021_SS2.jpg) | 右邊多層窗帶裏有大片細密的灰色百葉，位置逐層錯開，和玻璃並排 | 闊度和層數已補，但由街對面看是一塊塊平滑灰板，看不見葉片，像用石板封了窗；上下各層幾乎疊成同一直欄；簷口那一條橫向百葉沒有做出來 | 一般 | 貼圖加強橫葉片的明暗（葉面淺、葉縫深），在 se21 的距離要讀得到；按照片令右端逐層長短不一，上幾層延長；補簷口下的一條深色百葉 | 1 | 建模者稱已處理 |
| 全部外牆的水痕 | 石材磚瓦 | [2021-07-28](https://commons.wikimedia.org/wiki/File:HK_WCD_Wan_Chai_North_Renaissance_Harbour_View_Hotel_n_red_flagpole_July_2021_SS2.jpg) | 石帶大致乾淨，三行石板之間是淺色直縫和橫縫，沒有窗下黑痕；ap14、hr21e 也一樣 | 每條石帶上沿都有一串串黑色水痕，一路重複，由街上到空中都看得見，樓像失修 | 一般 | 水痕大部分拿走，只在簷口和牆腳留很淡的；改為石板之間的輕微色差和淺色縫 | 1→2 | 複核者確認已修正 |
| 外牆和圓柱的花崗石 | 走近看 | [2021-07-28](https://commons.wikimedia.org/wiki/File:HK_WCD_Wan_Chai_North_Renaissance_Harbour_View_Hotel_n_red_flagpole_July_2021_SS2.jpg) | 淺米灰花崗石，細密黑白晶點，帶少許光澤，縫幼而淺。圓柱 RGB 204,201,197 | 雲斑已去，但晶點是一格格大方塊，約兩三厘米一格，像馬賽克或低解像度圖片；圓柱、花槽、水池邊和地面在 3 至 10 米內都看得見。圓柱明度 66，照片 77。外牆的石縫現在又淡得幾乎看不到 | 一般 | 晶點改成不規則、毫米級、有大有小的黑白灰點，貼圖加密並開啟平滑取樣，不可見到方格；大範圍只留平均色；石縫稍加深，令 rf21 的直縫橫縫讀得到；圓柱再提亮 | 1 | 建模者稱已處理 |
| 萬麗酒店大門一帶的柱距 | 入口與地面層 | [2021-07-28](https://commons.wikimedia.org/wiki/File:HK_WCD_Wan_Chai_North_Renaissance_Harbour_View_Hotel_n_red_flagpole_July_2021_SS2.jpg) | 橫紋金屬門框嵌在寬闊的開間裏，門框和旗杆旁大柱之間只見一條前排圓柱，門廊深而暗 | 柱距已拉開，門框到大柱之間只有一條柱，位置對。但柱後由門口到大柱是整幅光亮玻璃大堂，淺灰綠色；照片門右邊是敞開而很暗的落客通道，人站在裏面 | 一般 | 門右邊的玻璃牆退後或移走，改成深色落客通道、深啡天花小圓燈；大門玻璃調深，室內只隱約可見 | 1 | 建模者稱已處理 |
| 萬麗酒店招牌 | 街上看 | [2021-07-28](https://commons.wikimedia.org/wiki/File:HK_WCD_Wan_Chai_North_Renaissance_Harbour_View_Hotel_n_red_flagpole_July_2021_SS2.jpg) | 「RENAISSANCE」上面有一個大「R」標誌，三行字佔石帶大半高度 | 沒有「R」，兩行字較小，只佔石帶中間 | 一般 | 補上「R」，三行整體放大到照片的比例，位置移到門框正上方 | 1→2 | 複核者確認已修正 |
| 萬麗酒店旗杆和路牌 | 街上看 | [2021-07-28](https://commons.wikimedia.org/wiki/File:HK_WCD_Wan_Chai_North_Renaissance_Harbour_View_Hotel_n_red_flagpole_July_2021_SS2.jpg) | 旗杆緊靠大柱成一束，區旗很大，佔柱身上段，布面垂皺；藍牌是「Private Road 私家路」兩行 | 旗杆已收攏，旗夠大，藍牌有中文。但旗上的洋紫荊是五片直身白瓣，像風車，沒有彎曲花瓣、紅蕊線和五粒星；只見一面旗；前面的旗杆遮住藍牌右邊，「Road」讀不全 | 一般 | 按區旗規格重畫花徽（五瓣同向彎曲，每瓣有紅星和紅線）；補後面一面旗；藍牌移開，不讓旗杆遮住 | 1 | 建模者稱已處理 |
| 會展廣場行人天橋層大門 | 入口與地面層 | [2026-09-11](https://commons.wikimedia.org/wiki/File:Convention_Plaza_11-09-2026%282%29.jpg) | 啡色燈箱橫貫整個門口，有白箭嘴、港鐵和停車場圓標、兩邊白點圖案；下面是通頂無框玻璃門、長不鏽鋼拉手、暗紅地面，裏面有木色牆和海報 | 招牌的字、箭嘴、白點和停車場圓標都對，港鐵標誌按規則省去。招牌仍比門洞略闊，像一個箱凸在牆外，石框兩腳垂下；門後是平塗米白牆和空白海報框，冷而平 | 輕微 | 招牌收到和門洞同寬、和牆齊平，石框刪去垂腳；後牆改暖黃木色並加燈光漸變，海報用原創佔位圖 | 1 | 建模者稱已處理 |
| 港灣道入口大玻璃後面的大堂 | 室內 | [2005-11-27](https://commons.wikimedia.org/wiki/File:HKCEC,_Harbour_Road_Entrance.jpg) | 玻璃後是一排排暖色條形燈、弧形光邊和藍色佈置，並反映對面大樓；2021 年（hr21e）仍見暖色點燈 | 黃板變成一條厚黃色弧形樑，仍像一件東西懸在空中；後面是深灰綠空間和規則白點，扶手梯是一塊灰白體；玻璃沒有反映對面大樓 | 一般 | 改成貼着天花的薄弧形光邊，下面一排排細長暖光和暖色小燈；玻璃加對面大樓的清楚反射（sculp21 和 ent 都佔玻璃近半）；扶手梯調暗 | 1 | 建模者稱已處理 |
| 入口門廊天花和盡頭 | 室內 | [2021-07-16](https://commons.wikimedia.org/wiki/File:HK_WCD_WCN_%E7%81%A3%E4%BB%94_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_Harbour_Road_July_2021_S64_04.jpg) | 深啡天花上是細小的暖黃圓燈，盡頭金黃燈光照亮大堂和商店 | 圓點暖燈、深啡天花和後段金色格子天花都已做，和 sculp21 接近；但金色天花偏暗，盡頭仍是灰牆和幾格淺灰板，沒有店面燈光 | 輕微 | 後段天花提亮成金黃；盡頭加幾個發光店面和深度 | 1 | 建模者稱已處理 |
| 君悅酒店大門和大堂 | 室內 | [2007-06-23](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_Grand_Hyatt_Hong_Kong_JJ.JPG) | 米白石拱門，內側向外斜開、弧線順滑；門後有大盆栽、暖光木色陳設和人影；地面是扇形小石塊（2007 年） | 拱門已有內斜面，弧線較順，也加了盆栽、暖色牆和扇形石；餘下：拱面有斜裂似的黑縫，照片是素面；紅啡牆過平過紅，室內偏暗；地面偏藍黑。照片是 2007 年，近況未知 | 輕微 | 拱面縫調到幾乎看不見；牆改木紋和暖光；地面轉暖灰 | 1 | 建模者稱已處理 |
| 君悅酒店柱廊後的兩層玻璃 | 玻璃 | [2014-08-22](https://commons.wikimedia.org/wiki/File:Grand_Hyatt_Hong_Kong.JPG) | 柱廊後很暗，玻璃深色，只在底層透出少許暖光 | 玻璃淺灰綠、近乎全透明，看見一整層空樓板和柱，轉角處還由玻璃看穿到另一邊的天空 | 一般 | 玻璃調深並加反射；裏面補後牆和窗簾，封住看穿的轉角；底層加少量暖光 | 1→2 | 複核者確認已修正 |
| 港灣道石花槽 | 綠植 | [2021-07-16](https://commons.wikimedia.org/wiki/File:HK_WCD_WCN_%E7%81%A3%E4%BB%94_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_Harbour_Road_July_2021_S64_03.jpg) | 長石牆頂垂下茂密的攀緣植物，蓋過牆邊；「Hong Kong Convention and Exhibition Centre」疏落地橫排在長牆上 | 石牆已連續，葉叢茂密並垂過牆邊；字仍是窄身粗筆、字距密，沒有照片疏落；牆面看不到石縫 | 輕微 | 換較闊、筆劃幼的無襯線字，字距拉開；牆補橫直石縫 | 1 | 建模者稱已處理 |
| 平台花園的大片植物 | 綠植 | [2015-07-17](https://commons.wikimedia.org/wiki/File:Convention_Plaza_Apartments_%28clear_view%29.JPG) | 這張照片拍不到花園，依據是官方屋頂圖（無日期）：高矮不一的成片樹冠蓋過邊界，泳池邊有很多躺椅，兒童池有滑梯等設施 | 樹冠高低不一，有灌木、棕櫚、滑梯和池磚，綠邊已去；餘下：東邊花圃露出大片平塗深啡泥地，兒童池旁沒有躺椅，池水仍是平色。沒有有日期的照片可對 | 輕微 | 花圃補地被植物蓋住泥地；兒童池和泳池邊加躺椅；池水加反光 | 1 | 建模者稱已處理 |
| 三座塔樓的天台 | 地圖遠看 | [2015-07-17](https://commons.wikimedia.org/wiki/File:Convention_Plaza_Apartments_%28clear_view%29.JPG) | 較高一座的天台邊有吊船吊臂伸出；官方屋頂圖（無日期）另見機房、外露梁架、碟形天線和黃銹色邊溝 | 機房、設備和邊溝已有，但每座塔樓天台邊都均勻插滿約八至十支吊臂，由街上和對岸看每座樓頂都像長了一圈刺；俯看邊溝是一圈鮮黃色。照片 se26、gh14、ap14 的樓頂線乾淨，ap15 只在較高一座的一角見到吊臂 | 一般 | 吊臂只留 ap15 拍到的一處，其餘收低到女兒牆後；邊溝改成低飽和的鏽啡色，闊度減半 | 1 | 建模者稱已處理 |
| 塔樓之間的直縫 | 體量與比例 | [2015-07-17](https://commons.wikimedia.org/wiki/File:Grand_Hyatt_Hong_Kong_%28clear_view%29.JPG) | 一條幼深線由頂直落，中段有小平台，之後繼續向下，兩邊玻璃自然收入 | 西北面已由頂連到底，寬度較好；但東南面（se26）上段幾乎看不見，下段變成虛線，到裙樓是一條米色石條，照片由頂到底是一條清楚的黑線；西北面裙樓一段又太闊 | 一般 | 東南面三段接成一條連續的深色凹縫，裙樓段由米色石改成深色；西北面裙樓段收窄到和上面一樣或更幼 | 1 | 建模者稱已處理 |
| 東面和南面天橋層的兩個門口 | 周邊 | [2026-09-11](https://commons.wikimedia.org/wiki/File:Convention_Plaza_11-09-2026%282%29.jpg) | 門口接着行人天橋，人直接走進去；sw23 也見到天橋貼近大樓 | 兩個門口在離地約 7 至 9 米的牆上，外面是空的 | 一般 | 核對周邊組有沒有做這兩條天橋；沒有就補上接駁的一段，令門口和橋面齊平 | 1→2 | 複核者確認已修正 |
| 入口大凹位的橫樑和天花 | 石材磚瓦 | [2005-11-27](https://commons.wikimedia.org/wiki/File:HKCEC,_Harbour_Road_Entrance.jpg) | 橫樑下沿有四級線腳；天花沒有亮燈，通風口是菱形排列的小圓孔 | 線腳三級；天花散佈十多個亮白方燈，通風口是一格格黑方塊 | 輕微 | 加一級線腳；刪去白方燈或調暗；通風口改菱形排列的小圓孔，用貼圖即可 | 1→2 | 複核者確認已修正 |
| 入口旁的五支旗杆 | 街上看 | [2005-11-27](https://commons.wikimedia.org/wiki/File:HKCEC,_Harbour_Road_Entrance.jpg) | 2005 年五支旗杆都掛旗；2021 年的 hr21e 這一帶沒有見到旗杆 | 四、五支光身白杆，擋在「港灣道入口」前面 | 輕微 | 先查近年照片旗杆是否仍在：在就掛旗並按 ent 的位置移開，不在就刪去 | 1→2 | 複核者確認已修正 |
| 東南角柱上的辦公大樓字 | 街上看 | [2020-07-14](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_1_Harbour_Road_%E8%8F%B2%E6%9E%97%E6%98%8E%E9%81%93_Fleming_Road_%E6%9C%83%E5%B1%95%E5%BB%A3%E5%A0%B4%E8%BE%A6%E5%85%AC%E5%A4%A7%E6%A8%93_Convention_Plaza_Office_Tower_name_sign_July_2020_SS2.jpg) | 頁上這張照片的柱身讀不到字 | 柱上有五行黑字「OFFICE TOWER／CONVENTION PLAZA／1 HARBOUR ROAD／會展廣場辦公大樓／港灣道1號」 | 輕微 | 補一張讀得到的有日期照片作依據；找不到就留空 | 1→2 | 複核者確認已修正 |
| 天橋層指示牌最下一項 | 街上看 | [2026-09-11](https://commons.wikimedia.org/wiki/File:Convention_Plaza_11-09-2026%282%29.jpg) | 最右下一項被反光蓋住，只讀到「Renaissance…Hong Kong」和「萬麗海景…」 | 寫成完整的「Renaissance Harbour View Hotel Hong Kong」「萬麗海景酒店」 | 輕微 | 在說明寫明後半是按酒店名稱補的，或另找一張沒有反光的照片 | 1→2 | 複核者確認已修正 |
| 港灣道入口橫樑上方的大玻璃 | 玻璃 | [2026-09-11](https://commons.wikimedia.org/wiki/File:Convention_Plaza_11-09-2026%281%29.jpg) | 整幅是青綠色反光玻璃，看不見樓板 | 近乎全透明，一層層空樓板、圓柱和規則白燈點都看得見，像未入伙的樓 | 一般 | 玻璃改青綠色並加強反射，透明度大減；白燈點減少，只留隱約樓板線 | 2 | 建模者稱已處理 |
| 萬麗東北角挑簷下的淡綠玻璃帶 | 玻璃 | [2021-07-28](https://commons.wikimedia.org/wiki/File:HK_WCD_Wan_Chai_North_Renaissance_Harbour_View_Hotel_n_red_flagpole_July_2021_SS2.jpg) | 深灰綠玻璃，RGB 84,91,90，後面見到淡綠簾，並沿左邊外牆一直延續 | 淺灰白偏藍，RGB 130,140,149，轉角後左邊立即變成藍玻璃 | 輕微 | 玻璃帶調深並偏綠，左邊同一層用同一種玻璃 | 2 | 建模者稱已處理 |
| 港灣道入口弧形大玻璃的豎框 | 入口與地面層 | [2005-11-27](https://commons.wikimedia.org/wiki/File:HKCEC,_Harbour_Road_Entrance.jpg) | 玻璃接縫幼而深色，遠看幾乎是一整幅 | 每格有一條白色豎條，疏密不一，在深色玻璃上很搶眼 | 輕微 | 豎條改深灰並收幼 | 2 | 建模者稱已處理 |
| 入口右面石牆的橫帶和轉角 | 石材磚瓦 | [2021-07-16](https://commons.wikimedia.org/wiki/File:HK_WCD_WCN_%E7%81%A3%E4%BB%94_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_Harbour_Road_July_2021_S64_04.jpg) | 石牆深淺大致一致，靠幼縫分格，轉角乾淨 | 牆上有一道道明顯深淺相間的橫帶；門廊轉角有一條尖長黑三角，像牆身裂開 | 輕微 | 橫帶對比減半；檢查轉角兩幅牆是否有縫或陰影漏光，封好 | 2 | 建模者稱已處理 |
| 水池前的花槽 | 綠植 | [2021-07-16](https://commons.wikimedia.org/wiki/File:HK_WCD_WCN_%E7%81%A3%E4%BB%94_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_Harbour_Road_Hong_Kong_Convention_and_Exhibition_Centre_sculpture_July_2021_S64.jpg) | 前面是長條蕨葉，後面是大片紅綠黃相間的變葉木 | 兩排同一種細碎小葉，一排綠一排啡紅 | 輕微 | 前排換蕨葉形葉片，後排換大葉並混入紅、黃、綠 | 2 | 建模者稱已處理 |
| 君悅車道和東面柱廊的鋪地 | 走近看 | [2007-06-23](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_Grand_Hyatt_Hong_Kong_JJ.JPG) | 暖灰小石塊，縫和石同一色調（2007 年） | 藍灰長磚配很白的粗縫，由行人眼高看比上一輪更搶眼（只有大門前一小片是扇形石） | 輕微 | 縫調暗到接近石色，磚轉暖灰；沒有照片的位置用低對比處理 | 2 | 建模者稱已處理 |

### 招牌和文字

| 模型上的文字 | 結論 | 依據 |
|---|---|---|
| 港灣道入口 | 照片讀得到 | [2021-07-16](https://commons.wikimedia.org/wiki/File:HK_WCD_WCN_%E7%81%A3%E4%BB%94_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_Harbour_Road_July_2021_S64_05.jpg) |
| Harbour | 照片讀得到 | [2021-07-16](https://commons.wikimedia.org/wiki/File:HK_WCD_WCN_%E7%81%A3%E4%BB%94_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_Harbour_Road_July_2021_S64_05.jpg) |
| Road | 照片讀得到 | [2021-07-16](https://commons.wikimedia.org/wiki/File:HK_WCD_WCN_%E7%81%A3%E4%BB%94_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_Harbour_Road_July_2021_S64_05.jpg) |
| Entrance | 照片讀得到 | [2021-07-16](https://commons.wikimedia.org/wiki/File:HK_WCD_WCN_%E7%81%A3%E4%BB%94_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_Harbour_Road_July_2021_S64_05.jpg) |
| 香港會議展覽中心 | 照片讀得到 | [2021-07-16](https://commons.wikimedia.org/wiki/File:HK_WCD_WCN_%E7%81%A3%E4%BB%94_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_Harbour_Road_Hong_Kong_Convention_and_Exhibition_Centre_sculpture_July_2021_S64.jpg) |
| Hong Kong Convention and Exhibition Centre | 照片讀得到 | [2021-07-16](https://commons.wikimedia.org/wiki/File:HK_WCD_WCN_%E7%81%A3%E4%BB%94_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_Harbour_Road_Hong_Kong_Convention_and_Exhibition_Centre_sculpture_July_2021_S64.jpg) |
| Hong | 照片讀得到 | [2021-07-16](https://commons.wikimedia.org/wiki/File:HK_WCD_WCN_%E7%81%A3%E4%BB%94_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_Harbour_Road_July_2021_S64_03.jpg) |
| Kong | 照片讀得到 | [2021-07-16](https://commons.wikimedia.org/wiki/File:HK_WCD_WCN_%E7%81%A3%E4%BB%94_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_Harbour_Road_July_2021_S64_03.jpg) |
| Convention | 照片讀得到 | [2021-07-16](https://commons.wikimedia.org/wiki/File:HK_WCD_WCN_%E7%81%A3%E4%BB%94_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_Harbour_Road_July_2021_S64_03.jpg) |
| and | 照片讀得到 | [2021-07-16](https://commons.wikimedia.org/wiki/File:HK_WCD_WCN_%E7%81%A3%E4%BB%94_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_Harbour_Road_July_2021_S64_03.jpg) |
| Exhibition | 照片讀得到 | [2021-07-16](https://commons.wikimedia.org/wiki/File:HK_WCD_WCN_%E7%81%A3%E4%BB%94_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_Harbour_Road_July_2021_S64_03.jpg) |
| Centre | 照片讀得到 | [2021-07-16](https://commons.wikimedia.org/wiki/File:HK_WCD_WCN_%E7%81%A3%E4%BB%94_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_Harbour_Road_July_2021_S64_03.jpg) |
| RENAISSANCE | 照片讀得到 | [2021-07-28](https://commons.wikimedia.org/wiki/File:HK_WCD_Wan_Chai_North_Renaissance_Harbour_View_Hotel_n_red_flagpole_July_2021_SS2.jpg) |
| HARBOUR VIEW HOTEL HONG KONG | 照片讀得到 | [2021-07-28](https://commons.wikimedia.org/wiki/File:HK_WCD_Wan_Chai_North_Renaissance_Harbour_View_Hotel_n_red_flagpole_July_2021_SS2.jpg) |
| Private Road | 照片讀得到 | [2021-07-28](https://commons.wikimedia.org/wiki/File:HK_WCD_Wan_Chai_North_Renaissance_Harbour_View_Hotel_n_red_flagpole_July_2021_SS2.jpg) |
| 私家路 | 照片讀得到 | [2021-07-28](https://commons.wikimedia.org/wiki/File:HK_WCD_Wan_Chai_North_Renaissance_Harbour_View_Hotel_n_red_flagpole_July_2021_SS2.jpg) |
| OFFICE | 照片讀得到 | [2020-07-14](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_1_Harbour_Road_%E8%8F%B2%E6%9E%97%E6%98%8E%E9%81%93_Fleming_Road_%E6%9C%83%E5%B1%95%E5%BB%A3%E5%A0%B4%E8%BE%A6%E5%85%AC%E5%A4%A7%E6%A8%93_Convention_Plaza_Office_Tower_name_sign_July_2020_SS2.jpg) |
| TOWER | 照片讀得到 | [2020-07-14](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_1_Harbour_Road_%E8%8F%B2%E6%9E%97%E6%98%8E%E9%81%93_Fleming_Road_%E6%9C%83%E5%B1%95%E5%BB%A3%E5%A0%B4%E8%BE%A6%E5%85%AC%E5%A4%A7%E6%A8%93_Convention_Plaza_Office_Tower_name_sign_July_2020_SS2.jpg) |
| CONVENTION | 照片讀得到 | [2020-07-14](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_1_Harbour_Road_%E8%8F%B2%E6%9E%97%E6%98%8E%E9%81%93_Fleming_Road_%E6%9C%83%E5%B1%95%E5%BB%A3%E5%A0%B4%E8%BE%A6%E5%85%AC%E5%A4%A7%E6%A8%93_Convention_Plaza_Office_Tower_name_sign_July_2020_SS2.jpg) |
| PLAZA | 照片讀得到 | [2020-07-14](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_1_Harbour_Road_%E8%8F%B2%E6%9E%97%E6%98%8E%E9%81%93_Fleming_Road_%E6%9C%83%E5%B1%95%E5%BB%A3%E5%A0%B4%E8%BE%A6%E5%85%AC%E5%A4%A7%E6%A8%93_Convention_Plaza_Office_Tower_name_sign_July_2020_SS2.jpg) |
| HARBOUR | 照片讀得到 | [2020-07-14](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_1_Harbour_Road_%E8%8F%B2%E6%9E%97%E6%98%8E%E9%81%93_Fleming_Road_%E6%9C%83%E5%B1%95%E5%BB%A3%E5%A0%B4%E8%BE%A6%E5%85%AC%E5%A4%A7%E6%A8%93_Convention_Plaza_Office_Tower_name_sign_July_2020_SS2.jpg) |
| ROAD | 照片讀得到 | [2020-07-14](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_1_Harbour_Road_%E8%8F%B2%E6%9E%97%E6%98%8E%E9%81%93_Fleming_Road_%E6%9C%83%E5%B1%95%E5%BB%A3%E5%A0%B4%E8%BE%A6%E5%85%AC%E5%A4%A7%E6%A8%93_Convention_Plaza_Office_Tower_name_sign_July_2020_SS2.jpg) |
| 會展廣場辦公大樓 | 照片讀得到 | [2020-07-14](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_1_Harbour_Road_%E8%8F%B2%E6%9E%97%E6%98%8E%E9%81%93_Fleming_Road_%E6%9C%83%E5%B1%95%E5%BB%A3%E5%A0%B4%E8%BE%A6%E5%85%AC%E5%A4%A7%E6%A8%93_Convention_Plaza_Office_Tower_name_sign_July_2020_SS2.jpg) |
| 港灣道1號 | 照片讀得到 | [2020-07-14](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_1_Harbour_Road_%E8%8F%B2%E6%9E%97%E6%98%8E%E9%81%93_Fleming_Road_%E6%9C%83%E5%B1%95%E5%BB%A3%E5%A0%B4%E8%BE%A6%E5%85%AC%E5%A4%A7%E6%A8%93_Convention_Plaza_Office_Tower_name_sign_July_2020_SS2.jpg) |
| Convention Plaza | 照片讀得到 | [2020-07-10](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_Fleming_Road_footbridge_Convention_Plaza_entrance_MTR_sign_July_2020_SS2.jpg) |
| 會展廣場 | 照片讀得到 | [2020-07-10](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_Fleming_Road_footbridge_Convention_Plaza_entrance_MTR_sign_July_2020_SS2.jpg) |
| HKCEC | 照片讀得到 | [2020-07-10](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_Fleming_Road_footbridge_Convention_Plaza_entrance_MTR_sign_July_2020_SS2.jpg) |
| Convention Plaza Apartments | 照片讀得到 | [2020-07-10](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_Fleming_Road_footbridge_Convention_Plaza_entrance_MTR_sign_July_2020_SS2.jpg) |
| 會景閣 | 照片讀得到 | [2020-07-10](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_Fleming_Road_footbridge_Convention_Plaza_entrance_MTR_sign_July_2020_SS2.jpg) |
| Grand Hyatt Hong Kong | 照片讀得到 | [2020-07-10](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_Fleming_Road_footbridge_Convention_Plaza_entrance_MTR_sign_July_2020_SS2.jpg) |
| 香港君悅酒店 | 照片讀得到 | [2020-07-10](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_Fleming_Road_footbridge_Convention_Plaza_entrance_MTR_sign_July_2020_SS2.jpg) |
| Wan Chai Station | 照片讀得到 | [2026-09-11](https://commons.wikimedia.org/wiki/File:Convention_Plaza_11-09-2026%282%29.jpg) |
| 灣仔站 | 照片讀得到 | [2026-09-11](https://commons.wikimedia.org/wiki/File:Convention_Plaza_11-09-2026%282%29.jpg) |
| Office Tower | 照片讀得到 | [2020-07-10](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_Fleming_Road_footbridge_Convention_Plaza_entrance_MTR_sign_July_2020_SS2.jpg) |
| 辦公大樓 | 照片讀得到 | [2020-07-10](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_Fleming_Road_footbridge_Convention_Plaza_entrance_MTR_sign_July_2020_SS2.jpg) |
| Renaissance Harbour View Hotel | 照片讀得到 | [2026-09-11](https://commons.wikimedia.org/wiki/File:Convention_Plaza_11-09-2026%282%29.jpg) |
| Hong Kong | 照片讀得到 | [2026-09-11](https://commons.wikimedia.org/wiki/File:Convention_Plaza_11-09-2026%282%29.jpg) |
| 萬麗海景酒店 | 照片讀得到 | [2026-09-11](https://commons.wikimedia.org/wiki/File:Convention_Plaza_11-09-2026%282%29.jpg) |
| CentreR | 另有來源 | 不是招牌上的字，是清單把兩句接在一起；「Centre」見 hr21c，「R」標誌見 rf21：https://commons.wikimedia.org/wiki/File:HK_WCD_WCN_%E7%81%A3%E4%BB%94_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_Harbour_Road_July_2021_S64_03.jpg |
| TOWERCONVENTION | 另有來源 | 清單把兩行接在一起；on20 是「OFFICE TOWER」「CONVENTION PLAZA」分兩行，內容無誤：https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_1_Harbour_Road_%E8%8F%B2%E6%9E%97%E6%98%8E%E9%81%93_Fleming_Road_%E6%9C%83%E5%B1%95%E5%BB%A3%E5%A0%B4%E8%BE%A6%E5%85%AC%E5%A4%A7%E6%A8%93_Convention_Plaza_Office_Tower_name_sign_July_2020_SS2.jpg |
| PLAZA1 | 另有來源 | 清單把兩行接在一起；on20 是「CONVENTION PLAZA」「1 HARBOUR ROAD」分兩行，內容無誤：https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_1_Harbour_Road_%E8%8F%B2%E6%9E%97%E6%98%8E%E9%81%93_Fleming_Road_%E6%9C%83%E5%B1%95%E5%BB%A3%E5%A0%B4%E8%BE%A6%E5%85%AC%E5%A4%A7%E6%A8%93_Convention_Plaza_Office_Tower_name_sign_July_2020_SS2.jpg |
| ROAD會展廣場辦公大樓港灣道1號 | 另有來源 | 清單把三行接在一起；on20 逐行讀到，內容無誤：https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_1_Harbour_Road_%E8%8F%B2%E6%9E%97%E6%98%8E%E9%81%93_Fleming_Road_%E6%9C%83%E5%B1%95%E5%BB%A3%E5%A0%B4%E8%BE%A6%E5%85%AC%E5%A4%A7%E6%A8%93_Convention_Plaza_Office_Tower_name_sign_July_2020_SS2.jpg |

### 量色

| 材料 | 照片 | 照片顏色 | 模型顏色 | 差別 | 說明 |
|---|---|---|---|---|---|
| 塔身玻璃（西南） | [2023-03-05](https://commons.wikimedia.org/wiki/File:HK_WCN_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_Harbour_Road_bus_stop_n_hotel_facade_March_2023_Px3_02.jpg) | #a3a4b0 | #93a2b2 | 大：太乾淨：大片深淺起伏 2.1，照片 13.6，缺污漬、水痕或修補的色差 | 照片受下午直射陽光，框內還有對面樓的倒影和樹枝；模型的天色沒有雲。 |
| 裙樓石帶 | [2023-03-05](https://commons.wikimedia.org/wiki/File:HK_WCN_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_Harbour_Road_bus_stop_n_hotel_facade_March_2023_Px3_02.jpg) | #aaafb3 | #8a8e91 | 太暗：亮度 59，照片 71（先確認兩邊同是受光面或同是陰影） | 照片受下午直射陽光，亮度因此較高；框只有幾個像素高。 |
| 君悅正面玻璃 | [2015-07-17](https://commons.wikimedia.org/wiki/File:Grand_Hyatt_Hong_Kong_%28clear_view%29.JPG) | #babebe | #9ba3a8 | 太暗：亮度 66，照片 77（先確認兩邊同是受光面或同是陰影） | 照片是陰天逆着白天空，玻璃映出整片白雲；模型的天色較藍。 |
| 連接段綠玻璃 | [2015-07-17](https://commons.wikimedia.org/wiki/File:Grand_Hyatt_Hong_Kong_%28clear_view%29.JPG) | #75837d | #5e6767 | 太暗：亮度 42，照片 53（先確認兩邊同是受光面或同是陰影） | — |
| 石材 | [2021-08-06](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_North_Harbour_Road_Central_Plaza_flagpoles_HKCEC_Convention_Tower_%E8%8F%B2%E6%9E%97%E6%98%8E%E9%81%93_Fleming_Road_North_August_2021_SS2.jpg) | #a2a2a5 | #a8a29b | 大：色相偏黃，照片偏藍紫；太乾淨：大片深淺起伏 0.7，照片 5.9，缺污漬、水痕或修補的色差 | 色調差約三度，亮度相同；起伏主要是照片壓縮後的噪點和對面的反光。 |
| 百葉 | [2021-08-06](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_North_Harbour_Road_Central_Plaza_flagpoles_HKCEC_Convention_Tower_%E8%8F%B2%E6%9E%97%E6%98%8E%E9%81%93_Fleming_Road_North_August_2021_SS2.jpg) | #676567 | #747271 | 大：太乾淨：大片深淺起伏 3.2，照片 11.7，缺污漬、水痕或修補的色差；太平滑：細紋理 3.1，照片 20.3 | 照片的細紋理是橫葉片的條紋；模型有葉片明暗，但葉片較疏，這個距離對比仍較弱。 |
| 區旗紅色 | [2021-07-28](https://commons.wikimedia.org/wiki/File:HK_WCD_Wan_Chai_North_Renaissance_Harbour_View_Hotel_n_red_flagpole_July_2021_SS2.jpg) | #c50e30 | #bf0028 | 接近 | — |
| 石柱 | [2021-07-28](https://commons.wikimedia.org/wiki/File:HK_WCD_Wan_Chai_North_Renaissance_Harbour_View_Hotel_n_red_flagpole_July_2021_SS2.jpg) | #c9c6c3 | #b2b3b1 | 太乾淨：大片深淺起伏 1.3，照片 3.4，缺污漬、水痕或修補的色差 | 照片曝光偏高，天空已過白；柱面起伏是雨痕和花崗石粒。 |

## 空間抽查

測最容易做錯的位置，寫法見[空間抽查](../QUALITY.md#程式先查的錯)。入口那一行：遠景版本在 91 米碰到凹廊盡頭的暗牆；近景版本穿過盡頭的玻璃，在 96.5 米碰到店舖後牆（店深 5.5 米），所以上限是 97 米。

| 判據 | 起點 x,y,z | 方向 x,y,z | 最短米 | 最長米 |
|---|---|---|---|---|
| 港灣道入口的門洞通透，牆不封口 | 3,4,60 | 0,0,-1 | 25 | 97 |
| 門廊底面約 22.9 米 | 3,12,45 | 0,1,0 | 9 | 12 |
| 西面車道上方挑出 19 米 | -98,6,-20 | 0,1,0 | 12 | 14 |
| 連接段底下可以行車 | 20,2,-90 | 0,1,0 | 6 | 7.5 |
| 東南角柱廊通透，量到柱後的牆 | 104,2,41 | -0.707,0,-0.707 | 4 | 10 |
| 萬麗大堂吧下的柱廊高 4.2 米 | 99,2,-31 | 0,1,0 | 1.8 | 2.4 |

## 現況

- 獨立複核兩輪：第一輪 3/5，27 項；第二輪 3.5/5，確認 12 項，其餘 21 項在第二輪之後才改，只由製作者對着同一張照片核對，沒有再請人複核；上面「逐項結論」是第二輪當時的判斷。新舊盲比（和第二輪複核時的版本比）：第一次新版 18 勝 5 負，輸的是塔樓凹縫和港灣道轉角；兩處改過後，另一位評審看這五個機位，新版全勝。港灣道轉角（hr21a）原來的機位估錯，第二次用重算的機位，不能和第一次直接比。盲比只說哪一版較像，不等於複核。與 24 張有日期的照片對照過（2005 至 2026 年，主要是 2021 年以後）；七張遠景的機位由量到的牆角求解，其餘是大致同角度。
- 自評相似程度（5 分最像）：東南全景 4、西南 4、西北 4、君悅遠景 4、君悅西北角 3.5、南牆 4、港灣道入口 4、萬麗東北角 4、辦公樓東南角 3.5、連接段東面 3.5、天橋門 4、雕塑 3.5。這是製作者自己的看法。
- 仍然不同：照片裏玻璃映出的雲和對面樓更清楚；弧形玻璃後的大堂比照片暗；百葉片在遠處的條紋比照片淡；雕塑的扭面只是近似；牆字用相近字體。
- 會展飛鳥標誌：只做港灣道入口石牆上那一個，按 2021 年 7 月 16 日的照片。酒店徽號、港鐵標誌和商戶名不做；天橋門的牌按 2026 年 9 月的照片，原來的 ARTONE 已經沒有。
- 辦公樓柱上五句字：2020 年 7 月 14 日的近照讀得到，保留。
- 刪去：港灣道邊五支旗杆（只有 2005 年照片有）；萬麗掛兩面紅旗，按 2021 年 7 月；後面一面的圖案被擋，留素色。旗杆和大柱之間有約 13 厘米空隙，照片如此。
- 入口大堂：金色弧頂、燈組、風口和玻璃旁的淺色天花槽按 2021 年 7 月照片，暖色細條燈和四盆植物按 2005 年照片；2005 年的藍色背景板是當日活動的，不做。扶手梯、木牆和夾層沒有照片，未核實；其他陳設沒有照片，所以留空。
- 天台吊臂：按 2015 年 7 月 17 日兩張照片，君悅一組兩支、會景閣低座一支、高座一台連灰箱；低座那一支離邊多遠是估計。照片裏高座外牆掛着的吊籃是臨時的，不做。
- 平台花園：依據只有官方三維模型的屋頂圖，沒有日期；樹種、滑梯和傢具是推斷。
- 君悅拱門外觀的最近照片是 2007 年，2024 年 5 月的室內照片仍見到同一個拱門；門外的盆栽和木牆近況未核實。
- 推斷：北面玻璃牆後的陳設、萬麗大堂、西面車道高度、天台細件；連接段底下的柱和牆按官方模型，只有東端見於照片，其餘的深色、連接段天台的板縫和污漬都是推斷。
- 天橋層兩個門口外面由灣仔區做：南門橋面 6.1 米、闊 7.9 米，東門 7.5 米、闊 5.9 米，與交給街區的接口表一致。
- 欠地面：`inspect` 報告約 29% 的牆（約 1520 米，連同連接段底下的牆）外面沒有地，由灣仔區的路面接上；這裏不鋪假地面。地盤邊也因此是硬邊。街區進入 `main` 後在 `landmark.json` 加 `"streets"`，單體檢視便會鋪上地面。
- 中庭連接段和新翼的接口：兩座一起看過，西面 215°、東面 120°、兩邊街上，東面沒有縫，西面基座貼到西廳玻璃。地圖每度緯度比實地長約 0.4%，新翼因此比官方模型偏北約 1 米，連接段伸過去接上；新翼不用再移。屋頂的高低差照官方模型：連接段 37.4、40.4、47.9 米，上面的新翼屋頂約 50 至 62 米。接口另經獨立複核：已修正，餘下是中等差別；底下通道、東面橫帶、下緣和北端、三片翼簷其後照 2016、2019、2021 年照片改過，只由製作者核對；和新翼未合併的版本（27019c7）一起再看過一次，接合處沒有縫。
- 建造時間（瀏覽器，同一部電腦）：近景由約 1.0 秒減至約 0.5 秒。最重的一步是共用的水痕圖，5,134 道窗台有八成在塔身，畫出來看不見，現在塔身不參與；14 個機位前後對照，只有東北斜牆的錯位陰影明顯不同，其後已修正。餘下主要是水痕圖約 0.19 秒和立體字約 0.11 秒。
- 沒有做的檢查：真機、整張地圖、政府航拍圖（伺服器沒有回應）。
