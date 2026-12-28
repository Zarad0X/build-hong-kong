# 上環（中環核心區以西）· 街區筆記

## 範圍

`central-west` 和蘇杭街（`jervois`）之間，並由兩者以北伸到海旁：約東經 114.1470 至 114.1532、北緯 22.2836 至 22.2893。南面以皇后大道中和荷李活道為界，連同路對面看得見的第一排樓；西面連同德輔道西一帶第一排樓。再往南是山坡，地圖是平的，所以停在那裏。重現 2022 至 2026 年的樣子。全部是簡化街區樓；十多座有自己形狀的平台、入口和招牌另寫在 `sheung-wan-fronts.js`，招牌只寫照片讀得到的字。西港城已是獨立地標；信德中心和港澳碼頭另有人在做，這裏只是普通體量。

## 特徵表

| 特徵 | 必須做到 | 出處 | 依據 | 做法 | 結果 |
|---|---|---|---|---|---|
| ★ 摩利臣街天橋 | 朱紅方柱、深藍欄杆、米色扶手，頂蓋是淺色拱形浪板；梯級同樣有蓋 | [2022-11](https://commons.wikimedia.org/wiki/File:HK_SW_Sheung_Wan_%E5%B9%B2%E8%AB%BE%E9%81%93%E8%A5%BF_Connaught_Road_West_footbridge_stairs_November_2022_Px3.jpg) | 照片 | 天橋工具新增一款 `morrison`，連同三道樓梯 | 近似：分三段、有平台、黃色防滑帶、斜拱頂和燈架；燈架只是簡化的長盒。西港城遠景模型那道重複的橋，在近景地圖上已不畫 |
| ★ 東慶里天橋 | 藍色圓柱、淺綠欄杆、深綠扶手，拱形浪板頂，橋面兩旁有花盆；南端直入維德商業大廈 | [2020-02](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E5%B9%B2%E8%AB%BE%E9%81%93%E8%A5%BF_Connaught_Road_West_footbridge_February_2020_SS2_03.jpg)、[2020-02](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E5%B9%B2%E8%AB%BE%E9%81%93%E8%A5%BF_Connaught_Road_West_footbridge_February_2020_SS2_04.jpg)、[2020-02](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E5%B9%B2%E8%AB%BE%E9%81%93%E8%A5%BF_Connaught_Road_West_footbridge_February_2020_SS2_02.jpg) | 照片 | 天橋工具新增一款 `tung-hing` | 符合：由橋上走進維德一樓的門口，裏面是亮燈的走廊；橋面 5.4 米和走廊深度是估計 |
| ★ 中遠大廈 | 200 米高的深藍玻璃塔，放在 22 米高的褐色石平台上；平台沿街成弧形，有直向石柱 | [2024-09](https://commons.wikimedia.org/wiki/File:HK_SW_Sheung_Wan_Bonham_Strand_Queen's_Road_Central_COSCO_Tower_September_2024_R12S_02.jpg)；高度見 https://www.arcgis.com/home/item.html?id=2163df5803044dc3a8f6b6054092fc71 | 照片 | 平台和塔樓分開兩個體量 | 近似：平台有拱門、百葉窗組、玻璃帶和橫帶；浮雕只是深色嵌板，對面啟豐大廈的圓角和帶形窗已做 |
| ★ 維德商業大廈和旁邊各座 | 維德是粉紅橫帶、深色橫窗；西鄰是深藍黑窄樓，再西是紅褐色住宅；東鄰海景商業大廈是灰白橫帶 | [2024-06](https://commons.wikimedia.org/wiki/File:HK_SYP_Sai_Ying_Pun_bus_view_%E5%B9%B2%E8%AB%BE%E9%81%93%E8%A5%BF_Connaught_Road_West_buildings_facades_June_2024_R12S_08.jpg)、[2024-06](https://commons.wikimedia.org/wiki/File:HK_SYP_Sai_Ying_Pun_bus_view_%E5%B9%B2%E8%AB%BE%E9%81%93%E8%A5%BF_Connaught_Road_West_buildings_facades_June_2024_R12S_07.jpg) | 照片 | 逐座立面類型和主色 | 近似：維德的七條褐柱和褐帶已做；海怡的陽台雜物沒有做 |
| ★ 荷李活中心 | 三層白色弧形平台，上面是深紫褐色玻璃塔 | [2025-05](https://commons.wikimedia.org/wiki/File:HK_SW_Sheung_Wan_%E8%8D%B7%E6%9D%8E%E6%B4%BB%E9%81%93_190_Hollywood_Road_green_facade_Hollywood_Building_n_Possession_Street_May_2025_R12S_02.jpg) | 照片 | 平台和塔樓分開 | 近似：平台的窗格較照片疏 |
| 樓高和層數 | 350 座，絕大部分用官方天台海拔減樓前地面；招商局廣場 130 米、文咸／永樂街 58WL 86 米由衛星圖傾斜量出；金銀商業大廈按 14 層 | https://www.arcgis.com/home/item.html?id=2163df5803044dc3a8f6b6054092fc71 ；https://livingatlas.arcgis.com/wayback/ | 量度 | `npm run blocks` | 近似：四座的層數和高度不合，改由高度推算；見下 |
| 街道和高架路 | 417 段路；干諾道高架路由 45 個測高點定高，西面 7 至 10 米，林士街一帶 11 至 13 米 | https://www.arcgis.com/home/item.html?id=2163df5803044dc3a8f6b6054092fc71 | 量度 | `npm run ground` | 近似：92 段沒有行車線記錄，闊度是預設 |
| 電車軌 | 干諾道西、摩利臣街至德輔道中，每條軌距 1.07 米，軌床是混凝土板 | [2024-04](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_Connaught_Road_Central_tram_tour_view_April_2024_R12S_07.jpg)、[2025-08](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E5%BE%B7%E8%BC%94%E9%81%93%E4%B8%AD_Des_Voeux_Road_Central_tram_view_August_2025_N13P_02.jpg) | 照片 | 街面加一種 `tram` | 近似：進入 `central-west` 後中斷，那一片未有這項資料 |
| ★ 德輔道中街上 | 綠色電杆和橫過馬路的拉線、電車接觸線、路中有蓋的電車站，西港城總站伸到上蓋以東，有紅色和綠色小亭、欄杆和紅牌；急庇利街口有交通燈、不准駛入牌、街名牌（路牌）、黃色靠左牌和黃色過路線；兩邊路邊欄杆、路口黃格、雙黃線；電杆當作路牌一類放在行人路 | [2024-03](https://commons.wikimedia.org/wiki/File:HK_SW_Sheung_Wan_Des_Voeux_Road_Central_Cleverly_Street_Saturday_morning_March_2024_R12S.jpg)、[2025-08](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E5%BE%B7%E8%BC%94%E9%81%93%E4%B8%AD_Des_Voeux_Road_Central_tram_view_August_2025_N13P_02.jpg)、[2026-03](https://commons.wikimedia.org/wiki/File:HK_SW_Sheung_Wan_Des_Voeux_Road_Central_tram_stop_Guangdong_Investment_Tower_March_2026_N13P_02.jpg)、[2023-10](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E5%BE%B7%E8%BC%94%E9%81%93%E4%B8%AD_Des_Voeux_Road_Central_Cleverly_Street_October_2023_R12S_02.jpg) | 照片 | `sheung-wan-fronts.js`，由量度過的路邊放置 | 近似：電杆位置按約 30 米一對推斷；交通燈只做急庇利街口照片拍到的三支；紅亭不畫營辦商標誌 |
| 行人路 | 永樂街、文咸街、德輔道西是紅磚；干諾道是灰色石板 | [2024-09](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%B0%B8%E6%A8%82%E8%A1%97_Wing_Lok_Street_September_2024_R12S_07.jpg)、[2023-03](https://commons.wikimedia.org/wiki/File:HK_tram_tour_view_%E8%A5%BF%E7%92%B0_Sai_Ying_Pun_%E5%BE%B7%E8%BC%94%E9%81%93%E8%A5%BF_Des_Voeux_Road_West_Sunday_March_2023_Px3_01.jpg)、[2024-04](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_Connaught_Road_Central_tram_tour_view_April_2024_R12S_07.jpg) | 照片 | 紅磚只鋪干諾道以南、林士街以西 | 近似：不是逐段核對 |
| 樹和公園 | 荷李活道公園、海濱長廊的樹冠由三期衛星圖取得，共 433 棵，樹冠直徑約 4 至 8 米；摩利臣街 4 棵假檳榔 | https://livingatlas.arcgis.com/wayback/ ；[2023-01](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%B0%B8%E6%A8%82%E8%A1%97_Wing_Lok_Street_%E6%91%A9%E5%88%A9%E8%87%A3%E8%A1%97_Morrison_Street_%E5%81%87%E6%AA%B3%E6%A6%94_Archontophoenix_alexandrae_tree_Alexandrae_Palm_January_2023_Px3_04.jpg) | 量度 | `npm run blocks` | 近似：樹陰裏的樹可能漏了 |

## 現況

已做街面、樓、樹、三道天橋、十多個立面和德輔道中的街上設施，並和 10 張有日期的照片並排看過。

獨立複核一次（改正前）：2.6／5，嚴重 8、中等 11、輕微 1。主要毛病是每座樓都用同一個窗格。之後改了：

- 重複的天橋、維德的門口、珠江船務的轉角入口、招商局廣場的四個體量、啟豐大廈（粉紅圓角樓）、中遠平台、西面和荷李活道的第一排樓、德輔道中的電杆電線電車站欄杆黃格；第二輪複核只確認這八項，結果見下。
- 維德直柱、海怡一帶的圓角和百葉、多寧大廈和長達大廈的窗台、摩利臣街樓梯、雅賢中心的檐篷、福陞商場磚牆的玻璃磚、京都商業中心的切角、荷李活中心的玻璃顏色、東慶里橋頂和花槽，已對着照片改。
- 有照片的樓用 `tools/blocks.mjs` 的 `words` 寫出窗、柱、帶、底座、窗台和圓角，不再共用一個窗格。

第二輪複核的六項：

| 項 | 處理 |
|---|---|
| 嚴重：摩利臣街天橋北端懸空 | 北端不再封欄杆，接信德中心的樓面；信德中心在另一分支，兩者合併後要再看一次接口 |
| 中等：德輔道中電車站、紅牌、交通燈、招牌 | 站台、紅亭、綠亭、紅牌、欄杆、交通燈、路牌、過路線已做；店面只補了岑氏商業大廈和 LIKA HAIR，其餘地舖仍是通用捲閘 |
| 中等：摩利臣街樓梯的柱和燈 | 每個轉折位左右各一支柱，柱頂有托樑；燈改成沿中線的窄長條 |
| 中等：雅賢中心的空白招牌 | 改成照片的彩畫橫額、木格、儲存倉黃牌和百匯廣場牌；菜單牆的小字看不清，只做深紅底 |
| 輕微：京都商業中心的黑板 | 是機位站在德輔道西對面樓宇的簷篷下，機位移開 1.8 米 |
| 輕微：荷李活道拱頂的玻璃 | 骨架之間已補半透明玻璃 |

顏色的出處：
- 63 座由有日期的照片取色（首次提交的說明寫 64 座，實為 58 座；改正後加入 5 座）。2024-06 在巴士上拍的一組是陰面，色偏由同一張照片裏的混凝土護欄校正。
- 291 座由 7 期 Esri Wayback 衛星圖看得見的牆面取色。
- 51 座矮樓由上空看不見牆，取鄰樓的顏色，屬推斷。

沒有核實的：
- 干諾道西兩張照片的機位由六至七個樓角反算，最多差畫面闊度約 4%；珠江船務、招商局、中遠平台、荷李活中心和京都五個由樓角反算，其餘三個是手調的；中遠一張誤差約 20 像素（畫面闊 960）。
- 招商局廣場四個體量的分界由一張照片反算，塔樓闊度是估計；GD Real Estate Tower 按地圖的 15 層推算高 54 米。
- 金銀商業大廈的官方記錄是 13.2 米但 14 層，衛星圖上約高 40 至 46 米，現用 46 米。
- 約 18 座在地圖上有塔樓輪廓而記錄沒有平台高度，仍是一個體量。
- 皇后大道西的天橋沒有照片，用 `plain`；橋面 5.2 米是推斷；摩利臣街天橋的一道樓梯，腳向南移了約 3 米，以免落在按預設闊度畫的車道上。
- 德輔道西宜必思酒店的彩色玻璃只做三塊，位置約略。
- 德輔道中的路邊線由衛星圖讀，約準至 0.5 米；電杆的間距、電車站上蓋的顏色是推斷；西港城站的站台伸到路口前、紅亭和綠亭的位置由 2025-08 和 2026-03 照片目測，約準至 2 米。
- 維德一樓走廊的內部沒有照片。
- 電車軌在 `central-west` 的邊界中斷：現有的地圖答案沒有電車軌，重新生成也會改動 38 個過路處，所以沒有動。
