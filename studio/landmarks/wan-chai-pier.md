# wan-chai-pier · 工作筆記

流程見 [AGENTS.md](../../AGENTS.md)。未核實的寫「未核實」，不要填造數字。

## 範圍

灣仔渡輪碼頭（第三代，2014-08-30 啟用），重現 2022 年 10 月至 2023 年 1 月的樣子（天台照 2024-10）。包括碼頭本身、木樁護岸、登船吊台和斜橋、南端左右兩組大樓梯和弧形觀景台、天台花園和白框玻璃頂篷，以及岸上的綠玻璃頂篷（一大兩小）和它的柱，連同以南到 z 110 米的有蓋行人路。海濱長廊、馬路、路樹和燈屬於街區 `wan-chai`，地圖上這裏不鋪地面；單體檢視另有一片簡單鋪地、岸壁和海面，只為不讓它懸空，地圖上不出現。船是共用部件 `HK_PROPS.starferry`，照 2023-01-02 的銀星號；營辦商標誌不畫。`src/landmarks/ferry` 仍用自己的一份船，沒有改。

座標：原點 114.1762245, 22.2833930，朝向 354°（北端指向 354°）。y 0 是碼頭甲板，即主水平基準以上 4.3 米；海面取 y −3。x 向東、z 向南。整座以 x −0.15 為軸左右對稱，官方模型兩側相差不超過 0.3 米。

## 證據

