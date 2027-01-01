# convention-plaza · 工作筆記

流程見 [AGENTS.md](../../AGENTS.md)。未核實的寫「未核實」，不要填造數字。

## 範圍

會展廣場，港灣道 1 號，即香港會議展覽中心舊翼和它上面的四座樓：君悅酒店、萬麗海景酒店、會展廣場辦公大樓、會景閣（官方記錄寫 The Dynasty Club）。重現 2021 至 2026 年的樣子。包括基座、兩個大門廊、平台花園、自己的車道，以及與新翼之間的中庭連接段；新翼是另一個地標（hkcec），街道和天橋由灣仔區做。

現在是**草模**：體量、高度、樓層、開口和主色，細節未做。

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
| 港灣道入口 | [2005-11-27](https://commons.wikimedia.org/wiki/File:HKCEC,_Harbour_Road_Entrance.jpg)、[2017-01-09](https://commons.wikimedia.org/wiki/File:Harbour_Road_Hong_Kong.jpg) | 門廊天花、弧形玻璃 | 中；2005 年的字未必還在 |
| 南牆底 | [2016-05-16](https://commons.wikimedia.org/wiki/File:Harbour_Road_Roadblock_20160516.jpg) | 停車場口、花槽 | 中 |
| 酒店入口 | [2007-06-23](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_Grand_Hyatt_Hong_Kong_JJ.JPG)、[2008-05-18](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_Renaissance_Harbour_View_Hotel_Frontdoor_2.JPG) | 兩間酒店的門口 | 低，近二十年前 |
| 擴建工程 | [2008-10](https://commons.wikimedia.org/wiki/File:HKCEC_Expansion_Project_200810.jpg) | 連接段未封前的北面石框 | 中 |
| 百科 | https://zh.wikipedia.org/wiki/香港會議展覽中心 、https://zh.wikipedia.org/wiki/會展廣場辦公大樓 | 1988 年 11 月 25 日開幕；伍振民建築師事務所設計 | 中 |

還缺甚麼：萬麗入口和君悅入口的近年照片；連接段東面、底下柱位；平台花園的近照；西面車道的高度。

## 特徵表

單位是米，x、z 是模型座標（+X 沿港灣道向東，+Z 向港灣道，−Z 向海）。

| 特徵 | 必須做到 | 出處 | 依據 | 做法 | 結果 |
|---|---|---|---|---|---|
| ★ 一座基座、四座削角塔 | 基座 211 × 98 米，頂 52 米；西南會景閣 164.7 米（西段只到 147.5 米）、西北君悅 132.4 米（東段 115.8 米）、東北萬麗 149.0 米（西段 121.3 米）、東南辦公樓 181.3 米；每座的角都切 45 度 | [地政總署建築物記錄](https://www.arcgis.com/home/item.html?id=2163df5803044dc3a8f6b6054092fc71)；`npm run ruler -- convention-plaza --datum 3.9 --faces`；[2026-09-11](https://commons.wikimedia.org/wiki/File:Convention_Plaza_11-09-2026%281%29.jpg) | 量度 | 輪廓逐點輸入，牆由共用的分條牆工法生成 | 符合：牆面與官方模型相差 0.2 米以內 |
| ★ 粗細相間的石帶 | 同一面牆上，石帶一段厚 1.3 米，另一段只厚 0.75 米，上面多一條窄玻璃；轉換位：會景閣南面 x −62、辦公樓南面 x 79 及東面 z 9.5、君悅西面 z −12.5、萬麗東面 z −15 | `npm run ruler -- convention-plaza --datum 3.9 --faces`；[2015-07-17](https://commons.wikimedia.org/wiki/File:Convention_Plaza_Apartments_%28clear_view%29.JPG)、[2023-03-05](https://commons.wikimedia.org/wiki/File:HK_WCN_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_Harbour_Road_bus_stop_n_hotel_facade_March_2023_Px3_02.jpg)、[2026-09-11](https://commons.wikimedia.org/wiki/File:Convention_Plaza_11-09-2026%281%29.jpg) | 量度 | 分條牆工法：每段牆有「薄」旗標 | 符合：轉換位按立面量度；萬麗北面的轉換位是推斷 |
| ★ 北面大玻璃牆與石框 | 石框 x −66.1 至 71.4 米，頂 49.4 米，向內退三級；玻璃由 12.7 米至 38 米，四條淺色橫線在 19、24、30、35 米；框腳逐級收窄 | [2019-01-30](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_%E7%81%A3%E4%BB%94%E5%8C%97_HKCEC_%E9%A6%99%E6%B8%AF%E6%9C%83%E5%B1%95_Convention_Road_Expo_Drive_January_2019_SSG_01.jpg)、[2008-10](https://commons.wikimedia.org/wiki/File:HKCEC_Expansion_Project_200810.jpg)；`npm run ruler -- convention-plaza --datum 3.9 --faces` | 量度 | 石框各級分別做；玻璃後面有深色襯底和燈 | 近似：石框、橫線和倒階都有，玻璃後面的鋼架和室內未做 |
| ★ 港灣道入口大門廊 | 門洞 x −20.7 至 26.7 米，底面 22.9 米高，兩側牆斜收；裏面一幅向外拱的弧形玻璃和石欄；上面大玻璃牆 23 至 43 米、百葉 45 至 48 米；石框腳有四級倒階；天花有深色雙線曲尺紋 | [2005-11-27](https://commons.wikimedia.org/wiki/File:HKCEC,_Harbour_Road_Entrance.jpg)、[2021-08-06](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_North_Harbour_Road_Central_Plaza_flagpoles_HKCEC_Convention_Tower_%E8%8F%B2%E6%9E%97%E6%98%8E%E9%81%93_Fleming_Road_North_August_2021_SS2.jpg)、[2017-01-09](https://commons.wikimedia.org/wiki/File:Harbour_Road_Hong_Kong.jpg)；`npm run ruler -- convention-plaza --datum 3.9 --faces` | 量度 | 專門做：弧面逐段、斜牆、倒階 | 近似：2005 年照片裏的弧形玻璃明顯較闊，西端似在 x −9 至 −15，官方模型是 −5.1；現按官方，待核實 |
| ★ 塔與塔之間的深縫 | 西面 z −3.8 至 −2.7 米、東面 z −3.4 至 −2.1 米，各一條深縫，深 2.2 米；西面 105 米、東面 117 米以下縫口斜開，轉換位伸出一個深色小箱 | [2023-03-05](https://commons.wikimedia.org/wiki/File:HK_WCN_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_Harbour_Road_bus_stop_n_hotel_facade_March_2023_Px3_02.jpg)、[2014-08-22](https://commons.wikimedia.org/wiki/File:Grand_Hyatt_Hong_Kong.JPG)、[2026-09-11](https://commons.wikimedia.org/wiki/File:Convention_Plaza_11-09-2026%281%29.jpg)；`npm run ruler -- convention-plaza --datum 3.9 --faces` | 量度 | 輪廓分上下兩段；縫底深色 | 近似：縫和小箱都有，縫內的橫帶未做 |
| ★ 西面柱廊與君悅車道 | 基座在 19.1 米以上挑出，下面一排圓柱，柱徑 1.6 米，約 8 條，間距約 11 米；車道在柱後穿過，次層石帶約 10.6 至 12.4 米 | [2014-08-22](https://commons.wikimedia.org/wiki/File:Grand_Hyatt_Hong_Kong.JPG)、[2019-01-30](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_%E7%81%A3%E4%BB%94%E5%8C%97_HKCEC_%E9%A6%99%E6%B8%AF%E6%9C%83%E5%B1%95_Convention_Road_Expo_Drive_January_2019_SSG_01.jpg)；`npm run ruler -- convention-plaza --datum 3.9 --faces` | 量度 | 圓柱、石帶、退入的玻璃 | 近似：柱位按官方模型；次層玻璃的曲折和車道高度是推斷 |
| ★ 平台西北角的斜置黑框 | 君悅西北切角前的平台邊，一排約 6 個深色斜置的框，約 53 至 58 米高 | [2014-08-22](https://commons.wikimedia.org/wiki/File:Grand_Hyatt_Hong_Kong.JPG)、[2019-01-30](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_%E7%81%A3%E4%BB%94%E5%8C%97_HKCEC_%E9%A6%99%E6%B8%AF%E6%9C%83%E5%B1%95_Convention_Road_Expo_Drive_January_2019_SSG_01.jpg) | 照片 | 專門做：斜板與支架；用途未核實 | 近似：數目 8 個按 2015 年照片，尺寸是估計 |
| ★ 平台花園、泳池、網球場 | 湖形泳池 x −17 至 29 米、z −37 至 −26 米；兒童水池 x −13 至 40 米、z 0 至 20 米；藍色腰果形泳池 x −51 至 −34 米；兩個網球場 x −9 至 65 米、z 24 至 43 米；中間木條頂涼亭；其餘是樹 | `npm run ruler -- convention-plaza --datum 3.9 --faces` 的屋頂圖；[2026-09-11](https://commons.wikimedia.org/wiki/File:Convention_Plaza_11-09-2026%281%29.jpg) | 量度 | 輪廓由屋頂正射圖讀出；樹用共用零件 | 近似：輪廓按屋頂圖；樹種、躺椅、遊樂設施未做 |
| 位置與朝向 | 原點 114.1729, 22.2811；+X 沿港灣道，方位 85.4 度；y 0 是街面，主水平基準以上 3.9 米 | [地政總署建築物記錄](https://www.arcgis.com/home/item.html?id=2163df5803044dc3a8f6b6054092fc71)；https://www.openstreetmap.org/#map=18/22.2811/114.1729 | 量度 | landmark.json | 符合 |
| 層高、層數 | 會景閣 3.029 米、36 條石帶；君悅 3.029 米；萬麗 3.02 米；辦公樓 3.221 米、39 條石帶 | `npm run ruler -- convention-plaza --datum 3.9 --faces`；[2026-09-11 辦公樓數到 38 至 39 條](https://commons.wikimedia.org/wiki/File:Convention_Plaza_11-09-2026%281%29.jpg) | 量度 | 石帶按層高生成 | 符合 |
| 基座石帶 | 東、南兩面由下至上 11 條，每條約 2.1 米，腳在 4.2、8.1、11.8、15.6、20.0、24.0、29.7、36.0、42.1、46.4、49.9 米；西面 7 條；頂上一格是深色直百葉；南牆 x 57.8 至 67 米全是橫百葉 | `npm run ruler -- convention-plaza --datum 3.9 --faces`；[2023-03-05](https://commons.wikimedia.org/wiki/File:HK_WCN_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_Harbour_Road_bus_stop_n_hotel_facade_March_2023_Px3_02.jpg)、[2021-08-06](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_North_Harbour_Road_Central_Plaza_flagpoles_HKCEC_Convention_Tower_%E8%8F%B2%E6%9E%97%E6%98%8E%E9%81%93_Fleming_Road_North_August_2021_SS2.jpg) | 量度 | 分條牆工法，東西兩張表 | 近似：最低三條按 2021 年照片重新量度，東面底層未有清楚照片 |
| 主色 | 石：灰米色，陰天近 #8c8a8b，日照下近 #edddc9；玻璃：藍灰鏡面，映天 #90b0d4，映樓 #49628a；百葉：深灰褐 #6e6f6e | [2023-03-05](https://commons.wikimedia.org/wiki/File:HK_WCN_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_Harbour_Road_bus_stop_n_hotel_facade_March_2023_Px3_02.jpg)、[2026-09-11](https://commons.wikimedia.org/wiki/File:Convention_Plaza_11-09-2026%281%29.jpg)、[2021-08-06](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_North_Harbour_Road_Central_Plaza_flagpoles_HKCEC_Convention_Tower_%E8%8F%B2%E6%9E%97%E6%98%8E%E9%81%93_Fleming_Road_North_August_2021_SS2.jpg) | 照片 | 共用幕牆 cladding.glass；石用 cladding.tile，顏色由照片讀取 | 近似：石色與 2021 年照片相差很小；舊痕未做 |
| 玻璃分格 | 辦公樓東南切角一層 18 格，每格約 1.34 米；會景閣西面約 23 格，每格約 1.14 米；酒店未數 | [2026-09-11](https://commons.wikimedia.org/wiki/File:Convention_Plaza_11-09-2026%281%29.jpg)、[2015-07-17](https://commons.wikimedia.org/wiki/File:Convention_Plaza_Apartments_%28clear_view%29.JPG) | 量度 | cladding.glass 的 pane | 近似：辦公樓、會景閣按照片數格，酒店借用會景閣的格距 |
| 與新翼之間的中庭連接段 | x −40 至 79 米，離地 8.6 米，中央頂 52 米，西邊逐級退到 37.3 米；西面綠玻璃、多重白色橫百葉 | [2019-01-30](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_%E7%81%A3%E4%BB%94%E5%8C%97_HKCEC_%E9%A6%99%E6%B8%AF%E6%9C%83%E5%B1%95_Convention_Road_Expo_Drive_January_2019_SSG_01.jpg)；`npm run ruler -- convention-plaza --datum 3.9 --faces` | 量度 | 新翼地標只做到 z −127，這裏補 z −51 至 −127 | 近似：西面按 2015、2019 年照片；東面和底下柱位未核實，玻璃後的斜撐未做 |
| 天橋接口 | 南門 x 78.3 至 86.2 米、橋面 6.1 米；東門 z 18.7 至 24.6 米、橋面 7.5 米；西面接花園，3.6 米 | `npm run ruler -- convention-plaza --datum 3.9 --faces`；[2023-03-05](https://commons.wikimedia.org/wiki/File:HK_WCN_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_Harbour_Road_bus_stop_n_hotel_facade_March_2023_Px3_02.jpg) | 量度 | 牆上開洞，門後有過廳；橋由灣仔區做 | 符合：三個接口已寫給灣仔區；西面接口闊度是推斷 |
| 萬麗入口（東北角底） | 15.7 米以上挑出，圓柱承托；入口在角下的車道旁，石楣上有酒店名 | [2008-05-18](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_Renaissance_Harbour_View_Hotel_Frontdoor_2.JPG) | 照片 | 草模只做洞口和柱；字待有近年照片才寫 | 近似：只有柱、次層和玻璃；招牌留空 |
| 塔頂 | 四座頂上都有一圈約 2.5 米闊的黃灰色走道，中間較低；辦公樓中央機房頂 181.3 至 182.8 米 | `npm run ruler -- convention-plaza --datum 3.9 --faces` 的屋頂圖 | 量度 | 邊環、低一級的天台面、機房 | 近似：高度符合，天台機器未做 |
| 周邊 | 灣仔區（n-wanchai）負責路、人行道、樹和天橋；這裏只做車道、門前地面、平台花園 | [地政總署建築物記錄](https://www.arcgis.com/home/item.html?id=2163df5803044dc3a8f6b6054092fc71)；https://www.openstreetmap.org/#map=18/22.2811/114.1729 | 推斷 | 地面只到 z 49.5、z −52、x 108.5 | 近似：等灣仔區的路面接上 |

## 空間抽查

測最容易做錯的位置，寫法見[空間抽查](../QUALITY.md#程式先查的錯)。

| 判據 | 起點 x,y,z | 方向 x,y,z | 最短米 | 最長米 |
|---|---|---|---|---|
| 港灣道入口的門洞通透，牆不封口 | 3,4,60 | 0,0,-1 | 25 | 95 |
| 門廊底面約 22.9 米 | 3,12,45 | 0,1,0 | 9 | 12 |
| 西面車道上方挑出 19 米 | -98,6,-20 | 0,1,0 | 12 | 14 |
| 連接段底下可以行車 | 20,2,-90 | 0,1,0 | 6 | 7.5 |

## 現況

- 草模。細節、近景件、招牌、夜景都未做。
- 草模與七張有日期的照片對照（2005 至 2026 年），機位由量到的牆角求解，五張的誤差在 1.7 至 3.8 像素；港灣道入口那一張求不準。
- 對照後改了：南牆最低三條石帶、南牆百葉範圍、西南切角第二行百葉、塔間縫的顏色和小箱、中庭連接段西面（原本照遠處估的翼形簷篷其實在 z −145 以北，已刪去）、黑框的大小和斜度。
- 新翼地標（hkcec）的連接段高 26 米，這裏按官方高度做到 37 至 52 米，z −127 有一級落差。
- 現有照片看不清東面底層、萬麗入口和西面車道，這些地方是推斷。
- 地面在地盤邊硬切，由灣仔區的路面接上。
- 沒有做的檢查：真機、整張地圖。
