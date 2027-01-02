# concordia-plaza · 工作筆記

流程見 [AGENTS.md](../../AGENTS.md)。未核實的寫「未核實」，不要填造數字。

## 範圍

康宏廣場（Concordia Plaza），尖沙咀東科學館道 1 號。重現 2022 至 2026 年的樣子：塔樓、黑石平台、地面巴士總站的開口、自己的樓梯和簷篷。不包括行人路、馬路、樹和新東海商業中心。沒有天橋接入。

原點：114.17847, 22.30198，科學館道路面（主水平基準以上 4.7 米）。+X 沿塔樓南面，+Z 向南南西。

## 證據

| 資料 | 連結 | 它能確立甚麼 | 可靠程度、年代 |
|---|---|---|---|
| 樓宇記錄（塔樓、平台兩個輪廓，頂高和層數） | [地政總署樓宇記錄](https://portal.csdi.gov.hk/) | 平面、朝向、高度；本筆記的模型高度由路面 4.7 米起計 | 高；塔樓記錄 2006 年更新 |
| 官方三維模型 | [地政總署三維模型（Open3Dhk）](https://3d.map.gov.hk/) | 每面凹凸、樓頂分級、窗距、平台開口，用 `npm run ruler -- concordia-plaza --datum 4.7 --faces` 正視量度；貼圖顏色偏暗，不用來定色 | 高；貼圖無日期 |
| 科學館道正面，晴天 | [2022-05](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Concordia_Plaza_Road_May_2022_Px3_02.jpg)、[2022-05](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Road_Concordia_Plaza_May_2022_Px3_03.jpg) | 粉紅與藍的顏色、金字、平台 | 高 |
| 西北街角和圖書館門口，晴天 | [2022-05](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Road_Concordia_Plaza_Public_Library_May_2022_Px3_03.jpg)、[2022-05](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Road_Concordia_Plaza_Public_Library_May_2022_Px3_01.jpg) | 黑石、橫帶、窗、七個凹龕、樓梯、招牌字 | 高 |
| 科學館道黃昏 | [2022-11](https://commons.wikimedia.org/wiki/File:HK_%E5%B0%96%E6%B2%99%E5%92%80%E6%9D%B1_TST_East_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_1_Science_Museum_Road_%E5%BA%B7%E5%AE%8F%E5%BB%A3%E5%A0%B4_Concordia_Plaza_November_2022_Px3.jpg)、[2022-11](https://commons.wikimedia.org/wiki/File:HK_%E5%B0%96%E6%B2%99%E5%92%80%E6%9D%B1_TST_East_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_1_Science_Museum_Road_%E5%BA%B7%E5%AE%8F%E5%BB%A3%E5%A0%B4_Concordia_Plaza_%E5%B0%96%E6%B2%99%E5%92%80%E6%9D%B1%E5%B7%B4%E5%A3%AB%E7%B8%BD%E7%AB%99_Tsim_Sha_Tsui_East_Bus_Terminus_November_2022_Px3_02.jpg)、[2022-11](https://commons.wikimedia.org/wiki/File:HK_%E5%B0%96%E6%B2%99%E5%92%80%E6%9D%B1_TST_East_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_1_Science_Museum_Road_%E5%BA%B7%E5%AE%8F%E5%BB%A3%E5%A0%B4_Concordia_Plaza_%E5%B0%96%E6%B2%99%E5%92%80%E6%9D%B1%E5%B7%B4%E5%A3%AB%E7%B8%BD%E7%AB%99_Tsim_Sha_Tsui_East_Bus_Terminus_November_2022_Px3.jpg) | 正門內部、巴士車口、窗內 | 高 |
| 暢運道一面，陰天黃昏 | [2021-12](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%9A%A2%E9%81%8B%E9%81%93_Cheong_Wan_Road_Concordia_Plaza_December_2021_SS2_01.jpg)、[2021-12](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%9A%A2%E9%81%8B%E9%81%93_Cheong_Wan_Road_Concordia_Plaza_December_2021_SS2_03.jpg) | 藍座、凹角、樓腳 | 高 |
| 東面，晴天和陰天 | [2020-07](https://commons.wikimedia.org/wiki/File:New_East_Ocean_Centre_202007.jpg)、[2021-05](https://commons.wikimedia.org/wiki/File:Cheong_Wan_Road_Flyover.jpg) | 橫紋、樓頂、東北段 | 中；2020、2021 年 |
| 由歷史博物館平台看，背光 | [2022-05](https://commons.wikimedia.org/wiki/File:HK_TST_East_HKMH_%E9%A6%99%E6%B8%AF%E6%AD%B7%E5%8F%B2%E5%8D%9A%E7%89%A9%E9%A4%A8_Hong_Kong_Museum_of_History_May_2022_Px3_01.jpg) | 橫紋、深色 | 高 |
| 北面巴士總站，正面 | [2007-11](https://commons.wikimedia.org/wiki/File:HK_TsimShaTsuiEast_BusTerminal.JPG) | 桁架、巴士位上面的開放走廊、黃色風管、黑石柱 | 中；年代舊 |
| 暢運道轉角 | [2013-10](https://commons.wikimedia.org/wiki/File:Science_Museum_Road_near_Cheong_Wan_Road_(Hong_Kong).jpg)、[2008-07](https://commons.wikimedia.org/wiki/File:HK_Hung_Hom_Concordia_Plaza_TST_East_Science_Museum_Road.JPG) | 弧形立面上屋形相交的金色格柵、平台欄杆 | 中 |
| 圖書館門口近照 | [2020-10](https://commons.wikimedia.org/wiki/File:ITsim_Sha_Tsui_LibraryMG_20201015_154210.jpg) | 黑色三角簷底、門、樓梯和館名字樣 | 高 |
| 康達徑 | [2026-08](https://commons.wikimedia.org/wiki/File:Hong_Tat_Path_2026.jpg) | 東北段金飾、停車場入口 | 高；最新 |

還缺甚麼：北面巴士通道和桁架 2007 年以後的近照（2007 年的一張是唯一正面，不知道今日還在不在）；正門大堂平面；2023 年以後的塔樓近照（2026 年只有康達徑一張見到一角）；落成年份和建築師的可讀來源（搜尋摘要寫 1994 年、樓高 92.6 米、28 層，原文打不開，未核實）。

照片機位用平台和樓頂的已知角點反算：西北街角一張 12 點平均誤差 2.7 像素，科學館道正面 9 點 7.4 像素，其餘 7 至 13 像素（照片闊 1280）。

## 特徵表

★ 是只有這裏才有的。高度由科學館道路面起計。

| 特徵 | 必須做到 | 出處 | 依據 | 做法 | 結果 |
|---|---|---|---|---|---|
| ★ 半座粉紅、半座藍的鏡面玻璃 | 平面是兩個切角方塊互相咬合：西北一座藍，東南一座粉紅。粉紅映天空約 #e0b0c4，仰望轉紫 #cb9cbf；藍約 #6fa4c9，仰望 #4a8cba；低處映出對面樓羣的深色。陰天較淡，背光時深藍和深紫 | [2022-05](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Concordia_Plaza_Road_May_2022_Px3_02.jpg)、[2020-07](https://commons.wikimedia.org/wiki/File:New_East_Ocean_Centre_202007.jpg)、[2021-05](https://commons.wikimedia.org/wiki/File:Cheong_Wan_Road_Flyover.jpg)（陰天）、[2022-05](https://commons.wikimedia.org/wiki/File:HK_TST_East_HKMH_%E9%A6%99%E6%B8%AF%E6%AD%B7%E5%8F%B2%E5%8D%9A%E7%89%A9%E9%A4%A8_Hong_Kong_Museum_of_History_May_2022_Px3_01.jpg)（背光） | 照片 | `HK_PROPS.cladding` 的 `glass`，兩色各自給 sky、up、town；東面對着新東海商業中心，另給距離和高度 | 待核 |
| ★ 兩色交界的橫紋 | 東北和西南兩個交界各一個多角凸位，高 20.5 至 90 米，粉紅藍相間共 41 格（21 粉紅、20 藍，上下都是粉紅），每格 1.695 米，兩格一層 3.39 米；每條縫有金色橫線 | [2020-07](https://commons.wikimedia.org/wiki/File:New_East_Ocean_Centre_202007.jpg)、[2022-05](https://commons.wikimedia.org/wiki/File:HK_TST_East_HKMH_%E9%A6%99%E6%B8%AF%E6%AD%B7%E5%8F%B2%E5%8D%9A%E7%89%A9%E9%A4%A8_Hong_Kong_Museum_of_History_May_2022_Px3_01.jpg)、[地政總署三維模型（Open3Dhk）](https://3d.map.gov.hk/) | 量度 | `stripe()`，兩張照片和三維模型各數一次 | 待核 |
| ★ 階梯形樓頂和切角 | 藍座頂 96.9 至 97 米，粉紅座 96.15 米；東南角在 83.2 米和 90.1 米各縮一級，中間留一條尖角柱升回 96 米；兩色之間的凹口斜落到約 95.2 米 | [地政總署三維模型（Open3Dhk）](https://3d.map.gov.hk/)、[2022-05](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Concordia_Plaza_Road_May_2022_Px3_02.jpg)、[2021-05](https://commons.wikimedia.org/wiki/File:Cheong_Wan_Road_Flyover.jpg) | 量度 | 高低圈 `R`，每個角有自己的頂高 | 待核 |
| ★ 四條三角形尖鰭 | 四面各一條，凸出 1.5 米，頂 93.6 至 95 米斜削；藍座北、西兩條一直落到 14 至 15.8 米，垂在黑石牆前，底下是金色三角框 | [2022-05](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Road_Concordia_Plaza_Public_Library_May_2022_Px3_03.jpg)、[2021-12](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%9A%A2%E9%81%8B%E9%81%93_Cheong_Wan_Road_Concordia_Plaza_December_2021_SS2_03.jpg)、[地政總署三維模型（Open3Dhk）](https://3d.map.gov.hk/) | 量度 | `fin()` | 待核 |
| ★ 西北角的凹角和吊着的方角 | 凹角每邊 5.9 米，兩面玻璃互相映照，明顯較深（約 #2e4662）；81.3 米以上吊着一個方角，底面黑色，尖頂 98.4 米，是全樓最高 | [2021-12](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%9A%A2%E9%81%8B%E9%81%93_Cheong_Wan_Road_Concordia_Plaza_December_2021_SS2_01.jpg)、[2021-12](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%9A%A2%E9%81%8B%E9%81%93_Cheong_Wan_Road_Concordia_Plaza_December_2021_SS2_03.jpg)、[地政總署三維模型（Open3Dhk）](https://3d.map.gov.hk/) | 量度 | `recess` 玻璃，方角底面 81.3 米 | 待核 |
| ★ 黑石平台上的金色管飾 | 科學館道一面九組、西面四組、北面四組、東北一段五組：兩條金管夾橫檔像梯子，頂上一個沙漏形三角，頂高約 11.6 米，旁邊是一排排金色橫條的窗 | [2022-05](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Road_Concordia_Plaza_Public_Library_May_2022_Px3_03.jpg)、[2022-11](https://commons.wikimedia.org/wiki/File:HK_%E5%B0%96%E6%B2%99%E5%92%80%E6%9D%B1_TST_East_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_1_Science_Museum_Road_%E5%BA%B7%E5%AE%8F%E5%BB%A3%E5%A0%B4_Concordia_Plaza_%E5%B0%96%E6%B2%99%E5%92%80%E6%9D%B1%E5%B7%B4%E5%A3%AB%E7%B8%BD%E7%AB%99_Tsim_Sha_Tsui_East_Bus_Terminus_November_2022_Px3_02.jpg)、[2022-05](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Road_Concordia_Plaza_May_2022_Px3_03.jpg)、[2026-08](https://commons.wikimedia.org/wiki/File:Hong_Tat_Path_2026.jpg) | 照片 | `ladder()`，位置由三維模型正視圖量 | 待核 |
| ★ 金色大字「Concordia Plaza」 | 手寫花體立體字，闊約 20.5 米、高 12.9 至 16.5 米，在科學館道正門上方，左邊接一條金色橫樑（14.6 至 15.95 米，由街角連到字旁） | [2022-05](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Concordia_Plaza_Road_May_2022_Px3_02.jpg)、[2022-05](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Road_Concordia_Plaza_May_2022_Px3_03.jpg)、[2022-11](https://commons.wikimedia.org/wiki/File:HK_%E5%B0%96%E6%B2%99%E5%92%80%E6%9D%B1_TST_East_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_1_Science_Museum_Road_%E5%BA%B7%E5%AE%8F%E5%BB%A3%E5%A0%B4_Concordia_Plaza_November_2022_Px3.jpg) | 照片 | 草模先用近似字體佔位；細部階段按照片描字形 | 待核 |
| ★ 正門的圓形玻璃大堂 | 大開口闊約 21 米、高 9.95 米，裏面是向外彎的玻璃大堂，黑石柱和金色格子窗相間；右邊三度金框門，上面一塊黑石簷篷；前面一條黑色圓柱 | [2022-05](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Road_Concordia_Plaza_May_2022_Px3_03.jpg)、[2022-11](https://commons.wikimedia.org/wiki/File:HK_%E5%B0%96%E6%B2%99%E5%92%80%E6%9D%B1_TST_East_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_1_Science_Museum_Road_%E5%BA%B7%E5%AE%8F%E5%BB%A3%E5%A0%B4_Concordia_Plaza_November_2022_Px3.jpg) | 照片 | `HALL`，平面由照片推出，未量度 | 待核 |
| ★ 北面的金色空間桁架 | 巴士通道上方的立體桁架，上弦約 16.6 米、下弦約 12.1 米，長約 24 米，節點相隔約 3 米，離牆約 1.6 米（由它在石面的倒影推算）；前面伸出多少是推斷 | [2007-11](https://commons.wikimedia.org/wiki/File:HK_TsimShaTsuiEast_BusTerminal.JPG)、[2021-12](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%9A%A2%E9%81%8B%E9%81%93_Cheong_Wan_Road_Concordia_Plaza_December_2021_SS2_03.jpg)、[2021-05](https://commons.wikimedia.org/wiki/File:Cheong_Wan_Road_Flyover.jpg)、[地政總署三維模型（Open3Dhk）](https://3d.map.gov.hk/) | 照片 | `H` 前面的桁架，格數未數清 | 待核 |
| 位置與朝向 | 原點 114.17847, 22.30198；南北向面偏 15.8 度；科學館道正面由 (-38.4, 11.2) 到 (26.6, 52.5)，長 77 米 | [地政總署樓宇記錄](https://portal.csdi.gov.hk/)、[OpenStreetMap](https://www.openstreetmap.org/relation/16118767) | 量度 | `heading` 15.8 | 待核 |
| 總高、層數、層高 | 最高 98.4 米（離科學館道路面），主屋頂女兒牆 97 米，平台頂 17.6 至 19.6 米。官方記錄塔樓 21 層、頂 98.3 米（主水平基準以上），平台 5 層；照片數到橫紋 20 層半，上面再有約 2 層。標準層 3.39 米 | [地政總署樓宇記錄](https://portal.csdi.gov.hk/)、[地政總署三維模型（Open3Dhk）](https://3d.map.gov.hk/)、[2020-07](https://commons.wikimedia.org/wiki/File:New_East_Ocean_Centre_202007.jpg)、[2022-05](https://commons.wikimedia.org/wiki/File:HK_TST_East_HKMH_%E9%A6%99%E6%B8%AF%E6%AD%B7%E5%8F%B2%E5%8D%9A%E7%89%A9%E9%A4%A8_Hong_Kong_Museum_of_History_May_2022_Px3_01.jpg) | 量度 | 記錄的 93.6 米是屋面層，女兒牆再高 3 米多 | 待核 |
| 每面的開間和闊度 | 每塊玻璃闊約 1.21 米、高 1.695 米；南面左半 12.7 米十格半；金啡色直條比橫縫明顯 | [地政總署三維模型（Open3Dhk）](https://3d.map.gov.hk/)、[2022-05](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Road_Concordia_Plaza_Public_Library_May_2022_Px3_03.jpg) | 量度 | `BAY`、`ROW`；直條在近景做實體 | 待核 |
| 主要牆面：材料、顏色、舊痕 | 拋光黑花崗石，映天時灰藍（約 #8b9397），低處近黑帶啡；兩條灰色橫帶在 14 至 15 米和約 6 至 6.9 米；凹龕和壓頂下有淺灰水痕 | [2022-05](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Road_Concordia_Plaza_Public_Library_May_2022_Px3_03.jpg)、[2022-05](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Road_Concordia_Plaza_May_2022_Px3_03.jpg)、[2022-11](https://commons.wikimedia.org/wiki/File:HK_%E5%B0%96%E6%B2%99%E5%92%80%E6%9D%B1_TST_East_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_1_Science_Museum_Road_%E5%BA%B7%E5%AE%8F%E5%BB%A3%E5%A0%B4_Concordia_Plaza_%E5%B0%96%E6%B2%99%E5%92%80%E6%9D%B1%E5%B7%B4%E5%A3%AB%E7%B8%BD%E7%AB%99_Tsim_Sha_Tsui_East_Bus_Terminus_November_2022_Px3_02.jpg) | 照片 | `cladding.tile`，光澤重 | 待核 |
| 科學館道上段七個凹龕 | 高 16.1 至 18.4 米，闊約 1.95 米，相距 2.535 米，第一個由 x -35.95 開始；三維模型只見六個，照片清楚是七個 | [2022-05](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Road_Concordia_Plaza_Public_Library_May_2022_Px3_03.jpg)、[2022-11](https://commons.wikimedia.org/wiki/File:HK_%E5%B0%96%E6%B2%99%E5%92%80%E6%9D%B1_TST_East_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_1_Science_Museum_Road_%E5%BA%B7%E5%AE%8F%E5%BB%A3%E5%A0%B4_Concordia_Plaza_%E5%B0%96%E6%B2%99%E5%92%80%E6%9D%B1%E5%B7%B4%E5%A3%AB%E7%B8%BD%E7%AB%99_Tsim_Sha_Tsui_East_Bus_Terminus_November_2022_Px3_02.jpg) | 量度 | 由照片機位反算 | 待核 |
| 玻璃與金屬 | 舊幕牆的倒影有波浪；十多塊灰色的替換玻璃和幾扇打開的窗；夜間有零散亮燈 | [2022-05](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Concordia_Plaza_Road_May_2022_Px3_02.jpg)、[2022-11](https://commons.wikimedia.org/wiki/File:HK_%E5%B0%96%E6%B2%99%E5%92%80%E6%9D%B1_TST_East_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_1_Science_Museum_Road_%E5%BA%B7%E5%AE%8F%E5%BB%A3%E5%A0%B4_Concordia_Plaza_%E5%B0%96%E6%B2%99%E5%92%80%E6%9D%B1%E5%B7%B4%E5%A3%AB%E7%B8%BD%E7%AB%99_Tsim_Sha_Tsui_East_Bus_Terminus_November_2022_Px3_02.jpg) | 照片 | `tilt`、`bow`；替換玻璃和開窗留到細部 | 待核 |
| 入口與地面層 | 地面是巴士總站，科學館道有兩個車口（闊約 6 米和 11 米，高約 5.9 米），黃色風管和磚柱；西北街角是尖沙咀公共圖書館入口，三角形簷底；兩條外樓梯上二樓平台；東北段兩個停車場入口 | [2022-05](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Road_Concordia_Plaza_May_2022_Px3_03.jpg)、[2022-05](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Road_Concordia_Plaza_Public_Library_May_2022_Px3_03.jpg)、[2022-05](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Road_Concordia_Plaza_Public_Library_May_2022_Px3_01.jpg)、[2026-08](https://commons.wikimedia.org/wiki/File:Hong_Tat_Path_2026.jpg) | 照片 | `PLOT`、`flight()`、`E`；柱和風管的位置是推斷 | 待核 |
| 屋頂 | 塔頂中間一座機房到 97.2 米，六組冷卻機每組 8 乘 2 把橙紅風扇；平台是紅白格磚停車場，兩級 15.1 和 17.2 米 | [地政總署三維模型（Open3Dhk）](https://3d.map.gov.hk/) | 量度 | `HOUSE`、六組冷卻機、`UP`；三維模型的貼圖沒有日期 | 待核 |
| 周邊：街道、樹、鄰樓 | 東南一面整幅貼着新東海商業中心；科學館道、康達徑和暢運道、樹和行人路由街區 east-tst 做；沒有天橋接入這座樓 | [OpenStreetMap](https://www.openstreetmap.org/relation/16118767)、[2026-08](https://commons.wikimedia.org/wiki/File:Hong_Tat_Path_2026.jpg) | 照片 | 只做自己的地面、樓梯和車口 | 待核 |

## 空間抽查

| 判據 | 起點 x,y,z | 方向 x,y,z | 最短米 | 最長米 |
|---|---|---|---|---|
| 科學館道大車口沒有封死，望得入巴士總站 | -9,3,45 | .536,0,-.844 | 18 | 90 |

## 現況

草模完成，等用戶看過才做細部。遠景 1.4 萬個三角面、29 次繪製；近看 2 萬個。

和照片比之後改了甚麼：

- 金色橫樑由方柱改為楔形，前唇薄，底面斜落到牆；上面的凹龕由六個改為七個，底是斜面。
- 正門大堂由兩張照片的機位反算重新定位，向左移並加大；圓柱和尖角簷篷一併改。門窗改為深色玻璃加金框。
- 巴士位上面由玻璃窗改為開放走廊；桁架由平面改為立體，節點由 2 米改為 3 米。
- 弧形立面的金色格柵改為三個屋形相交。
- 黑石減光澤，底部的鋸齒狀倒影大致消失；玻璃減去不合理的白色高光。

和官方三維模型比：由四面外望塔樓取 770 點，760 點相差半米以內，其餘 10 點全在東邊尖鰭的邊緣。`ruler` 仍列出六幅相差 1.2 至 2.1 米或找不到的牆，是兩座方塊互相咬合、外面看不見的內牆。樓頂和平台各級相差 0.2 米以內，只有塔樓中間一小塊（28 平方米）低 0.8 米。

自評相似度（5 分最高，草模，自己看，未經複核）：科學館道正面 3.5，正門 3，圖書館轉角 3.5，巴士出口 3，暢運道一面 4，東面 3.5，北面 2.5，暢運道轉角 2.5。

還有差異，留待細部：

- 金字是佔位字體。真字較肥、有花尾、是立體字，要照 2022 年的照片手畫。
- 黑石倒影太少：真石面映出天空和對面樓的窗。共用石面不能調每塊石歪多少，光澤一高，倒影就變成鋸齒。
- 粉紅玻璃太均勻，照片由上面淡粉紅漸變到下面紫色，也見到每塊的差別。
- 圖書館字樣「尖沙咀公共圖書館 TSIM SHA TSUI PUBLIC LIBRARY」有 2020 和 2022 年的照片為證，未做。圖書館樓梯矮牆的平段、告示板、門前燈也未做。
- 尖鰭底下的金色三角框太簡單；正門大堂裏面的樓梯和燈未做。
- 西北弧形立面和西面牆之間仍有約 10 厘米縫。
- 巴士總站裏面的柱位和風管位置是推斷。

未核實：兩個巴士開口哪個進哪個出；落成年份和建築師；桁架今日是否仍在；正門大堂的平面（機位反算，誤差約半米）；屋頂設備的年代。