| 資料 | 連結 | 它能確立甚麼 | 可靠程度、年代 |
|---|---|---|---|
| 官方三維模型 | 官方三維模型 B362041605301063A1（[Open3Dhk](https://3d.map.gov.hk)，`npm run ruler`） | 甲板、樓板、簷口、柱、每一開間的斜撐、樓梯、平台、斜牆、天台花槽、頂篷、天線的位置和高度 | 量度；照片日期不詳。岸上的綠玻璃頂篷不在裏面 |
| 樓宇記錄 | 地政總署建築物資料（[空間數據共享平台](https://portal.csdi.gov.hk/)）：碼頭頂 14.9、岸上頂篷 7.7（主水平基準以上米） | 簷口高 10.6 米，和三維模型一致；大頂篷柱線之間的輪廓 | 量度，2014-10 |
| 地圖 | [碼頭 r14953850](https://www.openstreetmap.org/relation/14953850) | 輪廓、斜橋和樓梯的走向、入口 | 社群繪製 |
| 照片：西面 | [2022-10](https://commons.wikimedia.org/wiki/File:HK_WCN_灣仔北_Wan_Chai_North_ferry_piers_at_海濱長廊_Temporary_Waterfront_Promenade_會議道_Convention_Avenue_evening_October_2022_Px3_30.jpg)、[2021-07](https://commons.wikimedia.org/wiki/File:HK_WCD_Wan_Chai_North_Waterfront_Promenade_view_Star_Ferry_Pier_Twinkling_Star_July_2021_SS2.jpg)、[2022-10](https://commons.wikimedia.org/wiki/File:HK_WCN_灣仔北_Wan_Chai_North_ferry_piers_at_海濱長廊_Temporary_Waterfront_Promenade_會議道_Convention_Avenue_evening_October_2022_Px3_27.jpg)、[2023-01 船靠西側](https://commons.wikimedia.org/wiki/File:Silver_Star_Star_Ferry_Wan_Chai_to_Tsim_Sha_Tsui_02-01-2023.jpg)、[2020-07 由天橋看全座](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_North_Piers_near_Convention_Avenue_July_2020_SS2_01.jpg)、[2020-07](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_North_Piers_near_Convention_Avenue_July_2020_SS2_02.jpg) | 斜撐、懸臂花槽、粉紅窗帶、米色牆、護岸樁 | 夜前或陰天，顏色偏暗 |
| 照片：南面 | [2022-10 西南角](https://commons.wikimedia.org/wiki/File:HK_WCN_灣仔北_Wan_Chai_North_Ferry_piers_at_海濱長廊_Temporary_Waterfront_Promenade_會議道_Convention_Avenue_evening_October_2022_Px3_01.jpg)、[2022-10 東南角](https://commons.wikimedia.org/wiki/File:HK_WCN_灣仔北_Wan_Chai_North_ferry_piers_at_海濱長廊_Temporary_Waterfront_Promenade_會議道_Convention_Avenue_evening_October_2022_Px3_41.jpg)、[2022-10 正面](https://commons.wikimedia.org/wiki/File:HK_WCN_灣仔北_Wan_Chai_North_ferry_piers_at_海濱長廊_Temporary_Waterfront_Promenade_covered_passageway_會議道_Convention_Avenue_evening_October_2022_Px3_30.jpg)、[2022-10 頂篷和紫柱](https://commons.wikimedia.org/wiki/File:HK_WCN_灣仔北_Wan_Chai_North_ferry_piers_at_海濱長廊_Temporary_Waterfront_Promenade_covered_passageway_會議道_Convention_Avenue_evening_October_2022_Px3_01.jpg)、[2020-07](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_North_Piers_near_Convention_Avenue_July_2020_SS2_05.jpg)、[2020-07](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_North_Piers_near_Convention_Avenue_July_2020_SS2_13.jpg) | 樓梯、平台、斜牆、暗紅板、天線、頂篷 | 清楚。350 拍到的是**東邊**那組樓梯 |
| 照片：北面和西面 | [2014-08](https://commons.wikimedia.org/wiki/File:New_Wan_Chai_Pier_201408.jpg) | 北面五柱四間的斜撐、樁 | 剛啟用，較白 |
| 照片：天台 | [2024-10](https://commons.wikimedia.org/wiki/File:Wan_Chai_Ferry_Pier_Roof_Garden_%28Hong_Kong%29.jpg)、[2016-10](https://commons.wikimedia.org/wiki/File:Wan_Chai_Pier_Roof_Garden_201610.jpg)、[2016-06](https://commons.wikimedia.org/wiki/File:Wan_Chai_Pier_Roof_Garden.jpg)、[2018-10 由中環廣場俯瞰](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_%E4%B8%AD%E7%92%B0%E5%BB%A3%E5%A0%B4_Central_Plaza_46th_floor_Sky_Lobby_view_October_2018_SSG_Ferry_Piers_01.jpg) | 花槽、玻璃座、長椅、燈柱、頂篷 | 594 最新 |
| 照片：甲板下和斜橋 | [2020-07](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_North_Piers_near_Convention_Avenue_July_2020_SS2_14.jpg)、[2014-08](https://commons.wikimedia.org/wiki/File:Wan_Chai_Pier_Access_View1_201408.jpg) | 混凝土樁帽、樁排、綠色鋼桁架斜橋 | 清楚 |
| 照片：東面 | [2023-01 夜星號](https://commons.wikimedia.org/wiki/File:Star_Ferry_Night_Star_02-01-2023.jpg)、[2023-01 午星號](https://commons.wikimedia.org/wiki/File:Star_Ferry_Meridian_Star_02-01-2023.jpg) | 東面走廊、斜撐、欄杆、船靠東側 | 黃昏，清楚 |
| 照片：地面層 | [2023-01 候船處](https://commons.wikimedia.org/wiki/File:Wan_Chai_Ferry_Pier_waiting_place_02-01-2023.jpg)、[2020-07](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_North_Piers_near_Convention_Avenue_July_2020_SS2_06.jpg)、[2020-07](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_North_Piers_near_Convention_Avenue_July_2020_SS2_07.jpg)、[2020-07](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_North_Piers_near_Convention_Avenue_July_2020_SS2_08.jpg)、[2020-07](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_North_Piers_near_Convention_Avenue_July_2020_SS2_09.jpg)、[2020-07](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_North_Piers_near_Convention_Avenue_July_2020_SS2_11.jpg)、[2020-07](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_North_Piers_near_Convention_Avenue_July_2020_SS2_12.jpg)、[2020-07](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_North_Piers_near_Convention_Avenue_July_2020_SS2_15.jpg)、[2014-09 入口](https://commons.wikimedia.org/wiki/File:Entrance_of_New_Wan_Chai_Ferry_Pier.JPG)、[2014-09 正面](https://commons.wikimedia.org/wiki/File:Front_of_New_Wan_Chai_Ferry_Pier.JPG) | 閘口、代幣機位置、通道天花、店舖、牌字、候船處 | 店舖會更換，以 2020 至 2023 年為準 |
| 照片：銀星號其後的油漆 | [2025-03](https://commons.wikimedia.org/wiki/File:Silver_Star_Star_Ferry_Central_to_Tsim_Sha_Tsui_31-03-2025.jpg)、[2026-06](https://commons.wikimedia.org/wiki/File:Silver_Star_Star_Ferry_Central_to_Tsim_Sha_Tsui_03-06-2026.jpg) | 2025 年起換了顏色，所以船只代表 2023-01-02 | 清楚 |
| 照片：碼頭巴士站和天橋 | [2026-10](https://commons.wikimedia.org/wiki/File:Wan_Chai_Ferry_Pier_bus_stop_14-10-2026%281%29.jpg)、[2026-10](https://commons.wikimedia.org/wiki/File:Exhibition_Centre_Station_to_Wan_Chai_Ferry_Pier_footbridge_14-10-2026.jpg) | 沒有拍到紫色柱，不能證實柱的現況 | 夜間 |
| 百科條目 | [維基百科：灣仔碼頭](https://zh.wikipedia.org/wiki/%E7%81%A3%E4%BB%94%E7%A2%BC%E9%A0%AD) | 啟用日期、二樓的租用經過 | 社群編寫 |

**機位。** 九張照片以官方模型的柱腳、柱頂和牆角解出相機（每張 6 至 18 點），誤差多數在 1 至 7 像素（照片闊 1280 至 1920），所以照片和官方模型的柱距、層高互相吻合。官方模型沒有的東西（內牆、頂篷、斜牆的下半截）再由兩張照片交會量出。

**反光膜在哪一間。** 第一輪複核寫 z 21.8 至 27.8 米，這裏按 392 的機位算出是 z 27.8 至 33.8 米，第二輪複核看過照片後同意。機位：相機 (−35.6, 2.6, 43.6)，望向 (48.1, 7.7, −42.1)，橫向視角 67.7°，側傾 −0.01°。算法：由相機穿過照片上的點作直線，和柱面 x −13 米相交。掛兩部冷氣機那一間的左右兩條柱腳交在 z 27.86 和 33.77 米，和柱 27.78、33.75 米吻合；膜的左邊交在 z 28.2 米，最後一間的白色喉管在 z 35.3 米，扇形鐵閘的圓心在 z 36.2 米、y 1.5 米。

**東面哪些是推斷。** 托座、扇形鐵閘、二樓的扇形鐵枝、矮尖欄、風機和走廊牆的位置照西面鏡像，沒有東面近照核實。反光膜、白色救生圈和機櫃只做西面。

還缺：二樓東面走廊內牆的近照；斜橋正面只有 2014 年一張；2023 年之後的南面近照。紫色馬賽克柱只有 2022-10 一批照片，查不到更新的，照 2022 年做，今天是否仍在**未核實**。

## 特徵表

動手前寫好，`npm run plan -- wan-chai-pier` 檢查。

| 特徵 | 必須做到 | 出處 | 依據 | 做法 | 結果 |
|---|---|---|---|---|---|
| ★ 上層樹枝形斜撐 | 西面和東面各 11 間，每間一組，共 5 款以上不重複的樹枝：主幹由柱身 y 6.3 至 8 米斜上，分出 2 至 3 條枝頂到 y 10.1 米的簷底；斜撐面闊約 0.6 米，和柱面平。北面 4 間另有一組。淺灰白（392 量得約 #d0cfd3，向光 #c7bfa6） | [2023-01](https://commons.wikimedia.org/wiki/File:Silver_Star_Star_Ferry_Wan_Chai_to_Tsim_Sha_Tsui_02-01-2023.jpg)、[2021-07](https://commons.wikimedia.org/wiki/File:HK_WCD_Wan_Chai_North_Waterfront_Promenade_view_Star_Ferry_Pier_Twinkling_Star_July_2021_SS2.jpg)、[2014-08](https://commons.wikimedia.org/wiki/File:New_Wan_Chai_Pier_201408.jpg)；官方三維模型 B362041605301063A1（[Open3Dhk](https://3d.map.gov.hk)，`npm run ruler`） | 量度 | 逐間照官方模型量出的線段放方條，不用同一款重複 | 符合：392、590、658 對位相符，接頭有分縫 |
| ★ 南端弧形外挑平台 | 左右各 1 個，平台面 y 6.6 米，最外 x ±19.1 米，長約 5.5 米、闊約 3.2 米，外角圓；外面一圈綠玻璃由 y 5.5 到 7.85 米，蓋住淺綠灰樓板邊，每塊約 1.3 米、上下各一行圓釘；下面一條斜向混凝土托臂落在白色弧牆上 | [2022-10](https://commons.wikimedia.org/wiki/File:HK_WCN_灣仔北_Wan_Chai_North_Ferry_piers_at_海濱長廊_Temporary_Waterfront_Promenade_會議道_Convention_Avenue_evening_October_2022_Px3_01.jpg)、[2022-10](https://commons.wikimedia.org/wiki/File:HK_WCN_灣仔北_Wan_Chai_North_ferry_piers_at_海濱長廊_Temporary_Waterfront_Promenade_會議道_Convention_Avenue_evening_October_2022_Px3_41.jpg) | 照片 | 圓角多邊形板加玻璃帶，釘放近景 | 近似：夾釘、分縫、扶手已做；托座是斜底楔形，腳在 y 4.35 米、橫過深灰斜牆，和白色弧牆分開（337、349 兩張照片交會：−17.13, 4.36, 38.91） |
| ★ 深灰斜牆 | 左右各 1 幅，厚 0.6 米，由地面到 y 12.5 米；外端向內傾，腳在 x ±17.3、z 43.2 米，頂在 x ±14.4、z 41.2 米，內端垂直在 x ±10.8 米；深灰藍金屬板有豎縫和成對的釘（337 量得約 #2c343b） | [2022-10](https://commons.wikimedia.org/wiki/File:HK_WCN_灣仔北_Wan_Chai_North_Ferry_piers_at_海濱長廊_Temporary_Waterfront_Promenade_會議道_Convention_Avenue_evening_October_2022_Px3_01.jpg)、[2022-10](https://commons.wikimedia.org/wiki/File:HK_WCN_灣仔北_Wan_Chai_North_ferry_piers_at_海濱長廊_Temporary_Waterfront_Promenade_會議道_Convention_Avenue_evening_October_2022_Px3_41.jpg) | 照片 | 斜四邊形厚板；官方模型下半截是直的，以照片為準 | 符合：337、350 輪廓相符；板縫、釘和壁燈已做 |
| ★ 大樓梯三段 | 每邊三段：地面到二樓 19 級（平台以下 9 級、以上 10 級，照片數得），闊 5.4 米、兩條中間扶手，中途 y 1.7 米有平台；二樓到觀景台約 17 級，闊 3 米；觀景台折返到天台約 24 級，闊 2.8 米。梯級灰棕色石面 | [2022-10](https://commons.wikimedia.org/wiki/File:HK_WCN_灣仔北_Wan_Chai_North_Ferry_piers_at_海濱長廊_Temporary_Waterfront_Promenade_會議道_Convention_Avenue_evening_October_2022_Px3_01.jpg)、[2020-07](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_North_Piers_near_Convention_Avenue_July_2020_SS2_01.jpg)；官方三維模型 B362041605301063A1（[Open3Dhk](https://3d.map.gov.hk)，`npm run ruler`） | 量度 | 每級一塊方條，梯底斜板，旁邊綠玻璃 | 近似：下面 19 級照片數得；上面兩段級數由高差推算；梯級改深灰棕，豎面有水痕 |
| ★ 天台花園 | 六個多邊形花槽（y 11.2 至 11.9 米）和四個沿邊花槽，八個帶綠玻璃面的座位，兩排木長椅，共 12 枝黑色燈柱；地面是淺棕紅洗石，縫約 3 米 | [2024-10](https://commons.wikimedia.org/wiki/File:Wan_Chai_Ferry_Pier_Roof_Garden_%28Hong_Kong%29.jpg)、[2016-10](https://commons.wikimedia.org/wiki/File:Wan_Chai_Pier_Roof_Garden_201610.jpg)、[2018-10](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_%E4%B8%AD%E7%92%B0%E5%BB%A3%E5%A0%B4_Central_Plaza_46th_floor_Sky_Lobby_view_October_2018_SSG_Ferry_Piers_01.jpg)；官方三維模型 B362041605301063A1（[Open3Dhk](https://3d.map.gov.hk)，`npm run ruler`） | 量度 | 花槽照量得的多邊形；植物用 `HK_PROPS.grove` | 近似：花槽石邊、座位、長椅、燈柱、盲人徑已做；地面黑斑和白痕取 2016 與 2024 年之間的程度，逐塊位置不是照片；樹的位置和高由 349、590 反算，枝葉由程式生成 |
| ★ 簷邊花槽和紅花 | 整圈簷口內側一條約 0.9 米闊的花槽，y 11.3 米；簕杜鵑垂到簷外，花是紫紅色，2024 年最密；二樓南北兩段也有，垂下約 0.5 米 | [2024-10](https://commons.wikimedia.org/wiki/File:Wan_Chai_Ferry_Pier_Roof_Garden_%28Hong_Kong%29.jpg)、[2021-07](https://commons.wikimedia.org/wiki/File:HK_WCD_Wan_Chai_North_Waterfront_Promenade_view_Star_Ferry_Pier_Twinkling_Star_July_2021_SS2.jpg) | 照片 | `grove.shrubs` 沿線，近景另加紅花 | 近似：以帶葉疏枝為主，紅花只在天台簷邊；疏密是程式分佈，不是逐叢照片 |
| ★ 天台白框玻璃頂篷 | 長 41.5 米、闊 15.6 米，頂 y 14.6 米，四角圓；外緣一圈直徑約 0.6 米的白色圓管，南端折低 1 米；中間 8.3 × 28 米圓角綠玻璃，其餘白板；12 條白柱，兩幅深灰屏風 z 13 至 21.6 米；南端兩個深灰機房，最高 y 15.8 米 | [2020-07](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_North_Piers_near_Convention_Avenue_July_2020_SS2_01.jpg)、[2018-10](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_%E4%B8%AD%E7%92%B0%E5%BB%A3%E5%A0%B4_Central_Plaza_46th_floor_Sky_Lobby_view_October_2018_SSG_Ferry_Piers_01.jpg)；官方三維模型 B362041605301063A1（[Open3Dhk](https://3d.map.gov.hk)，`npm run ruler`） | 量度 | 管用短圓柱相接，板用多邊形 | 符合：cp1 和官方模型相符；玻璃有框 |
| ★ 暗紅花紋板牆 | 二樓南面 z 37.3 米：西幅 x −7.3 至 −4.3、東幅 x 3.6 至 7.6 米，y 3.6 至 9.6 米，深紫紅底淺棕花紋；中間 7.9 米是黑底樹影畫；上面一條黑楣 | [2022-10](https://commons.wikimedia.org/wiki/File:HK_WCN_灣仔北_Wan_Chai_North_ferry_piers_at_海濱長廊_Temporary_Waterfront_Promenade_covered_passageway_會議道_Convention_Avenue_evening_October_2022_Px3_30.jpg)、[2022-10](https://commons.wikimedia.org/wiki/File:HK_WCN_灣仔北_Wan_Chai_North_Ferry_piers_at_海濱長廊_Temporary_Waterfront_Promenade_會議道_Convention_Avenue_evening_October_2022_Px3_01.jpg)、[2022-10](https://commons.wikimedia.org/wiki/File:HK_WCN_灣仔北_Wan_Chai_North_ferry_piers_at_海濱長廊_Temporary_Waterfront_Promenade_會議道_Convention_Avenue_evening_October_2022_Px3_41.jpg) | 照片 | 近景按照片的幾何格子畫，遠景平色 | 近似：花紋、圓徽、樹影畫照格子重畫，不是逐格臨摹；兩側回牆 z 34.3 至 37.3 米 |
| ★ 綠玻璃頂篷和柱 | 大頂篷 x −2.3 至 9、z 42.8 至約 72.8 米，邊高 5.1 至 6 米，中間微拱，在 z 47.5 米斷開一道縫，縫上有 T 形柱頂到 7.1 米；灰色圓柱兩行，x 0.6 和 6.0 米。兩個矮頂篷 y 3.2 米在樓梯腳前面。玻璃鮮綠（由下看 #67b38f），鋼架灰綠。南邊的柱 2022-10 包上紫色魚鱗馬賽克（#371844），約 1 米見方 | [2022-10](https://commons.wikimedia.org/wiki/File:HK_WCN_灣仔北_Wan_Chai_North_ferry_piers_at_海濱長廊_Temporary_Waterfront_Promenade_會議道_Convention_Avenue_evening_October_2022_Px3_41.jpg)、[2022-10](https://commons.wikimedia.org/wiki/File:HK_WCN_灣仔北_Wan_Chai_North_ferry_piers_at_海濱長廊_Temporary_Waterfront_Promenade_covered_passageway_會議道_Convention_Avenue_evening_October_2022_Px3_01.jpg)、[2020-07](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_North_Piers_near_Convention_Avenue_July_2020_SS2_05.jpg)、[2018-10](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_%E4%B8%AD%E7%92%B0%E5%BB%A3%E5%A0%B4_Central_Plaza_46th_floor_Sky_Lobby_view_October_2018_SSG_Ferry_Piers_01.jpg) | 照片 | 兩張照片交會定柱位；馬賽克只給 z 56 米以南的柱 | 近似：連有蓋行人路到 z 110 米；行人路柱距 2.6 米和 z 61 米以南的柱是推斷；篷底的網、透明球和圓片照 343 做，數目和位置是約數；紫柱和掛飾現況未核實 |
| ★ 通訊天線 | 沿南端弧形簷口 12 組，柱高 2 至 3.1 米，米白長盒天線，高約 1.5 米，朝外略斜；旁邊有碟形天線和維修籠梯 | [2022-10](https://commons.wikimedia.org/wiki/File:HK_WCN_灣仔北_Wan_Chai_North_ferry_piers_at_海濱長廊_Temporary_Waterfront_Promenade_covered_passageway_會議道_Convention_Avenue_evening_October_2022_Px3_30.jpg)、[2022-10](https://commons.wikimedia.org/wiki/File:HK_WCN_灣仔北_Wan_Chai_North_ferry_piers_at_海濱長廊_Temporary_Waterfront_Promenade_會議道_Convention_Avenue_evening_October_2022_Px3_41.jpg)；官方三維模型 B362041605301063A1（[Open3Dhk](https://3d.map.gov.hk)，`npm run ruler`） | 照片 | 桿和盒，近景加托架和電纜 | 近似：12 組、碟形天線、籠梯已做；每組盒數未逐一核對 |
| 位置與朝向 | 原點 114.1762245, 22.2833930，朝向 354°；甲板 29.1 × 81 米 | 官方三維模型 B362041605301063A1（[Open3Dhk](https://3d.map.gov.hk)，`npm run ruler`）；[地圖](https://www.openstreetmap.org/relation/14953850) | 量度 | `landmark.json` | 符合 |
| 總高、層數、層高 | 兩層加天台：甲板 0、二樓樓面 3.6、簷底 10.1、天台面 10.6、簷頂 11.3、頂篷 14.6、機房 15.8 米 | 官方三維模型 B362041605301063A1（[Open3Dhk](https://3d.map.gov.hk)，`npm run ruler`）；樓宇記錄 | 量度 | 全部寫在一個尺寸表 | 近似：`ruler`：各主要面相差 0.2 米以內 |
| 開間和柱 | 東西面各 12 柱，柱距約 6.1 米（−34.2、−28.1、−22.1、−15.9、−9.6、−3.2、3.0、9.3、15.5、21.8、27.8、33.7）；柱面闊和深都約 0.65 米（590、392 兩張照片量得；官方模型畫成 0.8 × 1.15，以照片為準）；第六間是登船吊台，斜撐下有一條橫樑和灰板。北面 5 柱；南面 3 條粗柱，直徑約 0.8 米，中間一條是方的 | [2023-01](https://commons.wikimedia.org/wiki/File:Silver_Star_Star_Ferry_Wan_Chai_to_Tsim_Sha_Tsui_02-01-2023.jpg)、[2022-10](https://commons.wikimedia.org/wiki/File:HK_WCN_灣仔北_Wan_Chai_North_ferry_piers_at_海濱長廊_Temporary_Waterfront_Promenade_會議道_Convention_Avenue_evening_October_2022_Px3_27.jpg)；官方三維模型 B362041605301063A1（[Open3Dhk](https://3d.map.gov.hk)，`npm run ruler`） | 量度 | 方柱，南面兩條圓柱 | 近似：已改成照片的柱身；牆面相差 0.4 米因此而來 |
| 二樓樓板邊 | 一般 y 3.2 至 3.6 米；北端三面和南端兩側的懸臂花槽加高到 4.2 米；深棕直條欄杆高 1 米 | [2021-07](https://commons.wikimedia.org/wiki/File:HK_WCD_Wan_Chai_North_Waterfront_Promenade_view_Star_Ferry_Pier_Twinkling_Star_July_2021_SS2.jpg)、[2014-08](https://commons.wikimedia.org/wiki/File:New_Wan_Chai_Pier_201408.jpg) | 量度 | 板邊兩種高度，欄杆近景用 `HK_PROPS.railing` | 符合：欄杆已做 |
| 內牆 | 二樓內牆在 x −6.9 米，z −16 至 37 米，米色；下面 z 3 至 13 米是粉紅窗帶（y 3.6 至 6.5 米，#a83a5c），南段是灰色板。北端 z −33 至 −16 米是玻璃廳 | [2022-10](https://commons.wikimedia.org/wiki/File:HK_WCN_灣仔北_Wan_Chai_North_ferry_piers_at_海濱長廊_Temporary_Waterfront_Promenade_會議道_Convention_Avenue_evening_October_2022_Px3_30.jpg)、[2021-07](https://commons.wikimedia.org/wiki/File:HK_WCD_Wan_Chai_North_Waterfront_Promenade_view_Star_Ferry_Pier_Twinkling_Star_July_2021_SS2.jpg)、[2023-01](https://commons.wikimedia.org/wiki/File:Silver_Star_Star_Ferry_Wan_Chai_to_Tsim_Sha_Tsui_02-01-2023.jpg) | 照片 | 兩張照片交會得 x −6.2 至 −7.3；東面照西面推斷，未核實 | 近似：西面照片；東面牆位照西面推斷，百葉和風管位置未核實 |
| 地面層入口 | 南面開口 x −8.6 至 7.8 米，淨高 2.9 米；中間通道 x −4.4 至 0.1 米望到海；右邊是深色鐵閘；門楣藍底白字「天星小輪往尖沙咀 "Star" Ferry To Tsim Sha Tsui」 | [2022-10](https://commons.wikimedia.org/wiki/File:HK_WCN_灣仔北_Wan_Chai_North_ferry_piers_at_海濱長廊_Temporary_Waterfront_Promenade_covered_passageway_會議道_Convention_Avenue_evening_October_2022_Px3_30.jpg)、[2020-07](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_North_Piers_near_Convention_Avenue_July_2020_SS2_05.jpg) | 照片 | 遠景做通道和兩側實心，近景做室內和牌字 | 近似：售票、閘口、店舖、候船處走得進去，牌字照 2020 至 2023 年照片；天花由黑色改為淺色樓板配樑、吊桿和線槽；營辦商和店舖標誌留空，八達通卡圖案用自製色塊 |
| 登船吊台和斜橋 | 左右各 1 個，z −2.2 至 2 米，綠色鋼架頂 y 5 米，台面隨潮水升降（官方模型在 y 3.2，2023-01-02 約在 1.1 米，照後者做）；兩條綠色鋼桁架斜橋闊約 2 米，在內牆外面 x ±8.9 米：北橋由地面 z −18 到吊台，南橋由吊台升到二樓 z 14.6 米，每米升約 0.2 米；橋面半黃半暗紅 | [2014-08](https://commons.wikimedia.org/wiki/File:Wan_Chai_Pier_Access_View1_201408.jpg)、[2020-07](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_North_Piers_near_Convention_Avenue_July_2020_SS2_14.jpg)、[2023-01](https://commons.wikimedia.org/wiki/File:Silver_Star_Star_Ferry_Wan_Chai_to_Tsim_Sha_Tsui_02-01-2023.jpg)；[地圖](https://www.openstreetmap.org/way/1118341918) | 照片 | 桁架用方條；南橋坡度由 590、392 量得，北橋起點由 658 推算；地面 z 15 至 20 米另有一段綠色扶手，去向未核實 | 近似：橋面半黃半紅、管形扶手、鐵絲網和滑輪照 2014-08 照片做；高度隨潮水，東面照西面推斷；西面船廊的反光膜見「機位」 |
| 護岸樁 | 甲板東、北、西三邊一排方樁，中距約 0.85 米、面闊 0.36 米，深灰藍，由甲板到水面 3 米，水線以下長滿蠔；吊台位置空開 5.4 米；較高的繫纜樁成對戴灰色帽 | [2021-07](https://commons.wikimedia.org/wiki/File:HK_WCD_Wan_Chai_North_Waterfront_Promenade_view_Star_Ferry_Pier_Twinkling_Star_July_2021_SS2.jpg)、[2014-08](https://commons.wikimedia.org/wiki/File:New_Wan_Chai_Pier_201408.jpg)、[2020-07](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_North_Piers_near_Convention_Avenue_July_2020_SS2_14.jpg) | 照片 | 實例方條；後面混凝土樁帽 | 近似：樁身改回均勻深灰，只有近水面一掌寬較深；樁後有橫樑、螺栓和暗位；逐條位置不是量度 |
| 主要牆面：顏色和舊痕 | 簷口和柱淺灰白，陰天 #d0cdcd；雨水痕由簷邊花槽垂直流下，南面簷口發黃、長青苔 | [2021-07](https://commons.wikimedia.org/wiki/File:HK_WCD_Wan_Chai_North_Waterfront_Promenade_view_Star_Ferry_Pier_Twinkling_Star_July_2021_SS2.jpg)、[2022-10](https://commons.wikimedia.org/wiki/File:HK_WCN_灣仔北_Wan_Chai_North_Ferry_piers_at_海濱長廊_Temporary_Waterfront_Promenade_會議道_Convention_Avenue_evening_October_2022_Px3_01.jpg) | 照片 | `HK_PROPS.weather` | 近似：雨痕、青苔、鏽水已做；位置由程式分佈 |
| 周邊 | 不鋪地面；海濱長廊的玻璃欄和木扶手在西邊接到白色弧牆，屬於街區 | [2022-10](https://commons.wikimedia.org/wiki/File:HK_WCN_灣仔北_Wan_Chai_North_ferry_piers_at_海濱長廊_Temporary_Waterfront_Promenade_會議道_Convention_Avenue_evening_October_2022_Px3_30.jpg) | 照片 | 單體檢視才有簡單鋪地和海面 | 符合：地圖上不鋪地面 |

## 差異清單

由沒有參與建模的複核者，把模型和這裡有日期的實景照片並排比對後填寫（`npm run match`，標準見 studio/QUALITY.md）。

實景狀態 2023-01

建模者 Claude Opus 5.6

草模對照 2027-01-01，11 張照片：第一輪比對後：柱由 0.8×1.15 改成 0.65×0.65 米；斜撐加粗到 0.6 米並與柱面平；南面斜橋方向改正（由吊台升到二樓）；吊台降到 2023 年照片的高度；平台托臂外移；簷口重疊面、簷底和玻璃頂篷的顏色；加成對繫纜樁。

交付版本 9a9a5391b920a37de39d：#1 #2 #6 #10 #13 #15 #18 #19

### 複核輪次

| 輪次 | 複核者 | 模型版本 | 行人視角 |
|---|---|---|---|
| 1 | 獨立複核子代理（claude-opus-5-6） | ee269872323d7ee3b053 | 街上 7、近牆 5 |
| 2 | 獨立複核子代理（claude-opus-5-6），與第一輪同一位 | d55d37dfddd8729da403 | 街上 7、近牆 5 |

### 逐項結論

| 標準 | 結論 | 依據 |
|---|---|---|
| 地圖遠看 | 合格 | [2022-10-13](https://commons.wikimedia.org/wiki/File:HK_WCN_灣仔北_Wan_Chai_North_ferry_piers_at_海濱長廊_Temporary_Waterfront_Promenade_會議道_Convention_Avenue_evening_October_2022_Px3_27.jpg) 長身兩層白框架、樹枝形斜撐、屋頂白色長棚和深色樁列都認得出；658.jpg 北端輪廓也接得上。船的上層在遠處已偏疏透，另列（沿用第 1 輪） |
| 街上看 | 不合格 | 由岸邊最常看的位置，西面橫額是空白板。船廊已敞開變暗，柱和機櫃不再重疊，兩句無出處的字已不見。反光膜：349.jpg 和 392.jpg 都見它在最南兩條柱之間、冷氣機那一格，即模型現在的 z 27.8 至 33.8，建模者對；再南的窄格只見一小塊。東面仍沒有正面近照 |
| 走近看 | 不合格 | 護舷樁已整齊，圓弧簷底有加腋和樑；但兩邊樓梯頂花槽底部這一輪改成幾塊斷開的斜塊，比上輪差 |
| 體量與比例 | 合格 | [2022-10-13](https://commons.wikimedia.org/wiki/File:HK_WCN_灣仔北_Wan_Chai_North_ferry_piers_at_海濱長廊_Temporary_Waterfront_Promenade_會議道_Convention_Avenue_evening_October_2022_Px3_30.jpg) 長邊開間數、兩層高度、屋頂棚和兩邊樓梯平台與照片及官方正視圖大致相符；平台底座的差別另列（沿用第 1 輪） |
| 金屬 | 合格 | [2020-07-06](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_North_Piers_near_Convention_Avenue_July_2020_SS2_06.jpg) 摺閘、門框和柱面已認得出是金屬和灰色飾面，反光仍可再強 |
| 玻璃 | 合格 | [2023-01-02](https://commons.wikimedia.org/wiki/File:Star_Ferry_Meridian_Star_02-01-2023.jpg) 北端上層玻璃已偏深青，裏面有深色框和內景 |
| 石材磚瓦 | 合格 | [2024-10-15](https://commons.wikimedia.org/wiki/File:Wan_Chai_Ferry_Pier_Roof_Garden_(Hong_Kong).jpg) 天台地面抽樣照片 #a09c94、模型 #a4a09c，有污漬，木條有色差；大樓梯已變深並有水痕 |
| 標誌構件 | 合格 | [2023-01-02](https://commons.wikimedia.org/wiki/File:Silver_Star_Star_Ferry_Wan_Chai_to_Tsim_Sha_Tsui_02-01-2023.jpg) 船的上層、下層、兩種綠和屋頂都認得出是銀星號，餘下是窗距和船身綠色深淺 |
| 入口與地面層 | 合格 | [2022-10-13](https://commons.wikimedia.org/wiki/File:HK_WCN_灣仔北_Wan_Chai_North_Ferry_piers_at_海濱長廊_Temporary_Waterfront_Promenade_會議道_Convention_Avenue_evening_October_2022_Px3_01.jpg) 兩側已有放射形鐵欄，樓梯、簷篷柱和入口都走得通 |
| 室內 | 合格 | [2023-01-02](https://commons.wikimedia.org/wiki/File:Wan_Chai_Ferry_Pier_waiting_place_02-01-2023.jpg) 條板上面已見到淺色樓板底和大樑，不再是一片黑 |
| 綠植 | 合格 | [2022-10-13](https://commons.wikimedia.org/wiki/File:HK_WCN_灣仔北_Wan_Chai_North_ferry_piers_at_海濱長廊_Temporary_Waterfront_Promenade_會議道_Convention_Avenue_evening_October_2022_Px3_30.jpg) 南端的樹疏枝分層，葉間見天；北面的樹太瘦，屬輕微 |
| 周邊 | 合格 | [2022-10-13](https://commons.wikimedia.org/wiki/File:HK_WCN_灣仔北_Wan_Chai_North_Ferry_piers_at_海濱長廊_Temporary_Waterfront_Promenade_會議道_Convention_Avenue_evening_October_2022_Px3_01.jpg) 碼頭地台貼着岸邊鋪地，沒有看到縫；岸上欄杆、鋪地、紫柱和鄰樓由別人做，不計（沿用第 1 輪） |

### 差異

| 部位 | 項目 | 照片 | 實景 | 模型 | 嚴重度 | 處理 | 輪次 | 狀態 |
|---|---|---|---|---|---|---|---|---|
| 天星小輪上層船艙 | 標誌構件 | [2023-01-02](https://commons.wikimedia.org/wiki/File:Silver_Star_Star_Ferry_Wan_Chai_to_Tsim_Sha_Tsui_02-01-2023.jpg) | 兩端是密閉白色艙壁，開一排獨立的深色方窗；只有中段是弧角大開口，中間有一道白色密門 | 白色實心艙壁、每邊近端 9 扇深色窗、弧角大開口、白色密門和救生圈都對；但窗與窗幾乎貼住，讀成兩三條長帶，沒有白窗框 | 輕微 | 窗間白壁加闊到約窗寬三分之一（照 590.jpg、ms.jpg），加細窗框 | 1 | 建模者稱已處理 |
| 天星小輪下層和船身 | 標誌構件 | [2023-01-02](https://commons.wikimedia.org/wiki/File:Silver_Star_Star_Ferry_Wan_Chai_to_Tsim_Sha_Tsui_02-01-2023.jpg) | 下層有大片綠色實板、米色機艙壁和少量開口；船身在鏽色護舷木之上是灰綠，之下是深綠，船頭有水尺數字；屋頂是灰藍色，有通風箱 | 綠色實板、米色艙壁、護舷木、水尺、灰藍屋頂和通風箱都有了；護舷木以上仍偏深偏綠（照片 #5b8068，模型 #3d6349），船頭多了一個橙色救生圈 | 輕微 | 上半船身調淺調灰，船頭橙色救生圈只留一個 | 1 | 建模者稱已處理 |
| 西面地面層船廊 | 街上看 | [2022-10-13](https://commons.wikimedia.org/wiki/File:HK_WCN_灣仔北_Wan_Chai_North_ferry_piers_at_海濱長廊_Temporary_Waterfront_Promenade_會議道_Convention_Avenue_evening_October_2022_Px3_30.jpg) | 吊牌以北幾個開間是敞開的，欄杆後面是深的船廊、綠色登船橋和一排排燈 | 欄杆後是一道明亮的淺灰直縫板牆，看不出船廊深度；冷氣機旁的反光皺金屬板也成了啞色藍灰平板 | 一般 | 後牆退到船廊內側並調成深灰，加一排燈；南面一格用起皺的反光金屬板 | 1→2 | 複核者確認已修正 |
| 碼頭外圍護舷樁 | 走近看 | [2021-07-28](https://commons.wikimedia.org/wiki/File:HK_WCD_Wan_Chai_North_Waterfront_Promenade_view_Star_Ferry_Pier_Twinkling_Star_July_2021_SS2.jpg) | 樁是整齊的深石板灰色，直落水面，樁後有深色橫樑，空隙暗 | 樁近水處有一截像素狀的灰白和黃綠斑，樁身帶鏽紅，空隙透出綠水和淺色混凝土柱 | 一般 | 樁身改均勻深灰，刪去或大幅收窄潮痕並提高貼圖精度；樁後加深色橫樑，混凝土柱調暗 | 1→2 | 複核者確認已修正 |
| 入口上方圓弧簷底 | 走近看 | [2022-10-13](https://commons.wikimedia.org/wiki/File:HK_WCN_灣仔北_Wan_Chai_North_Ferry_piers_at_海濱長廊_Temporary_Waterfront_Promenade_會議道_Convention_Avenue_evening_October_2022_Px3_01.jpg) | 簷邊是摺面，有三角形加腋；底下有厚樑、橫直水管、線槽和燈 | 有了三角加腋、樑和幾條水管；簷邊摺面仍很淺，底下沒有照片裏密集的線槽 | 輕微 | 摺面加深，柱後補一組深色線槽；保留原因：柱後的深色線槽已補；簷邊摺面仍然偏淺，要重做整條簷口，這次沒有改 | 1 | 保留 |
| 觀景平台下面的托座 | 體量與比例 | [2022-10-13](https://commons.wikimedia.org/wiki/File:HK_WCN_灣仔北_Wan_Chai_North_ferry_piers_at_海濱長廊_Temporary_Waterfront_Promenade_會議道_Convention_Avenue_evening_October_2022_Px3_30.jpg) | 斜面托座在白色基座上方收住，中間露出深灰牆，底面有橫級和水管 | 托座已在白色基座上方收住，露出深灰牆；底面明暗起皺，另有一塊短方塊突出，不像照片連續的斜板 | 輕微 | 底面改成一塊連續平整斜板加一道橫級，刪去短方塊，法線改硬邊 | 1 | 建模者稱已處理 |
| 候船大堂和入口大堂的天花 | 室內 | [2023-01-02](https://commons.wikimedia.org/wiki/File:Wan_Chai_Ferry_Pier_waiting_place_02-01-2023.jpg) | 條板之間看到淺色樓板底、大樑、吊桿、線槽和喉管 | 條板上面是一片近黑色，沒有樑和吊桿 | 一般 | 樓板底改淺米灰，加主樑、吊桿和幾條線槽；條板不用加面 | 1→2 | 複核者確認已修正 |
| 入口摺閘、牆柱和閘機 | 金屬 | [2020-07-06](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_North_Piers_near_Convention_Avenue_July_2020_SS2_06.jpg) | 摺閘和門框是拉絲不鏽鋼，柱身是有光澤的灰色飾面；q13.jpg 的閘機也是不鏽鋼，面上有綠色箭嘴屏 | 摺閘是灰色拉絲直坑板，柱有分縫，閘機有黑面和綠箭嘴；但仍偏啞，沒有照片裏亮暗分明的反光 | 輕微 | 提高金屬反光，加直向亮暗條；閘機側面同樣處理；保留原因：摺閘的直向亮暗條已加強；閘機側面仍比照片啞，要加反射環境才做得到，這次沒有改 | 1 | 保留 |
| 北端上層玻璃 | 玻璃 | [2023-01-02](https://commons.wikimedia.org/wiki/File:Star_Ferry_Meridian_Star_02-01-2023.jpg) | 玻璃偏深青綠，裏面是深色窗框和內景，只有部分格子透到另一邊的淺光 | 玻璃近乎無色，大片直接看穿到另一邊天空 | 一般 | 玻璃加深青色和反光，後面放樓板、隔牆等暗色內景 | 1→2 | 複核者確認已修正 |
| 天台的樹 | 綠植 | [2022-10-13](https://commons.wikimedia.org/wiki/File:HK_WCN_灣仔北_Wan_Chai_North_ferry_piers_at_海濱長廊_Temporary_Waterfront_Promenade_會議道_Convention_Avenue_evening_October_2022_Px3_30.jpg) | 幾棵疏枝小樹，枝葉分層，葉間見到天空；590.jpg 一月時更只剩幼枝 | 南端三棵疏枝樹接近 349.jpg；北面幾棵只剩一條直幹和幾片葉，照片 590.jpg 是闊冠、枝多的小樹 | 輕微 | 北面的樹冠加闊約一倍，增加橫枝，其中一棵做成無葉多枝 | 1 | 建模者稱已處理 |
| 天台花園地面和長凳 | 石材磚瓦 | [2024-10-15](https://commons.wikimedia.org/wiki/File:Wan_Chai_Ferry_Pier_Roof_Garden_(Hong_Kong).jpg) | 混凝土地面有大片黑斑、白痕和深色接縫；長凳木條深褐、褪色開裂 | 地面平勻粉米色，長凳木條全新同色 | 一般 | 地面疊污漬和水痕，靠女兒牆和花槽邊較重；木條加色差。這張是 2024-10，2016 年照片較乾淨，2023-01 取中間程度 | 1→2 | 複核者確認已修正 |
| 碼頭與岸邊交界的扇形鐵欄 | 入口與地面層 | [2022-10-13](https://commons.wikimedia.org/wiki/File:HK_WCN_灣仔北_Wan_Chai_North_Ferry_piers_at_海濱長廊_Temporary_Waterfront_Promenade_會議道_Convention_Avenue_evening_October_2022_Px3_01.jpg) | 白色基座旁有放射形尖刺鐵欄，封住由岸邊繞到船廊的路；349.jpg 最南一格也看到 | 兩角只有一級裸露的混凝土地台，旁邊就是水，沒有鐵欄 | 一般 | 兩側各補一道放射形鐵欄，接到基座和岸邊欄杆 | 1→2 | 複核者確認已修正 |
| 左邊簷篷柱與機櫃 | 街上看 | [2022-10-13](https://commons.wikimedia.org/wiki/File:HK_WCN_灣仔北_Wan_Chai_North_Ferry_piers_at_海濱長廊_Temporary_Waterfront_Promenade_會議道_Convention_Avenue_evening_October_2022_Px3_01.jpg) | 灰色機櫃放在柱旁，柱子直落地面 | 柱已直落地面，不再插入機櫃；機櫃卻變成近方形的高箱，照片是較矮的長箱 | 輕微 | 機櫃加長、減高，照 337.jpg 的長高比例 | 1 | 建模者稱已處理 |
| 船上的「救生衣 LIFEJACKETS」和「上落船小心」 | 街上看 | [2023-01-02](https://commons.wikimedia.org/wiki/File:Silver_Star_Star_Ferry_Wan_Chai_to_Tsim_Sha_Tsui_02-01-2023.jpg) | 在看過的照片裏讀不到這兩句 | 船上寫了這兩句 | 輕微 | 找到有日期的船內照片才保留，否則刪去 | 1→2 | 複核者確認已修正 |
| 西面橫額和閘口吊牌 | 街上看 | [2021-07-28](https://commons.wikimedia.org/wiki/File:HK_WCD_Wan_Chai_North_Waterfront_Promenade_view_Star_Ferry_Pier_Twinkling_Star_July_2021_SS2.jpg) | 橫額是褪色淺藍，右邊有白色建築圖畫；q13.jpg 的藍牌較闊，有向下箭嘴和卡片圖 | 近看橫額有字和圖畫，閘口牌已補箭嘴和卡片；但由岸邊（349.jpg、392.jpg 機位）看，橫額是一塊空白淺藍板，照片同一位置讀得到字 | 一般 | 橫額的字和圖畫在 40 米內都要顯示，直接畫進板面貼圖；顏色略調深 | 1 | 建模者稱已處理 |
| 碼頭邊的救生圈 | 街上看 | [2021-07-28](https://commons.wikimedia.org/wiki/File:HK_WCD_Wan_Chai_North_Waterfront_Promenade_view_Star_Ferry_Pier_Twinkling_Star_July_2021_SS2.jpg) | 掛在欄杆上的救生圈是白色 | 橙色，掛在柱上 | 輕微 | 改白色，掛到欄杆 | 1→2 | 複核者確認已修正 |
| 入口大樓梯 | 石材磚瓦 | [2022-10-13](https://commons.wikimedia.org/wiki/File:HK_WCN_灣仔北_Wan_Chai_North_Ferry_piers_at_海濱長廊_Temporary_Waterfront_Promenade_會議道_Convention_Avenue_evening_October_2022_Px3_01.jpg) | 梯級深灰褐色，踏面和立面有污痕 | 梯級是乾淨的暖褐色 | 輕微 | 調深調灰，梯級邊加磨痕，立面加水痕 | 1→2 | 複核者確認已修正 |
| 樓梯頂花槽的底部 | 走近看 | [2022-10-13](https://commons.wikimedia.org/wiki/File:HK_WCN_灣仔北_Wan_Chai_North_ferry_piers_at_海濱長廊_Temporary_Waterfront_Promenade_會議道_Convention_Avenue_evening_October_2022_Px3_30.jpg) | 花槽底是連續的深色摺面，貼着深灰牆收住 | 底下是幾塊大小不一的斜塊，中間有空隙，還有一條斜方柱垂到玻璃欄後面；上一輪是平整底面 | 一般 | 改成一塊連續摺面底板，貼到深灰牆；刪去垂下的斜方柱 | 2 | 建模者稱已處理 |
| 西面最南窄格的冷氣機 | 街上看 | [2022-10-13](https://commons.wikimedia.org/wiki/File:HK_WCN_灣仔北_Wan_Chai_North_ferry_piers_at_海濱長廊_Temporary_Waterfront_Promenade_會議道_Convention_Avenue_evening_October_2022_Px3_30.jpg) | 窄格只有深色門、白色粗水管和扇形欄，沒有冷氣機；兩部冷氣機都在北面一格 | 窄格上方多了一部冷氣機 | 輕微 | 刪去這一部 | 2 | 建模者稱已處理 |

### 招牌和文字

| 模型上的文字 | 結論 | 依據 |
|---|---|---|
| 天星小輪往尖沙咀 | 照片讀得到 | [2021-07-28](https://commons.wikimedia.org/wiki/File:HK_WCD_Wan_Chai_North_Waterfront_Promenade_view_Star_Ferry_Pier_Twinkling_Star_July_2021_SS2.jpg) |
| "Star" Ferry To Tsim Sha Tsui | 照片讀得到 | [2021-07-28](https://commons.wikimedia.org/wiki/File:HK_WCD_Wan_Chai_North_Waterfront_Promenade_view_Star_Ferry_Pier_Twinkling_Star_July_2021_SS2.jpg) |
| 本班船 | 照片讀得到 | [2020-07-06](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_North_Piers_near_Convention_Avenue_July_2020_SS2_06.jpg) |
| This Sailing | 照片讀得到 | [2020-07-06](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_North_Piers_near_Convention_Avenue_July_2020_SS2_06.jpg) |
| 上層已滿請往下層 | 照片讀得到 | [2014-09-14](https://commons.wikimedia.org/wiki/File:Entrance_of_New_Wan_Chai_Ferry_Pier.JPG) |
| UPPER DECK IS FULL | 照片讀得到 | [2014-09-14](https://commons.wikimedia.org/wiki/File:Entrance_of_New_Wan_Chai_Ferry_Pier.JPG) |
| PLEASE USE LOWER DECK | 照片讀得到 | [2014-09-14](https://commons.wikimedia.org/wiki/File:Entrance_of_New_Wan_Chai_Ferry_Pier.JPG) |
| 往尖沙咀 | 照片讀得到 | [2020-07-06](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_North_Piers_near_Convention_Avenue_July_2020_SS2_06.jpg) |
| To Tsim Sha Tsui | 照片讀得到 | [2020-07-06](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_North_Piers_near_Convention_Avenue_July_2020_SS2_06.jpg) |
| 旅遊票或月票 | 照片讀得到 | [2020-07-06](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_North_Piers_near_Convention_Avenue_July_2020_SS2_13.jpg) |
| Tourist Ticket or Monthly Ticket | 照片讀得到 | [2020-07-06](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_North_Piers_near_Convention_Avenue_July_2020_SS2_13.jpg) |
| 八達通 | 照片讀得到 | [2020-07-06](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_North_Piers_near_Convention_Avenue_July_2020_SS2_13.jpg) |
| Octopus | 照片讀得到 | [2020-07-06](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_North_Piers_near_Convention_Avenue_July_2020_SS2_13.jpg) |
| 代幣 | 照片讀得到 | [2020-07-06](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_North_Piers_near_Convention_Avenue_July_2020_SS2_13.jpg) |
| Token | 照片讀得到 | [2020-07-06](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_North_Piers_near_Convention_Avenue_July_2020_SS2_09.jpg) |
| Card | 照片讀得到 | [2020-07-06](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_North_Piers_near_Convention_Avenue_July_2020_SS2_09.jpg) |
| 購買代幣 | 照片讀得到 | [2020-07-06](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_North_Piers_near_Convention_Avenue_July_2020_SS2_09.jpg) |
| Purchase | 照片讀得到 | [2020-07-06](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_North_Piers_near_Convention_Avenue_July_2020_SS2_09.jpg) |

### 量色

| 材料 | 照片 | 照片顏色 | 模型顏色 | 差別 | 說明 |
|---|---|---|---|---|---|
| 白色混凝土柱 | [2023-01-02](https://commons.wikimedia.org/wiki/File:Silver_Star_Star_Ferry_Wan_Chai_to_Tsim_Sha_Tsui_02-01-2023.jpg) | #dae1de | #c8c8c6 | 接近 | 590 是低角度陽光直射柱面，模型用平均日光，所以照片較亮 |
| 護舷深灰 | [2023-01-02](https://commons.wikimedia.org/wiki/File:Silver_Star_Star_Ferry_Wan_Chai_to_Tsim_Sha_Tsui_02-01-2023.jpg) | #1d2c36 | #2d353d | 接近 | — |
| 二樓內牆米色 | [2023-01-02](https://commons.wikimedia.org/wiki/File:Silver_Star_Star_Ferry_Wan_Chai_to_Tsim_Sha_Tsui_02-01-2023.jpg) | #91917f | #949285 | 太乾淨：大片深淺起伏 1.3，照片 4.3，缺污漬、水痕或修補的色差 | — |
| 船身灰綠 | [2023-01-02](https://commons.wikimedia.org/wiki/File:Silver_Star_Star_Ferry_Wan_Chai_to_Tsim_Sha_Tsui_02-01-2023.jpg) | #518264 | #518260 | 太乾淨：大片深淺起伏 0.9，照片 3.5，缺污漬、水痕或修補的色差 | — |
| 船艙白壁 | [2023-01-02](https://commons.wikimedia.org/wiki/File:Silver_Star_Star_Ferry_Wan_Chai_to_Tsim_Sha_Tsui_02-01-2023.jpg) | #c7d1ce | #a8aa9e | 色相偏黃綠，照片偏綠；太暗：亮度 69，照片 83（先確認兩邊同是受光面或同是陰影） | — |

## 空間抽查

測最容易做錯的位置，寫法見[空間抽查](../QUALITY.md#程式先查的錯)。

| 判據 | 起點 x,y,z | 方向 x,y,z | 最短米 | 最長米 |
|---|---|---|---|---|
| 中間通道一直通到北端：微微向下望，要到 z −30 米才落到地面 | -2.1,1.6,50 | 0,-0.02,-1 | 70 | 84 |
| 二樓西面走廊外側通透，內牆在 6 米後 | -20,5.2,18.6 | 1,0,0 | 12 | 13.8 |

## 現況

- 第一輪獨立複核（相似度 3/5，嚴重 1、一般 12、輕微 4）的各項已改；第二輪（4/5，嚴重 0）確認其中 9 項。
- 第二輪之後再改了一次：樓梯頂花槽底改回一塊連續摺面（上一次改簷底時弄斷了），西面橫額的字和圖畫改為畫進貼圖，遠近都看得到，另有船窗、船身綠色、機櫃、冷氣機、托座和北面的樹。這一次只由建模者自己對 349、392、337、590 看圖核對，沒有再請人複核。
- 保留未改的兩項：入口圓弧簷邊的摺面仍比照片淺；閘機側面的金屬反光仍比照片啞。
- 船：上層改為連續白壁配獨立深色窗，每半邊 9 個，窗闊和窗距由 590 逐個量出；兩端圓弧在 590、午星號和夜星號照片都是實心白壁，先前畫的三個端窗沒有出處，已拿走；下層有船員室、機艙殼、樓梯和立柱；船身兩種綠以舊護舷分界。「救生衣」和「上落船小心」兩塊牌沒有照片出處，已拿走。煙囪上的星是營辦商標誌，不畫。
- 已知和照片仍有差別：船頭弧度和船艙內物件簡化；樹和簕杜鵑的枝葉是程式生成；照片多在黃昏，日間顏色是估計。
- 近景減面：由 590,278 減到約 42.6 萬三角面，減的是重複的枝葉、細桿的分段和救生圈。
- 未核實：紫色馬賽克柱今天是否仍在；有蓋行人路的柱距；二樓走廊地面顏色；東面內牆的百葉和風管；兩條斜橋的去向；夜間燈光的亮度（沒有整座的夜間照片）。
- 航拍未看：`npm run aerial` 要用的政府地圖服務沒有回應，改用官方模型屋頂正視圖和 cp1 照片代替。
- 官方模型和照片不同、照照片做的有三處：柱身較細、斜牆下半截一直斜到地面、吊台的高度。
- `gaps` 指出 x 4.6、z 66.6 米有一道 0.5 米闊的縫：那是大頂篷柱和有蓋行人路柱之間的空位，柱子本來各自獨立，不用封。
- `inspect` 的提示：舊痕比例低是因為單體檢視的海面佔了大部分面積；最低點 −5.19 米是水下的樁。
