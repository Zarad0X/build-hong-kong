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
| ★ 東面開放層 | 27.6 米以上到屋簷全是深色的空間，有幾支幼圓柱，裏面是深色玻璃和機房 | [2016-06-18](https://commons.wikimedia.org/wiki/File:HKCEC_New_Wing_in_Jun_2016.jpg)、[2021-03-23](https://commons.wikimedia.org/wiki/File:HK_WCN_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_%E6%9C%83%E8%AD%B0%E9%81%93_Convention_Avenue_Expo_Drive_March_2021_SS2_01.jpg)；[官方三維模型](https://3d.map.gov.hk/)，`npm run ruler -- hkcec --datum 3.9 --faces` | 量度 | 真的退入 16 至 20 米 | 近似：機房只做成方盒 |
| ★ 西面百葉盒 | z 10 至 80，頂 33.8 米；白色橫百葉疊在玻璃外，近海一端只有細線；下面凸出一個藍玻璃箱，9 至 18.8 米 | [2019-11-23](https://commons.wikimedia.org/wiki/File:HKCEC_West_Side.jpg)、[2023-01-14](https://commons.wikimedia.org/wiki/File:Hong_Kong_Convention_and_Exhibition_Centre_14-01-2023%282%29.jpg)；[官方三維模型](https://3d.map.gov.hk/)，`npm run ruler -- hkcec --datum 3.9 --faces` | 量度 | 逐條百葉 | 符合：百葉長短參差，近海一端只有細線；每條的長度是照樣子排，不是逐條量 |
| ★ 西面尖角大堂和吊索簷 | 平面在 x 88、z −16 成一個尖角，玻璃由地面直上屋頂；簷篷由 43.5 米斜下到 26 米再升回 32.5 米，伸到 x 100.5，三支直柱 | [2020-10-22](https://commons.wikimedia.org/wiki/File:HK_WCN_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_Expo_Drive_Central_evening_October_2020_SS2_HKCEC.jpg)、[2019-01-30](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_%E7%81%A3%E4%BB%94%E5%8C%97_HKCEC_%E9%A6%99%E6%B8%AF%E6%9C%83%E5%B1%95_Convention_Road_Expo_Drive_January_2019_SSG_09.jpg)、[2023-01-14](https://commons.wikimedia.org/wiki/File:Hong_Kong_Convention_and_Exhibition_Centre_14-01-2023%282%29.jpg)；[官方三維模型](https://3d.map.gov.hk/)，`npm run ruler -- hkcec --datum 3.9 --faces` | 量度 | 透明深青灰玻璃後是一個通高的廳；高簷篷近看是闊葉片加厚白邊，遠看是實心板；入口雨棚底 2.85 米、厚 0.8 米，深色圓邊，燈用暖色，伸入門內 2.3 米 | 符合：官方模型沒有室內，廳的尺寸見下一行 |
| ★ 西面通高大廳 | 由地面直上屋底，深約 12 米；成對圓柱徑約 0.9 米、相距 1.7 米，順着玻璃排，在玻璃內約 3 米，中心 (80.7, −6.3)、(83.2, −28.9)、(79.6, −43.1)，每 1.875 米一塊連接板；四層樓面退在後面，約 8.4、16.6、24.1、31.6 米，米白弧形欄板加燈槽；玻璃後是橫向鋼桁架和拉索；屋底有白色空間桁架；懸掛的圓筒玻璃燈；啡紅拋光石地配淺色斜線；自動梯向南升 | [2020-10-22](https://commons.wikimedia.org/wiki/File:HK_WCN_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_Expo_Drive_Central_evening_October_2020_SS2_HKCEC.jpg)、[2025-09-15](https://commons.wikimedia.org/wiki/File:HKCEC_WCN_Wan_Chai_North_lobby_interior_window_wall_view_sky_September_2025_N13P.jpg)、[2022-06-23](https://commons.wikimedia.org/wiki/File:HKCEC_Wan_Chai_North_curtain_wall_view_Wan_Chai_June_2022_Px3_06.jpg) | 照片 | 兩張照片的視線交點定柱位、燈和雨棚；樓面高度由 2020 年照片反推 | 近似：官方模型沒有室內；搜尋過一次，沒有找到有尺寸的平面或剖面圖；柱位誤差約 1 米，樓面高度約 1 米，廳深是推算；後牆和層內間隔未核實。地面倒影隨視角計算，映出玻璃格、柱、樓面邊和燈，人和櫃枱不在倒影內；燈是透光玻璃筒，中間一條暖色亮線；深色長櫃枱的位置和長度只是按 2025-09-15 照片估計 |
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
| 背面 | 屋頂伸過連接段上面 10 至 25 米；外牆到與 convention-plaza 共用的折線為止 | [官方三維模型](https://3d.map.gov.hk/)，`npm run ruler -- hkcec --datum 3.9 --faces` | 量度 | 同一條折線 | 近似：與連接段未一起看過；背面沒有近照，板縫照東面 |
| 周邊 | 地面、路、樹、長廊由街區做；這裏只放雕塑台和旗桿台 | [2021-02-11](https://commons.wikimedia.org/wiki/File:Golden_Bauhinia_Square_20210211_image.jpg) | 照片 | 不畫地面 | 符合：沒有畫地面 |
| 東南角車輛出入口 | 石牆腳深色開口，入面有燈；石牆頂 31 米，向北越過百葉到 z −54 才落級 | [2021-03-23](https://commons.wikimedia.org/wiki/File:HK_WCN_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_%E6%9C%83%E8%AD%B0%E9%81%93_Convention_Avenue_Expo_Drive_HKCEC_March_2021_SS2.jpg)；[官方三維模型](https://3d.map.gov.hk/) | 照片 | 真的開口，深 7 米，高 3.3 米 | 近似：開口闊 4.8 米是估計，照片被貨車遮住；路牌屬街區 |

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

## 現況

- 複核（2027-01-01）：第一輪嚴重 5、一般 13、輕微 2；第二輪 3/5，餘下嚴重的是西面大堂（#3、#12）和由 convention-plaza 負責的連接樓（#1）。大堂已改為通高的廳，其餘一般項目同時改了，建模者已逐張對照照片，第三輪 4/5，嚴重的只餘連接樓（#1，由 convention-plaza 負責，未關）。第三輪其餘項目之後再改過，只由建模者對照照片，沒有再複核；夜間大堂的樓面、天花燈和柱已分開，但沒有同一角度的夜間近照可對。輕微的有保留項目（右邊簷孔、食肆圖章和小牌、兩條關於藍路牌的意見、東簷粗柱），原因在任務單。
- 自評像不像，5 分滿分：正面 4、西北近 4、西北遠 4、西面 4、東北 4、東面 4、廣場 4、雕塑近看 4、西面入口 4、夜景 3。這是建模者自己的分數，不能當作驗收。
- 用時：草模約 30 分鐘，第二階段不超過 85 分鐘（15:47 至 17:12 的提交時間，包括排隊和等候）；token 沒有讀數，未記。
- 遠景 25,565 個三角形、30 個繪製、50 KB，已貼住上限；再加遠景的東西要先減。草模時記錄的預算由 107,402 / 30 / 32 改成 25,555 / 25 / 45，之後沒有再改。近看 435,947 個三角形。
- 空間檢查報告「地面有洞」兩處，仍然不過：那是拱邊的真開口，由上面望下去本來是長廊，而地面屬灣仔北街區。沒有為了過檢查鋪假地面；街區合併後要再跑一次。
- 「地盤硬邊」的提示也是同一原因：這座不帶地面，邊就是牆腳、雕塑台和旗桿台。
- 故意留空：東北平台下的幾塊小牌和博覽道的藍色路牌，照片讀不清，不寫假字；食肆招牌只寫店名，圖章不放。
- 量色的「白帶」框原先壓住欄頂壓頂線，量到的是兩種東西，已移到板面中間才算；移後接近。
- 未核實：室內平面（只按照片排樓板和柱）、車路的柱位和卷閘數目、雕塑和旗桿的位置（正射影像，約 1 米）、背面近看。沒有在真機上測過。
