# st-regis · 工作筆記

流程見 [AGENTS.md](../../AGENTS.md)。未核實的寫「未核實」，不要填造數字。

## 範圍

香港瑞吉酒店，灣仔港灣徑 1 號，重現 2022 至 2024 年的樣子。包括：塔樓、低座、黑縫、整個 L 形黑石基座（頂 12.3 米，連平台花園、行人平台、門廊和東面扶手電梯）、到華潤大廈西牆為止的玻璃連橋。不包括：街面、行人路、街樹、兩條行人天橋、華潤大廈。

## 證據

| 資料 | 連結 | 它能確立甚麼 | 可靠程度、年代 |
|---|---|---|---|
| 地政總署三維模型（Open3Dhk） | [網站](https://3d.map.gov.hk/) | 平面、每面節點和層高、每格柱的位置、屋頂設備；`npm run ruler -- st-regis --datum 3.9 --faces` | 量度；貼圖沒有日期，低座東面下半截有塗抹 |
| 地政總署建築物記錄 | [資料](https://www.arcgis.com/home/item.html?id=2163df5803044dc3a8f6b6054092fc71) | St. Regis Hong Kong，地上 18 層、地庫 3 層、頂 115.96 mPD、2019-01 | 高 |
| OpenStreetMap | [way 107497685](https://www.openstreetmap.org/way/107497685) | 輪廓、港灣徑 1 號、2019-04-11 開業、129 間房 | 中 |
| 維基共享照片 | [2021-08](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_North_%E8%8F%B2%E6%9E%97%E6%98%8E%E9%81%93_Fleming_Road_North_Central_Plaza_August_2021_SS2_001.jpg) | 西面正對：層數、柱的次序、黑縫、塔腳 | 照片，2021-08 |
| 維基共享照片 | [2022-01](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_%E5%91%8A%E5%A3%AB%E6%89%93%E9%81%93_Gloucester_Road_January_2022_Px3_002.jpg) | 南面低座正對，摺面和接縫 | 照片，2022-01 |
| 維基共享照片 | [2022-01](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_%E5%91%8A%E5%A3%AB%E6%89%93%E9%81%93_Gloucester_Road_January_2022_Px3_001.jpg) | 東南面仰視：塔南面、連橋 | 照片，2022-01 |
| 維基共享照片 | [2021-04](https://commons.wikimedia.org/wiki/File:HK_WCN_Wan_Chai_North_Harbour_Road_CRC_evening_Aprill_2021_SS2_02.jpg) | 北面仰視，黃昏 | 照片，2021-04 |
| 維基共享照片 | [2021-03](https://commons.wikimedia.org/wiki/File:HK_WCN_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_%E9%B7%B9%E5%90%9B%E4%B8%AD%E5%BF%83_Great_Eagle_Centre_view_Harbour_Road_Garden_n_The_St._Regis_Hong_Kong_n_China_Resouces_Building_March_2021_SS2.jpg) | 東北面和連橋，由鷹君中心望 | 照片，2021-03 |
| 維基共享照片 | [2024-04](https://commons.wikimedia.org/wiki/File:HK_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_%E5%91%8A%E7%BE%85%E5%A3%AB%E6%89%93%E9%81%93_Gloucester_Road_footbridge_interior_n_view_St.Regis_Hong_Kong_hotel_April_2024_R12S.jpg) | 2024 年低座南面、基座和行人平台 | 照片，2024-04 |
| 維基共享照片 | [2022-11](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_Harbour_Road_Fleming_Road_Garden_fountain_St._Regis_Hong_Kong_November_2022_Px3.jpg) | 2022 年西面 | 照片，2022-11 |
| 維基共享照片 | [2019-11](https://commons.wikimedia.org/wiki/File:HK_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_%E8%8F%B2%E6%9E%97%E6%98%8E%E9%81%93_Fleming_Road_%E6%B8%AF%E7%81%A3%E9%81%93_Harbour_Road_Central_Plaza_garden_water_fountain_St._Regis_Hotel_November_2019_SS2_02.jpg) | 西面近距離 | 照片，2019-11 |
| 維基共享照片 | [2019-09](https://commons.wikimedia.org/wiki/File:HK_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_%E5%91%8A%E5%A3%AB%E6%89%93%E9%81%93_Gloucester_Road_%E6%B8%AF%E7%81%A3%E9%81%93_No.1_Harbour_Road_CRC_hotel_St._Regis_Hong_Kong_September_2019_SSG_03.jpg) | 門廊裏面，向北 | 照片，2019-09 |
| 維基共享照片 | [2019-09](https://commons.wikimedia.org/wiki/File:HK_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_%E5%91%8A%E5%A3%AB%E6%89%93%E9%81%93_Gloucester_Road_%E6%B8%AF%E7%81%A3%E9%81%93_No.1_Harbour_Road_CRC_hotel_St._Regis_Hong_Kong_September_2019_SSG_06.jpg) | 門廊北牆正對 | 照片，2019-09 |
| 維基共享照片 | [2019-09](https://commons.wikimedia.org/wiki/File:HK_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_%E5%91%8A%E5%A3%AB%E6%89%93%E9%81%93_Gloucester_Road_%E6%B8%AF%E7%81%A3%E9%81%93_No.1_Harbour_Road_CRC_hotel_St._Regis_Hong_Kong_September_2019_SSG_13.jpg) | 門廊裏面，向南望告士打道 | 照片，2019-09 |
| 維基共享照片 | [2019-09](https://commons.wikimedia.org/wiki/File:HK_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_%E5%91%8A%E5%A3%AB%E6%89%93%E9%81%93_Gloucester_Road_%E6%B8%AF%E7%81%A3%E9%81%93_No.1_Harbour_Road_CRC_hotel_St._Regis_Hong_Kong_September_2019_SSG_04.jpg) | 南牆招牌正對 | 照片，2019-09 |
| 維基共享照片 | [2019-09](https://commons.wikimedia.org/wiki/File:HK_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_%E5%91%8A%E5%A3%AB%E6%89%93%E9%81%93_Gloucester_Road_%E6%B8%AF%E7%81%A3%E9%81%93_No.1_Harbour_Road_CRC_hotel_St._Regis_Hong_Kong_September_2019_SSG_05.jpg) | 南牆石板和行人廊天花，向西 | 照片，2019-09 |
| 維基共享照片 | [2019-09](https://commons.wikimedia.org/wiki/File:HK_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_%E5%91%8A%E5%A3%AB%E6%89%93%E9%81%93_Gloucester_Road_%E6%B8%AF%E7%81%A3%E9%81%93_No.1_Harbour_Road_CRC_hotel_St._Regis_Hong_Kong_September_2019_SSG_14.jpg) | 1 HARBOUR DRIVE 字和行人廊，向東 | 照片，2019-09 |
| 維基共享照片 | [2019-09](https://commons.wikimedia.org/wiki/File:HK_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_%E5%91%8A%E5%A3%AB%E6%89%93%E9%81%93_Gloucester_Road_%E6%B8%AF%E7%81%A3%E9%81%93_No.1_Harbour_Road_CRC_hotel_St._Regis_Hong_Kong_September_2019_SSG_08.jpg) | 門廊發光小牌 | 照片，2019-09 |
| 維基共享照片 | [2019-09](https://commons.wikimedia.org/wiki/File:HK_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_%E5%91%8A%E5%A3%AB%E6%89%93%E9%81%93_Gloucester_Road_%E6%B8%AF%E7%81%A3%E9%81%93_No.1_Harbour_Road_CRC_hotel_St._Regis_Hong_Kong_September_2019_SSG_11.jpg) | 樓層指示牌：門廊、2、3、6 樓用途 | 照片，2019-09 |
| 維基共享照片 | [2025-11](https://commons.wikimedia.org/wiki/File:HK_WCN_Wan_Chai_North_Gloucester_Road_office_building_facade_%E8%8F%AF%E6%BD%A4%E5%A4%A7%E5%BB%88_China_Resources_Building_night_November_2025_N13P_01.jpg) | 夜景，遠處左邊 | 照片，2025-11 |

還缺甚麼：低座東面正對的照片（只有官方模型被塗抹的貼圖）；塔樓東面只有官方模型和一張東北面斜望；屋頂只有官方模型。摺面向外凸的深度沒有圖則。

## 特徵表

動手前寫好，`npm run plan -- st-regis` 檢查。★ 是只有這裏才有的，至少三行，要有它自己的有日期照片。「必須做到」寫實際的尺寸、數目、顏色和字。「依據」是量度、照片或推斷。「做法」寫共用材質、道具或工法；雕刻和自由曲面寫「Blender：…」，並加一節[專屬構件與工法](../PLAYBOOK.md#blender-構件)。完成後填「結果」：符合、近似：差在哪裏、未做：原因。

| 特徵 | 必須做到 | 出處 | 依據 | 做法 | 結果 |
|---|---|---|---|---|---|
| ★ 摺面鋁板外牆 | 塔樓每格一扇窗：格闊 4.6 至 6.05 米，層高 4.12 米，玻璃高 3.0 米。窗頂是四塊三角斜面：上面一塊朝天（亮），尖端在離柱三分之二處、橫帶高度 53% 向外凸 0.27 米，兩側和底面朝下（暗），玻璃看似六角形。柱闊 1.15 米（北面東端 1.5 米），由四塊斜面向一點凸起 0.33 米；凸點在窗高 59%（客房層），五米高的樓層西面 69%、北面和東面 57%，塔腳上半 52% | [2022-01](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_%E5%91%8A%E5%A3%AB%E6%89%93%E9%81%93_Gloucester_Road_January_2022_Px3_002.jpg)、[2022-01](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_%E5%91%8A%E5%A3%AB%E6%89%93%E9%81%93_Gloucester_Road_January_2022_Px3_001.jpg)、[官方三維模型](https://3d.map.gov.hk/) | 量度 | 一個 `bay` 部件，只收格闊、柱的位置、頂尖位置和層高。依據：凸出深度由仰視照片反推 | 近似：凸點高度和凸出深度由 2021-03、2021-08、2022-01 三張原圖的相機一起反算，誤差約：高度 3%，深度 0.05 米；沒有圖則 |
| ★ 柱不在同一直線 | 每格只有左或右一條柱，逐層換邊，兩格相鄰沒有柱時窗連成一扇。次序按四面每層逐格讀出（西、東每層 6 格，南、北每層 4 格，共 22 層），不是隔層重複，也不是四面一樣 | [2021-08](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_North_%E8%8F%B2%E6%9E%97%E6%98%8E%E9%81%93_Fleming_Road_North_Central_Plaza_August_2021_SS2_001.jpg)、[2021-04](https://commons.wikimedia.org/wiki/File:HK_WCN_Wan_Chai_North_Harbour_Road_CRC_evening_Aprill_2021_SS2_02.jpg)、[官方三維模型](https://3d.map.gov.hk/) | 量度 | `pattern.js` 每層一串 L、R 字。依據：官方模型外牆照片逐層量亮暗，再對照片 | 近似：西、北、南面逐格對過照片；東面只對過官方模型的貼圖和下面幾層的照片；南面 22 至 32 米被低座擋住，是推斷 |
| ★ 低座：同款放大 | x -13.65 至 17.8，z 4.15 至 30.9；4 層，層高 5.35 米，玻璃高 4.15 米；南面 6 格、西面 5 格，格闊 5.05 至 5.45 米，柱 1.15 米，部分格兩邊都有柱 | [2022-01](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_%E5%91%8A%E5%A3%AB%E6%89%93%E9%81%93_Gloucester_Road_January_2022_Px3_002.jpg)、[2024-04](https://commons.wikimedia.org/wiki/File:HK_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_%E5%91%8A%E7%BE%85%E5%A3%AB%E6%89%93%E9%81%93_Gloucester_Road_footbridge_interior_n_view_St.Regis_Hong_Kong_hotel_April_2024_R12S.jpg)、[官方三維模型](https://3d.map.gov.hk/) | 量度 | 同一個 `bay` 部件 | 近似：南、西面符合，凸點在窗高 52%（南）和 57%（西），凸出 0.3 米由照片反算；東面逐格次序是推斷（官方貼圖塗抹） |
| ★ 塔腳雙層高的一段 | 12.3 至 22.15 米：每格兩扇直窗，17.3 米處有一道橫縫，上半柱底是朝下的暗三角，下半柱頂是朝上的亮三角；單柱 1.15 米、雙柱 2.3 米相間；窗上半截掛淺綠色橫帶（捲簾） | [2021-08](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_North_%E8%8F%B2%E6%9E%97%E6%98%8E%E9%81%93_Fleming_Road_North_Central_Plaza_August_2021_SS2_001.jpg)、[2022-11](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_Harbour_Road_Fleming_Road_Garden_fountain_St._Regis_Hong_Kong_November_2022_Px3.jpg)、[官方三維模型](https://3d.map.gov.hk/) | 照片 | `bay` 部件的柱分上下兩半 | 近似：西面符合；淺綠橫帶只在西面照片見到，其他三面不畫 |
| ★ 黑縫 | 塔樓和低座之間闊 6.9 米，西面比塔縮入 1.25 米、比低座縮入 2.35 米，高 21.5 米；深灰黑石板橫排，24 至 25.7 米有一道更黑的橫帶，30.3 米有一道橫縫 | [2021-08](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_North_%E8%8F%B2%E6%9E%97%E6%98%8E%E9%81%93_Fleming_Road_North_Central_Plaza_August_2021_SS2_001.jpg)、[官方三維模型](https://3d.map.gov.hk/) | 量度 | 石板材質，橫帶另做凹位 | 符合 |
| ★ 黑石基座兩層 | 平面 L 形，x -17.4 至 33.7，z -52.6 至 36.4，頂 12.3 米。上帶 9.9 至 12.3 米，下帶 4.6（東北 3.6）至 7.2 米，每帶上半是灰石板、下半是橫百葉；兩帶之間是有蓋行人平台，地面 7.0 米，黑色玻璃欄板頂 8.3 米，牆縮入 4.5 米 | [2022-01](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_%E5%91%8A%E5%A3%AB%E6%89%93%E9%81%93_Gloucester_Road_January_2022_Px3_002.jpg)、[2024-04](https://commons.wikimedia.org/wiki/File:HK_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_%E5%91%8A%E7%BE%85%E5%A3%AB%E6%89%93%E9%81%93_Gloucester_Road_footbridge_interior_n_view_St.Regis_Hong_Kong_hotel_April_2024_R12S.jpg)、[官方三維模型](https://3d.map.gov.hk/) | 量度 | 逐段牆、樓板和百葉 | 近似：尺寸符合；平台南段的牆材質看不清，只做深色面；東北玻璃屏外的棕色直板 1.2 米一塊，闊度約 0.55 米是由斜望的照片估計；東端兩層南北都開通，中間貼華潤大廈的部分是素面 |
| ★ 門廊（港灣徑入口） | 南面 x 0.3 至 12.8 開口，淨高 4.3 米；裏面 24 乘 23.8 米，灰方格鋪地、白色格仔天花和成組射燈；北牆左邊銅框大門、中間斜邊水幕牆，右邊有低矮的通道 | [2019-09](https://commons.wikimedia.org/wiki/File:HK_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_%E5%91%8A%E5%A3%AB%E6%89%93%E9%81%93_Gloucester_Road_%E6%B8%AF%E7%81%A3%E9%81%93_No.1_Harbour_Road_CRC_hotel_St._Regis_Hong_Kong_September_2019_SSG_03.jpg)、[2019-09](https://commons.wikimedia.org/wiki/File:HK_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_%E5%91%8A%E5%A3%AB%E6%89%93%E9%81%93_Gloucester_Road_%E6%B8%AF%E7%81%A3%E9%81%93_No.1_Harbour_Road_CRC_hotel_St._Regis_Hong_Kong_September_2019_SSG_06.jpg)、[2019-09](https://commons.wikimedia.org/wiki/File:HK_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_%E5%91%8A%E5%A3%AB%E6%89%93%E9%81%93_Gloucester_Road_%E6%B8%AF%E7%81%A3%E9%81%93_No.1_Harbour_Road_CRC_hotel_St._Regis_Hong_Kong_September_2019_SSG_13.jpg)、[官方三維模型](https://3d.map.gov.hk/) | 照片 | 真的挖空，門、水幕、壁燈逐件做 | 近似：天花高 7.0 米由照片比例推算；通道門頂 2.75 米；大門後面只做 3.4 米深的小廳；牆上光暈是簡化的；車和車位白線不畫 |
| ★ 招牌 | 南牆 x -1.8：銅色徽號、ST REGIS 和 HONG KONG 三行立體字；南牆近西端 1 HARBOUR DRIVE；門廊北牆黑底發光小牌 ST REGIS HONG KONG。徽號連中間的花體字照片描形 | [2019-09](https://commons.wikimedia.org/wiki/File:HK_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_%E5%91%8A%E5%A3%AB%E6%89%93%E9%81%93_Gloucester_Road_%E6%B8%AF%E7%81%A3%E9%81%93_No.1_Harbour_Road_CRC_hotel_St._Regis_Hong_Kong_September_2019_SSG_04.jpg)、[2019-09](https://commons.wikimedia.org/wiki/File:HK_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_%E5%91%8A%E5%A3%AB%E6%89%93%E9%81%93_Gloucester_Road_%E6%B8%AF%E7%81%A3%E9%81%93_No.1_Harbour_Road_CRC_hotel_St._Regis_Hong_Kong_September_2019_SSG_14.jpg)、[2019-09](https://commons.wikimedia.org/wiki/File:HK_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_%E5%91%8A%E5%A3%AB%E6%89%93%E9%81%93_Gloucester_Road_%E6%B8%AF%E7%81%A3%E9%81%93_No.1_Harbour_Road_CRC_hotel_St._Regis_Hong_Kong_September_2019_SSG_08.jpg) | 照片 | `HK_PROPS.lettering`，徽號用形狀擠出 | 近似：徽號外框、盾牌和花體字照 2019-09 正面照片描成輪廓；字句、字距、菱形位置符合，文字用最接近的通用字體；北牆第二個招牌只有官方貼圖 |
| ★ 玻璃連橋 | 低座頂層至華潤大廈西牆：x 17.8 至 33.7，z 5.3 至 11.4，底 26.7、頂 33.8 米；每邊 10 塊、每塊闊 1.63 米，兩道橫框在 29.0 和 32.4 米，底是黑色鋼樑 | [2022-01](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_%E5%91%8A%E5%A3%AB%E6%89%93%E9%81%93_Gloucester_Road_January_2022_Px3_001.jpg)、[2021-03](https://commons.wikimedia.org/wiki/File:HK_WCN_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_%E9%B7%B9%E5%90%9B%E4%B8%AD%E5%BF%83_Great_Eagle_Centre_view_Harbour_Road_Garden_n_The_St._Regis_Hong_Kong_n_China_Resouces_Building_March_2021_SS2.jpg)、[官方三維模型](https://3d.map.gov.hk/) | 量度 | 框和玻璃盒，兩端貼牆 | 近似：框架、分格符合；玻璃是反光面，不能看穿到橋內 |
| 位置與朝向 | 原點 114.1748528、22.2801335；牆向西南偏 4.45 度，heading 355.55 | [地圖輪廓](https://www.openstreetmap.org/way/107497685)、[官方記錄](https://www.arcgis.com/home/item.html?id=2163df5803044dc3a8f6b6054092fc71)、[官方三維模型](https://3d.map.gov.hk/) | 量度 | `landmark.json` | 符合 |
| 總高、層數、層高 | 街面 3.9 mPD；塔頂女兒牆 114.2 米，最高機房 116.5 米；由下至上 9.85、5、5、5、17 層各 4.12、7.0 米；官方記錄 112 米 | [官方記錄](https://www.arcgis.com/home/item.html?id=2163df5803044dc3a8f6b6054092fc71)、[官方三維模型](https://3d.map.gov.hk/) | 量度 | 常數寫在 `pattern.js` | 符合：`ruler` 各屋面相差 0.5 米以內 |
| 每面的開間和闊度 | 塔西、東 34.5 米 6 格；南、北 21.15 米 4 格；節點位置逐個量，差距不平均 | [官方三維模型](https://3d.map.gov.hk/)、[2021-08](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_North_%E8%8F%B2%E6%9E%97%E6%98%8E%E9%81%93_Fleming_Road_North_Central_Plaza_August_2021_SS2_001.jpg) | 量度 | 節點表 | 符合 |
| 主要牆面：材料、顏色、舊痕 | 銀白色金屬漆鋁板，陰天最亮面 #b4b6b4、朝下面 #6f706e；日照下近白。每條摺線有 8 毫米深色縫，板面乾淨，只有輕微雨痕 | [2021-08](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_North_%E8%8F%B2%E6%9E%97%E6%98%8E%E9%81%93_Fleming_Road_North_Central_Plaza_August_2021_SS2_001.jpg)、[2022-01](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_%E5%91%8A%E5%A3%AB%E6%89%93%E9%81%93_Gloucester_Road_January_2022_Px3_002.jpg) | 照片 | 頂點屬性畫縫；`clad.metal` 顏色 | 近似：顏色和接縫符合；緞面反光和板內明暗是程式起伏，不是逐塊照描；模擬的太陽方向和照片不同 |
| 玻璃與金屬 | 灰藍反光玻璃，映天空 #8fa6c4、映對面樓 #3c4650；房間窗分三塊，闊約 1.2、2.1、1.15 米，近柱那塊中間有橫檔（開窗）；客房有淺色紗簾，低座有淺綠捲簾 | [2021-08](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_North_%E8%8F%B2%E6%9E%97%E6%98%8E%E9%81%93_Fleming_Road_North_Central_Plaza_August_2021_SS2_001.jpg)、[2021-03](https://commons.wikimedia.org/wiki/File:HK_WCN_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_%E9%B7%B9%E5%90%9B%E4%B8%AD%E5%BF%83_Great_Eagle_Centre_view_Harbour_Road_Garden_n_The_St._Regis_Hong_Kong_n_China_Resouces_Building_March_2021_SS2.jpg)、[2022-01](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_%E5%91%8A%E5%A3%AB%E6%89%93%E9%81%93_Gloucester_Road_January_2022_Px3_001.jpg) | 照片 | `rooms` 加 `cladding.glass` | 近似：分格和橫檔按每面照片；窗後的窗簾由種子決定，不是某一天的真實位置 |
| 入口與地面層 | 地面層牆是灰褐色石板，大小不一、直向為主，縮入 4.5 米；南面行人廊白色條形天花和兩排筒燈；東面兩條扶手電梯升到 7.0 米平台；西面 z 4.3 至 7.1 有一個出口 | [2019-09](https://commons.wikimedia.org/wiki/File:HK_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_%E5%91%8A%E5%A3%AB%E6%89%93%E9%81%93_Gloucester_Road_%E6%B8%AF%E7%81%A3%E9%81%93_No.1_Harbour_Road_CRC_hotel_St._Regis_Hong_Kong_September_2019_SSG_05.jpg)、[2019-09](https://commons.wikimedia.org/wiki/File:HK_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_%E5%91%8A%E5%A3%AB%E6%89%93%E9%81%93_Gloucester_Road_%E6%B8%AF%E7%81%A3%E9%81%93_No.1_Harbour_Road_CRC_hotel_St._Regis_Hong_Kong_September_2019_SSG_14.jpg)、[官方三維模型](https://3d.map.gov.hk/) | 照片 | 畫布貼圖，用米計 UV | 近似：石板大小和顏色是同類圖案，不是逐塊照描；西、北、東面的門只知道位置，門的樣子未核實 |
| 屋頂 | 塔頂：女兒牆內縮，西北三部米黃色冷氣機組、兩個白色圓水箱、洗牆機路軌和吊臂、兩個機房（115.4、116.4 米）。低座：西邊泳池 7 乘 19.4 米，木棚，四部冷卻塔，熱泵機組，洗牆機 | [官方三維模型](https://3d.map.gov.hk/)、[2021-08](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_North_%E8%8F%B2%E6%9E%97%E6%98%8E%E9%81%93_Fleming_Road_North_Central_Plaza_August_2021_SS2_001.jpg) | 照片 | 逐件按頂面位置和高度放。依據：（官方模型，未有日期） | 近似：位置和高度符合，機器外形簡化；只有官方模型，沒有有日期的近照 |
| 平台花園 | 北面 12.3 米平台：石地、白色方傘兩把和八角傘四把、長條火盆、綠籬；東北角有一圈 1.8 米闊、頂 14.4 米的高台；四邊是長草，西南一段高 1.6 米；石邊每 5.5 米左右有方井 | [官方三維模型](https://3d.map.gov.hk/)、[2021-08](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_North_%E8%8F%B2%E6%9E%97%E6%98%8E%E9%81%93_Fleming_Road_North_Central_Plaza_August_2021_SS2_001.jpg) | 照片 | 一根一個三角面的草葉，高台用石面 | 近似：傘、火盆、14.4 米高台和邊上的方井照官方模型；長草品種、枱椅數目和款式是推斷 |
| 行人天橋接口 | 西南角 x -17.3 至 -12.2、z 36.4，平台面 7.0 米（告士打道橋）；北面 x -10.5 至 -4.8、z -52.6，平台面 7.0 米（往會展方向橋） | [地圖輪廓](https://www.openstreetmap.org/way/107497685)、[官方三維模型](https://3d.map.gov.hk/) | 量度 | 欄板在這兩處斷開 | 符合：欄板在兩處斷開，橋由街區畫 |
| 夜景 | 只有零星客房亮暖光，外牆沒有輪廓燈；白色摺板比玻璃亮；門廊和行人廊天花亮 | [2025-11](https://commons.wikimedia.org/wiki/File:HK_WCN_Wan_Chai_North_Gloucester_Road_office_building_facade_%E8%8F%AF%E6%BD%A4%E5%A4%A7%E5%BB%88_China_Resources_Building_night_November_2025_N13P_01.jpg) | 照片 | `rooms.night` 和 `hk.strength` | 近似：只有一張遠照，亮燈的窗由種子決定 |
| 周邊：街道、樹、鄰樓 | 不屬這個地標：街面、樹、天橋和華潤大廈由灣仔北街區畫 | [2021-08](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_North_%E8%8F%B2%E6%9E%97%E6%98%8E%E9%81%93_Fleming_Road_North_Central_Plaza_August_2021_SS2_001.jpg) | 照片 | 不做 | 未做：由灣仔北街區負責 |

## 差異清單

由沒有參與建模的複核者，把模型和這裡有日期的實景照片並排比對後填寫（`npm run match`，標準見 studio/QUALITY.md）。

實景狀態 2025-11

建模者 建模子代理（Claude Opus 5.6）

草模對照 2027-01-01，5 張照片：對照五張照片和官方模型後改了：窗扇橫檔按每面照片逐間排（塔樓南面中間兩間沒有、北面第一間在反方向、頂層中間一格在高處）；北面最東一間由三格改兩格；摺板凸出由 0.62 減到 0.54 米（塔樓）、0.80 減到 0.76 米（矮樓），向下的面調亮；綠簾調暗；平台石材、天花和黑縫調暗；門廊天花由 6.3 米改為約 7.3 米。

交付版本 eb2877800b6d30311dd4：#5 #13；另按第 1、3、9 項改了顏色、字重、石板和草色，由製作者自己核對，沒有再請人複核

### 複核輪次

| 輪次 | 複核者 | 模型版本 | 行人視角 |
|---|---|---|---|
| 1 | 獨立複核子代理（Claude Opus 5.6） | c54883b1304c1fc20287 | 街上 8、近牆 7 |
| 2 | 獨立複核子代理（Claude Opus 5.6），第 2 輪 | bac8cb28b580652a2df0 | 街上 8、近牆 7 |

### 逐項結論

| 標準 | 結論 | 依據 |
|---|---|---|
| 地圖遠看 | 合格 | [2022-01](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94_Wan_Chai_%E5%91%8A%E5%A3%AB%E6%89%93%E9%81%93_Gloucester_Road_January_2022_Px3_002.jpg) 高塔、前座、兩層深色石平台的輪廓和淺灰摺面配藍窗的主色都一致，遠看認得出（沿用第 1 輪） |
| 街上看 | 合格 | [2019-09-16](https://commons.wikimedia.org/wiki/File:HK_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_%E5%91%8A%E5%A3%AB%E6%89%93%E9%81%93_Gloucester_Road_%E6%B8%AF%E7%81%A3%E9%81%93_No.1_Harbour_Road_CRC_hotel_St._Regis_Hong_Kong_September_2019_SSG_14.jpg) 石牆淺色方塊已消失，東端兩層通道口已開，沿街再走一次沒有新的大錯。未能判斷：西面和北面地面層沒有清楚照片。南面二樓廊內後牆近黑，官方正視圖是石面，但照片在陰影裏看不清，只作提醒 |
| 走近看 | 合格 | [2019-09-16](https://commons.wikimedia.org/wiki/File:HK_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_%E5%91%8A%E5%A3%AB%E6%89%93%E9%81%93_Gloucester_Road_%E6%B8%AF%E7%81%A3%E9%81%93_No.1_Harbour_Road_CRC_hotel_St._Regis_Hong_Kong_September_2019_SSG_04.jpg) 徽章、石牆和摺板走近都看得下去；門廊石腳和牆柱平塗，計入 entrance，不重複扣 |
| 體量與比例 | 合格 | [2022-11-07](https://commons.wikimedia.org/wiki/File:HK_WC_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_%E6%B8%AF%E7%81%A3%E9%81%93_Harbour_Road_Fleming_Road_Garden_fountain_St._Regis_Hong_Kong_November_2022_Px3.jpg) 西面逐排數：塔樓由上而下 1 排高窗、17 排客房、3 排較高樓層、1 排兩層高，共 22 排；前座 4 排 5 開間，南面 6 開間，中間深色石縫，都和照片一致。北面及東面對官方正視圖亦一致（沿用第 1 輪） |
| 金屬 | 合格 | [2021-03-15](https://commons.wikimedia.org/wiki/File:HK_WCN_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_%E9%B7%B9%E5%90%9B%E4%B8%AD%E5%BF%83_Great_Eagle_Centre_view_Harbour_Road_Garden_n_The_St._Regis_Hong_Kong_n_China_Resouces_Building_March_2021_SS2.jpg) 有緞面明暗和細板縫，餘下只是漸變偏弱 |
| 玻璃 | 合格 | [2019-10-03](https://commons.wikimedia.org/wiki/File:HK_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_%E8%8F%B2%E6%9E%97%E6%98%8E%E9%81%93_Fleming_Road_%E6%B8%AF%E7%81%A3%E9%81%93_Harbour_Road_Central_Plaza_garden_China_Resources_Building_St._Regis_Hong_Kong_hotel_October_2019_SS2_02.jpg) 餐廳層是深綠玻璃並有橫帶和反射，只欠波浪簾形 |
| 石材磚瓦 | 合格 | [2019-09-16](https://commons.wikimedia.org/wiki/File:HK_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_%E5%91%8A%E5%A3%AB%E6%89%93%E9%81%93_Gloucester_Road_%E6%B8%AF%E7%81%A3%E9%81%93_No.1_Harbour_Road_CRC_hotel_St._Regis_Hong_Kong_September_2019_SSG_14.jpg) 地面拼石牆接縫連續，深淺接近；平台灰石沒有斜紋和藍調。未量色 |
| 標誌構件 | 合格 | [2019-09-16](https://commons.wikimedia.org/wiki/File:HK_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_%E5%91%8A%E5%A3%AB%E6%89%93%E9%81%93_Gloucester_Road_%E6%B8%AF%E7%81%A3%E9%81%93_No.1_Harbour_Road_CRC_hotel_St._Regis_Hong_Kong_September_2019_SSG_04.jpg) 徽章主要形狀已對上。摺板尖點重量：放大原圖加格線讀像素，柱＝（窗台至尖點）÷（窗台至窗頂），窗頂＝（窗頂至尖點）÷（窗頂至橫帶上緣）。柱：05 塔樓 60–63%，20 前座 57–60%，01 前座正面 58–60%。窗頂：05 是 61–64%，20 前座 57–59%，01 是 55–57%。誤差約 ±3%；20 的塔樓部分太斜，誤差 ±6–7%，不採用。三張都由下仰望，尖點又向外凸，讀數會偏高，所以我上輪由 05 直接讀出的 62–63% 和 65% 沒有修正仰角，窗頂一項明顯偏高。建模者的柱 59% 與 01、20 相符；窗頂 53% 合理，但我沒有獨立核算他的仰角修正。結論：建模者較接近實景。同機位的模型圖讀得柱約 62%、窗頂 63–66%，與 05 相差約 2–3 個百分點 |
| 入口與地面層 | 不合格 | 第 5、6 項主要已改好，但門廊石腳、牆柱、門框和水池邊這一輪變成沒有紋理的平塗色，比上輪差，走近入口就看到 |
| 室內 | 照片不足 | 16.jpg、17.jpg 是 2019 年宴會廳臨時展覽，並非門後大堂；缺近年大堂照片（沿用第 1 輪） |
| 綠植 | 合格 | [2019-09-16](https://commons.wikimedia.org/wiki/File:HK_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_%E5%91%8A%E5%A3%AB%E6%89%93%E9%81%93_Gloucester_Road_%E6%B8%AF%E7%81%A3%E9%81%93_No.1_Harbour_Road_CRC_hotel_St._Regis_Hong_Kong_September_2019_SSG_07.jpg) 花槽已鋪滿密葉矮叢，底面不再是綠色平板；葉片略闊，頂上有幾簇像浮空 |
| 周邊 | 不適用 | 華潤大廈、街道、行人路、街樹和天橋由其他人製作，本輪不計（沿用第 1 輪） |

### 差異

| 部位 | 項目 | 照片 | 實景 | 模型 | 嚴重度 | 處理 | 輪次 | 狀態 |
|---|---|---|---|---|---|---|---|---|
| 告士打道一面石牆的酒店徽章 | 標誌構件 | [2019-09-16](https://commons.wikimedia.org/wiki/File:HK_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_%E5%91%8A%E5%A3%AB%E6%89%93%E9%81%93_Gloucester_Road_%E6%B8%AF%E7%81%A3%E9%81%93_No.1_Harbour_Road_CRC_hotel_St._Regis_Hong_Kong_September_2019_SSG_04.jpg) | 深色盾牌緊貼金屬花邊，中間有立體的 R 花體字；ST 和 REGIS 靠近，菱形在 T 的正下方 | R 花體字的筆畫、貼着花邊的盾牌、收窄的 ST 與 REGIS 字距、T 正下方的菱形都已和 08.jpg 對上。餘下：花邊末端是圓珠，不是捲渦；金色偏橙褐，照片是淺香檳銅；字面平塗灰綠，沒有斜邊；HONG KONG 筆畫偏粗；徽章後的石板有一圈細黑框，與牆縫不對齊。門廊小牌有徽章，但 ST REGIS 是普通襯線字，T 沒有升高，也沒有菱形；HONG KONG 用了襯線字，12.jpg 是無襯線；光暈是一圈平的米色邊 | 輕微 | 花邊末端改捲渦，金屬改淺香檳銅，字加細斜邊，HONG KONG 收細，去掉黑框並對齊牆縫；小牌直接縮用大徽章的字形，光暈改成向外漸淡；保留原因：已改：金屬改淺香檳銅，HONG KONG 收細，門廊小牌換成同一組字和菱形。餘下花邊末端的捲渦、字的斜邊、石板細框和漸淡的光暈屬細工，只有貼近對照才看得出 | 1 | 保留 |
| 全樓摺板的尖點和窗頂 | 標誌構件 | [2021-03-15](https://commons.wikimedia.org/wiki/File:HK_WCN_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_%E9%B7%B9%E5%90%9B%E4%B8%AD%E5%BF%83_Great_Eagle_Centre_view_Harbour_Road_Garden_n_The_St._Regis_Hong_Kong_n_China_Resouces_Building_March_2021_SS2.jpg) | 窗間柱下方的三角尖點約在層窗高的 62% 至 63%；窗頂深色底面是高三角，尖點約到橫帶的 65%，窗形明顯像六角 | 同一機位，柱下三角只到約 46%；窗頂尖點只到約 38%，底面成了薄片，深色主要落在兩側斜面，窗形偏平直；01.jpg、20.jpg 同樣看到 | 一般 | 柱的凸點和窗頂凸點都向上移，按 05.jpg 同一機位對到約 62% 和 65%，再核對轉角側影的尖刺會否收細；面數不變 | 1→2 | 複核者確認已修正 |
| 全樓淺色摺鋁板 | 金屬 | [2021-03-15](https://commons.wikimedia.org/wiki/File:HK_WCN_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_%E9%B7%B9%E5%90%9B%E4%B8%AD%E5%BF%83_Great_Eagle_Centre_view_Harbour_Road_Garden_n_The_St._Regis_Hong_Kong_n_China_Resouces_Building_March_2021_SS2.jpg) | 緞面金屬，同一塊板由亮到暗漸變，微帶暖灰，板縫幼細清楚；01.jpg 有日光閃亮面 | 各摺面已有明暗和冷暖之分，板縫幼細，不再像石膏；但同一塊板內由亮到暗的漸變仍比 05.jpg 弱，色調比 06.jpg、15.jpg 略偏米色（目測，未量色） | 輕微 | 板內漸變略加強，底色略去黃；保留原因：已改：底色和反光去黃。板內漸變偏弱來自單體的天色，沒有為一張逆光照片再加強 | 1 | 保留 |
| 地面層拼石牆（南、西、東三面及門廊內） | 石材磚瓦 | [2019-09-16](https://commons.wikimedia.org/wiki/File:HK_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_%E5%91%8A%E5%A3%AB%E6%89%93%E9%81%93_Gloucester_Road_%E6%B8%AF%E7%81%A3%E9%81%93_No.1_Harbour_Road_CRC_hotel_St._Regis_Hong_Kong_September_2019_SSG_14.jpg) | 灰褐石板深淺接近，接縫連續，沒有獨立的淺色方塊；字嵌在普通石板上 | 深棕和米色反差大；同一塊淺色小石板約每 8 米重複一次，西面數到約 10 塊，切斷原有接縫；1 HARBOUR DRIVE 有一半壓在這塊淺石上 | 一般 | 刪去貼圖裏的獨立淺色方塊，收窄石板明度差距，拉長重複週期；徽章下的石板只做一次並與接縫對齊 | 1→2 | 複核者確認已修正 |
| 門廊牆面、水牆兩側和大門上方 | 入口與地面層 | [2019-09-16](https://commons.wikimedia.org/wiki/File:HK_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_%E5%91%8A%E5%A3%AB%E6%89%93%E9%81%93_Gloucester_Road_%E6%B8%AF%E7%81%A3%E9%81%93_No.1_Harbour_Road_CRC_hotel_St._Regis_Hong_Kong_September_2019_SSG_06.jpg) | 牆是灰褐帶粉的石材；水牆兩側是灰綠石面，只有一道窄暗縫；門上方是灰褐石板和灰色細百葉；側窗看得到木牆和燈槽 | 純黑面已換成灰綠石並留窄縫，牆色去了黃，門上有灰百葉，壁燈有光暈。餘下：側窗後幾乎整片是偏紅的木色，10.jpg 是明亮米色牆、燈槽和部分木面；門上方和門框是平塗，沒有石板縫（平塗一事另列新差異） | 輕微 | 側窗後減少木面，加亮米色牆和燈槽；木色去紅 | 1 | 建模者稱已處理 |
| 門廊近街一端的內牆 | 入口與地面層 | [2019-09-16](https://commons.wikimedia.org/wiki/File:HK_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_%E5%91%8A%E5%A3%AB%E6%89%93%E9%81%93_Gloucester_Road_%E6%B8%AF%E7%81%A3%E9%81%93_No.1_Harbour_Road_CRC_hotel_St._Regis_Hong_Kong_September_2019_SSG_13.jpg) | 出口上方是整片深色素面牆，淺色石牆由天花落到近地面的石腳 | 出口上方鋪滿拼石；淺色板像掛畫一樣貼在拼石牆上，下端停在半空 | 一般 | 出口上方改深色素面；淺色石板接到石腳，兩者之間補收口 | 1→2 | 複核者確認已修正 |
| 塔樓最低兩層高的餐廳玻璃 | 玻璃 | [2019-10-03](https://commons.wikimedia.org/wiki/File:HK_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_%E8%8F%B2%E6%9E%97%E6%98%8E%E9%81%93_Fleming_Road_%E6%B8%AF%E7%81%A3%E9%81%93_Harbour_Road_Central_Plaza_garden_China_Resources_Building_St._Regis_Hong_Kong_hotel_October_2019_SS2_02.jpg) | 深綠玻璃後有波浪簾、橫帶和室內深淺；05.jpg 北面同一層反映天空 | 不再是黑色，已有深綠底、橫帶、深淺和反射；但 15.jpg 裏下層窗內一幅幅波浪底邊的簾清楚可見，模型只有直條深淺，看不出簾形 | 輕微 | 下層窗後加底邊呈波浪形的綠簾，簾下留深色；保留原因：波浪簾要新做窗簾構件，共用房間材質沒有這種簾；街上隔着樹和平台看不清 | 1 | 保留 |
| 平台東端接華潤大廈的一面 | 街上看 | [2019-09-16](https://commons.wikimedia.org/wiki/File:HK_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_%E5%91%8A%E5%A3%AB%E6%89%93%E9%81%93_Gloucester_Road_%E6%B8%AF%E7%81%A3%E9%81%93_No.1_Harbour_Road_CRC_hotel_St._Regis_Hong_Kong_September_2019_SSG_14.jpg) | 簷下行人通道一直通向華潤一邊，兩端之間是開敞的 | 東面正視圖和 131° 行人視角是一整面約 38 米長、12 米高的灰石牆，沒有通道口；官方正視圖兩端有開口 | 一般 | 按官方東面正視圖在兩層南北兩端開出通道口；其餘貼鄰樓的接合面用素面暗色，不要鋪外牆石 | 1→2 | 複核者確認已修正 |
| 平台二樓東面窗列和平台邊 | 街上看 | [2019-10-05](https://commons.wikimedia.org/wiki/File:HK_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_%E5%91%8A%E5%A3%AB%E6%89%93%E9%81%93_Gloucester_Road_%E6%B8%AF%E7%81%A3%E9%81%93_No.1_Harbour_Road_CRC_hotel_St._Regis_view_Hong_Kong_October_2019_SSG_01.jpg) | 二樓是一排密密的棕色直板夾玻璃；平台邊是灰色石板，每隔一段有方形凹井，內側是鬆散長草和草地 | 二樓棕色直板、平台邊方井和長草都已加上。餘下：平台邊石板深淺對比太大、像有污漬，18.jpg 是均勻灰色；草色太鮮、太整齊。模型角度與照片不同，間距未能逐條核對 | 輕微 | 收窄平台石板的明度差，草色調暗並令高低疏密不一；保留原因：已改：平台石板明度差收窄，草色調暗，高低拉開。直板間距沒有同角度照片可以逐條核對 | 1 | 保留 |
| 水牆旁花槽 | 綠植 | [2019-09-16](https://commons.wikimedia.org/wiki/File:HK_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_%E5%91%8A%E5%A3%AB%E6%89%93%E9%81%93_Gloucester_Road_%E6%B8%AF%E7%81%A3%E9%81%93_No.1_Harbour_Road_CRC_hotel_St._Regis_Hong_Kong_September_2019_SSG_07.jpg) | 花槽長滿貼石邊的細葉矮叢 | 一條平面鮮綠色塊，上面疏落插着幾簇葉片，走近看見底色 | 一般 | 換成共用的密葉矮叢並鋪滿花槽，底面改成泥土色 | 1→2 | 複核者確認已修正 |
| 兩層平台的深灰石面 | 石材磚瓦 | [2024-04-04](https://commons.wikimedia.org/wiki/File:HK_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_%E5%91%8A%E7%BE%85%E5%A3%AB%E6%89%93%E9%81%93_Gloucester_Road_footbridge_interior_n_view_St.Regis_Hong_Kong_hotel_April_2024_R12S.jpg) | 中灰石板，相鄰石板只有輕微深淺 | 偏藍，石板內有橫過分縫的斜向明暗塊，近看像污染的貼圖 | 輕微 | 明暗只按每塊石板變化，刪去斜紋，色調略去藍 | 1→2 | 複核者確認已修正 |
| 客房和前座玻璃的樓影 | 玻璃 | [2019-10-06](https://commons.wikimedia.org/wiki/File:HK_%E7%81%A3%E4%BB%94_Wan_Chai_%E8%8F%B2%E6%9E%97%E6%98%8E%E9%81%93_Fleming_Road_%E5%91%8A%E7%BE%85%E5%A3%AB%E6%89%93%E9%81%93_Gloucester_Road_St_Regis_Hotel_October_2019_SS2_08.jpg) | 反映的鄰樓有柔順的直向扭曲和細節 | 樓影是深色大塊，邊緣成階梯鋸齒 | 輕微 | 提高反射圖解像度或柔化邊緣，逐塊玻璃加輕微扭曲；保留原因：樓影由共用的玻璃材質即時計算，不是貼圖，解像度改不了；已加大每塊玻璃的傾斜。這一項交共用部件處理，已寫在報告 | 1 | 保留 |
| 門廊石腳、牆柱、大門門框和門上方、水池邊、迎賓台旁花盆 | 入口與地面層 | [2019-09-16](https://commons.wikimedia.org/wiki/File:HK_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_%E5%91%8A%E5%A3%AB%E6%89%93%E9%81%93_Gloucester_Road_%E6%B8%AF%E7%81%A3%E9%81%93_No.1_Harbour_Road_CRC_hotel_St._Regis_Hong_Kong_September_2019_SSG_08.jpg) | 石腳是有雲斑的灰色石板，有直縫，上緣有收口 | 整片平塗灰褐或淺灰，沒有石紋和板縫；上一輪這些面還有淡淡的石紋，屬變差 | 一般 | 套回有雲斑的灰石材質並加直縫，門上方按 10.jpg 加石板縫；不加面數 | 2 | 建模者稱已處理 |

### 招牌和文字

| 模型上的文字 | 結論 | 依據 |
|---|---|---|
| REGIS | 照片讀得到 | [2019-09-16](https://commons.wikimedia.org/wiki/File:HK_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_%E5%91%8A%E5%A3%AB%E6%89%93%E9%81%93_Gloucester_Road_%E6%B8%AF%E7%81%A3%E9%81%93_No.1_Harbour_Road_CRC_hotel_St._Regis_Hong_Kong_September_2019_SSG_04.jpg) |
| HONG | 照片讀得到 | [2019-09-16](https://commons.wikimedia.org/wiki/File:HK_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_%E5%91%8A%E5%A3%AB%E6%89%93%E9%81%93_Gloucester_Road_%E6%B8%AF%E7%81%A3%E9%81%93_No.1_Harbour_Road_CRC_hotel_St._Regis_Hong_Kong_September_2019_SSG_04.jpg) |
| KONG | 照片讀得到 | [2019-09-16](https://commons.wikimedia.org/wiki/File:HK_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_%E5%91%8A%E5%A3%AB%E6%89%93%E9%81%93_Gloucester_Road_%E6%B8%AF%E7%81%A3%E9%81%93_No.1_Harbour_Road_CRC_hotel_St._Regis_Hong_Kong_September_2019_SSG_04.jpg) |
| 1 HARBOUR DRIVE | 照片讀得到 | [2019-09-16](https://commons.wikimedia.org/wiki/File:HK_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_%E5%91%8A%E5%A3%AB%E6%89%93%E9%81%93_Gloucester_Road_%E6%B8%AF%E7%81%A3%E9%81%93_No.1_Harbour_Road_CRC_hotel_St._Regis_Hong_Kong_September_2019_SSG_14.jpg) |
| ST REGIS | 照片讀得到 | [2019-09-16](https://commons.wikimedia.org/wiki/File:HK_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_%E5%91%8A%E5%A3%AB%E6%89%93%E9%81%93_Gloucester_Road_%E6%B8%AF%E7%81%A3%E9%81%93_No.1_Harbour_Road_CRC_hotel_St._Regis_Hong_Kong_September_2019_SSG_04.jpg) |
| HONG KONG | 照片讀得到 | [2019-09-16](https://commons.wikimedia.org/wiki/File:HK_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_%E5%91%8A%E5%A3%AB%E6%89%93%E9%81%93_Gloucester_Road_%E6%B8%AF%E7%81%A3%E9%81%93_No.1_Harbour_Road_CRC_hotel_St._Regis_Hong_Kong_September_2019_SSG_04.jpg) |
| STREGISHONG | 照片讀得到 | [2019-09-16](https://commons.wikimedia.org/wiki/File:HK_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_%E5%91%8A%E5%A3%AB%E6%89%93%E9%81%93_Gloucester_Road_%E6%B8%AF%E7%81%A3%E9%81%93_No.1_Harbour_Road_CRC_hotel_St._Regis_Hong_Kong_September_2019_SSG_04.jpg) |
| KONGSTREGISHONG | 照片讀得到 | [2019-09-16](https://commons.wikimedia.org/wiki/File:HK_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_%E5%91%8A%E5%A3%AB%E6%89%93%E9%81%93_Gloucester_Road_%E6%B8%AF%E7%81%A3%E9%81%93_No.1_Harbour_Road_CRC_hotel_St._Regis_Hong_Kong_September_2019_SSG_04.jpg) |

### 量色

| 材料 | 照片 | 照片顏色 | 模型顏色 | 差別 | 說明 |
|---|---|---|---|---|---|
| 拼石牆 | [2019-09-16](https://commons.wikimedia.org/wiki/File:HK_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_%E5%91%8A%E5%A3%AB%E6%89%93%E9%81%93_Gloucester_Road_%E6%B8%AF%E7%81%A3%E9%81%93_No.1_Harbour_Road_CRC_hotel_St._Regis_Hong_Kong_September_2019_SSG_14.jpg) | #766c6d | #504a46 | 太暗：亮度 32，照片 47（先確認兩邊同是受光面或同是陰影） | — |
| 石腳 | [2019-09-16](https://commons.wikimedia.org/wiki/File:HK_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_%E5%91%8A%E5%A3%AB%E6%89%93%E9%81%93_Gloucester_Road_%E6%B8%AF%E7%81%A3%E9%81%93_No.1_Harbour_Road_CRC_hotel_St._Regis_Hong_Kong_September_2019_SSG_08.jpg) | #817472 | #837875 | 接近 | — |
| 門廊牆 | [2019-09-16](https://commons.wikimedia.org/wiki/File:HK_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_%E5%91%8A%E5%A3%AB%E6%89%93%E9%81%93_Gloucester_Road_%E6%B8%AF%E7%81%A3%E9%81%93_No.1_Harbour_Road_CRC_hotel_St._Regis_Hong_Kong_September_2019_SSG_08.jpg) | #867774 | #837773 | 接近 | — |

## 空間抽查

測最容易做錯的位置，寫法見[空間抽查](../QUALITY.md#程式先查的錯)。

| 判據 | 起點 x,y,z | 方向 x,y,z | 最短米 | 最長米 |
|---|---|---|---|---|
| 門廊沒有封死：由告士打道一直看到北牆 | 7.5,2,45 | 0,0,-1 | 39.5 | 41.5 |
| 黑縫縮入：西面 | -30,20,0.7 | 1,0,0 | 18.4 | 19 |
| 有蓋平台是空的：越過欄板到後面的牆 | -30,8.8,-10 | 1,0,0 | 16.6 | 17.4 |
| 連橋下面是空的 | 25,20,8 | 0,1,0 | 6.4 | 7 |
| 泳池低過池邊 | -9,40,20 | 0,-1,0 | 8 | 8.8 |

## 現況

- 獨立複核做了兩輪：第一輪 3 分（一項嚴重、九項一般），第二輪 4 分，沒有嚴重項，摺板尖點和徽章確認對上。第二輪指出門廊石腳、牆柱、門框和水池邊變成平塗，之後照 2019-09 的近照換回有雲斑和直縫的灰石，並量過色；這一次改動由製作者自己對照照片核對，沒有再請人複核。
- 量色：門廊牆和石腳接近照片；南面拼石牆比 2019-09 近照暗（亮度 32 對 47），照片有射燈和自動曝光，沒有再調；摺鋁板找不到受光相同的一塊，沒有量成。
- 保留的小處：徽章花邊末端沒有捲渦，塔腳窗後沒有波浪簾，客房玻璃裏樓影有鋸齒邊（來自共用玻璃部件）。
- **估計的**：門廊天花高度、低座東面和塔樓南面最低兩三層的柱位、平台上的枱椅、天台機器的外形、門的樣子。
- **看不到的**：低座東面、塔樓東面上半截、兩個天台都沒有有日期的近照，只有官方模型。
- **給街區的**：街區原有那座酒店簡化樓（平台、塔、低座）要整座讓開，到華潤大廈西牆 x 33.7 為止；地面、行人路和天橋由街區畫。這裏的地台頂是 0.12 米，扶手電梯由 0.12 升到 7.0 米，下面的機坑低過地面 1 米。天橋門口見特徵表。
- 官方模型的行人路約在 4.2 mPD，y 0 取 3.9 mPD。
- 沒有測：真機、手機的速度；和灣仔北街區合在一起的樣子。
- 沒有和官方航拍正射照片比過（伺服器在這裏不能連接），平面只和官方三維模型、OpenStreetMap 輪廓比過。
- 複核第一輪後查清：北面平台的矮牆低了 2.1 米，是因為原來只在近景做了 0.4 米薄牆；官方是 1.8 米闊的實心高台，已改。
- 地面在牆腳就停是故意的：四周的地面屬灣仔北街區。
- 用時：由提交時間看，找資料約 2 小時，草模約 10 分鐘，細節約半小時；token 沒有計數，粗略估計 60 萬至 80 萬。

### 自評（同角度，1 至 5）

| 照片 | 分 | 最大的差別 |
|---|---|---|
| 2022-01 告士打道正對 | 4 | 塔樓受斜陽的暖色和光暈較弱；窗簾不見得那麼清楚 |
| 2022-01 東南仰視 | 4 | 同上 |
| 2021-08 菲林明道 | 4 | 對面中環廣場的倒影位置不同 |
| 2021-04 北面黃昏 | 4 | 沒有前景 |
| 2021-03 東北面 | 3 | 連橋不透光；東面玻璃沒有逆光的白 |
| 2019-09 門廊向北 | 3 | 牆和天花沒有燈光的濃淡；沒有人和車位線 |
| 2019-09 招牌 | 4 | 字款稍不同；字距略闊；沒有斜陽的影子 |
| 2019-09 行人廊 | 4 | 石板不是逐塊相同 |
| 2025-11 夜景 | 3 | 外牆的城市反光是簡化的自發光；鄰近大樓不在單體裏 |
