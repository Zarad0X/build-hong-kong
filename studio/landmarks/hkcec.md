# hkcec · 工作筆記

流程見 [AGENTS.md](../../AGENTS.md)。未核實的寫「未核實」，不要填造數字。

## 範圍

香港會議展覽中心新翼（1997 年），灣仔博覽道 1 號。重現 2021 至 2026 年的樣子。包括主樓、三層飛翼屋頂、平台、基座、車道入口、兩道雨棚和吊索玻璃簷，金紫荊廣場的雕塑、基座和旗桿，以及西北海旁的香港回歸祖國紀念碑。不包括：與舊翼之間的中庭連接段（地標 convention-plaza）、博覽道、海濱長廊、樹、欄杆、旅遊巴士停車場（灣仔北街區）。

2027-01-01 整座重建。舊版屋頂低 19 米、外牆多數差 3 米以上，已不採用；只留下座標、朝向和雕塑花瓣的做法。舊版的[驗收與對照](https://github.com/Zarad0X/build-hong-kong/blob/baf7103cc0f110a4b6464b2baf06f8d2374827a9/studio/tools/trio/README.md)。

模型座標：+Z 朝海（方位 352°），+X 是西面（金鐘一邊），−X 是東面（灣仔碼頭一邊）。y 0 是主水平基準上 3.9 米的街面。博覽道在 z 20 至 40 之間從樓底穿過，會議道在 z −78 以南。

## 證據

| 資料 | 連結 | 它能確立甚麼 | 可靠程度、年代 |
|---|---|---|---|
| 官方三維模型 | [官方三維模型](https://3d.map.gov.hk/)，`npm run ruler -- hkcec --datum 3.9 --faces` | 三層屋面的曲面、平面、各層高度、平台、雨棚、背面 | 尺寸可靠；貼圖沒有日期，近地面拉花 |
| 正射影像 | [Esri World Imagery Wayback](https://livingatlas.arcgis.com/wayback/)，版次 43291 | 屋面米白與灰的分界、天窗、雕塑和旗桿的位置 | 高處有傾斜，只用來讀地面和分色 |
| 海上正面 | [2023-01-14](https://commons.wikimedia.org/wiki/File:Hong_Kong_Convention_and_Exhibition_Centre_14-01-2023%281%29.jpg) | 大拱、兩邊的開口、玻璃、白色露台 | 清楚，陰天 |
| 海上西北 | [2026-12-08](https://commons.wikimedia.org/wiki/File:%28HKG-Hong_Kong%29_Hong_Kong_Convention_and_Exhibition_Centre_2026-12-08.jpg)、[2023-01-14](https://commons.wikimedia.org/wiki/File:Hong_Kong_Convention_and_Exhibition_Centre_14-01-2023%282%29.jpg) | 三層屋頂的關係、屋面分色、百葉、吊索簷 | 清楚；前者最新 |
| 海上東北 | [2019-11-23](https://commons.wikimedia.org/wiki/File:HKCEC_North_Side.jpg) | 東面石牆、露台、標誌位置 | 清楚，逆光 |
| 海上西面 | [2019-11-23](https://commons.wikimedia.org/wiki/File:HKCEC_West_Side.jpg) | 藍玻璃、百葉、西雨棚、露台端 | 清楚 |
| 東面 | [2016-06-18](https://commons.wikimedia.org/wiki/File:HKCEC_New_Wing_in_Jun_2016.jpg)、[2021-03-23](https://commons.wikimedia.org/wiki/File:HK_WCN_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_%E6%9C%83%E8%AD%B0%E9%81%93_Convention_Avenue_Expo_Drive_HKCEC_March_2021_SS2.jpg)、[2021-03-23](https://commons.wikimedia.org/wiki/File:HK_WCN_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_%E6%9C%83%E8%AD%B0%E9%81%93_Convention_Avenue_Expo_Drive_March_2021_SS2_01.jpg) | 白色橫帶、屋頂下的開放層、東雨棚 | 清楚；2016 年連接段在維修，不採用那部分 |
| 廣場 | [2021-02-11](https://commons.wikimedia.org/wiki/File:Golden_Bauhinia_Square_20210211_image.jpg)、[2026-02-24](https://commons.wikimedia.org/wiki/File:20260224_Forever_Blooming_Bauhinia.jpg)、[2017-11-22](https://commons.wikimedia.org/wiki/File:Hong_Kong_%282017%29_-_503.jpg) | 雕塑、基座、兩支旗桿、大拱底面 | 清楚 |
| 雕塑四面 | 西南 [2013-09-08](https://commons.wikimedia.org/wiki/File:%E9%A6%99%E6%B8%AF%E9%87%91%E7%B4%AB%E8%8D%86%E5%B9%BF%E5%9C%BA_-_panoramio.jpg)、東 [2014-03-10](https://commons.wikimedia.org/wiki/File:HKCEC_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_%E9%87%91%E7%B4%AB%E8%8D%8A%E5%BB%A3%E5%A0%B4_Golden_Bauhinia_Square_%E5%8D%9A%E8%A6%BD%E9%81%93%E6%9D%B1_Forever_Blooming_Bauhinia_Sculpture_Mar-2014.JPG)、東 [2014-11-25](https://commons.wikimedia.org/wiki/File:Golden_Bauhinia_Square._Hong_Kong._%2816034131277%29.jpg)、西北 [2017-07-01](https://commons.wikimedia.org/wiki/File:Golden_Bauhinia_Square_statue.jpg)、西 [2017-11-22](https://commons.wikimedia.org/wiki/File:%E9%87%91%E7%B4%AB%E8%8D%8A%E5%BB%A3%E5%A0%B4_%282017%29_-_487.jpg)、東 [2019-11-20](https://commons.wikimedia.org/wiki/File:Golden_Bauhinia_Square_20-11-2019.jpg)、南 [2019-11-21](https://commons.wikimedia.org/wiki/File:Golden_Bauhinia_Square_21-11-2019.jpg)、東 [2021-02-11](https://commons.wikimedia.org/wiki/File:Golden_Bauhinia_Square_20210211_image.jpg)、北 [2026-02-24](https://commons.wikimedia.org/wiki/File:20260224_Forever_Blooming_Bauhinia.jpg) | 花瓣的輪廓、捲邊、花蕊、花萼、珠圈和蓮瓣；相機位置由照片反解 | 清楚；2013 年一張的日期是網頁所寫 |
| 西面入口 | [2020-10-22](https://commons.wikimedia.org/wiki/File:HK_WCN_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_Expo_Drive_Central_evening_October_2020_SS2_HKCEC.jpg)、[2019-01-30](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_%E7%81%A3%E4%BB%94%E5%8C%97_HKCEC_%E9%A6%99%E6%B8%AF%E6%9C%83%E5%B1%95_Convention_Road_Expo_Drive_January_2019_SSG_09.jpg) | 尖角玻璃大堂、吊索簷、入口雨棚、室內樓板 | 黃昏 |
| 室內 | [2022-06-23](https://commons.wikimedia.org/wiki/File:HKCEC_Wan_Chai_North_June_2022_Px3_01.jpg)、[2022-06-23](https://commons.wikimedia.org/wiki/File:HKCEC_Wan_Chai_North_curtain_wall_view_Wan_Chai_June_2022_Px3_06.jpg)、[2025-09-15](https://commons.wikimedia.org/wiki/File:HKCEC_WCN_Wan_Chai_North_lobby_interior_window_wall_view_sky_September_2025_N13P.jpg)、[2023-10-05](https://commons.wikimedia.org/wiki/File:HK_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_%E9%A6%99%E6%B8%AF%E6%9C%83%E5%B1%95_HKCEC_glass_curtain_window_view_outdoor_coach_bus_carpark_n_Waterfront_Promenade_n_Victoria_Harbour_October_2023_R12S_02.jpg) | 圓柱、斜撐、孖柱、玻璃拉索 | 清楚 |
| 俯瞰 | [2016-08-21](https://commons.wikimedia.org/wiki/File:HKEC_HongKong_Aug2016.jpg) | 屋面分色、天窗 | 清楚 |
| 夜景 | [2026](https://commons.wikimedia.org/wiki/File:Hong_Kong,_Part_1_-_HongKong8673.jpg) | 屋頂泛光 | 清楚 |
| 夜景正面 | [2026](https://commons.wikimedia.org/wiki/File:Hong_Kong,_Part_12_-_HongKong8487.jpg) | 大廳和檐底的金光、哪些層亮燈 | 清楚；相機位置只是估算 |
| 石牌 | [2020-10-22](https://commons.wikimedia.org/wiki/File:HK_WCN_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_Expo_Drive_Central_evening_October_2020_SS2_HKCEC.jpg) | 中英文字、字體、位置（與西面入口同一張） | 清楚，黃昏 |
| 廳內近照 | [2022-06-23](https://commons.wikimedia.org/wiki/File:HKCEC_Wan_Chai_North_curtain_wall_view_Wan_Chai_June_2022_Px3_01.jpg)、[2022-06-23](https://commons.wikimedia.org/wiki/File:HKCEC_Wan_Chai_North_curtain_wall_view_Wan_Chai_Promenade_Waterfront_June_2022_Px3_01.jpg)、[2022-06-23](https://commons.wikimedia.org/wiki/File:HKCEC_Wan_Chai_North_escalators_June_2022_Px3.jpg) | 玻璃框、圓柱、扶手電梯 | 清楚 |

還缺甚麼：2023 年之後的東面和底層通道；後面屋頂下與連接段交界的近照；大堂平面。

## 特徵表

| 特徵 | 必須做到 | 出處 | 依據 | 做法 | 結果 |
|---|---|---|---|---|---|
| ★ 三層飛翼屋頂 | 前拱闊 78 米、頂 67.2 米，尖端伸到 z 144.6；主屋面頂 64.1 米，闊 146 米，兩邊在 z −38 和 −29 有折角；左右翼由 56.7 米降到 37.1 米，再升到 50.6 米，翼尖降到 32 米伸入前拱之下 | [官方三維模型](https://3d.map.gov.hk/)，`npm run ruler -- hkcec --datum 3.9 --faces`；[2026-12-08](https://commons.wikimedia.org/wiki/File:%28HKG-Hong_Kong%29_Hong_Kong_Convention_and_Exhibition_Centre_2026-12-08.jpg)、[2023-01-14](https://commons.wikimedia.org/wiki/File:Hong_Kong_Convention_and_Exhibition_Centre_14-01-2023%281%29.jpg) | 量度 | 每 0.5 至 1 米量高度，擬合成四塊三次曲面和一條拱形截面，只存控制數字 | 符合：官方模型抽樣高度差 0.0 米，左右翼擬合均方差 0.35 米 |
| ★ 屋面分色 | 米白直縫金屬板，外圍、屋脊一條闊 10 米的帶和拱尖是灰色平板；拱上四條深色橫溝；主屋面每邊六個斜天窗，拱脊六對窄天窗 | [2026-12-08](https://commons.wikimedia.org/wiki/File:%28HKG-Hong_Kong%29_Hong_Kong_Convention_and_Exhibition_Centre_2026-12-08.jpg)、[2016-08-21](https://commons.wikimedia.org/wiki/File:HKEC_HongKong_Aug2016.jpg)；[官方三維模型](https://3d.map.gov.hk/)，`npm run ruler -- hkcec --datum 3.9 --faces` | 照片 | 曲面按平面上的分界線切開，縫由 cladding 畫 | 符合：米白板直縫、灰板縫、脊帶和橫溝都在；米白比照片乾淨，少了板面的細皺 |
| ★ 拱邊開口 | 前拱邊每側一串長條洞，由 50 米高起，越近頂越窄，可以看見天空；洞之間有短橫檔 | [2023-01-14](https://commons.wikimedia.org/wiki/File:Hong_Kong_Convention_and_Exhibition_Centre_14-01-2023%281%29.jpg)、[2019-11-23](https://commons.wikimedia.org/wiki/File:HKCEC_North_Side.jpg)；[官方三維模型](https://3d.map.gov.hk/)，`npm run ruler -- hkcec --datum 3.9 --faces` | 量度 | 網格真的開洞，深 1.25 米，近看有框邊 | 符合：每邊五個分開的洞，中間留 2.2 米闊的實肋；按 2023-01-14 正面照數，草模時寫的六格是看錯 |
| ★ 層間深色帶 | 主屋面與左右翼之間的高窗，4 至 10 米高，深藍黑，四條淺色橫線，跟着屋頂彎 | [2026-12-08](https://commons.wikimedia.org/wiki/File:%28HKG-Hong_Kong%29_Hong_Kong_Convention_and_Exhibition_Centre_2026-12-08.jpg)、[2023-01-14](https://commons.wikimedia.org/wiki/File:Hong_Kong_Convention_and_Exhibition_Centre_14-01-2023%282%29.jpg)；[官方三維模型](https://3d.map.gov.hk/)，`npm run ruler -- hkcec --datum 3.9 --faces` | 量度 | 牆頂和牆腳都貼住曲面 | 符合 |
| ★ 大拱玻璃牆 | 平面是向海凸出的弧，由 11.3 米直上拱底，中間一格闊 11 米、兩旁各一支粗圓柱，左右再各四支；每 1.9 米一條橫線，每 7.5 米一條半透明樓板帶；26 米高中間一段水綠色玻璃 | [2023-01-14](https://commons.wikimedia.org/wiki/File:Hong_Kong_Convention_and_Exhibition_Centre_14-01-2023%281%29.jpg)、[2026-12-08](https://commons.wikimedia.org/wiki/File:%28HKG-Hong_Kong%29_Hong_Kong_Convention_and_Exhibition_Centre_2026-12-08.jpg)；[官方三維模型](https://3d.map.gov.hk/)，`npm run ruler -- hkcec --datum 3.9 --faces` | 量度 | 近看檔在玻璃後面做兩層前廊和高廳 | 近似：橫框為主，幼豎桿、圓柱和布幕退在玻璃後；倒影是整幅固定的圖（下亮上暗，照 2023-01-14），不隨視角走 |
| ★ 白色露台 | 正面兩層長弧形露台（16.0–18.9、23.5–26.2 米），下層連續，上層中間斷開 18 米；東西兩側各四層短露台（8.5、16.0、23.5、31.0 米起，高約 2.8 米） | [2023-01-14](https://commons.wikimedia.org/wiki/File:Hong_Kong_Convention_and_Exhibition_Centre_14-01-2023%281%29.jpg)、[2019-11-23](https://commons.wikimedia.org/wiki/File:HKCEC_North_Side.jpg)、[2019-11-23](https://commons.wikimedia.org/wiki/File:HKCEC_West_Side.jpg)；[官方三維模型](https://3d.map.gov.hk/)，`npm run ruler -- hkcec --datum 3.9 --faces` | 量度 | 白色欄板，實心底，玻璃欄 | 符合 |
| ★ 藍色條紋玻璃 | 正面兩側內凹的牆：深藍和淺色橫帶相間，1.875 米一組；西面 34 米以上是深藍玻璃加白色細橫線 | [2023-01-14](https://commons.wikimedia.org/wiki/File:Hong_Kong_Convention_and_Exhibition_Centre_14-01-2023%281%29.jpg)、[2019-11-23](https://commons.wikimedia.org/wiki/File:HKCEC_West_Side.jpg) | 照片 | 逐條橫帶，近看透明 | 符合：三種深淺，後面有樓板、柱和深色內牆 |
| ★ 東面白帶 | z −65 至 54，10 至 27.6 米，白色橫帶夾深色窄窗，1.875 米一組；兩端是石牆，近海一端圓角，頂升到 37 米 | [2016-06-18](https://commons.wikimedia.org/wiki/File:HKCEC_New_Wing_in_Jun_2016.jpg)、[2021-03-23](https://commons.wikimedia.org/wiki/File:HK_WCN_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_%E6%9C%83%E8%AD%B0%E9%81%93_Convention_Avenue_Expo_Drive_HKCEC_March_2021_SS2.jpg)；[官方三維模型](https://3d.map.gov.hk/)，`npm run ruler -- hkcec --datum 3.9 --faces` | 量度 | 逐條橫帶 | 符合 |
| ★ 東面開放層 | 27.6 米以上到屋簷全是深色的空間，有幾支幼圓柱，裏面是深色玻璃和機房 | [2016-06-18](https://commons.wikimedia.org/wiki/File:HKCEC_New_Wing_in_Jun_2016.jpg)、[2021-03-23](https://commons.wikimedia.org/wiki/File:HK_WCN_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_%E6%9C%83%E8%AD%B0%E9%81%93_Convention_Avenue_Expo_Drive_March_2021_SS2_01.jpg)；[官方三維模型](https://3d.map.gov.hk/)，`npm run ruler -- hkcec --datum 3.9 --faces` | 量度 | 真的退入 16 至 20 米 | 近似：圓柱約 13 米一支，位置由 2016-06-18 和 2021-03-23 兩張照片的視線定，橫過玻璃的淺灰長板由 2016-06-18 的視線定，誤差約 1 米；石牆後的圓身機房照官方三維模型。板後的房間看不清，沒有做 |
| ★ 西面百葉盒 | z 10 至 80，頂 33.8 米；白色橫百葉疊在玻璃外，近海一端只有細線；下面凸出一個藍玻璃箱，9 至 18.8 米 | [2019-11-23](https://commons.wikimedia.org/wiki/File:HKCEC_West_Side.jpg)、[2023-01-14](https://commons.wikimedia.org/wiki/File:Hong_Kong_Convention_and_Exhibition_Centre_14-01-2023%282%29.jpg)；[官方三維模型](https://3d.map.gov.hk/)，`npm run ruler -- hkcec --datum 3.9 --faces` | 量度 | 逐條百葉 | 符合：百葉長短參差，近海一端只有細線；每條的長度是照樣子排，不是逐條量 |
| ★ 西面尖角大堂和吊索簷 | 平面在 x 88、z −16 成一個尖角，玻璃由地面直上屋頂；簷篷由 43.5 米斜下到 26 米再升回 32.5 米，伸到 x 100.5，三支直柱 | [2020-10-22](https://commons.wikimedia.org/wiki/File:HK_WCN_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_Expo_Drive_Central_evening_October_2020_SS2_HKCEC.jpg)、[2019-01-30](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_%E7%81%A3%E4%BB%94%E5%8C%97_HKCEC_%E9%A6%99%E6%B8%AF%E6%9C%83%E5%B1%95_Convention_Road_Expo_Drive_January_2019_SSG_09.jpg)、[2023-01-14](https://commons.wikimedia.org/wiki/File:Hong_Kong_Convention_and_Exhibition_Centre_14-01-2023%282%29.jpg)；[官方三維模型](https://3d.map.gov.hk/)，`npm run ruler -- hkcec --datum 3.9 --faces` | 量度 | 透明深青灰玻璃後是一個通高的廳；高簷篷近看是闊葉片加厚白邊，遠看是實心板；入口雨棚底 2.85 米、厚 0.8 米，深色圓邊，燈用暖色，伸入門內 2.3 米 | 符合：官方模型沒有室內，廳的尺寸見下一行 |
| ★ 西面通高大廳 | 由地面直上屋底，深約 12 米；成對圓柱徑約 0.9 米、相距 1.7 米，順着玻璃排，在玻璃內約 3 米，中心 (80.7, −6.3)、(83.2, −28.9)、(79.6, −43.1)，每 1.875 米一塊連接板；四層樓面退在後面，約 8.4、16.6、24.1、31.6 米，米白弧形欄板加燈槽；玻璃後是橫向鋼桁架和拉索；屋底有白色空間桁架；懸掛的圓筒玻璃燈；啡紅拋光石地配淺色斜線；自動梯向南升 | [2020-10-22](https://commons.wikimedia.org/wiki/File:HK_WCN_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_Expo_Drive_Central_evening_October_2020_SS2_HKCEC.jpg)、[2025-09-15](https://commons.wikimedia.org/wiki/File:HKCEC_WCN_Wan_Chai_North_lobby_interior_window_wall_view_sky_September_2025_N13P.jpg)、[2022-06-23](https://commons.wikimedia.org/wiki/File:HKCEC_Wan_Chai_North_curtain_wall_view_Wan_Chai_June_2022_Px3_06.jpg) | 照片 | 兩張照片的視線交點定柱位、燈和雨棚；樓面高度由 2020 年照片反推 | 近似：官方模型沒有室內；搜尋過一次，沒有找到有尺寸的平面或剖面圖；柱位誤差約 1 米，樓面高度約 1 米，廳深是推算；後牆和層內間隔未核實。地面倒影隨視角計算，映出玻璃格、柱、樓面邊和燈，人和櫃枱不在倒影內；燈是透光玻璃筒，中間一條暖色亮線；深色長櫃枱的位置和長度只是按 2025-09-15 照片估計。2025-09-15 照片的機位按三組孖柱和圓筒燈重新求解（誤差約 7 像素，舊機位差 20 至 30 像素），樓面前沿、圓柱、自動梯和灣位南端的深框藍窗房間都按這個機位的視線重定；房間後面是甚麼沒有照片，只做了玻璃和框；樓面前沿後面有一排淺色圓柱，徑約 1.6 米，每 16.4 米一支（2020-10-22 照片見到三支，第二支被孖柱遮住，是按間距推斷） |
| ★ 兩道彎雨棚 | 西面 z 69 至 −3，高 25 至 28 米；東面 z −62 至 −6，高 12 至 15.5 米；都用上下兩組斜拉桿撐着 | [2019-11-23](https://commons.wikimedia.org/wiki/File:HKCEC_West_Side.jpg)、[2021-03-23](https://commons.wikimedia.org/wiki/File:HK_WCN_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_%E6%9C%83%E8%AD%B0%E9%81%93_Convention_Avenue_Expo_Drive_March_2021_SS2_01.jpg)、[2016-06-18](https://commons.wikimedia.org/wiki/File:HKCEC_New_Wing_in_Jun_2016.jpg)；[官方三維模型](https://3d.map.gov.hk/)，`npm run ruler -- hkcec --datum 3.9 --faces` | 量度 | 曲面板加拉桿 | 符合：西面近看是闊葉片；東面是飽滿的實心篷，底面密肋；東面只留上面的拉桿，照 2021-03-23 照片，官方模型上下都有 |
| ★ 金紫荊雕塑 | 金色五瓣，大小形狀相同，每 72° 一瓣（推斷，見下）；由石座頂到瓣尖高 3.77 米（以座徑 1.8 米為尺）；每瓣有向外翻的尖頂、兩邊瓣肩、收窄的腰和最闊的瓣腹，捲邊厚 0.15 至 0.3 米；瓣間五支有圓頭的花蕊；五片花萼、二十粒珠、上下各十片蓮瓣；紅褐花崗石圓柱座、雉堞形一圈、斜面台，中心 x −91.3、z 90.5 | [2021-02-11](https://commons.wikimedia.org/wiki/File:Golden_Bauhinia_Square_20210211_image.jpg)、[2026-02-24](https://commons.wikimedia.org/wiki/File:20260224_Forever_Blooming_Bauhinia.jpg)、[2014-11-25](https://commons.wikimedia.org/wiki/File:Golden_Bauhinia_Square._Hong_Kong._%2816034131277%29.jpg)、[2013-09-08](https://commons.wikimedia.org/wiki/File:%E9%A6%99%E6%B8%AF%E9%87%91%E7%B4%AB%E8%8D%86%E5%B9%BF%E5%9C%BA_-_panoramio.jpg)、[2017-11-22](https://commons.wikimedia.org/wiki/File:%E9%87%91%E7%B4%AB%E8%8D%8A%E5%BB%A3%E5%A0%B4_%282017%29_-_487.jpg)；數字見下面「金紫荊花的量度」 | 照片 | 四張照片一齊反解相機和瓣邊的立體曲線，再由曲線生成瓣面；沒有用 Blender | 符合：外形、瓣尖、捲邊和空隙在北、東、西、西南四面都對得上；之前寫五瓣形狀不同，現在看主要是角度不同。金面照反射方向映出一幅畫成的四周，不映出真的行人和車；瓣面的直條反光比照片多。捲鬚在四個空隙見過，第五個和它們怎樣連到花心是推斷。基座金字見 2008-01-26 近照，未做 |
| 香港回歸祖國紀念碑 | 深色圓柱，幼環紋，光身腳座，頂部青綠銅色方形闊頭；直刻金字「香港回歸祖國紀念碑」；高約 23 米，中心 x 41.7、z 131.4 | [2017-11-22](https://commons.wikimedia.org/wiki/File:Hong_Kong_%282017%29_-_503.jpg)、[2023-01-14](https://commons.wikimedia.org/wiki/File:Hong_Kong_Convention_and_Exhibition_Centre_14-01-2023%281%29.jpg)；位置看正射影像 | 照片 | 車削曲面；字用楷書字款 | 近似：位置由正射影像讀，與三張照片的視線交點相差約 2 米，2017-11-22 照片的角度也對得上；原字是手寫，字形不同；題字人的簽署不放 |
| 飛鳥標誌 | 兩處：東北弧形石牆（闊 10.9 米，翼尖約 23 米高）和南端轉角石牆（闊 6.6 米）；兩片弧翼下有三條橫條 | [2026-02-24](https://commons.wikimedia.org/wiki/File:20260224_Forever_Blooming_Bauhinia.jpg)、[2021-03-23](https://commons.wikimedia.org/wiki/File:HK_WCN_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_%E6%9C%83%E8%AD%B0%E9%81%93_Convention_Avenue_Expo_Drive_HKCEC_March_2021_SS2.jpg)；[官方三維模型](https://3d.map.gov.hk/) | 量度 | 立體金屬，離牆少許 | 符合 |
| 旗桿 | 兩支白桿，一高一矮，立在三級圓形石台上，中心 x −92、z 106 | [2021-02-11](https://commons.wikimedia.org/wiki/File:Golden_Bauhinia_Square_20210211_image.jpg)；位置看正射影像 | 照片 | 圓柱 | 近似：國旗、區旗圖案已畫；高度由照片推算 |
| 位置與朝向 | 座標 114.1730014, 22.2833682，朝向 172° | [官方三維模型](https://3d.map.gov.hk/)，`npm run ruler -- hkcec --datum 3.9 --faces` | 量度 | 沿用登記 | 符合 |
| 總高、層數、層高 | 最高 67.2 米；露台層距 7.5 米；基座頂 11.3 米 | [官方三維模型](https://3d.map.gov.hk/)，`npm run ruler -- hkcec --datum 3.9 --faces` | 量度 | 所有高度由 3.9 mPD 起計 | 符合：頂 67.2 米 |
| 主要牆面：材料、顏色、舊痕 | 淺灰花崗石長板 1.75 × 0.89 米，每七行一條深色窄帶，5.5 至 7.3 米一條較白，下面有深色橫線 | [2021-03-23](https://commons.wikimedia.org/wiki/File:HK_WCN_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_%E6%9C%83%E8%AD%B0%E9%81%93_Convention_Avenue_Expo_Drive_HKCEC_March_2021_SS2.jpg)、[2026-02-24](https://commons.wikimedia.org/wiki/File:20260224_Forever_Blooming_Bauhinia.jpg)、[2021-02-11](https://commons.wikimedia.org/wiki/File:Golden_Bauhinia_Square_20210211_image.jpg) | 照片 | cladding 石板 | 符合：長板、直縫、深帶、水痕；板的大小由照片按層高推算 |
| 玻璃與金屬 | 屋底深灰 #43494b，屋邊有一條亮邊，厚約 1 米；米白 #e0ddd9，灰板 #adacb1 | [2026-12-08](https://commons.wikimedia.org/wiki/File:%28HKG-Hong_Kong%29_Hong_Kong_Convention_and_Exhibition_Centre_2026-12-08.jpg)、[2016-06-18](https://commons.wikimedia.org/wiki/File:HKCEC_New_Wing_in_Jun_2016.jpg)，讀色 | 照片 | cladding | 近似：量色六處，五處接近；米白屋面偏乾淨 |
| 入口與地面層 | 正面弧形柱廊，11 個開口；兩側石牆；東面 z −57 至 −1 是車道入口深色玻璃；西面尖角下有雨棚和玻璃門；樓底有兩條車路穿過，淨空約 7.5 米 | [官方三維模型](https://3d.map.gov.hk/)，`npm run ruler -- hkcec --datum 3.9 --faces`；[2023-01-14](https://commons.wikimedia.org/wiki/File:Hong_Kong_Convention_and_Exhibition_Centre_14-01-2023%281%29.jpg)、[2019-01-30](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_%E7%81%A3%E4%BB%94%E5%8C%97_HKCEC_%E9%A6%99%E6%B8%AF%E6%9C%83%E5%B1%95_Convention_Road_Expo_Drive_January_2019_SSG_09.jpg) | 量度 | 底層分成兩座，中間真的通 | 近似：柱廊的柱距按推算 |
| 背面 | 屋頂伸過連接段上面 10 至 25 米；外牆到與 convention-plaza 共用的折線為止；連接段屋頂之上，x −55.8 以西才有牆接到屋底，以東是空的，只見後面的深色玻璃 | [官方三維模型](https://3d.map.gov.hk/)，`npm run ruler -- hkcec --datum 3.9 --faces` | 量度 | 同一條折線 | 近似：已與連接段一起看過，接口沒有縫；背面沒有近照，板縫照東面 |
| 周邊 | 地面、路、樹、長廊由街區做；這裏只放雕塑台和旗桿台 | [2021-02-11](https://commons.wikimedia.org/wiki/File:Golden_Bauhinia_Square_20210211_image.jpg) | 照片 | 不畫地面 | 符合：沒有畫地面 |
| 東南角車輛出入口 | 石牆腳兩個深色開口：東面一個闊 4.85 米，連接段下面一個闊 8 米，入面有燈；淺色石帶（6.25 至 8.2 米）繞過轉角；上面三條灰帶約在 12.65、20.2、27.75 米，飛鳥標誌在上面兩條之間；石牆頂 31 米，向北越過百葉到 z −54 才落級 | [2021-03-23](https://commons.wikimedia.org/wiki/File:HK_WCN_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_%E6%9C%83%E8%AD%B0%E9%81%93_Convention_Avenue_Expo_Drive_HKCEC_March_2021_SS2.jpg)；[官方三維模型](https://3d.map.gov.hk/) | 照片 | 真的開口，深 7 米，高 3.3 米 | 近似：開口高 3.3 米照地圖的平地計，官方三維模型是 3.0 至 3.3 米；裏面只做牆、地、頂和燈，後面的車場沒有照片；牌面留空 |
| 西南角大堂腳 | 連接段下面的外牆是淺灰長板，約一米一行，旁邊有一個突出的柱墩（x 73.3 至 78.9，高 7.9 米） | [2020-10-22](https://commons.wikimedia.org/wiki/File:HK_WCN_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_Expo_Drive_Central_evening_October_2020_SS2_HKCEC.jpg)；[官方三維模型](https://3d.map.gov.hk/) | 量度 | 大堂南端由地面封到樓板 | 近似：板的長度是估計 |

## 金紫荊花的量度

高度由石座頂（y 3.05 米）起計，全高 3.77 米為 1；離中心和闊度也用同一個分數。瓣由朝海方向起向西數，方位 18°、90°、162°、234°、306° 為第 1 至 5 瓣。

| 瓣邊的位置 | 高 | 離中心 | 半闊 | 捲邊厚 |
|---|---|---|---|---|
| 瓣尖 | 1.00 | 0.42 | 0 | 收尖 |
| 瓣尖與瓣肩之間的角 | 0.89 | 0.35 | 0.09 | 0.08 |
| 瓣肩最闊處 | 0.85 | 0.30 | 0.16 | 0.06 |
| 腰 | 0.76 | 0.34 | 0.13 | 0.08 |
| 瓣腹最闊處 | 0.65 | 0.28 | 0.17 | 0.04 |
| 下臂 | 0.46 | 0.31 | 0.09 | 0.04 |
| 瓣腳 | 0.34 | 0.11 | 0.05 | 0.08 |
| 中線最凸處 | 0.70 | 0.41 | – | – |

五瓣當作同一個鑄件每 72° 放一次，是推斷：九張照片都容得下同一個瓣尖轉五次，每瓣見 4 至 7 次，擬合後最大相差第 1 瓣 2.9、第 2 瓣 3.7、第 3 瓣 3.9、第 4 瓣 5.5、第 5 瓣 4.1 厘米。但每張照片的相機正是用這些瓣尖和珠圈、蓮座反解的，所以這是擬合餘差，不是獨立證明；每瓣之間幾厘米的手工差別看不出來。瓣邊曲線只由 2013、2014-11、2021、2026 年四張描出，平均誤差約 2 厘米；其餘五張沒有用來描瓣邊，並排看外形相符。

花蕊圓頭半徑 0.13 米，離中心 0.82 米，高 2.16 米；珠圈半徑 0.43 米；花萼尖離中心 0.67 米。

## 差異清單

由沒有參與建模的複核者，把模型和這裡有日期的實景照片並排比對後填寫（`npm run match`，標準見 studio/QUALITY.md）。

實景狀態 2026-12

建模者 建模子代理（Claude Opus 5.6）

草模對照 2027-01-01，9 張照片：法線方向反了，兩邊屋面朝上的一層看不見：改正。拱邊西側開口閉合：內外線對調，並按照片加長 0.3 米、簷邊減薄到 0.55 米。主屋面前半的灰色誤蓋米白區：改正。玻璃太白、後牆太亮：調深並加橫檔。西面百葉太疏太綠：改密、玻璃改深。轉角簷篷北端由兩張照片交會定位，延長到 z 47。拱上四條溝由 2 米改為 0.7 米。雕塑花瓣改成六瓣分開，高度加 0.2 米。旗桿兩支的位置和高度按廣場照片對調。

交付版本 d26e821e66b877c44f5a：#9 #10 #12 #25 #29

### 複核輪次

| 輪次 | 複核者 | 模型版本 | 行人視角 |
|---|---|---|---|
| 1 | 獨立複核子代理（Claude Opus 5.6） | f8073c7f9c400c850b1f | 街上 4、近牆 3 |
| 2 | 獨立複核子代理（Claude Opus 5.6），第 2 輪 | e12536022f227ca030dc | 街上 4、近牆 3 |
| 3 | 獨立複核子代理（Claude Opus 5.6），第 3 輪 | 36df07d569fd0137c817 | 街上 4、近牆 3 |
| 4 | 獨立複核子代理（Claude Opus 5.6），第 4 輪 | 56748b381460c050cd9f | 街上 4、近牆 3 |

### 逐項結論

| 標準 | 結論 | 依據 |
|---|---|---|
| 地圖遠看 | 合格 | [2016-08-21](https://commons.wikimedia.org/wiki/File:HKEC_HongKong_Aug2016.jpg) 貝殼形主屋頂、兩翼和上層屋面的輪廓、米白與灰紫的分塊和照片一致，遠看認得出；屋面太乾淨另列（沿用第 1 輪） |
| 街上看 | 合格 | [2023-01-14](https://commons.wikimedia.org/wiki/File:Hong_Kong_Convention_and_Exhibition_Centre_14-01-2023%281%29.jpg) 看過西北、東面和西南接口：陽台、斜柱雨篷、百葉牆、東面波浪簷篷都在對的位置；地面已補回，車房口旁的縫已封。只剩小處，見新差異 |
| 走近看 | 合格 | [2026-02-24](https://commons.wikimedia.org/wiki/File:20260224_Forever_Blooming_Bauhinia.jpg) 石牆分縫、花崗石基座、不銹鋼柱和鏈近看成立；牆上告示仍是沒有字的色塊，屬小處 |
| 體量與比例 | 合格 | [2026-12-08](https://commons.wikimedia.org/wiki/File:%28HKG-Hong_Kong%29_Hong_Kong_Convention_and_Exhibition_Centre_2026-12-08.jpg) 連接樓已接上，高度、百葉和退台位置與照片一致；西南街上看接口沒有外露南牆或多出的牆 |
| 金屬 | 合格 | [2021-03-23](https://commons.wikimedia.org/wiki/File:HK_WCN_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_%E6%9C%83%E8%AD%B0%E9%81%93_Convention_Avenue_Expo_Drive_March_2021_SS2_01.jpg) 東面弧篷已去斜撐並有密肋和弧度，屋簷下沒有柱穿出；低簷篷偏白屬輕微（沿用第 3 輪） |
| 玻璃 | 不合格 | [2026](https://commons.wikimedia.org/wiki/File:Hong_Kong,_Part_1_-_HongKong8673.jpg) 日間藍玻璃大致可以；夜間主幕牆仍是平板米黃，連接樓不亮（第 10 項） |
| 石材磚瓦 | 合格 | [2016-08-21](https://commons.wikimedia.org/wiki/File:HKEC_HongKong_Aug2016.jpg) 石牆平均色 #92918f 對 #9f9e9a，深色帶已收窄；屋面斑紋已去，弧形分段線清楚；東南角石牆已升高並成級。花崗石座未量色，上下色差屬輕微（沿用第 3 輪） |
| 標誌構件 | 合格 | [2026-02-24](https://commons.wikimedia.org/wiki/File:20260224_Forever_Blooming_Bauhinia.jpg) 花瓣厚邊捲成 S 形，瓣頂外翻，瓣間見到圓珠和花蕊，沒有破面；屋頂輪廓也吻合 |
| 入口與地面層 | 合格 | [2019-01-30](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_%E7%81%A3%E4%BB%94%E5%8C%97_HKCEC_%E9%A6%99%E6%B8%AF%E6%9C%83%E5%B1%95_Convention_Road_Expo_Drive_January_2019_SSG_09.jpg) 雨棚貼着門頂，底面深啡，有暖色筒燈；門框偏白屬輕微（沿用第 3 輪） |
| 室內 | 不合格 | [2025-09-15](https://commons.wikimedia.org/wiki/File:HKCEC_WCN_Wan_Chai_North_lobby_interior_window_wall_view_sky_September_2025_N13P.jpg) 倒影、燈飾和直排字已改好，但右邊高處的深框藍窗房間仍然不見，只有一塊藍板的窄邊（第 25 項） |
| 綠植 | 不適用 | 建築本身沒有綠植；海旁的樹和招牌前的綠籬屬地面部分，這次故意不做（沿用第 1 輪） |
| 周邊 | 合格 | [2017-11-22](https://commons.wikimedia.org/wiki/File:Hong_Kong_%282017%29_-_503.jpg) 紀念碑已補上，位置和高度與 w23a、water 對得上，深色柱身、青綠頂和金字都有。地面和連接樓不計（沿用第 2 輪） |

### 差異

| 部位 | 項目 | 照片 | 實景 | 模型 | 嚴重度 | 處理 | 輪次 | 狀態 |
|---|---|---|---|---|---|---|---|---|
| 南端與中庭連接部分（接舊翼） | 體量與比例 | [2026-12-08](https://commons.wikimedia.org/wiki/File:%28HKG-Hong_Kong%29_Hong_Kong_Convention_and_Exhibition_Centre_2026-12-08.jpg) | 新翼南端接着一座同高的連接樓：白色橫百葉、綠色玻璃，伸向舊翼；m21 左邊和 e16 左邊也見到 | 沒有改，這一輪不計：南端仍是切斷的深藍黑色後牆（m21 左邊）。連接樓由另一方負責 | 嚴重 | 等連接樓接上後再核對接口；接口要對齊，南牆不可外露。已處理：連接段由 convention-plaza 做好，統籌在合看圖核對接口，接得上。其後建模者把兩座放在一起由 215°、120° 和兩邊街上再看，東端接口上面多出的一道牆（官方三維模型和 m21 都沒有）已刪去；沒有再請人複核 | 1→4 | 複核者確認已修正 |
| 海港正面主玻璃幕牆 | 玻璃 | [2023-01-14](https://commons.wikimedia.org/wiki/File:Hong_Kong_Convention_and_Exhibition_Centre_14-01-2023%281%29.jpg) | 一整片淡青綠玻璃，橫線為主，柱在玻璃後面隱約可見，下半反着白雲 | 柱和橫樑已連續、等距，斷開的污漬直塊沒有了；白雲反光仍是一條平直的灰白霧帶，照片是參差的雲邊；玻璃底色比照片淺，柱偏密 | 輕微 | 白雲下緣和上緣改為不規則的雲形；柱間的玻璃再壓深一級；保留原因：第 3 輪後改過雲形並壓深玻璃，盲比認為改前較像照片（成片、沿玻璃格分界），已還原 | 1 | 保留 |
| 西面大堂玻璃外牆 | 玻璃 | [2020-10-22](https://commons.wikimedia.org/wiki/File:HK_WCN_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_Expo_Drive_Central_evening_October_2020_SS2_HKCEC.jpg) | 透過玻璃見到一層層連續的米白弧形樓面，邊沿有燈槽，柱是成對的 | 嚴重的部分已改好：日間由海上看不再是白膜，已是深青灰玻璃，成對的柱連橫檔清楚，樓面連續，簷下也暗。餘下：water 角度的下半仍比照片淺而灰，o20 角度的樓面邊沿很弱。夜間的問題歸入 10 | 輕微 | 大堂玻璃下半再壓深少許，偏青；樓面板邊提亮一級；保留原因：樓面板邊已調整，但大堂玻璃下半沒有再壓深：日夜共用同一塊玻璃，再深會遮住剛做好的大堂 | 1 | 保留 |
| 金紫荊雕塑：花瓣 | 標誌構件 | [2026-02-24](https://commons.wikimedia.org/wiki/File:20260224_Forever_Blooming_Bauhinia.jpg) | 花瓣厚、邊沿捲成大 S 形，瓣間有大空隙，見到花蕊和圓珠，金面有清楚的明暗反光 | 瓣頂已改圓，金色調淺，圓珠已獨立，瓣間有空隙；但瓣頂像布袋收口，有放射摺痕；瓣身脹圓，沒有照片兩側連續的 S 形厚捲邊；瓣腳仍有鋸齒邊的深啡色塊，像破面 | 一般 | 先修瓣腳的法線或重疊面，消去鋸齒色塊；瓣頂改為開口向外翻，不要收成一點；兩側加連續厚唇，瓣身收窄。已處理：第 3 輪後整座重做，兩側厚捲邊、瓣頂外翻、瓣腳沒有破面；沒有再請人複核 | 1→4 | 複核者確認已修正 |
| 東北石牆上的會展飛鳥標誌 | 標誌構件 | [2026-02-24](https://commons.wikimedia.org/wiki/File:20260224_Forever_Blooming_Bauhinia.jpg) | 弧形石牆高處有很大的銀灰色飛鳥標誌，下有橫條；m21 東南角石牆也有一個 | 兩處都沒有飛鳥，金紫荊後面的牆只有一條淡灰直條 | 嚴重 | 按 m21 和官方東面正視圖的位置做兩個立體金屬標誌（弧形鳥翼加下方橫條），離牆少許，有影 | 1→2 | 複核者確認已修正 |
| 主屋簷邊的開孔 | 標誌構件 | [2023-01-14](https://commons.wikimedia.org/wiki/File:Hong_Kong_Convention_and_Exhibition_Centre_14-01-2023%281%29.jpg) | 屋簷左右各有一列分開的梯形孔，孔與孔之間是闊實的肋，逐個透出天空 | 左邊已是分開的孔，有肋；但右邊只有上段幾條幼線和下段一片淺灰格，看不出逐個深孔；左下的孔偏長，肋較幼；簷頂中央多了一條淺色短條 | 輕微 | 右邊照左邊做逐個開孔和闊肋，孔側要有深度；拿走簷頂的淺色短條；保留原因：輕微：左列已逐個開孔；右列用同一做法，正面看時孔後是屋面，未再改 | 1 | 保留 |
| 西面高低兩道百葉簷篷 | 金屬 | [2026-12-08](https://commons.wikimedia.org/wiki/File:%28HKG-Hong_Kong%29_Hong_Kong_Convention_and_Exhibition_Centre_2026-12-08.jpg) | 大簷篷遠看是一條實淨的斜板；近看（o20）有厚白邊樑、疏而闊的百葉片 | 高簷篷正確；低簷篷的片較前清楚，但 o20 和 j1909 角度仍是亮白的格網，照片是較深的灰色闊片 | 輕微 | 低簷篷的片調深一級，減少與片垂直的幼桿 | 1 | 建模者稱已處理 |
| 東面入口的弧形簷篷 | 金屬 | [2021-03-23](https://commons.wikimedia.org/wiki/File:HK_WCN_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_%E6%9C%83%E8%AD%B0%E9%81%93_Convention_Avenue_Expo_Drive_March_2021_SS2_01.jpg) | 灰白色實心弧形篷，底面有排列整齊的肋，曲面飽滿 | 斜撐已拿走，底面有密肋，有弧度和厚邊，形狀認得出；底面偏灰啡，比照片的淺灰暗 | 輕微 | 底面顏色調淺，減少啡調；保留原因：第 3 輪後調淺過，盲比認為改前的暖深灰較像照片，已還原 | 1 | 保留 |
| 西北側藍玻璃幕牆 | 玻璃 | [2026-12-08](https://commons.wikimedia.org/wiki/File:%28HKG-Hong_Kong%29_Hong_Kong_Convention_and_Exhibition_Centre_2026-12-08.jpg) | 簷下是很深的青黑玻璃，間有幾條亮藍直帶；淺色橫帶只在靠近主幕牆的一段明顯 | 大致改好：左段簷下最上一截已轉深，見到幾條亮藍直帶；但左段中下部仍是一片均勻、偏飽和的中藍，淺色橫帶由主幕牆一直鋪到白色陽台邊，比照片明顯 | 輕微 | 左段中下部再偏青黑、降飽和度；淺色橫帶向右逐漸減弱，只在靠主幕牆一段明顯。已處理：左段向右逐漸轉青黑，淺色橫帶也逐漸減弱；靠主幕牆一段不變（w23a 量色接近）；照片右段的亮藍直帶沒有再加；沒有再請人複核 | 1 | 建模者稱已處理 |
| 夜景 | 玻璃 | [2026](https://commons.wikimedia.org/wiki/File:Hong_Kong,_Part_1_-_HongKong8673.jpg) | 簷底被燈由下照亮，有漸變；主幕牆暖黃並見到樓層，西側藍玻璃和石平台後面都亮燈 | 簷底漸變和灰柱已做到；但主幕牆整片仍是接近同值的平板米黃，只有幾條淡橙橫線，看不到最亮的天花光帶和較暗的樓面；左上角有一塊硬邊暗影。藍玻璃後面雖亮，仍偏藍。右端大堂偏灰暗，接着的連接樓全黑，照片兩處都亮着燈 | 一般 | 主幕牆拉開明暗：中段天花光帶接近白黃，下面樓層轉深橙褐，幕牆頂部漸暗；去掉硬邊暗影；右端大堂加暖光和簷下點燈；連接樓的百葉後面加樓層燈。已處理：主幕牆每層各有自己的光：中段一條近白的天花光帶，下面橙褐，頂部和兩端漸暗，最低一層熄燈；硬邊暗影已去，拱底兩端補光；大堂和簷下加暖色點燈。連接樓的燈屬 convention-plaza，沒有改；沒有再請人複核 | 1 | 建模者稱已處理 |
| 西面博覽道正門 | 入口與地面層 | [2019-01-30](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_%E7%81%A3%E4%BB%94%E5%8C%97_HKCEC_%E9%A6%99%E6%B8%AF%E6%9C%83%E5%B1%95_Convention_Road_Expo_Drive_January_2019_SSG_09.jpg) | 厚身深色圓邊雨棚，下有暖色筒燈；不鏽鋼門框反光，門內暖暗有人氣 | 雨棚已貼近門頂，底面深啡並有暖色筒燈，門框較亮；門框偏白，像油漆多於不鏽鋼，日間門內是灰藍色 | 輕微 | 門框改為較深的拉絲不鏽鋼，有明暗反射；門內加少許暖光 | 1 | 建模者稱已處理 |
| 西面大堂 | 室內 | [2025-09-15](https://commons.wikimedia.org/wiki/File:HKCEC_WCN_Wan_Chai_North_lobby_interior_window_wall_view_sky_September_2025_N13P.jpg) | 深啡拋光雲石地有淺色格線和強反光；混凝土灰成對高柱；門邊有詢問處、隔離帶和指示牌 | 主要的已改好：地面有柱、玻璃格和燈飾的倒影，燈飾半透明有暖色亮線，INFORMATION 已轉直排灰黑字，長櫃枱已加。剩下：地面偏灰偏淺，石紋很淡，不像照片的深紅啡雲石；長櫃枱是一個純黑方盒；右邊近處的圓柱和木色天花比照片淺很多 | 輕微 | 地面底色加深並偏紅啡，加清楚的白色石紋和深淺相間的石板；櫃枱加枱面、面板分縫和後面的設備；右邊圓柱改混凝土灰。已處理：地面改深紅啡雲石，有淺色石紋、深淺相間的石板、門內約 2.1 米闊的深色地墊、一條拋光灰花崗石帶和一小片金屬凸點；櫃枱加枱面、分縫、灰色端板和後面的板；圓柱改混凝土灰並縮細、移位；自動梯移到照片的位置。天花仍比照片淺；沒有再請人複核 | 1 | 建模者稱已處理 |
| 石牆的分縫和色差 | 石材磚瓦 | [2026-02-24](https://commons.wikimedia.org/wiki/File:20260224_Forever_Blooming_Bauhinia.jpg) | 灰色長條石板，橫縫清楚而連續，色差很小，隔幾行有一道深色窄帶 | 棋盤色差已消除，有深色橫帶；但橫帶太闊而且偏啡，石縫中距離幾乎看不到，牆面像光滑淺色板，顏色偏暖。照片的橫帶很窄，石縫格線清楚 | 輕微 | 橫帶收窄到一行石板以內，改為中性深灰；橫縫加深少許；石色減少黃調 | 1→3 | 複核者確認已修正 |
| 三米看石牆 | 走近看 | [2026-02-24](https://commons.wikimedia.org/wiki/File:20260224_Forever_Blooming_Bauhinia.jpg) | 石縫筆直而幼，石面有細點 | 石縫已筆直、變幼，127° 一面有細點；但 307° 背光一面完全平滑，像塑膠板 | 輕微 | 背光面保留同樣的石點和輕微粗糙變化 | 1 | 建模者稱已處理 |
| 金紫荊的花崗石座 | 石材磚瓦 | [2026-02-24](https://commons.wikimedia.org/wiki/File:20260224_Forever_Blooming_Bauhinia.jpg) | 上下和側面同是深紅花崗石，有黑色細點，拋光面映出倒影 | 花崗石有黑點，頂面不再灰白；但頂面仍比側面淺而粉紅，側面近黑紅，頂面只有一塊白色高光，沒有花座和燈柱的倒影 | 輕微 | 側面調淺、頂面調深，令上下同色；頂面加淡倒影 | 1 | 建模者稱已處理 |
| 米白金屬屋面 | 石材磚瓦 | [2016-08-21](https://commons.wikimedia.org/wiki/File:HKEC_HongKong_Aug2016.jpg) | 有密集的直立接縫，修補和污漬令深淺不一；天窗是深色長孔 | 天窗已改深色，有污漬；但污漬是一塊塊雲石狀斑紋，由空中和海上看都像舊石面。照片是乾淨的米白金屬，只有幼接縫和幾條弧形分段線。細紋理仍是 2.2 對 5.5 | 一般 | 減弱斑塊並順坡拉長；改用密而直的金屬接縫提供細紋理；中央貝殼的弧形分段線要清楚 | 1→3 | 複核者確認已修正 |
| 東北平台上的食肆招牌 | 街上看 | [2026-02-24](https://commons.wikimedia.org/wiki/File:20260224_Forever_Blooming_Bauhinia.jpg) | 綠底白字「江南川 LOTUS & SPICE」，左邊有圖案；下面牆上幾塊藍、綠指示牌都有字和圖 | 店名中英文正確，位置對；但招牌左半空白，沒有照片那個白色圖案；下面五塊指示牌仍是純色板 | 輕微 | 左半補上符合輪廓的淺色圖案；小牌加模糊的版面線條，不要編字；保留原因：圖章是店鋪商標，按規則不放；小牌照片讀不清，不畫假字 | 1 | 保留 |
| 香港回歸祖國紀念碑 | 周邊 | [2017-11-22](https://commons.wikimedia.org/wiki/File:Hong_Kong_%282017%29_-_503.jpg) | 會展西北海旁有一條高身深色石柱，頂部青綠色，直刻金字；w23a 和 water 都見到 | 沒有；金紫荊和旗桿卻已經做了 | 一般 | 由地面部分或本模型其中一方補上，位置按地圖；柱身深色石，頂青綠，金字照 sq17 | 1→2 | 複核者確認已修正 |
| 西面招牌石座 | 街上看 | [2020-10-22](https://commons.wikimedia.org/wiki/File:HK_WCN_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_Expo_Drive_Central_evening_October_2020_SS2_HKCEC.jpg) | 長方形白牆，英文字筆畫較幼 | 字句正確，英文仍比照片粗；背面不再是黑板 | 輕微 | 英文再減一級字重 | 1→3 | 複核者確認已修正 |
| 博覽道通道上的藍色路牌 | 街上看 | [2026-12-08](https://commons.wikimedia.org/wiki/File:%28HKG-Hong_Kong%29_Hong_Kong_Convention_and_Exhibition_Centre_2026-12-08.jpg) | 藍底有白字 | 純藍色空牌 | 輕微 | 字在現有照片讀不清，找近照再寫；之前加上淡白色的版面線；保留原因：現有照片讀不清字，按統籌決定留空，不畫假的字線 | 1 | 保留 |
| 東面屋簷下的柱 | 金屬 | [2021-03-23](https://commons.wikimedia.org/wiki/File:HK_WCN_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_%E6%9C%83%E8%AD%B0%E9%81%93_Convention_Avenue_Expo_Drive_HKCEC_March_2021_SS2.jpg) | 一條粗的灰白圓柱，其餘是簷下陰影裏的深色幼柱，柱頂都收在屋簷底 | 穿出屋簷的柱沒有了，其餘已變成陰影裏的深色幼柱；灰白柱只露出石牆後面一小截，照片的粗柱在石級右邊，露出一大截。兩者角度不完全相同 | 輕微 | 按官方模型核對粗柱的位置和直徑，應在石牆級位的右邊；保留原因：官方模型的東面柱在 z −49 和 −32，現時位置跟它；照片角度只是估算，不為一張照片移開量度過的柱 | 2 | 保留 |
| 東南角石牆頂部 | 石材磚瓦 | [2021-03-23](https://commons.wikimedia.org/wiki/File:HK_WCN_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_%E6%9C%83%E8%AD%B0%E9%81%93_Convention_Avenue_Expo_Drive_HKCEC_March_2021_SS2.jpg) | 石牆一直砌到頂，向右越過橫百葉上方一段才成級落下，離屋簷很近 | 石牆在百葉起點就停，頂上是一截淺藍灰色的板，與屋簷之間露出大片黑位 | 一般 | 頂部改為同一石材，向右延伸到百葉上方並做成級；高度按官方東面正視圖核對 | 2→3 | 複核者確認已修正 |
| 東南角石牆腳的車輛出入口 | 街上看 | [2021-03-23](https://commons.wikimedia.org/wiki/File:HK_WCN_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_%E6%9C%83%E8%AD%B0%E9%81%93_Convention_Avenue_Expo_Drive_HKCEC_March_2021_SS2.jpg) | 石牆腳有深色開口，入面有燈，旁邊豎着不准駛入標誌 | 石牆腳已有開口、入深、頂燈和深色內牆，位置與 m21 轉角右邊的開口相合；右邊側壁與石面之間有一條藍黑色直縫，像露出背面；沒有不准駛入標誌 | 輕微 | 把右邊側壁封到石面，用石材收口；照片的標誌在轉角左邊，可補 | 2 | 建模者稱已處理 |
| 博覽道通道上的藍色路牌 | 街上看 | [2026-12-08](https://commons.wikimedia.org/wiki/File:%28HKG-Hong_Kong%29_Hong_Kong_Convention_and_Exhibition_Centre_2026-12-08.jpg) | 藍底有白色圖示和字 | 仍是純藍色空牌（上一輪已提） | 輕微 | 字讀不清就不要編，先加淡白色版面線；保留原因：照片讀不清，按統籌決定留空，不畫假的字線 | 2 | 保留 |
| 大堂內牆上的藍色板 | 室內 | [2025-09-15](https://commons.wikimedia.org/wiki/File:HKCEC_WCN_Wan_Chai_North_lobby_interior_window_wall_view_sky_September_2025_N13P.jpg) | 右邊高處是一個深色框的凸出房間，有藍色玻璃窗和直框 | 照片機位右邊仍只見一塊藍色板的窄邊，夾在米黃色板邊和淺色圓柱之間；向右轉再看也一樣。看不到深色框、直框或凸出的房間。沒有從正面再看這塊板 | 一般 | 按 in25 右邊高處的位置做一個凸出的深色框房間，藍玻璃要有直框和深度，並移到不被圓柱和板邊遮住的地方；做不到就把藍色板拿走。已處理：機位按三組孖柱和圓筒燈重新求解，房間的位置由同一張照片的視線定出：灣位南端，深色框、直框、兩道橫檔和深度都有，不再被柱和板邊遮住；舊的藍色板已拿走；沒有再請人複核 | 3 | 建模者稱已處理 |
| 金紫荊雕塑的金色和基座顏色 | 標誌構件 | [2026-02-24](https://commons.wikimedia.org/wiki/File:20260224_Forever_Blooming_Bauhinia.jpg) | 濃橙金色，瓣內側反光偏橙；圓柱基座是帶灰的紅啡花崗石 | 金色偏淡偏黃銅；基座偏深紅，較平 | 輕微 | 金色略增飽和、偏橙；基座減紅，加強花崗石斑點和反光 | 4 | 未處理 |
| 西南端大堂幕牆和連接樓玻璃（日間） | 玻璃 | [2026-12-08](https://commons.wikimedia.org/wiki/File:%28HKG-Hong_Kong%29_Hong_Kong_Convention_and_Exhibition_Centre_2026-12-08.jpg) | 大堂玻璃是深青黑色；連接樓是深綠玻璃襯白百葉，對比強 | 大堂玻璃灰而通透；連接樓玻璃是淺灰綠，白百葉不突出 | 輕微 | 兩處玻璃加深、偏青綠，令白色百葉跳出來；連接樓由 convention-plaza 一方改 | 4 | 未處理 |
| 東面地面層的車道口 | 街上看 | [2016-06-18](https://commons.wikimedia.org/wiki/File:HKCEC_New_Wing_in_Jun_2016.jpg) | 樓底車道口是深暗的（2016 年舊照，部分被上蓋遮住） | 連接樓底和北段車道口各有一處直接透到背景天色 | 輕微 | 車道口裏面補上內牆、天花和柱，令深處轉暗 | 4 | 未處理 |
| 127° 方向的車房口 | 走近看 | [2016-06-18](https://commons.wikimedia.org/wiki/File:HKCEC_New_Wing_in_Jun_2016.jpg) | 照片太遠，看不到車房口裏面有甚麼 | 裏面牆上多了一塊沒有字的純藍色板 | 輕微 | 沒有照片證明就拿走。已處理：已拿走；沒有再請人複核 | 4 | 建模者稱已處理 |
| 東面簷下平台的機房和碟形天線 | 體量與比例 | [2016-06-18](https://commons.wikimedia.org/wiki/File:HKCEC_New_Wing_in_Jun_2016.jpg) | 白色箱形機房在大型碟形天線下面，明顯突出（2016 年舊照） | 只見小碟和一塊帶深色百葉的灰牆 | 輕微 | 先查較新照片；仍在的話補白色機房並放大天線 | 4 | 未處理 |

### 招牌和文字

| 模型上的文字 | 結論 | 依據 |
|---|---|---|
| 香港會議展覽中心 | 照片讀得到 | [2020-10-22](https://commons.wikimedia.org/wiki/File:HK_WCN_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_Expo_Drive_Central_evening_October_2020_SS2_HKCEC.jpg) |
| Hong | 照片讀得到 | [2020-10-22](https://commons.wikimedia.org/wiki/File:HK_WCN_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_Expo_Drive_Central_evening_October_2020_SS2_HKCEC.jpg) |
| Kong | 照片讀得到 | [2020-10-22](https://commons.wikimedia.org/wiki/File:HK_WCN_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_Expo_Drive_Central_evening_October_2020_SS2_HKCEC.jpg) |
| Convention | 照片讀得到 | [2020-10-22](https://commons.wikimedia.org/wiki/File:HK_WCN_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_Expo_Drive_Central_evening_October_2020_SS2_HKCEC.jpg) |
| and | 照片讀得到 | [2020-10-22](https://commons.wikimedia.org/wiki/File:HK_WCN_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_Expo_Drive_Central_evening_October_2020_SS2_HKCEC.jpg) |
| Exhibition | 照片讀得到 | [2020-10-22](https://commons.wikimedia.org/wiki/File:HK_WCN_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_Expo_Drive_Central_evening_October_2020_SS2_HKCEC.jpg) |
| Centre | 照片讀得到 | [2020-10-22](https://commons.wikimedia.org/wiki/File:HK_WCN_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_Expo_Drive_Central_evening_October_2020_SS2_HKCEC.jpg) |
| Project | 照片讀得到 | [2020-10-22](https://commons.wikimedia.org/wiki/File:HK_WCN_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_Expo_Drive_Central_evening_October_2020_SS2_HKCEC.jpg) |
| Trade | 照片讀得到 | [2020-10-22](https://commons.wikimedia.org/wiki/File:HK_WCN_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_Expo_Drive_Central_evening_October_2020_SS2_HKCEC.jpg) |
| Development | 照片讀得到 | [2020-10-22](https://commons.wikimedia.org/wiki/File:HK_WCN_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_Expo_Drive_Central_evening_October_2020_SS2_HKCEC.jpg) |
| Council | 照片讀得到 | [2020-10-22](https://commons.wikimedia.org/wiki/File:HK_WCN_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_Expo_Drive_Central_evening_October_2020_SS2_HKCEC.jpg) |
| 香港會議展覽中心Hong | 照片讀得到 | [2020-10-22](https://commons.wikimedia.org/wiki/File:HK_WCN_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_Expo_Drive_Central_evening_October_2020_SS2_HKCEC.jpg) |
| CentreA | 照片讀得到 | [2020-10-22](https://commons.wikimedia.org/wiki/File:HK_WCN_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_Expo_Drive_Central_evening_October_2020_SS2_HKCEC.jpg) |
| INFORMATION | 照片讀得到 | [2025-09-15](https://commons.wikimedia.org/wiki/File:HKCEC_WCN_Wan_Chai_North_lobby_interior_window_wall_view_sky_September_2025_N13P.jpg) |
| 江南川 | 照片讀得到 | [2026-02-24](https://commons.wikimedia.org/wiki/File:20260224_Forever_Blooming_Bauhinia.jpg) |
| LOTUS & SPICE | 照片讀得到 | [2026-02-24](https://commons.wikimedia.org/wiki/File:20260224_Forever_Blooming_Bauhinia.jpg) |
| 香港回歸祖國紀念碑 | 照片讀得到 | [2017-11-22](https://commons.wikimedia.org/wiki/File:Hong_Kong_%282017%29_-_503.jpg) |

### 量色

| 材料 | 照片 | 照片顏色 | 模型顏色 | 差別 | 說明 |
|---|---|---|---|---|---|
| blue-glass | [2023-01-14](https://commons.wikimedia.org/wiki/File:Hong_Kong_Convention_and_Exhibition_Centre_14-01-2023%281%29.jpg) | #30718a | #25586f | 接近 | — |
| parapet | [2023-01-14](https://commons.wikimedia.org/wiki/File:Hong_Kong_Convention_and_Exhibition_Centre_14-01-2023%281%29.jpg) | #c8d3d0 | #c5c5c1 | 接近 | — |
| soffit | [2023-01-14](https://commons.wikimedia.org/wiki/File:Hong_Kong_Convention_and_Exhibition_Centre_14-01-2023%281%29.jpg) | #1f2c2e | #1f2930 | 接近 | — |
| roof-cream | [2026-12-08](https://commons.wikimedia.org/wiki/File:%28HKG-Hong_Kong%29_Hong_Kong_Convention_and_Exhibition_Centre_2026-12-08.jpg) | #e8e3df | #d2d0cb | 接近 | — |
| roof-grey | [2026-12-08](https://commons.wikimedia.org/wiki/File:%28HKG-Hong_Kong%29_Hong_Kong_Convention_and_Exhibition_Centre_2026-12-08.jpg) | #b5b2b7 | #a0a2a9 | 接近 | — |
| stone | [2016-06-18](https://commons.wikimedia.org/wiki/File:HKCEC_New_Wing_in_Jun_2016.jpg) | #92918f | #9f9e9a | 接近 | — |

## 空間抽查

同一條線分別射向官方三維模型和這個模型（2027-01-01）。範圍是官方三維模型的讀數加減 0.5 米，遠景和近看都要在內。

| 判據 | 起點 x,y,z | 方向 x,y,z | 最短米 | 最長米 |
|---|---|---|---|---|
| 前拱中線的拱頂，由 110 米高向下（官方 43.07，模型 43.15） | 0,110,70 | 0,-1,0 | 42.57 | 43.57 |
| 東面開放層上空到簷底沒有東西擋住（官方 17.05，模型 17.14） | -84,27,10 | 0,1,0 | 16.55 | 17.55 |
| 東面開放層的玻璃真的退在後面（官方 59.69，模型 59.69） | -130,31,-10 | 1,0,0 | 59.19 | 60.19 |
| 東面弧篷的篷底（官方 11.04，模型 10.76） | -100,2,-30 | 0,1,0 | 10.54 | 11.54 |
| 東南轉角石牆（官方 53.26，模型 53.42） | -140,15,-70 | 1,0,0 | 52.76 | 53.76 |
| 大堂下面車路的淨空，由 1 米高向上（官方 6.74，模型 6.80） | 0,1,0 | 0,1,0 | 6.24 | 7.24 |

## 現況

- 複核（2027-01-01）：第一輪嚴重 5、一般 13、輕微 2；第二輪 3/5；第三輪 4/5，嚴重的只餘連接樓（#1）。第三輪之後改過的全部沒有再請人複核，只由建模者對照照片：大堂地面倒影、燈、夜間逐層發光、各項輕微修補，以及整座重做的金紫荊雕塑（五片花瓣、花萼、蓮座、花蕊，對照 2026-02-24 等九張照片）。夜間大堂沒有同一角度的近照可對。保留的輕微項目和原因在差異清單。之後與第三輪版本（6ff01b2）盲比，改前較像 10、改後較像 4、平手 4，輸在四處，已還原或由源頭改正：海港玻璃的雲影還原；東面弧篷底色還原；大堂圓筒燈以前畫在玻璃之上，改為先畫燈後畫玻璃，日間只隱約可見；夜間簷下的灰白色塊是雲影改動令隨機次序移位，隨還原消失。修正後（da8b1dc）由另一位評判再盲比：改後較像 9、改前較像 1、平手 8，合格；輸的一處是 we19，西面弧形簷篷底的黑條略重，差別很小，沒有改。
- 與 convention-plaza 的接口（第二次盲比之後）：連接段東端上面，[-55.8,-79] 至 [-73.9,-79.9] 原先有牆一直接到屋底。官方三維模型在這一段只到連接段的欄牆頂，m21 也見到上面是空的，所以刪去；後面的襯牆也移近，不再露出。兩座放在一起由 215°、120°、兩邊街上和 m21、m21b、e16 的角度看過，接得上；`site` 兩座都沒有縫。這一段是建模者自己看的。
- 接口的獨立確認（2027-01-01，在複核輪次以外）：一位沒有參與的評判（Claude Opus 5.6，獨立複核子代理）把兩座放在一起看，版本是這座的 b4580db 和 convention-plaza 的 145995f，結論是差異 1「已修正」，餘下最重是一般，沒有嚴重的。當時不算一輪複核；同日的第四輪再確認了這一項。
- 評判在這一邊指出的三項一般差異已改：西南角大堂腳的縫和切口、東南轉角以北的平牆、轉角石牆的石帶、灰帶、開口和標誌。改後只由建模者對照照片，沒有再請人看。
- 第四輪複核（2027-01-01，全新的複核者，兩座放在一起看，版本是 1f86a067）：差異 1 和 4 確認已修正，沒有嚴重的差異留下；12 項標準有 2 項不合格（夜景的玻璃、大堂室內），另提出五項新的輕微差異（26 至 30）。
- 第四輪之後改了第 9、10、12、25、29 項：夜間主幕牆逐層不同、大堂的深框藍窗房間、地面雲石、櫃枱和圓柱、西北藍玻璃向右轉深、拿走車房口的藍色板。這些**沒有再請人複核**，只由建模者對照 p12、n26、in25、w23a、water、o20、aer19。仍然不像的：夜間照片的窗是一格格不同的，模型較整齊；大堂天花和欄板在 in25 角度比照片淺；連接樓夜間不亮，由 convention-plaza 一方改。
- 這一批（42f87752）與 1f86a067 盲比：改後較像 2（n26、p12）、改前較像 2（o20、in25）、平手 2、water 前後矛盾，未分高下，不算較好。兩處輸的已改：in25 前景的灰色花崗石太闊又像地毯，按照片重畫地墊、石帶和雲石的界線；o20 隔着玻璃的淺色圓柱放錯位置，按照片移正。那次盲比的 in25 用的是舊機位，現在 `match.json` 已換成重新求解的機位，新舊兩版一樣用。改正後（59955427）由另一位評判再比：改後較像 4（n26、p12、o20、in25）、改前較像 1（water，評判說分別很小：下方玻璃盒的豎線偏密）、平手 2；題目少，統計上仍算未分高下，照實寫。
- 沒有改的輕微項目：26（金色和基座顏色）、27（日間大堂玻璃偏淺）、28（東面車道口透光）、30（東面平台機房和碟形天線，只有 2016 年照片）。
- 已知偏差：這座在地圖上比官方位置偏北約 1 米。兩座登記座標的南北距離，按官方坐標網是 251.2 米，按地圖換算是 252.5 米（一度緯度在地圖上略長）。convention-plaza 已按現在的位置把連接段延長接上，所以不要移動這座；要改就兩座一起改。
- 自評像不像，5 分滿分：正面 4、西北近 4、西北遠 4、西面 4、東北 4、東面 4、廣場 4、雕塑近看 4、西面入口 4、夜景 3。這是建模者自己的分數，不能當作驗收。
- 用時：草模約 30 分鐘，第二階段不超過 85 分鐘（15:47 至 17:12 的提交時間，包括排隊和等候）；token 沒有讀數，未記。
- 遠景 25,582 個三角形、30 個繪製、48 KB。原本 50 KB；只有近景才用的材質和單體檢視的機位已搬到 close/，遠景模型逐個頂點比對，沒有改變。餘下的是屋面曲面的數據和牆身平面，遠近共用，搬不走。main 的預算記錄是 107,402 / 30 / 32，上限 36 KB；這個分支記為 25,555 / 25 / 45，提高腳本一項要由維護者決定。近看 490,466 個三角形。
- 空間檢查報告「地面有洞」兩處，仍然不過：那是拱邊的真開口，由上面望下去本來是長廊，而地面屬灣仔北街區。沒有為了過檢查鋪假地面；街區合併後要再跑一次。
- 「地盤硬邊」的提示也是同一原因：這座不帶地面，邊就是牆腳、雕塑台和旗桿台。
- 故意留空：東北平台下的幾塊小牌和博覽道的藍色路牌，照片讀不清，不寫假字；食肆招牌只寫店名，圖章不放。
- 量色的「白帶」框原先壓住欄頂壓頂線，量到的是兩種東西，已移到板面中間才算；移後接近。
- 未核實：室內平面（只按照片排樓板和柱）、車路的柱位和卷閘數目、雕塑和旗桿的位置（正射影像，約 1 米）、背面近看。沒有在真機上測過。
