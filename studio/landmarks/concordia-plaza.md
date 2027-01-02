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
| 巴士總站裏面 | [2020-09](https://commons.wikimedia.org/wiki/File:Tsim_Sha_Tsui_East_Bus_Terminus.jpg) | 黃色風管、包着黃鐵皮的柱、格柵、吊燈 | 高 |
| 北面車路和樓腳 | [2023-01](https://commons.wikimedia.org/wiki/File:AVBWU603_KMB_26_03-01-2023.jpg) | 巴士由北面入、黃磚牆、黑石柱 | 中；車擋住大部分 |
| 康達徑 | [2026-08](https://commons.wikimedia.org/wiki/File:Hong_Tat_Path_2026.jpg) | 東北段金飾、停車場入口 | 高；最新 |

還缺甚麼：北面巴士通道和桁架 2007 年以後的近照（2007 年的一張是唯一正面，不知道今日還在不在）；正門大堂平面；2023 年以後的塔樓近照（2026 年只有康達徑一張見到一角）；落成年份和建築師的可讀來源（搜尋摘要寫 1994 年、樓高 92.6 米、28 層，原文打不開，未核實）。

照片機位用平台和樓頂的已知角點反算：西北街角一張 12 點平均誤差 2.7 像素，科學館道正面 9 點 7.4 像素，其餘 7 至 13 像素（照片闊 1280）。

## 特徵表

★ 是只有這裏才有的。高度由科學館道路面起計。

| 特徵 | 必須做到 | 出處 | 依據 | 做法 | 結果 |
|---|---|---|---|---|---|
| ★ 半座粉紅、半座藍的鏡面玻璃 | 平面是兩個切角方塊互相咬合：西北一座藍，東南一座粉紅。粉紅映天空約 #e0b0c4，仰望轉紫 #cb9cbf；藍約 #6fa4c9，仰望 #4a8cba；低處映出對面樓羣的深色。陰天較淡，背光時深藍和深紫 | [2022-05](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Concordia_Plaza_Road_May_2022_Px3_02.jpg)、[2020-07](https://commons.wikimedia.org/wiki/File:New_East_Ocean_Centre_202007.jpg)、[2021-05](https://commons.wikimedia.org/wiki/File:Cheong_Wan_Road_Flyover.jpg)（陰天）、[2022-05](https://commons.wikimedia.org/wiki/File:HK_TST_East_HKMH_%E9%A6%99%E6%B8%AF%E6%AD%B7%E5%8F%B2%E5%8D%9A%E7%89%A9%E9%A4%A8_Hong_Kong_Museum_of_History_May_2022_Px3_01.jpg)（背光） | 照片 | `HK_PROPS.cladding` 的 `glass`，兩色各自給 sky、up、town；東面對着新東海商業中心，另給距離和高度 | 符合：89 上段 #edbdcc 對 #e7b9c7；下段偏淡，照片較多雲影 |
| ★ 兩色交界的橫紋 | 東北和西南兩個交界各一個多角凸位，高 20.5 至 90 米，粉紅藍相間共 41 格（21 粉紅、20 藍，上下都是粉紅），每格 1.695 米，兩格一層 3.39 米；每條縫有金色橫線 | [2020-07](https://commons.wikimedia.org/wiki/File:New_East_Ocean_Centre_202007.jpg)、[2022-05](https://commons.wikimedia.org/wiki/File:HK_TST_East_HKMH_%E9%A6%99%E6%B8%AF%E6%AD%B7%E5%8F%B2%E5%8D%9A%E7%89%A9%E9%A4%A8_Hong_Kong_Museum_of_History_May_2022_Px3_01.jpg)、[地政總署三維模型（Open3Dhk）](https://3d.map.gov.hk/) | 量度 | `stripe()`，兩張照片和三維模型各數一次 | 符合：41 格 |
| ★ 階梯形樓頂和切角 | 藍座頂 96.9 至 97 米，粉紅座 96.15 米；東南角在 83.2 米和 90.1 米各縮一級，中間留一條尖角柱升回 96 米；兩色之間的凹口斜落到約 95.2 米 | [地政總署三維模型（Open3Dhk）](https://3d.map.gov.hk/)、[2022-05](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Concordia_Plaza_Road_May_2022_Px3_02.jpg)、[2021-05](https://commons.wikimedia.org/wiki/File:Cheong_Wan_Road_Flyover.jpg) | 量度 | 高低圈 `R`，每個角有自己的頂高 | 符合：和官方模型相差 0.2 米內；凹口加玻璃頂 |
| ★ 四條三角形尖鰭 | 四面各一條，凸出 1.5 米，頂 93.6 至 95 米斜削；藍座北、西兩條一直落到 14 至 15.8 米，垂在黑石牆前，底下是金色三角框 | [2022-05](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Road_Concordia_Plaza_Public_Library_May_2022_Px3_03.jpg)、[2021-12](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%9A%A2%E9%81%8B%E9%81%93_Cheong_Wan_Road_Concordia_Plaza_December_2021_SS2_03.jpg)、[地政總署三維模型（Open3Dhk）](https://3d.map.gov.hk/) | 量度 | `fin()` | 符合；底下金框和射燈按 2022-05 近照 |
| ★ 西北角的凹角和吊着的方角 | 凹角每邊 5.9 米，兩面玻璃互相映照，明顯較深（約 #2e4662）；81.3 米以上吊着一個方角，底面黑色，尖頂 98.4 米，是全樓最高 | [2021-12](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%9A%A2%E9%81%8B%E9%81%93_Cheong_Wan_Road_Concordia_Plaza_December_2021_SS2_01.jpg)、[2021-12](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%9A%A2%E9%81%8B%E9%81%93_Cheong_Wan_Road_Concordia_Plaza_December_2021_SS2_03.jpg)、[地政總署三維模型（Open3Dhk）](https://3d.map.gov.hk/) | 量度 | `recess` 玻璃，方角底面 81.3 米 | 符合：方角和深色凹角俱在，10 厘米縫已封 |
| ★ 黑石平台上的金色管飾 | 科學館道一面九組、西面四組、北面四組、東北一段五組：兩條金管夾橫檔像梯子，頂上一個沙漏形三角，頂高約 11.6 米，旁邊是一排排金色橫條的窗 | [2022-05](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Road_Concordia_Plaza_Public_Library_May_2022_Px3_03.jpg)、[2022-11](https://commons.wikimedia.org/wiki/File:HK_%E5%B0%96%E6%B2%99%E5%92%80%E6%9D%B1_TST_East_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_1_Science_Museum_Road_%E5%BA%B7%E5%AE%8F%E5%BB%A3%E5%A0%B4_Concordia_Plaza_%E5%B0%96%E6%B2%99%E5%92%80%E6%9D%B1%E5%B7%B4%E5%A3%AB%E7%B8%BD%E7%AB%99_Tsim_Sha_Tsui_East_Bus_Terminus_November_2022_Px3_02.jpg)、[2022-05](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Road_Concordia_Plaza_May_2022_Px3_03.jpg)、[2026-08](https://commons.wikimedia.org/wiki/File:Hong_Tat_Path_2026.jpg) | 照片 | `ladder()`，位置由三維模型正視圖量 | 符合；街角兩窗加斜玻璃和三角層板 |
| ★ 金色大字「Concordia Plaza」 | 手寫花體立體字，闊約 20.6 米（官方正面貼圖，x 6.5 至 23.9）、高 12.9 至 16.5 米，在科學館道正門上方，左邊接一條金色橫樑（14.6 至 15.95 米，由街角連到字旁） | [2022-05](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Concordia_Plaza_Road_May_2022_Px3_02.jpg)、[2022-05](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Road_Concordia_Plaza_May_2022_Px3_03.jpg)、[2022-11](https://commons.wikimedia.org/wiki/File:HK_%E5%B0%96%E6%B2%99%E5%92%80%E6%9D%B1_TST_East_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_1_Science_Museum_Road_%E5%BA%B7%E5%AE%8F%E5%BB%A3%E5%A0%B4_Concordia_Plaza_November_2022_Px3.jpg) | 照片 | 草模先用近似字體佔位；細部階段按照片描字形 | 符合：兩張照片拉平後逐點描，再按官方正面的兩端拉到 20.6 米，突出牆面 0.36 米；金橫樑接到 C 字旁 |
| ★ 正門的圓形玻璃大堂 | 大開口闊約 21 米、高 9.95 米，裏面是向外彎的玻璃大堂，黑石柱和金色格子窗相間；右邊三度金框門，上面一塊黑石簷篷；前面一條黑色圓柱 | [2022-05](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Road_Concordia_Plaza_May_2022_Px3_03.jpg)、[2022-11](https://commons.wikimedia.org/wiki/File:HK_%E5%B0%96%E6%B2%99%E5%92%80%E6%9D%B1_TST_East_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_1_Science_Museum_Road_%E5%BA%B7%E5%AE%8F%E5%BB%A3%E5%A0%B4_Concordia_Plaza_November_2022_Px3.jpg) | 照片 | `HALL`，平面由照片推出，未量度 | 近似：門、金格、圓柱、簷篷按照片；裏面的扶梯、樓梯、金牆由玻璃外推斷 |
| ★ 北面的金色空間桁架 | 巴士通道上方的立體桁架，兩層四角錐：上層四排節點、高約 14.3 米，下層三排、高約 12.8 米；由塔樓到斜牆十二格，每格約 2.56 米（官方北面貼圖數），伸出約 5.6 米（由 2007 年照片的透視推算） | [2007-11](https://commons.wikimedia.org/wiki/File:HK_TsimShaTsuiEast_BusTerminal.JPG)、[2021-12](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%9A%A2%E9%81%8B%E9%81%93_Cheong_Wan_Road_Concordia_Plaza_December_2021_SS2_03.jpg)、[2021-05](https://commons.wikimedia.org/wiki/File:Cheong_Wan_Road_Flyover.jpg)、[地政總署三維模型（Open3Dhk）](https://3d.map.gov.hk/) | 照片 | `H` 前面逐格生成，每三格一組斜撐回牆 | 近似：格數按官方貼圖，深度和高度是推算；官方貼圖無日期，今日是否仍在未核實 |
| 位置與朝向 | 原點 114.17847, 22.30198；南北向面偏 15.8 度；科學館道正面由 (-38.4, 11.2) 到 (26.6, 52.5)，長 77 米 | [地政總署樓宇記錄](https://portal.csdi.gov.hk/)、[OpenStreetMap](https://www.openstreetmap.org/relation/16118767) | 量度 | `heading` 15.8 | 符合：塔樓 770 點有 760 點在 0.5 米內 |
| 總高、層數、層高 | 最高 98.4 米（離科學館道路面），主屋頂女兒牆 97 米，平台頂 17.6 至 19.6 米。官方記錄塔樓 21 層、頂 98.3 米（主水平基準以上），平台 5 層；照片數到橫紋 20 層半，上面再有約 2 層。標準層 3.39 米 | [地政總署樓宇記錄](https://portal.csdi.gov.hk/)、[地政總署三維模型（Open3Dhk）](https://3d.map.gov.hk/)、[2020-07](https://commons.wikimedia.org/wiki/File:New_East_Ocean_Centre_202007.jpg)、[2022-05](https://commons.wikimedia.org/wiki/File:HK_TST_East_HKMH_%E9%A6%99%E6%B8%AF%E6%AD%B7%E5%8F%B2%E5%8D%9A%E7%89%A9%E9%A4%A8_Hong_Kong_Museum_of_History_May_2022_Px3_01.jpg) | 量度 | 記錄的 93.6 米是屋面層，女兒牆再高 3 米多 | 符合：最高 98.4 米 |
| 每面的開間和闊度 | 每塊玻璃闊約 1.21 米、高 1.695 米；南面左半 12.7 米十格半；金啡色直條比橫縫明顯 | [地政總署三維模型（Open3Dhk）](https://3d.map.gov.hk/)、[2022-05](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Road_Concordia_Plaza_Public_Library_May_2022_Px3_03.jpg) | 量度 | `BAY`、`ROW`；直條在近景做實體 | 符合：格闊 1.21、高 1.695 米 |
| 主要牆面：材料、顏色、舊痕 | 拋光黑花崗石，映天時灰藍（約 #8b9397），低處近黑、微帶啡；直身石板 0.56 乘 1.12 米，和一道 0.38 米的窄層相間，錯開半塊，直縫填淺色膠；兩條灰色橫帶在 14 至 15 米和約 6 至 6.9 米；凹龕和壓頂下有淺灰水痕 | [2022-05](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Road_Concordia_Plaza_Public_Library_May_2022_Px3_03.jpg)、[2022-05](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Road_Concordia_Plaza_May_2022_Px3_03.jpg)、[2022-11](https://commons.wikimedia.org/wiki/File:HK_%E5%B0%96%E6%B2%99%E5%92%80%E6%9D%B1_TST_East_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_1_Science_Museum_Road_%E5%BA%B7%E5%AE%8F%E5%BB%A3%E5%A0%B4_Concordia_Plaza_%E5%B0%96%E6%B2%99%E5%92%80%E6%9D%B1%E5%B7%B4%E5%A3%AB%E7%B8%BD%E7%AB%99_Tsim_Sha_Tsui_East_Bus_Terminus_November_2022_Px3_02.jpg) | 照片 | `cladding.tile`，四個朝向各一套 | 符合：同一張圖對 06、08、09、12；映出來的是淨天空，沒有對面真樓的影；近看有晶點，水痕在縫和簷下 |
| 科學館道上段七個凹龕 | 高 16.1 至 18.4 米，闊約 1.95 米，相距 2.535 米，第一個由 x -35.95 開始；三維模型只見六個，照片清楚是七個 | [2022-05](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Road_Concordia_Plaza_Public_Library_May_2022_Px3_03.jpg)、[2022-11](https://commons.wikimedia.org/wiki/File:HK_%E5%B0%96%E6%B2%99%E5%92%80%E6%9D%B1_TST_East_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_1_Science_Museum_Road_%E5%BA%B7%E5%AE%8F%E5%BB%A3%E5%A0%B4_Concordia_Plaza_%E5%B0%96%E6%B2%99%E5%92%80%E6%9D%B1%E5%B7%B4%E5%A3%AB%E7%B8%BD%E7%AB%99_Tsim_Sha_Tsui_East_Bus_Terminus_November_2022_Px3_02.jpg) | 量度 | 由照片機位反算 | 符合：七個 |
| 玻璃與金屬 | 舊幕牆的倒影有波浪；十多塊灰色的替換玻璃和幾扇打開的窗；夜間有零散亮燈 | [2022-05](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Concordia_Plaza_Road_May_2022_Px3_02.jpg)、[2022-11](https://commons.wikimedia.org/wiki/File:HK_%E5%B0%96%E6%B2%99%E5%92%80%E6%9D%B1_TST_East_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_1_Science_Museum_Road_%E5%BA%B7%E5%AE%8F%E5%BB%A3%E5%A0%B4_Concordia_Plaza_%E5%B0%96%E6%B2%99%E5%92%80%E6%9D%B1%E5%B7%B4%E5%A3%AB%E7%B8%BD%E7%AB%99_Tsim_Sha_Tsui_East_Bus_Terminus_November_2022_Px3_02.jpg) | 照片 | `tilt`、`bow`；替換玻璃和開窗留到細部 | 符合：11 塊灰玻璃、7 扇開窗、夜間零散亮燈；哪一格亮是隨意排 |
| 入口與地面層 | 地面是巴士總站，科學館道有兩個車口（闊約 6 米和 11 米，高約 5.9 米），黃色風管和磚柱；西北街角是尖沙咀公共圖書館入口，三角形簷底；兩條外樓梯上二樓平台；東北段兩個停車場入口 | [2022-05](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Road_Concordia_Plaza_May_2022_Px3_03.jpg)、[2022-05](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Road_Concordia_Plaza_Public_Library_May_2022_Px3_03.jpg)、[2022-05](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Road_Concordia_Plaza_Public_Library_May_2022_Px3_01.jpg)、[2026-08](https://commons.wikimedia.org/wiki/File:Hong_Tat_Path_2026.jpg) | 照片 | `PLOT`、`flight()`、`E`；柱和風管的位置是推斷 | 近似：西車口的磚牆、燈列、旁邊小門按 2022-11；柱位、風管走向和站內後牆是推斷；停五架共用巴士 |
| 屋頂 | 塔頂中間一座機房到 97.2 米，六組冷卻機每組 8 乘 2 把橙紅風扇；平台是紅白格磚停車場，兩級 15.1 和 17.2 米 | [地政總署三維模型（Open3Dhk）](https://3d.map.gov.hk/) | 量度 | `HOUSE`、六組冷卻機、`UP`；三維模型的貼圖沒有日期 | 近似：冷卻機、管、吊船、紅白格磚按官方貼圖（無日期）；沒有放車 |
| 周邊：街道、樹、鄰樓 | 東南一面整幅貼着新東海商業中心；科學館道、康達徑和暢運道、樹和行人路由街區 east-tst 做；沒有天橋接入這座樓 | [OpenStreetMap](https://www.openstreetmap.org/relation/16118767)、[2026-08](https://commons.wikimedia.org/wiki/File:Hong_Tat_Path_2026.jpg) | 照片 | 只做自己的地面、樓梯和車口 | 符合：單體檢視另鋪一圈淡出的紅磚；地圖上由街區負責 |

## 差異清單

由沒有參與建模的複核者，把模型和這裡有日期的實景照片並排比對後填寫（`npm run match`，標準見 studio/QUALITY.md）。

實景狀態 2026-08

建模者 製作子代理（Claude Opus 5.6）

草模對照 2027-01-02，11 張照片：橫樑改楔形、凹龕六改七；正門大堂、圓柱、簷篷按兩張照片的機位重定；巴士位上面改開放走廊；桁架改立體、節點 3 米；西北格柵改屋形相交；黑石減光澤。

交付版本 f2c59d120fd2f63e1d26：#8 #19 #24 #25

### 複核輪次

| 輪次 | 複核者 | 模型版本 | 行人視角 |
|---|---|---|---|
| 1 | 獨立複核子代理（Claude Opus 5.6） | 0bd196ff165fbc51195f | 街上 8、近牆 8 |
| 2 | 獨立複核子代理（Claude Opus 5.6） | 4b34e28dc77d5053bd12 | 街上 8、近牆 6 |
| 3 | 獨立複核子代理（Claude Opus 5.6） | 654558827f8a55a2ccaa | 街上 8、近牆 6 |

### 逐項結論

| 標準 | 結論 | 依據 |
|---|---|---|
| 地圖遠看 | 合格 | [2021-05-30](https://commons.wikimedia.org/wiki/File:Cheong_Wan_Road_Flyover.jpg) 粉紅與藍兩座塔身、中間相間橫帶和梯級頂都對得上，一眼認得；裙樓顏色偏啡另列 masonry（沿用第 1 輪） |
| 街上看 | 合格 | [2026-08-26](https://commons.wikimedia.org/wiki/File:Hong_Tat_Path_2026.jpg) 停車場「P」、直身牌、限制牌和箭嘴燈對得上；09.jpg 圖書館招牌和南面「禁止駛入」牌也在。「安蔭」在 30.jpg 過曝，字形吻合但不算清晰。地面收邊仍欠，屬 context。東面共用牆沒有照片，沒有當作看過 |
| 走近看 | 合格 | [2022-05-04](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Road_Concordia_Plaza_Public_Library_May_2022_Px3_03.jpg) 黑石有晶點、淡縫和逐塊色差，鋸齒剪影已沒有 |
| 體量與比例 | 合格 | [2022-05-04](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Concordia_Plaza_Road_May_2022_Px3_02.jpg) 塔頂梯級、兩座塔的闊窄、裙樓高度一致；官方正視圖塔頂約 97 米、裙樓約 20 米，兩邊相同。只有北面弧形石筒做成方盒（沿用第 1 輪） |
| 金屬 | 合格 | [2022-05-04](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Road_Concordia_Plaza_Public_Library_May_2022_Px3_03.jpg) 金色回到淺金黃，和招牌字同色；31.jpg 夜間也不再像木 |
| 玻璃 | 合格 | [2022-11-09](https://commons.wikimedia.org/wiki/File:HK_%E5%B0%96%E6%B2%99%E5%92%80%E6%9D%B1_TST_East_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_1_Science_Museum_Road_%E5%BA%B7%E5%AE%8F%E5%BB%A3%E5%A0%B4_Concordia_Plaza_%E5%B0%96%E6%B2%99%E5%92%80%E6%9D%B1%E5%B7%B4%E5%A3%AB%E7%B8%BD%E7%AB%99_Tsim_Sha_Tsui_East_Bus_Terminus_November_2022_Px3_02.jpg) 亮窗已有天花燈條；粉紅玻璃夜間偏紫只屬輕微（沿用第 2 輪） |
| 石材磚瓦 | 不合格 | 未量色。南面和西面已接近照片；北面桁架後整幅牆和塔樓底座一個窄面變成淺灰，與黑牆硬切 |
| 標誌構件 | 合格 | [2022-05-04](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Road_Concordia_Plaza_May_2022_Px3_03.jpg) 長簷接到 C 字，直槽有石面；桁架和西北角金花都認得出，只剩小處（沿用第 2 輪） |
| 入口與地面層 | 合格 | [2022-05-04](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Road_Concordia_Plaza_Public_Library_May_2022_Px3_01.jpg) 圖書館凹位、石樑店名、門和扶手位置對；06.jpg 大堂灰石雨棚也對（沿用第 2 輪） |
| 室內 | 合格 | [2022-11-09](https://commons.wikimedia.org/wiki/File:HK_%E5%B0%96%E6%B2%99%E5%92%80%E6%9D%B1_TST_East_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_1_Science_Museum_Road_%E5%BA%B7%E5%AE%8F%E5%BB%A3%E5%A0%B4_Concordia_Plaza_%E5%B0%96%E6%B2%99%E5%92%80%E6%9D%B1%E5%B7%B4%E5%A3%AB%E7%B8%BD%E7%AB%99_Tsim_Sha_Tsui_East_Bus_Terminus_November_2022_Px3.jpg) 開口停着雙層巴士，後面還有一部，黃風管、暖光和深色柱都有；19.jpg 北面也有兩部 |
| 綠植 | 不合格 | 照片沿路有灌木和棕櫚，模型完全沒有（沿用第 1 輪） |
| 周邊 | 不合格 | 行人路淡出，沒有路緣和鐵欄；東鄰沒有接上。10.jpg、17.jpg 的對街樹和車不算這座樓的錯（沿用第 1 輪） |

### 差異

| 部位 | 項目 | 照片 | 實景 | 模型 | 嚴重度 | 處理 | 輪次 | 狀態 |
|---|---|---|---|---|---|---|---|---|
| 裙樓石牆底色 | 石材磚瓦 | [2022-05-04](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Road_Concordia_Plaza_Public_Library_May_2022_Px3_03.jpg) | 近黑的拋光花崗石，上截深灰黑，下截黑中微帶褐；12.jpg、08.jpg 下截更黑 | 下截是明顯的啡色，上截是淺藍灰；地圖近看像啡色磚樓（未量色） | 嚴重 | 先對 09.jpg、12.jpg 量色，再把兩截底色都壓到近黑，下截減去大部分啡色；淺色只靠反光出現。只改材質，不加面 | 1→2 | 複核者確認已修正 |
| 北面巴士站上方的金色桁架 | 標誌構件 | [2007-11-23](https://commons.wikimedia.org/wiki/File:HK_TsimShaTsuiEast_BusTerminal.JPG) | 大型立體空間桁架：多層弦桿、密集斜撐，幾乎橫跨整個開口，影子落在石牆上，簷下有一排射燈（2007 年舊照；官方北面貼圖仍見桁架） | 已是多層弦桿的立體桁架，簷下有射燈，認得出。但桿件偏細，看來像一塊薄板；左端幾條弦桿長短不一，伸在牆前半空；牆上沒有影子 | 輕微 | 左端弦桿收齊並接到側牆；按官方 back.jpg 高約 13.3 至 16.8 米核對厚度；牆上加一層淡影 | 1 | 建模者稱已處理 |
| 西北角弧形底座和平台 | 標誌構件 | [2008-07-18](https://commons.wikimedia.org/wiki/File:HK_Hung_Hom_Concordia_Plaza_TST_East_Science_Museum_Road.JPG) | 尖拱和菱形格金花，後面是黑色百葉；右邊幾格較短，下面是凹入的門口；平台是金框玻璃欄板；旁邊矮牆有百葉（2008 年舊照，14.jpg 2013 年相同） | 尖拱菱形花、黑百葉、玻璃欄板和斜牆百葉都做了，認得出。門口只是一道窄門，左右對稱各一；照片右邊是整格闊的深凹位 | 輕微 | 右邊凹位加闊到和上面金花同寬；左邊那道門沒有照片就拿走 | 1 | 建模者稱已處理 |
| 巴士站 | 室內 | [2022-11-09](https://commons.wikimedia.org/wiki/File:HK_%E5%B0%96%E6%B2%99%E5%92%80%E6%9D%B1_TST_East_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_1_Science_Museum_Road_%E5%BA%B7%E5%AE%8F%E5%BB%A3%E5%A0%B4_Concordia_Plaza_%E5%B0%96%E6%B2%99%E5%92%80%E6%9D%B1%E5%B7%B4%E5%A3%AB%E7%B8%BD%E7%AB%99_Tsim_Sha_Tsui_East_Bus_Terminus_November_2022_Px3.jpg) | 站內偏暗，吊燈照出一池池暖光，黃色大風管、泥黃柱，停着雙層巴士；19.jpg、30.jpg 同樣有車 | 牆和天花已壓暗，30.jpg 角度夜間地上有燈光。但 19.jpg、30.jpg、06.jpg、31.jpg 四個角度都沒有一輛巴士；看穿的地方改成一道深啡牆，北面的行車線直通到牆腳 | 嚴重 | 先停三至五輛共用巴士，30.jpg 和 31.jpg 的開口都要看得到車頭；行車線盡頭不要封死，改用車、柱和暗部擋視線；31.jpg 角度補暖光 | 1→3 | 複核者確認已修正 |
| 圖書館斜道入口 | 入口與地面層 | [2022-05-04](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Road_Concordia_Plaza_Public_Library_May_2022_Px3_01.jpg) | 整個入口凹入，店名裝在簷底下的黑石樑上，開口由簷底直落地面並佔滿整個開間；門在最左；不鏽鋼扶手發亮 | 店名貼在外牆面，下面才是一個矮小方洞；門是一塊純黑；扶手是啞灰色 | 一般 | 把凹位加高加闊到窗台簷底，店名移到凹入的石樑；左端做真門框和門內微光；扶手改用不鏽鋼材質 | 1→2 | 複核者確認已修正 |
| 圖書館兩處招牌和告示 | 街上看 | [2022-05-04](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Road_Concordia_Plaza_Public_Library_May_2022_Px3_01.jpg) | 中文名左邊有紅底白人形的圖書館標誌，09.jpg 轉角那塊也有；輪椅牌有圖案；還書箱有斜頂、投書口和告示；轉角玻璃門上也有館名 | 兩塊招牌都沒有標誌；輪椅牌是空白藍片；還書箱是方盒加空白粉紅片；告示全是白片；玻璃門沒有字 | 一般 | 補紅色標誌和輪椅圖案；還書箱加斜頂、投書槽，貼紙用貼圖；中文字距拉闊到與英文同寬；玻璃門補館名 | 1→2 | 複核者確認已修正 |
| 東北面停車場入口 | 街上看 | [2026-08-26](https://commons.wikimedia.org/wiki/File:Hong_Tat_Path_2026.jpg) | 2026 年有黃底藍字「P」燈箱、黃綠色直身牌、紅白限制牌、藍色箭嘴燈，入口旁有欄杆 | 「P」已是清楚的藍色斜體黃底，補了紅圈限制牌，兩塊直身牌和箭嘴燈也在。地面仍是一片會淡出的灰，沒有紅磚、路緣和雙黃線 | 輕微 | 地面補紅磚行人路、路緣石和雙黃線；連同行人路收邊一起做；保留原因：「P」、限高牌、直身牌和箭嘴燈已做並經複核。紅磚行人路、路緣石、雙黃線和植物在這座樓的地界以外，由街區 east-tst 做 | 1 | 保留 |
| 石牆分縫和反光 | 石材磚瓦 | [2022-05-04](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Road_Concordia_Plaza_May_2022_Px3_03.jpg) | 直身石板高低錯縫，邊緣有凹凸影；反光是連續柔和的大樓倒影 | 白縫線和鋸齒剪影都沒有了，上截有少許柔和倒影。石板偏向方形，橫縫仍一行行連通；夜間 30.jpg 右上角還有一片淺啡方格，06.jpg 上截略偏啡 | 輕微 | 相鄰直板高低再錯開；夜間收窄逐塊色差，去掉淺啡；上截色相移回藍黑 | 1 | 建模者稱已處理 |
| 下截橫帶 | 石材磚瓦 | [2022-05-04](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Road_Concordia_Plaza_Public_Library_May_2022_Px3_03.jpg) | 橫帶只比旁邊石材略淺，遠看融在黑牆裏 | 橫帶是很亮的藍白細條，像反光貼紙，連東邊和背面都一圈圈 | 一般 | 橫帶改成同一種花崗石的啞面版，亮度只比牆身略高；沒有照片的隔鄰共用牆不要加 | 1→2 | 複核者確認已修正 |
| 近看石材 | 走近看 | [2022-05-04](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Road_Concordia_Plaza_Public_Library_May_2022_Px3_01.jpg) | 黑石有細密的白色晶點、拋光倒影、板邊白色水漬 | 08.jpg 角度看得到細晶點和逐塊色差，雨絲狀水痕沒有了。晶點很淡，板邊的白色水漬幾乎看不到 | 輕微 | 晶點略加強；在 08.jpg 左邊牆的橫縫下補幾道不規則白漬 | 1 | 建模者稱已處理 |
| 招牌與長金簷 | 標誌構件 | [2022-05-04](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Road_Concordia_Plaza_May_2022_Px3_03.jpg) | 金色長簷一直伸到 C 字左邊，幾乎接上；長簷較薄；簷下直槽是鋪黑石的凹位 | 長簷在 C 字前就斷開，留下約一米多空白；長簷又厚又方；直槽是純黑長洞，頂端透出後面的粉紅玻璃 | 一般 | 字的左邊對齊官方 x 約 6.5 米，令長簷接上；長簷改薄並收邊；直槽加石面側壁和背板，封住頂端的洞 | 1→2 | 複核者確認已修正 |
| 大堂雨棚 | 入口與地面層 | [2022-05-04](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Road_Concordia_Plaza_May_2022_Px3_03.jpg) | 厚身灰石雨棚，圓角斜邊，面上有燈；沒有金邊 | 薄黑板加一圈金邊，尖角 | 一般 | 改成有厚度的灰石簷口，邊角修圓，去掉金線 | 1→2 | 複核者確認已修正 |
| 金色構件和欄杆 | 金屬 | [2022-05-04](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Road_Concordia_Plaza_Public_Library_May_2022_Px3_03.jpg) | 金色漆面有明暗和高光，梯架向光面亮、側面深，旁邊玻璃有影 | 東北面窗花已通透，扶手頂有高光。但金色構件由芥黃變成橙啡，23.jpg、03.jpg 像橙漆，夜間 30.jpg、31.jpg 像木；與「Concordia Plaza」字和照片的淺金都不同色 | 一般 | 底色調回淺金黃，減橙減紅，和招牌字用同一色；明暗靠反射；夜間保留淺金反光 | 1→3 | 複核者確認已修正 |
| 西北角和沿路花槽 | 綠植 | [2022-05-04](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Road_Concordia_Plaza_Public_Library_May_2022_Px3_03.jpg) | 沿路有矮灌木帶和棕櫚，14.jpg 西北角是成排棕櫚，03.jpg 有修剪綠籬 | 一棵植物都沒有，鋪地在牆外幾米就淡出 | 一般 | 用共用灌木和棕櫚件，沿 09.jpg、14.jpg 的路邊花槽種；先核對 2026 年是否仍在；保留原因：花槽、棕櫚和沿路植物都在這座樓的地界以外，由街區 east-tst 做 | 1 | 保留 |
| 行人路、路邊和隔鄰 | 周邊 | [2026-08-26](https://commons.wikimedia.org/wiki/File:Hong_Tat_Path_2026.jpg) | 紅磚行人路有路緣、雙黃線、鐵欄和燈柱；東鄰大樓緊貼石牆 | 行人路沒有路緣，邊緣化開；南面門前只有一窄條；沒有鐵欄、燈柱；東邊整面共用牆裸露 | 一般 | 行人路做到路緣石並收邊，補鐵欄和燈柱；東鄰用街區體量接上，共用牆只留素面；保留原因：行人路、路緣、欄杆、路燈和隔鄰新東海商業中心由街區 east-tst 做；屬這座樓的共用牆已改為淨石板 | 1 | 保留 |
| 北面左邊的弧形車道筒 | 體量與比例 | [2007-11-23](https://commons.wikimedia.org/wiki/File:HK_TsimShaTsuiEast_BusTerminal.JPG) | 弧形石筒，淺灰石與深色橫帶相間，頂有黑邊，底有百葉，旁邊是弧形車道（2007 年舊照；官方貼圖同位置也是弧面） | 一個沒有橫帶、沒有開口的淺灰方盒 | 一般 | 改成弧面，貼淺灰石與深色橫帶，補黑邊、百葉和旁邊的車道口；保留原因：淺灰石、深色帶、黑邊和百葉已做，顏色不偏藍。外形保留折角：地政總署的平面是折角，圓的是裏面的車道筒 | 1 | 保留 |
| 塔樓和停車場天台 | 地圖遠看 | [2022-11-09](https://commons.wikimedia.org/wiki/File:HK_%E5%B0%96%E6%B2%99%E5%92%80%E6%9D%B1_TST_East_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_1_Science_Museum_Road_%E5%BA%B7%E5%AE%8F%E5%BB%A3%E5%A0%B4_Concordia_Plaza_%E5%B0%96%E6%B2%99%E5%92%80%E6%9D%B1%E5%B7%B4%E5%A3%AB%E7%B8%BD%E7%AB%99_Tsim_Sha_Tsui_East_Bus_Terminus_November_2022_Px3_02.jpg) | 裙樓女兒牆上有白色流動電話天線，23.jpg 2026 年也有；官方屋頂圖中央是高出的機房頂，停車場停滿車 | 沒有天線；塔頂是一整片斑駁泥黃，機房輪廓不見；停車場空無一車 | 輕微 | 加天線；機房頂另用灰色防水面並描出邊；停車場用共用汽車實例 | 1 | 建模者稱已處理 |
| 夜間塔樓的亮窗 | 玻璃 | [2022-11-09](https://commons.wikimedia.org/wiki/File:HK_%E5%B0%96%E6%B2%99%E5%92%80%E6%9D%B1_TST_East_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_1_Science_Museum_Road_%E5%BA%B7%E5%AE%8F%E5%BB%A3%E5%A0%B4_Concordia_Plaza_%E5%B0%96%E6%B2%99%E5%92%80%E6%9D%B1%E5%B7%B4%E5%A3%AB%E7%B8%BD%E7%AB%99_Tsim_Sha_Tsui_East_Bus_Terminus_November_2022_Px3_02.jpg) | 亮窗看到一條條天花燈光，玻璃仍是藍紫色 | 亮窗是整格平塗灰白；粉紅玻璃變成酒紅 | 輕微 | 亮窗改用有天花燈條的室內貼圖；夜間粉紅玻璃提高藍紫反光。照片是黃昏，不要照搬亮度 | 1 | 建模者稱已處理 |
| 北面左邊的車道石筒（改後變差） | 石材磚瓦 | [2007-11-23](https://commons.wikimedia.org/wiki/File:HK_TsimShaTsuiEast_BusTerminal.JPG) | 弧面石筒，淺灰石與較深的灰色、黑色橫帶相間，頂有黑邊（2007 年舊照） | 斑馬紋沒有了，不再搶眼；但變成偏藍的深灰，仍是有尖角的方盒，照片是淺灰弧面 | 輕微 | 平面改弧形；淺帶用不偏藍的中淺灰 | 2 | 建模者稱已處理 |
| 巴士站內牆（改後露出） | 室內 | [2022-11-09](https://commons.wikimedia.org/wiki/File:HK_%E5%B0%96%E6%B2%99%E5%92%80%E6%9D%B1_TST_East_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_1_Science_Museum_Road_%E5%BA%B7%E5%AE%8F%E5%BB%A3%E5%A0%B4_Concordia_Plaza_%E5%B0%96%E6%B2%99%E5%92%80%E6%9D%B1%E5%B7%B4%E5%A3%AB%E7%B8%BD%E7%AB%99_Tsim_Sha_Tsui_East_Bus_Terminus_November_2022_Px3_02.jpg) | 內牆是同一種泛黃光的瓷磚，明暗連續 | 多數牆已變深啡，入口旁有一塊仍是平塗亮乳黃，像漏改的板；東北面停車場入口內有一塊橢圓薄片懸在牆邊，看不出是甚麼 | 一般 | 所有內牆用同一材質，亮度按離開口遠近變化；查明橢圓薄片，是車道就接到地面和牆，是光暈就移走 | 2→3 | 複核者確認已修正 |
| 南面車道口交通牌 | 街上看 | [2022-11-09](https://commons.wikimedia.org/wiki/File:HK_%E5%B0%96%E6%B2%99%E5%92%80%E6%9D%B1_TST_East_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_1_Science_Museum_Road_%E5%BA%B7%E5%AE%8F%E5%BB%A3%E5%A0%B4_Concordia_Plaza_%E5%B0%96%E6%B2%99%E5%92%80%E6%9D%B1%E5%B7%B4%E5%A3%AB%E7%B8%BD%E7%AB%99_Tsim_Sha_Tsui_East_Bus_Terminus_November_2022_Px3_02.jpg) | 車道口兩旁各有一支紅色圓形「禁止駛入」牌，06.jpg、09.jpg 也有 | 南面兩個車道口一支也沒有 | 輕微 | 用共用交通牌件，按 30.jpg、06.jpg 位置補上 | 2→3 | 複核者確認已修正 |
| 百葉下的側門 | 入口與地面層 | [2022-11-09](https://commons.wikimedia.org/wiki/File:HK_%E5%B0%96%E6%B2%99%E5%92%80%E6%9D%B1_TST_East_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_1_Science_Museum_Road_%E5%BA%B7%E5%AE%8F%E5%BB%A3%E5%A0%B4_Concordia_Plaza_%E5%B0%96%E6%B2%99%E5%92%80%E6%9D%B1%E5%B7%B4%E5%A3%AB%E7%B8%BD%E7%AB%99_Tsim_Sha_Tsui_East_Bus_Terminus_November_2022_Px3_02.jpg) | 黑石框內的玻璃門面，透出冷白燈光，門前有欄杆 | 一面平塗白牆，中間一道灰門，像白盒 | 輕微 | 改成玻璃門面和黑石框，室內用共用房間貼圖透光 | 2 | 建模者稱已處理 |
| 夜間粉紅塔樓 | 玻璃 | [2022-11-09](https://commons.wikimedia.org/wiki/File:HK_%E5%B0%96%E6%B2%99%E5%92%80%E6%9D%B1_TST_East_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_1_Science_Museum_Road_%E5%BA%B7%E5%AE%8F%E5%BB%A3%E5%A0%B4_Concordia_Plaza_%E5%B0%96%E6%B2%99%E5%92%80%E6%9D%B1%E5%B7%B4%E5%A3%AB%E7%B8%BD%E7%AB%99_Tsim_Sha_Tsui_East_Bus_Terminus_November_2022_Px3_02.jpg) | 黃昏時是偏灰的淡粉紫 | 由酒紅改成飽和的紫色 | 輕微 | 減飽和度，色相移回粉紅；亮窗的天花燈條保留 | 2 | 建模者稱已處理 |
| 北面桁架後的石牆（改後變差） | 石材磚瓦 | [2007-11-23](https://commons.wikimedia.org/wiki/File:HK_TsimShaTsuiEast_BusTerminal.JPG) | 黑色拋光石牆，左邊大片因反光發白，右邊同一幅牆仍是黑色（2007 年舊照） | 整幅上截牆變成均勻淺灰，邊緣硬切；塔樓底座一個窄面也變成同樣的淺灰長條，夾在黑牆中間，像漏貼材質。上一輪這兩處是深色 | 一般 | 兩處都用回同一種近黑石材；發亮只靠反光或柔邊漸變，只留在桁架後左段，右段保持黑；塔樓底座窄面完全還原 | 3 | 建模者稱已處理 |
| 夜間吊燈光暈和巴士車窗 | 室內 | [2022-11-09](https://commons.wikimedia.org/wiki/File:HK_%E5%B0%96%E6%B2%99%E5%92%80%E6%9D%B1_TST_East_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_1_Science_Museum_Road_%E5%BA%B7%E5%AE%8F%E5%BB%A3%E5%A0%B4_Concordia_Plaza_%E5%B0%96%E6%B2%99%E5%92%80%E6%9D%B1%E5%B7%B4%E5%A3%AB%E7%B8%BD%E7%AB%99_Tsim_Sha_Tsui_East_Bus_Terminus_November_2022_Px3_02.jpg) | 吊燈是一串分開的光點；兩部巴士車廂有燈 | 光暈疊成一團亮黃，蓋住風管；只見一部巴士，車廂沒有燈；近看 26X 的車窗是一片片灰白 | 輕微 | 光暈縮小減亮，逐盞分開；車窗改用深色半透明玻璃，夜間車廂加微光；開口內可再停一部 | 3 | 建模者稱已處理 |

### 招牌和文字

| 模型上的文字 | 結論 | 依據 |
|---|---|---|
| 順天 | 照片讀得到 | [2022-11-09](https://commons.wikimedia.org/wiki/File:HK_%E5%B0%96%E6%B2%99%E5%92%80%E6%9D%B1_TST_East_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_1_Science_Museum_Road_%E5%BA%B7%E5%AE%8F%E5%BB%A3%E5%A0%B4_Concordia_Plaza_%E5%B0%96%E6%B2%99%E5%92%80%E6%9D%B1%E5%B7%B4%E5%A3%AB%E7%B8%BD%E7%AB%99_Tsim_Sha_Tsui_East_Bus_Terminus_November_2022_Px3.jpg) |
| 安蔭 | 照片讀得到 | [2022-11-09](https://commons.wikimedia.org/wiki/File:HK_%E5%B0%96%E6%B2%99%E5%92%80%E6%9D%B1_TST_East_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_1_Science_Museum_Road_%E5%BA%B7%E5%AE%8F%E5%BB%A3%E5%A0%B4_Concordia_Plaza_%E5%B0%96%E6%B2%99%E5%92%80%E6%9D%B1%E5%B7%B4%E5%A3%AB%E7%B8%BD%E7%AB%99_Tsim_Sha_Tsui_East_Bus_Terminus_November_2022_Px3_02.jpg) |
| 尖沙咀公共圖書館 | 照片讀得到 | [2022-05-04](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Road_Concordia_Plaza_Public_Library_May_2022_Px3_01.jpg) |
| TSIM SHA TSUI | 照片讀得到 | [2022-05-04](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Road_Concordia_Plaza_Public_Library_May_2022_Px3_01.jpg) |
| PUBLIC LIBRARY | 照片讀得到 | [2022-05-04](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Road_Concordia_Plaza_Public_Library_May_2022_Px3_01.jpg) |
| TSIM SHA TSUI PUBLIC LIBRARY | 照片讀得到 | [2022-05-04](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Road_Concordia_Plaza_Public_Library_May_2022_Px3_01.jpg) |
| 還書箱服務 | 照片讀得到 | [2022-05-04](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Road_Concordia_Plaza_Public_Library_May_2022_Px3_01.jpg) |
| BOOK DROP SERVICE | 照片讀得到 | [2022-05-04](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Road_Concordia_Plaza_Public_Library_May_2022_Px3_01.jpg) |
| TSIM | 照片讀得到 | [2022-05-04](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Road_Concordia_Plaza_Public_Library_May_2022_Px3_01.jpg) |
| SHA | 照片讀得到 | [2022-05-04](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Road_Concordia_Plaza_Public_Library_May_2022_Px3_01.jpg) |
| TSUI | 照片讀得到 | [2022-05-04](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Road_Concordia_Plaza_Public_Library_May_2022_Px3_01.jpg) |
| PUBLIC | 照片讀得到 | [2022-05-04](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Road_Concordia_Plaza_Public_Library_May_2022_Px3_01.jpg) |
| LIBRARY | 照片讀得到 | [2022-05-04](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Road_Concordia_Plaza_Public_Library_May_2022_Px3_01.jpg) |
| LIBRARY尖沙咀公共圖書館TSIM | 照片讀得到 | [2022-05-04](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Road_Concordia_Plaza_Public_Library_May_2022_Px3_01.jpg) |
| LIBRARY尖沙咀公共圖書館 | 照片讀得到 | [2022-05-04](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Road_Concordia_Plaza_Public_Library_May_2022_Px3_01.jpg) |

### 量色

| 材料 | 照片 | 照片顏色 | 模型顏色 | 差別 | 說明 |
|---|---|---|---|---|---|
| 黑石（上截） | [2022-05-04](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Road_Concordia_Plaza_Public_Library_May_2022_Px3_03.jpg) | #828890 | #484a4d | 大：太暗：亮度 31，照片 56（先確認兩邊同是受光面或同是陰影）；太乾淨：大片深淺起伏 1.7，照片 4.3，缺污漬、水痕或修補的色差 | 照片這面受陽光直射並映着晴天；同一種石在 2021-12 陰天黃昏的照片只有亮度 24。模型取兩者之間，偏暗 |
| 黑石（下截） | [2022-05-04](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Road_Concordia_Plaza_Public_Library_May_2022_Px3_03.jpg) | #5e5650 | #20201f | 大：太暗：亮度 12，照片 37（先確認兩邊同是受光面或同是陰影）；太平滑：細紋理 1.8，照片 10.5 | 照片這面受陽光直射；同一處在另一張背光的照片只有亮度 10。模型取兩者之間，偏暗 |
| 藍玻璃 | [2022-05-04](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Road_Concordia_Plaza_Public_Library_May_2022_Px3_03.jpg) | #5a8fbe | #578cb2 | 接近 | — |
| 粉紅玻璃 | [2022-05-04](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%9D%B1_East_Tsim_Sha_Tsui_%E7%A7%91%E5%AD%B8%E9%A4%A8%E9%81%93_Science_Museum_Road_Concordia_Plaza_Public_Library_May_2022_Px3_03.jpg) | #e8c6e0 | #ca99b3 | 太暗：亮度 68，照片 83（先確認兩邊同是受光面或同是陰影）；太乾淨：大片深淺起伏 4.1，照片 11.1，缺污漬、水痕或修補的色差 | — |

## 空間抽查

| 判據 | 起點 x,y,z | 方向 x,y,z | 最短米 | 最長米 |
|---|---|---|---|---|
| 科學館道大車口沒有封死，望得入巴士總站 | -9,3,45 | .536,0,-.844 | 18 | 90 |
| 正門中間一道門打開，由行人路走得入大堂 | 18.41,1.5,52.04 | .536,0,-.844 | 7 | 30 |

## 現況

三輪獨立複核後沒有嚴重差異；第三輪提出的幾項已改好，未再經複核。遠景 2.1 萬個三角面、35 次繪製、59 KB；近看約 20 萬個，其中五架巴士約 13.5 萬個。

第三輪複核後改了甚麼：

- 北牆用回同一種黑石。2007-11 照片左邊發白是反光，改成一層柔邊的天空反光：東端最亮，向塔樓淡出，由高處看會消失。塔樓底座不再有淺色窄條。
- 車道塊改成不偏藍的淺灰和中灰石，外形按官方平面保留折角。
- 夜間：吊燈光暈縮小減亮，逐盞分開；巴士車廂有暖光；南面石牆右上角的淺啡反光去掉。

第二輪複核後改了甚麼：

- 巴士總站：停五架共用巴士，全部車頭向南。北面見到 41A 和 98D 的車尾（2007-11；41A 在 2022-11 仍在同一條線），南面車口是 26X、26 往順天、35A 往安蔭（2022-11）。26X 照片是白底橙腳的舊塗裝，共用件沒有，用香檳金代替；看不清的目的地留空，不畫營辦商標誌，車牌留空。站內深處由兩截後牆、柱、站台和燈遮住，後牆的位置是推斷。
- 金色構件調回淺黃銅，日夜和招牌字同一種金屬；黑石上截淡淡映出對面樓羣，下截不再有剪影；夜間石面近黑、縫線幾乎不見。
- 第二次盲比後：白天石色改回中性炭黑，近看縫線和淺色直縫清楚；西北門口改成黑色凹位。
- 石板行距沒有改：2022-05 原圖看到每行等高，只是窄層錯開半塊。
- 車道塊改成同一種石，只有兩道很淡的啞面帶；百葉改淺色。
- 桁架兩端收在牆上，牆面加它的倒影；西端門口改成整格凹位，北端門口沒有照片，已拿走。
- 百葉下的側門改黑石框、玻璃門和冷白燈；南面兩個車口共四支「禁止駛入」牌；停車場「P」重畫，加限高牌（數字看不清，留空；是不是限高是推斷）。
- 夜間粉紅玻璃改深玫瑰色。

複核後改了甚麼：

- 黑石：底色壓到近黑，石板改直身、錯縫，四個朝向各映自己的天空和街；下截橫帶調暗，貼着新東海那面沒有照片，只留淨石板。
- 北面：桁架改成兩層的空間桁架；走廊改玻璃欄板和斜天花；塔腳一格的黃鐵皮圓角門框；車道塊的石帶和黑頂。2007 年照片和官方輪廓都見折角，不是圓筒，所以照折角做；圓的是裏面的車道筒。
- 西北弧形立面：五格屋形相交的金花和菱形，後面黑百葉；兩端較短；平台改玻璃欄板。中間一格兩邊對稱是推斷。
- 圖書館：斜道整格凹入，館名在石樑上，館徽、輪椅牌、告示、還書箱按 2020-10 和 2022-05；看不清的小字只畫灰線。
- 正面：金簷接到 C 字；字旁的直槽用黑石封好；簷篷改厚灰石。
- 東北：停車場「P」燈箱、黃綠直牌、藍箭嘴按 2026-08，小字留空。
- 平台三支白色天線、樓頂機房灰色防水面；夜間亮窗有天花燈條。

細部階段改了甚麼：

- 金字不用字體：把 2022-05 和 2022-11 兩張正面照片拉平到牆面，描出 967 點，做成有厚度、離牆的字。
- 黑石改用會映出天空和街景的拋光石，高窄兩種石層相間；加淺色直縫、凸線和水痕。
- 正門中間一道門打開，入得去：大理石地、兩條扶手電梯、樓梯、金牆、花瓶、天花燈槽。金牆的圖案照片看不清，只做顏色和不平，不編圖案。
- 巴士總站：黃風管、包柱、黃磚牆、站台、燈列；站牌留空。西車口有兩架巴士並排駛出和禁止駛入牌（2022-11），所以是出口，巴士由北面入。
- 圖書館：兩面館名字樣、門、告示板、斜道、還書箱。
- 簷篷平面改按官方屋頂圖，向外伸 2.2 米；樓頂管道、冷卻機、吊船、玻璃頂同樣。

自評相似度（5 分最高，自己看，未經複核）：科學館道正面（89）4，正門白天（90）4.5，正門黃昏（217）4，圖書館轉角（93）4.5，巴士出口（218）4，暢運道一面（283）4，東面（184、557）3.5，康達徑（147）3.5，巴士總站裏面 3，北面（2007）4，西北弧面（2008、2013）4。

還有差異：

- 粉紅玻璃下段太乾淨，照片有雲影；藍玻璃的細格較平滑。
- 石面和玻璃映出的樓影是通用輪廓，不是對面真樓。
- 街上的車輛、行人路上的欄杆、花槽、棕櫚、路燈和隔鄰由街區負責。
- 巴士總站天花較暗，風管比照片疏；西車口停一部巴士，照片有兩部。
- 北面和東面地腳有三道平縫（最闊 17 厘米），在單體鋪地淡出的邊上；放進街區後應由街區地面接上，未試。
- 北牆的反光比 2007-11 照片弱，那張照片過曝。
- 康達徑一面的店面較簡單；路邊的圓形交通牌屬街道，沒有放。
- 一塊刻着「康宏廣場 CONCORDIA PLAZA NO.1 Science Museum Road」的金字石面（[2008-07](https://commons.wikimedia.org/wiki/File:HK_Hung_Hom_Concordia_Plaza_TST_East_No_1_Science_Museum_Road.JPG)）沒有做：照片看不出在哪一面，也不知今日是否仍在。

推斷：正門大堂平面（機位反算，誤差約半米）和裏面的佈置、巴士總站的柱位和牆的盡頭、夜間哪些窗亮。

未核實：落成年份和建築師（沒有打得開的來源，目錄年份留空）；北面桁架今日是否仍在（搜尋過，沒有 2007 年以後的正面照，也取不到航拍）；屋頂設備的年代。

時間（2027-01-02）：草模 13:57 至 14:27，約 30 分鐘；細部 14:53 至約 15:45，約 50 分鐘，中間有等排隊用瀏覽器；第一輪複核後修改約至 16:03；第二輪後 16:10 至約 16:32；第三輪後 16:36 至約 16:44。
