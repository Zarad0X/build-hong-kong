# hkapa · 工作筆記

流程見 [AGENTS.md](../../AGENTS.md)。未核實的寫「未核實」，不要填造數字。

## 範圍

香港演藝學院灣仔校園，告士打道 1 號，重現 2018 年新翼落成後的樣子，照片以 2019 至 2023 年為主。包括教學樓、劇院和行政樓、中庭與車道、新翼、賽馬會圓形劇場、花園平台、梯級和入口。不包括街道、行人路、街樹和天橋。

座標：X 沿告士打道向東，Z 向南，y = 0 為街面 4.0 mPD，原點 114.1695134, 22.2802054。

## 證據

| 資料 | 連結 | 它能確立甚麼 | 可靠程度、年代 |
|---|---|---|---|
| 官方三維模型 | [官方三維模型 11-SW-9D](https://3d.map.gov.hk/) | 各塊輪廓、高度、開洞位置、天台顏色 | 高；貼圖大多沒有日期，南面一處海報是 2023-10；有樹影和遮擋 |
| 告士打道東南望 | [2015-12-17](https://commons.wikimedia.org/wiki/File:The_Hong_Kong_Academy_for_Performing_Arts.jpg)、[2019-03-03](https://commons.wikimedia.org/wiki/File:HK_灣仔_Wan_Chai_告羅士打道_Gloucester_Road_香港演藝學院_HKAPA_March_2019_IX2_02.jpg) | 南面、東南角柱、中庭端牆 | 高 |
| 告士打道西南望 | [2022-12-19](https://commons.wikimedia.org/wiki/File:HK_香港島北_Island_North_Wan_Chai_告士打道_Gloucester_Road_HKAPA_December_2022_Px3_01.jpg) | 缺口入口、鋼框、海報位置 | 高；下半被樹擋 |
| 告士打道東望 | [2019-03-03](https://commons.wikimedia.org/wiki/File:HK_灣仔_Wan_Chai_告羅士打道_Gloucester_Road_香港演藝學院_HKAPA_March_2019_IX2_03.jpg)、[2019-03-03](https://commons.wikimedia.org/wiki/File:HK_灣仔_Wan_Chai_告羅士打道_Gloucester_Road_香港演藝學院_HKAPA_March_2019_IX2_05.jpg) | 東南角、直列小窗、車道天花 | 高 |
| 港灣道 | [2022-11-15](https://commons.wikimedia.org/wiki/File:HK_WCN_灣仔北_Wan_Chai_North_港灣道_Harbour_Road_HKAPA_November_2022_Px3.jpg) | 新翼東北面 | 高 |
| 海濱長廊 | [2021-04-01](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_Waterfront_Promenade_evening_April_2021_SS2_06.jpg) | 新翼北面上半 | 中；黃昏、遠距離 |
| 分域碼頭街 | [2022-11-15](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_分域碼頭街_Fenwick_Pier_Street_HKAPA_square_stairs_November_2022_Px3.jpg)、[2022-11-15](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_分域碼頭街_Fenwick_Pier_Street_HKAPA_November_2022_Px3_01.jpg)、[2022-11-15](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_分域碼頭街_Fenwick_Pier_Street_HKAPA_November_2022_Px3_02.jpg)、[2022-11-15](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_分域碼頭街_Fenwick_Pier_Street_HKAPA_November_2022_Px3_03.jpg) | 大樓梯、閘、校名牌；牌匾記新翼 2018-11-22 落成 | 高 |
| 校園模型 | [2023-03-05](https://commons.wikimedia.org/wiki/File:HK_WC_灣仔_Wan_Chai_香港演藝學院_HKAPA_開放日_Open_Day_Library_Sunday_March_2023_Px3_02.jpg) | 被樹擋住的窗牆下半、圓形劇場 | 中；是模型，不是實物 |
| 建築師和年份 | [Wikipedia](https://en.wikipedia.org/wiki/Hong_Kong_Academy_for_Performing_Arts) | 關善明建築師事務所；教學樓 1985-09-18、劇院 1986-02-03 啟用 | 中；轉引報章 |

還缺甚麼：圓形劇場和花園的近照、天台近照、劇院北面的正面照片、主入口門廳裏面、晚間照片。

## 特徵表

★ 是只有這裏才有的。

| 特徵 | 必須做到 | 出處 | 依據 | 做法 | 結果 |
|---|---|---|---|---|---|
| ★ 斜撐窗牆（告士打道、花園兩面） | 每面 6 格，中距 5.67 米，玻璃闊 4.8、高 2.95、行距 3.85 米；南面 6 行，第 1、3、4、6 行有斜撐，左起「＼／＼／＼／」，撐厚約 0.9 米；玻璃近黑 #0e1115 | [2015-12-17](https://commons.wikimedia.org/wiki/File:The_Hong_Kong_Academy_for_Performing_Arts.jpg)；[官方三維模型 11-SW-9D](https://3d.map.gov.hk/) | 照片 | 程式：牆上開洞，斜撐與牆面平。依據說明：量得南牆頂 28.74，官方 28.7。南面最下兩行被樹擋住，行數按校園模型照片 [2023-03-05](https://commons.wikimedia.org/wiki/File:HK_WC_灣仔_Wan_Chai_香港演藝學院_HKAPA_開放日_Open_Day_Library_Sunday_March_2023_Px3_02.jpg)，屬推斷 | 符合 |
| ★ 白色天台鋼框 | 南面一道橫樑 x −19.8 至 43、高 31.95 至 33.2 米，8 支柱；西面一道，7 支柱；跨過缺口兩道斜向接樑；#d0d1d4 | [2022-12-19](https://commons.wikimedia.org/wiki/File:HK_香港島北_Island_North_Wan_Chai_告士打道_Gloucester_Road_HKAPA_December_2022_Px3_01.jpg)、[2015-12-17](https://commons.wikimedia.org/wiki/File:The_Hong_Kong_Academy_for_Performing_Arts.jpg)；[官方三維模型 11-SW-9D](https://3d.map.gov.hk/) | 量度 | 程式：矩形鋼條。依據說明：量度（官方）、照片（顏色） | 符合 |
| ★ 實心三角角柱 | 教學樓三角：西北頂 36.2、西南 35.6、東南 34.0 米，頂比女兒牆高 5 至 7 米；劇院東南角頂 26.0 米；全部無窗，只有零星通風孔 | [2015-12-17](https://commons.wikimedia.org/wiki/File:The_Hong_Kong_Academy_for_Performing_Arts.jpg)、[2019-03-03](https://commons.wikimedia.org/wiki/File:HK_灣仔_Wan_Chai_告羅士打道_Gloucester_Road_香港演藝學院_HKAPA_March_2019_IX2_03.jpg)；[官方三維模型 11-SW-9D](https://3d.map.gov.hk/) | 量度 | 程式：三角柱體，天台下凹放機組 | 符合 |
| ★ 中庭與車道 | 兩座樓之間闊 12.3 米的斜向車道，紅棕條板天花高 4.9 米；上面中庭：深藍斜玻璃頂 18.4 升至 27.0 米，平頂 18.4 至 19.0 米，東南端白帶 18.4 至 20.8 米，端牆玻璃後是藍色空間桁架 #4d6a80 | [2015-12-17](https://commons.wikimedia.org/wiki/File:The_Hong_Kong_Academy_for_Performing_Arts.jpg)、[2019-03-03](https://commons.wikimedia.org/wiki/File:HK_灣仔_Wan_Chai_告羅士打道_Gloucester_Road_香港演藝學院_HKAPA_March_2019_IX2_05.jpg)、[2019-09-21](https://commons.wikimedia.org/wiki/File:HK_灣仔_Wan_Chai_香港演藝學院_HKAPA_wc_Campus_開放日_Open_Day_September_2019_SSG_06.jpg)；[官方三維模型 11-SW-9D](https://3d.map.gov.hk/) | 量度 | 程式：斜面、鋼條。依據說明：照片；桁架格距 2.2 米是推斷 | 符合 |
| 車道兩側 | 劇院一邊由南至北：凹入的雙扇門、燈箱海報、票務大堂開口、六格燈箱；天花紅棕條板，三行圓燈 | [2019-03-03](https://commons.wikimedia.org/wiki/File:HK_灣仔_Wan_Chai_告羅士打道_Gloucester_Road_香港演藝學院_HKAPA_March_2019_IX2_05.jpg) | 照片 | 近景；相機位置是估算，各件位置誤差約 1 米。教學樓一邊的門窗分格屬推斷 | 近似：位置約 1 米 |
| ★ 中庭室內 | 紫色和綠色地面；車道一邊斜玻璃門廳闊約 10 米，兩旁白牆；左邊一短一長兩段紫色梯、上面掛射燈的平台；環廊三層，地面高約 5.4、9.3、13.15 米，廊後是深色門面，上層一排暖黃射燈；欄上有植物和兩道鋼扶手 | [2019-09-21](https://commons.wikimedia.org/wiki/File:HK_灣仔_Wan_Chai_香港演藝學院_HKAPA_wc_Campus_開放日_Open_Day_September_2019_SSG_06.jpg)、[2019-03-03](https://commons.wikimedia.org/wiki/File:HK_灣仔_Wan_Chai_告羅士打道_Gloucester_Road_香港演藝學院_HKAPA_March_2019_IX2_05.jpg) | 照片 | 近景，可走入。2019-09 照片的相機由門廳、梯和牆的線反算，誤差約 3 像素，梯、平台和環廊按它定位；比例由票務廊欄高 6.92 米定出。廊後門面只見明暗，分格屬推斷。指示牌只寫讀得出的字（Doors 入口、J,K,L,M,N、A,B,C、School of Chinese Opera 戲曲學院、No Admittance 不准內進），其餘是看不出內容的短線；照片以外的兩邊屬推斷 | 符合；照片外和廊後推斷 |
| ★ 新翼深色玻璃角與方格頂框 | 東北角兩面折開的玻璃（不是圓柱），高 11.5 至 46.9 米，樓板線相距約 5.5 米；頂上方格框板 46.9 至 55.1 米，向西降為 45.9 至 52.7 米，格子疏密不一；板 #85837f、玻璃 #303134 | [2022-11-15](https://commons.wikimedia.org/wiki/File:HK_WCN_灣仔北_Wan_Chai_North_港灣道_Harbour_Road_HKAPA_November_2022_Px3.jpg)、[2021-04-01](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_Waterfront_Promenade_evening_April_2021_SS2_06.jpg)；[官方三維模型 11-SW-9D](https://3d.map.gov.hk/) | 量度 | 程式：牆、鋼條。依據說明：框板逐條鋼條由 2021-04 照片拉平後讀出，共六面 | 符合 |
| ★ 新翼疏落小窗 | 闊 1.1、2.2 或 3.3 米，四至六層，每面逐個位置不同；北面 31 個、東北斜面 27 個；下面 9.2 米通高架空 | [2022-11-15](https://commons.wikimedia.org/wiki/File:HK_WCN_灣仔北_Wan_Chai_North_港灣道_Harbour_Road_HKAPA_November_2022_Px3.jpg)、[2021-04-01](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_Waterfront_Promenade_evening_April_2021_SS2_06.jpg)；[官方三維模型 11-SW-9D](https://3d.map.gov.hk/) | 量度 | 程式：逐面窗表。依據說明：逐窗量度，照片核對相差不多於 0.3 米 | 符合 |
| ★ 賽馬會圓形劇場 | 圓鼓半徑約 31 米，淺綠玻璃幕牆由平台 3.6 米到簷下，混凝土簷帶高約 1.1 米，簷高 7.7 至 10.7 米，屋頂尖端懸空，後面 16 米是淺色板牆，兩端各一道凹入的淺褐色門；三角弧頂由尖端 6.1 升至 13.2 米，米色壓型板；天窗梯形，格距 1.5 米 | [官方三維模型 11-SW-9D](https://3d.map.gov.hk/)；[2023-03-05](https://commons.wikimedia.org/wiki/File:HK_WC_灣仔_Wan_Chai_香港演藝學院_HKAPA_開放日_Open_Day_Library_Sunday_March_2023_Px3_02.jpg) | 量度 | 程式：弧面分片。依據說明：沒有近距離照片，窗框、座椅和門扇分格屬推斷；草模時的落地斜柱沒有出處，已除去 | 符合 |
| ★ 大樓梯與通花閘 | 西北大樓梯闊 8.85 米，13 級、平台、7 級，每級高 0.155 米，由 0.45 升至 3.6 米；梯頂四扇米色通花閘，高 2.0 米，斜條在每扇拼成菱形 | [2022-11-15](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_分域碼頭街_Fenwick_Pier_Street_HKAPA_square_stairs_November_2022_Px3.jpg)；[官方三維模型 11-SW-9D](https://3d.map.gov.hk/) | 照片 | 程式：梯級深色級邊、兩道鋼扶手、玻璃磚窗、告示牌、踏步燈。依據說明：由照片反算；官方模型的梯腳比照片遠 1.4 米，以照片為準 | 符合 |
| ★ 劇院東南角直列小窗 | 七個 0.8 × 1.35 米窗，窗台 4.8 至 18.95 米，旁有突出混凝土簷片 | [2019-03-03](https://commons.wikimedia.org/wiki/File:HK_灣仔_Wan_Chai_告羅士打道_Gloucester_Road_香港演藝學院_HKAPA_March_2019_IX2_03.jpg)；[官方三維模型 11-SW-9D](https://3d.map.gov.hk/) | 量度 | 程式：開洞、簷片 | 符合 |
| 位置與朝向 | 主牆方位 91.8°，即模型轉 1.8°；其餘牆全部平行或成 45°；校園東西約 203 米、南北約 115 米 | [官方三維模型 11-SW-9D](https://3d.map.gov.hk/)；[OSM](https://www.openstreetmap.org/way/117088641) | 量度 | landmark.json heading 1.8 | 符合 |
| 總高、層數、層高 | 街面 4.0 mPD 為 y = 0；教學樓女兒牆 28.7、劇院舞台塔 39.0、觀眾席 28.7、新翼 44.4／50／52.7／55.1 米；教學樓窗行距 3.85 米。層數：新翼獲批時為九層 | [官方三維模型 11-SW-9D](https://3d.map.gov.hk/)；[Wikipedia](https://en.wikipedia.org/wiki/Hong_Kong_Academy_for_Performing_Arts) | 量度 | 各塊體高度表。依據說明：教學樓和劇院層數未核實 | 符合 |
| 每面的開間和闊度 | 南面長 62.9 米、西面 73.9 米；東南斜面 32 米；新翼北面 16.5 ＋ 3.3 ＋ 14.2 米 | [官方三維模型 11-SW-9D](https://3d.map.gov.hk/) | 量度 | blocks.js 輪廓表 | 符合 |
| ★ 1985 年部分的牆面：直貼窄條磚 | 不是清水混凝土：放大照片可見直貼無釉條磚，約 45 × 240 毫米，每一直列錯縫不同，灰縫有成片脫落的深色直紋；各層有橫縫、板塊有直縫，實牆頂一截較淺；日照 #cdc4b5、陰天 #cecabf | [2022-11-15](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_分域碼頭街_Fenwick_Pier_Street_HKAPA_square_stairs_November_2022_Px3.jpg)、[2019-03-03](https://commons.wikimedia.org/wiki/File:HK_灣仔_Wan_Chai_告羅士打道_Gloucester_Road_香港演藝學院_HKAPA_March_2019_IX2_05.jpg)、[2019-03-03](https://commons.wikimedia.org/wiki/File:HK_灣仔_Wan_Chai_告羅士打道_Gloucester_Road_香港演藝學院_HKAPA_March_2019_IX2_03.jpg)、[2015-12-17](https://commons.wikimedia.org/wiki/File:The_Hong_Kong_Academy_for_Performing_Arts.jpg) | 照片 | skin.js 按米計的程式紋理，45° 牆一樣準；共用的條磚不能每列隨機錯縫，所以在自己資料夾做。磚闊按梯旁 190 毫米玻璃磚比例讀出，磚長有正負 20 毫米誤差 | 符合 |
| 新翼牆面 | 平滑批盪，較淺較灰 #b5b3ad，黑色填縫約 18 毫米，橫縫跟樓層 | [2022-11-15](https://commons.wikimedia.org/wiki/File:HK_WCN_灣仔北_Wan_Chai_North_港灣道_Harbour_Road_HKAPA_November_2022_Px3.jpg)、[2022-11-15](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_分域碼頭街_Fenwick_Pier_Street_HKAPA_November_2022_Px3_01.jpg) | 照片 | skin.js；橫縫高度由已解相機的照片拉平後讀出 | 符合 |
| 玻璃與金屬 | 窗牆近黑；新翼窗 #303134；中庭玻璃深藍；金屬框近黑 | [2015-12-17](https://commons.wikimedia.org/wiki/File:The_Hong_Kong_Academy_for_Performing_Arts.jpg)、[2021-04-01](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_Waterfront_Promenade_evening_April_2021_SS2_06.jpg) | 照片 | 共用玻璃反光；近景加共用房間、窗簾和燈 | 符合 |
| 入口與地面層 | 西南缺口內的主入口：矮台 0.5 米，玻璃門闊 8.4、高 2.6 米，門上白色橫簷掛綠色橫額，右邊花槽；右牆有「演藝」、英文和中文校名 | [2022-12-19](https://commons.wikimedia.org/wiki/File:HK_香港島北_Island_North_Wan_Chai_告士打道_Gloucester_Road_HKAPA_December_2022_Px3_01.jpg) | 照片 | 程式；門扇可走入。門廳裏面沒有照片，屬推斷；橫額用原創圖 | 近似：門廳推斷 |
| ★ 校名牌與校徽 | 新翼北牆銀灰牌 3.6 × 1.2 米，底高 2.67 米，三塊板；連筆行書「演藝」、英文和中文校名、右端赭紅三角校徽，校徽約與字同高；下面麻點花崗石牌 1.3 × 0.64 米；牌面銀灰拉絲金屬，有淡水痕 | [2022-11-15](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_分域碼頭街_Fenwick_Pier_Street_HKAPA_November_2022_Px3_01.jpg)、[2022-11-15](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_分域碼頭街_Fenwick_Pier_Street_HKAPA_November_2022_Px3_02.jpg)；[2022-12-19](https://commons.wikimedia.org/wiki/File:HK_香港島北_Island_North_Wan_Chai_告士打道_Gloucester_Road_HKAPA_December_2022_Px3_01.jpg) | 照片 | close/mark.js：把正面照片拉平，描出筆畫和校徽四件多邊形，做成薄浮雕；主入口右牆和車輛入口小牌共用。石牌有人名，只刻看不出內容的行列。主入口校名下兩行小字看不清，留空 | 符合 |
| 新翼腳下 | 弧形矮牆高 2 至 3.7 米，牆頂順滑，一道暗帶；角位兩組銀色包層喉管，每約 1 米一道接環；沿劇院東牆一道斜樓梯由地面升到 7.75 米，外面有實心欄板；架空層後牆有門、百葉、紅色豎管和大喉管 | [2022-11-15](https://commons.wikimedia.org/wiki/File:HK_WCN_灣仔北_Wan_Chai_North_港灣道_Harbour_Road_HKAPA_November_2022_Px3.jpg)；[官方三維模型 11-SW-9D](https://3d.map.gov.hk/) | 照片 | 近景。喉管、斜樓梯和部分機房門照片可見；梯的尺寸、吊箱和被樹擋住的門照官方模型量，貼圖沒有日期 | 近似：機房細節 |
| 車輛入口（分域碼頭街） | 入口上有三角形混凝土箱和橋，橋底灰色喉管；裏面有窗、百葉和門；口旁花槽和白底小校名牌，牌闊約 2 米 | [2022-11-15](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_分域碼頭街_Fenwick_Pier_Street_HKAPA_November_2022_Px3_01.jpg)；[官方三維模型 11-SW-9D](https://3d.map.gov.hk/) | 照片 | 近景。小牌的位置由照片推算，誤差約 0.5 米；紫綠壁畫、鐵閘和限高桿只有官方貼圖見到，沒有日期。收費機和車閘屬街區，沒有做 | 近似：牌位約 0.5 米 |
| 東面門洞 | z 14 至 18 米凹入車口高 2.5 米；z −12 至 −15 米深色門；三扇窗有突出 0.65 米的混凝土框 | [官方三維模型 11-SW-9D](https://3d.map.gov.hk/) | 量度 | 開洞，凹入 0.9 至 2.5 米，有捲閘和門扇（款式屬推斷）。沒有照片，官方貼圖沒有日期 | 近似：只有官方模型 |
| 屋頂 | 劇院各頂高 12.2 至 38.2 米，灰白防水層，東面大平台深灰棕；教學樓和中庭米色壓型板；機組放在角柱凹位 | [官方三維模型 11-SW-9D](https://3d.map.gov.hk/) | 量度 | 近景按官方屋頂圖擺放成排風扇機組、水箱和主喉，白屋面加裂紋和褐漬；機組高度屬推斷，細小機件沒有做。依據說明：官方貼圖沒有日期 | 近似：機組高度 |
| 海報 | 三處：缺口右牆 8.5 × 11.4 米、教學樓東南角柱 8.2 × 11.4 米（金黃、橙、近黑）、劇院角柱 9.1 × 12.2 米 | [2022-12-19](https://commons.wikimedia.org/wiki/File:HK_香港島北_Island_North_Wan_Chai_告士打道_Gloucester_Road_HKAPA_December_2022_Px3_01.jpg)、[2019-03-03](https://commons.wikimedia.org/wiki/File:HK_灣仔_Wan_Chai_告羅士打道_Gloucester_Road_香港演藝學院_HKAPA_March_2019_IX2_03.jpg)、[2019-03-03](https://commons.wikimedia.org/wiki/File:HK_灣仔_Wan_Chai_告羅士打道_Gloucester_Road_香港演藝學院_HKAPA_March_2019_IX2_02.jpg) | 照片 | 三款不同的原創圖案，字位只畫短線，不抄原圖。依據說明：量度；內容隨節目更換。東南角柱一幅照 2019-03 兩張照片；2015-12 照片和官方模型的貼圖（圖中海報是 2023-10）那面牆是空的 | 符合 |
| 周邊：街道、樹、鄰樓 | 街道、行人路、街樹和天橋屬街區；這裏只有高 3.6 米的花園平台、4 道梯級、平台下的窗帶（高 1.25 米）和行政樓入口（闊 4.7 米）、旋轉梯和高 2.9 米的矮牆 | [官方三維模型 11-SW-9D](https://3d.map.gov.hk/)；[2022-11-15](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_分域碼頭街_Fenwick_Pier_Street_HKAPA_square_stairs_November_2022_Px3.jpg) | 量度 | 不鋪地面 | 符合 |

## 差異清單

由沒有參與建模的複核者，把模型和這裡有日期的實景照片並排比對後填寫（`npm run match`，標準見 studio/QUALITY.md）。

實景狀態 2023-03

建模者 製作代理（Claude Opus 5.6）

草模對照 2027-01-01，7 張照片：大樓梯按照片改為 13＋7 級並移近 1.4 米，閘高改 2.0 米；圓形劇場鼓身由實牆改為玻璃幕牆加簷帶；平台加窗帶和行政樓入口；補東南角柱第三處海報；玻璃反光調低，新翼批盪調暖。

交付版本 0bedae0717e6ff23c96d：#2 #3 #7 #12 #13 #15 #16 #17 #18；盲比 93000460 對上一版：新 7、舊 3、平 1，未分勝負；其後放回東南角柱海報（第 9 項改為保留）、還原梯旁矮牆面，再比未有結果

### 複核輪次

| 輪次 | 複核者 | 模型版本 | 行人視角 |
|---|---|---|---|
| 1 | 獨立複核子代理（Claude Opus 5.6） | db4c6282f167cae36424 | 街上 8、近牆 8 |
| 2 | 獨立複核子代理（Claude Opus 5.6），第 2 輪 | df0740452a012788067b | 街上 8、近牆 8 |

### 逐項結論

| 標準 | 結論 | 依據 |
|---|---|---|
| 地圖遠看 | 合格 | [2019-03-03](https://commons.wikimedia.org/wiki/File:HK_灣仔_Wan_Chai_告羅士打道_Gloucester_Road_香港演藝學院_HKAPA_March_2019_IX2_02.jpg) 三角形體、高低、主色和南面桁架窗一眼認得；屋頂設備和石板已大致補上，只剩疏密和顏色小處 |
| 街上看 | 不合格 | 南、北、東三面都認得，東面樓梯已補；但東南尖角高牆的大海報與接近年份的官方圖不符。西面花園一側沒有有日期的街上照片 |
| 走近看 | 合格 | [2022-11-15](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_分域碼頭街_Fenwick_Pier_Street_HKAPA_November_2022_Px3_02.jpg) 校名牌近看字形和校徽都對；石碑有石紋和刻字行列，只是太淡 |
| 體量與比例 | 不合格 | 教學大樓南面和北面欠的窗都已補齊，體量相符；但玻璃廳屋頂尖端下有一條官方圖沒有的斜柱 |
| 金屬 | 合格 | [2022-11-15](https://commons.wikimedia.org/wiki/File:HK_WCN_灣仔北_Wan_Chai_North_港灣道_Harbour_Road_HKAPA_November_2022_Px3.jpg) 幕牆框的粗幼和顏色已接近；喉管有接環，只欠銀亮反光 |
| 玻璃 | 合格 | [2019-03-03](https://commons.wikimedia.org/wiki/File:HK_灣仔_Wan_Chai_告羅士打道_Gloucester_Road_香港演藝學院_HKAPA_March_2019_IX2_02.jpg) 桁架窗大多近黑，連接處是深藍灰；玻璃廳已是青綠色，簷口順滑 |
| 石材磚瓦 | 合格 | [2022-11-15](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_分域碼頭街_Fenwick_Pier_Street_HKAPA_square_stairs_November_2022_Px3.jpg) 坑紋、水痕和梯級污漬都有了，雙橫線已除；附樓和矮牆量色接近，外牆仍偏亮 |
| 標誌構件 | 合格 | [2022-11-15](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_分域碼頭街_Fenwick_Pier_Street_HKAPA_November_2022_Px3_02.jpg) 三角校徽四件的形狀和位置正確，「演藝」是同一手連筆行草，藝字末筆的大圈也在 |
| 入口與地面層 | 不合格 | 北面車輛入口已有橋、喉管、窗、門和小校名牌；但玻璃廳兩個門口是純黑平面，平台上一眼看到 |
| 室內 | 不合格 | 中庭佈局和氣氛已認得是同一處，不再嚴重；廊後純黑、沒有暖黃射燈光、指示牌空白，仍然削弱真實感 |
| 綠植 | 合格 | [2022-11-15](https://commons.wikimedia.org/wiki/File:HK_WCN_灣仔北_Wan_Chai_North_港灣道_Harbour_Road_HKAPA_November_2022_Px3.jpg) 教學大樓矮頂女兒牆邊的零星小草位置一致；中庭欄邊的垂植也與 10.jpg 相近。街樹和地面花園不計（沿用第 1 輪） |
| 周邊 | 不適用 | 街道、行人路、周圍地面、街樹、牆外天橋和鄰樓由其他人製作，按委託不計（沿用第 1 輪） |

### 差異

| 部位 | 項目 | 照片 | 實景 | 模型 | 嚴重度 | 處理 | 輪次 | 狀態 |
|---|---|---|---|---|---|---|---|---|
| 校名牌的三角標誌和「演藝」書法字 | 標誌構件 | [2022-11-15](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_分域碼頭街_Fenwick_Pier_Street_HKAPA_November_2022_Px3_02.jpg) | 牌右側有赭紅色三角組成的校徽，約佔字高全部；「演藝」是連筆行草，藝字末筆捲成大圈（07.jpg 同） | 牌右側空白，沒有校徽；「演藝」用了普通楷體字形。南面入口旁的校名同樣沒有校徽 | 嚴重 | 照 12.jpg 描出校徽（四件多邊形）和兩個行草字的輪廓，做成薄浮雕或透明貼圖；南面入口那一組共用同一件 | 1→2 | 複核者確認已修正 |
| 中庭 | 室內 | [2019-09-21](https://commons.wikimedia.org/wiki/File:HK_灣仔_Wan_Chai_香港演藝學院_HKAPA_wc_Campus_開放日_Open_Day_September_2019_SSG_06.jpg) | 廊底和廊後很暗，一排暖黃射燈；廊後是深色玻璃和門；左邊有兩段折返的紫色梯級樓梯，欄板厚重；玻璃門廊內看得到門、海報和室內 | 佈局已對：折返紫色樓梯、平台射燈、斜玻璃門廊、暗廊都認得出，直幡已刪，不再是嚴重。餘下：兩層廊後是純黑一片，看不到門面和門框；廊底射燈是小白點，沒有照片裏一排暖黃光；指示牌全是空白；海報重複同一圖案；門廊玻璃後仍看不到室內 | 一般 | 廊後換成很暗但看得出門框、門和海報的貼圖；上層廊底射燈改暖黃並在後牆加光暈；指示牌照 10.jpg 寫上看得清的字；海報換不同構圖；門廊內加後牆和燈 | 1 | 建模者稱已處理 |
| 校名牌下的石碑 | 走近看 | [2022-11-15](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_分域碼頭街_Fenwick_Pier_Street_HKAPA_November_2022_Px3_02.jpg) | 麻點花崗石，左英文右直排中文刻字（13.jpg 近照） | 已有麻點石紋，左橫排、右直排的刻字行列看得出；但字很淡很幼，石面對比也弱，12.jpg 的字是清楚的黑色 | 輕微 | 刻字改近黑並加粗，麻點加強黑白對比 | 1 | 建模者稱已處理 |
| 混凝土面、分縫和水痕 | 石材磚瓦 | [2022-11-15](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_分域碼頭街_Fenwick_Pier_Street_HKAPA_square_stairs_November_2022_Px3.jpg) | 梯旁矮牆有明顯的直條粗坑紋；每級踢面有黑色滴水痕和污漬。07.jpg、12.jpg 的分縫是細而淺的灰線 | 雙橫線已除，分縫較淡，近看有直坑紋，踢面有滴水痕。餘下：08.jpg 角度下矮牆坑紋仍很淺；黑色水痕成了平均散佈的短黑點，不是由牆頂垂下；量色外牆仍較照片亮（亮度 72 對 59，兩邊受光未必相同） | 輕微 | 坑紋再加深；短黑點改成由牆頂垂下、成組的長水痕；核實受光面後把外牆略為調暗；保留原因：分縫和水痕照 08.jpg 的黑點做；曾加深直坑紋的色差，盲比指似木板，已還原；外牆按日照定色，09.jpg 是陰天，不再調暗 | 1 | 保留 |
| 教學大樓朝南牆身的窗 | 體量與比例 | [2023-03-05](https://commons.wikimedia.org/wiki/File:HK_WC_灣仔_Wan_Chai_香港演藝學院_HKAPA_開放日_Open_Day_Library_Sunday_March_2023_Px3_02.jpg) | 大樓南面高塊由上至下有四排窗（展示模型）；faces/front.jpg 官方圖在 x 68 至 80 米、高約 40、34、28 米也各有一排，共七扇，旁邊 x 81 至 83 米另有直列小窗 | 只有高 45 米一排三扇，下面整幅是空白牆 | 一般 | 照 faces/front.jpg 的尺寸補三排窗和旁邊的小窗，用現有窗件；順便核對北面 x 43 至 47 米、高 19 和 15 米欠的窗（faces/back.jpg） | 1→2 | 複核者確認已修正 |
| 東北角的斜樓梯和架空層 | 街上看 | [2022-11-15](https://commons.wikimedia.org/wiki/File:HK_WCN_灣仔北_Wan_Chai_North_港灣道_Harbour_Road_HKAPA_November_2022_Px3.jpg) | 銀色喉管下面有一道斜上的室外樓梯；架空層裏有喉管、機房門和設備，有明有暗。官方東面圖見樓梯由地面升到約 9 米 | 斜樓梯、欄板和梯台已由地面做到約 9 米（自選機位由東面看到），架空層已變暗並有紅色喉管和門。餘下：05.jpg 角度看不到這道樓梯；架空層後牆大部分仍是平塗灰褐色 | 輕微 | 對一對 05.jpg 裏喉管下面梯台和樓梯的位置；後牆再加機房門、設備和燈光明暗；保留原因：樓梯照官方東面圖的位置，05.jpg 角度被喉管和吊箱擋住；後牆被樹遮住，沒有照片可以再加設備 | 1 | 保留 |
| 外露大喉管和轉角玻璃幕牆的框 | 金屬 | [2022-11-15](https://commons.wikimedia.org/wiki/File:HK_WCN_灣仔北_Wan_Chai_North_港灣道_Harbour_Road_HKAPA_November_2022_Px3.jpg) | 喉管是反光的銀色金屬包層，有接環；轉角幕牆的框幼，深灰藍，與玻璃接近 | 幕牆框已變幼，改成深藍，接近照片。喉管有接環，但仍是啞光灰色，沒有 05.jpg 的銀亮反光 | 輕微 | 喉管提高金屬感、減低粗糙度，令它有明顯的亮邊和暗邊 | 1 | 建模者稱已處理 |
| 分域碼頭街一邊的車輛入口 | 入口與地面層 | [2022-11-15](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_分域碼頭街_Fenwick_Pier_Street_HKAPA_November_2022_Px3_01.jpg) | 入口上方有橫跨的混凝土橋，橋底掛着成排灰色喉管；裏面有窗、百葉和門；口旁有白底校名牌和花槽 | 兩個空的深色方洞，沒有喉管、門、窗，也沒有口旁的校名牌 | 一般 | 補橋底喉管、門窗和百葉，加口旁的小校名牌，和大牌共用校徽與字 | 1→2 | 複核者確認已修正 |
| 三幅外牆海報 | 街上看 | [2019-03-03](https://commons.wikimedia.org/wiki/File:HK_灣仔_Wan_Chai_告羅士打道_Gloucester_Road_香港演藝學院_HKAPA_March_2019_IX2_02.jpg) | 各幅海報內容、構圖都不同；faces/front.jpg 官方圖裏東南高牆（x 45 至 53 米）沒有海報，2015 年 02.jpg 也沒有 | 三幅圖案已各不相同。但東南尖角高牆仍掛着很搶眼的橙色同心圓加琴鍵海報；官方南面圖（圖中海報寫 2023 年 10 月）這幅牆是空的，2015 年 02.jpg 也是空的，只有 2019 年 03.jpg、09.jpg 有。三幅都沒有文字區，像兒童插畫 | 一般 | 除去東南高牆那幅（如保留，須有 2023 年前後的照片）；其餘兩幅改成暗調劇照式構圖，加標題和小字區；保留原因：其餘兩幅已改成暗調構圖加字區。東南高牆那幅曾按複核意見除去，盲比時 2019-03-03 兩張照片都因欠了它而輸，所以放回，改用照片的金黃、橙和近黑配色與字區位置，圖案原創；2015-12 照片和官方模型（2023-10）這面牆是空的，即海報不是長年掛着 | 1 | 保留 |
| 西面弧頂玻璃廳 | 玻璃 | [2023-03-05](https://commons.wikimedia.org/wiki/File:HK_WC_灣仔_Wan_Chai_香港演藝學院_HKAPA_開放日_Open_Day_Library_Sunday_March_2023_Px3_02.jpg) | 弧形簷口順滑，玻璃通透（展示模型）；faces/left.jpg 官方圖的玻璃是淺青綠色，看到室內，中段是淺色牆 | 簷口已順滑，玻璃改成青綠，中段改成淺色牆板。餘下：玻璃仍不大看得到室內。兩個純黑門洞另列為新差異 | 輕微 | 玻璃再通透一點，室內加後牆、燈和家具輪廓；保留原因：玻璃調亮並加了燈光和後牆；沒有室內照片，不再加家具 | 1 | 保留 |
| 屋頂設備和面層 | 地圖遠看 | [2023-03-05](https://commons.wikimedia.org/wiki/File:HK_WC_灣仔_Wan_Chai_香港演藝學院_HKAPA_開放日_Open_Day_Library_Sunday_March_2023_Px3_02.jpg) | 展示模型沒有設備；faces/roof.jpg 官方圖（無日期）見西翼兩條斜帶和教學大樓頂滿是冷氣機組、喉管，白色屋面有銹黃裂痕，平台是深淺相間的大石板 | 教學大樓頂有成排風扇和喉管，白屋面有裂痕，平台改成深淺相間的大石板。餘下：西翼兩條斜帶的機組仍疏落；裂痕是灰色，沒有銹黃；平台石板偏褐，官方圖是深灰藍 | 輕微 | 兩條斜帶再加機組、喉管和雜物；裂痕和屋頂邊加銹黃；石板調冷調深；保留原因：裂紋加了銹黃，石板改冷灰；斜帶的細小機件太小又沒有日期，不做 | 1 | 保留 |
| 東面地面層的門洞 | 入口與地面層 | [2022-11-15](https://commons.wikimedia.org/wiki/File:HK_WCN_灣仔北_Wan_Chai_North_港灣道_Harbour_Road_HKAPA_November_2022_Px3.jpg) | 照片只遠遠拍到東牆；faces/right.jpg 官方圖（無日期）在 z 14 至 18 米有約 2.5 米高的凹入車口，z 負 12 至負 15 米有深色門 | 東牆車口和北端的門洞都已開，位置大致對。但三個洞都是純黑平面，看不到深度和門；車口中間多了一條牆柱，官方圖是一個連續的口 | 輕微 | 洞內做出側牆、天花和暗色門；核對中間的牆柱 | 1 | 建模者稱已處理 |
| 南面桁架窗和連接處玻璃 | 玻璃 | [2019-03-03](https://commons.wikimedia.org/wiki/File:HK_灣仔_Wan_Chai_告羅士打道_Gloucester_Road_香港演藝學院_HKAPA_March_2019_IX2_02.jpg) | 窗洞一律很深，近黑；兩翼之間的玻璃和框都是很深的藍灰 | 連接處的框已改深藍灰；桁架窗多數近黑，仍有約五六格偏藍偏亮 | 輕微 | 把餘下的藍色窗格再壓暗 | 1 | 建模者稱已處理 |
| 東北圍牆頂 | 街上看 | [2022-11-15](https://commons.wikimedia.org/wiki/File:HK_WCN_灣仔北_Wan_Chai_North_港灣道_Harbour_Road_HKAPA_November_2022_Px3.jpg) | 牆頂是順滑的斜線和弧線 | 牆頂一級一級跳高 | 輕微 | 牆頂改為連續斜面，不增加段數 | 1→2 | 複核者確認已修正 |
| 西面玻璃廳中段的兩個門口 | 入口與地面層 | [2023-03-05](https://commons.wikimedia.org/wiki/File:HK_WC_灣仔_Wan_Chai_香港演藝學院_HKAPA_開放日_Open_Day_Library_Sunday_March_2023_Px3_02.jpg) | 照片太遠看不到門；faces/left.jpg 官方圖中段是淺色牆，北邊有一扇淺褐色的門，沒有黑洞 | 淺色牆板上開了兩個純黑長方形，沒有門扇、門框和深度（行人視角 272°，離牆 8 米和 3 米都看到；上一輪沒有） | 一般 | 照官方圖改成淺褐色門或玻璃門，加門框；如要開口，做出門廊深度和室內 | 2 | 建模者稱已處理 |
| 西面玻璃廳屋頂尖端下的斜柱 | 體量與比例 | [2023-03-05](https://commons.wikimedia.org/wiki/File:HK_WC_灣仔_Wan_Chai_香港演藝學院_HKAPA_開放日_Open_Day_Library_Sunday_March_2023_Px3_02.jpg) | 展示模型看不到有柱；faces/front.jpg 和 faces/back.jpg 官方圖的屋頂尖端都是懸空伸出，下面沒有柱到地 | 尖端下有一條深灰色粗斜柱落到平台（行人視角 272°；上一輪已有，當時漏報） | 一般 | 除去落地斜柱，改成官方西面圖所見貼着尖端底部的短托架；如有照片證明有柱，寫明出處 | 2 | 建模者稱已處理 |
| 校名牌的牌面 | 走近看 | [2022-11-15](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_分域碼頭街_Fenwick_Pier_Street_HKAPA_November_2022_Px3_02.jpg) | 銀灰色拉絲金屬面，有淺淺的直條水漬；板縫很幼很淡 | 米白色平塗面；兩條板縫又深又粗，穿過英文字 | 輕微 | 牌面改銀灰拉絲金屬並加淡水漬，板縫收窄減淡 | 2 | 建模者稱已處理 |
| 中部屋頂的三角形矮牆 | 體量與比例 | [2023-03-05](https://commons.wikimedia.org/wiki/File:HK_WC_灣仔_Wan_Chai_香港演藝學院_HKAPA_開放日_Open_Day_Library_Sunday_March_2023_Px3_02.jpg) | faces/right.jpg 官方圖在 z 負 2 至負 6 米有一幅由約 28 米斜上到約 33 米的尖牆，faces/back.jpg 在 x 20 至 24 米也看到 | 這個位置是平頂，沒有尖牆 | 輕微 | 照官方東面圖補上這幅斜頂矮牆 | 2 | 建模者稱已處理 |

### 招牌和文字

| 模型上的文字 | 結論 | 依據 |
|---|---|---|
| The Hong Kong Academy | 照片讀得到 | [2022-11-15](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_分域碼頭街_Fenwick_Pier_Street_HKAPA_November_2022_Px3_02.jpg) |
| for | 照片讀得到 | [2022-11-15](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_分域碼頭街_Fenwick_Pier_Street_HKAPA_November_2022_Px3_02.jpg) |
| Performing Arts | 照片讀得到 | [2022-11-15](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_分域碼頭街_Fenwick_Pier_Street_HKAPA_November_2022_Px3_02.jpg) |
| 香港演藝學院 | 照片讀得到 | [2022-11-15](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_分域碼頭街_Fenwick_Pier_Street_HKAPA_November_2022_Px3_02.jpg) |

### 量色

| 材料 | 照片 | 照片顏色 | 模型顏色 | 差別 | 說明 |
|---|---|---|---|---|---|
| wall | [2019-03-03](https://commons.wikimedia.org/wiki/File:HK_灣仔_Wan_Chai_告羅士打道_Gloucester_Road_香港演藝學院_HKAPA_March_2019_IX2_02.jpg) | #8e8e8a | #b5b1a8 | 太亮：亮度 72，照片 59（先確認兩邊同是受光面或同是陰影） | — |
| annex | [2022-11-15](https://commons.wikimedia.org/wiki/File:HK_WCN_灣仔北_Wan_Chai_North_港灣道_Harbour_Road_HKAPA_November_2022_Px3.jpg) | #9d9f9e | #abaca9 | 接近 | — |
| lowwall | [2022-11-15](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_分域碼頭街_Fenwick_Pier_Street_HKAPA_square_stairs_November_2022_Px3.jpg) | #ada59e | #b7b3aa | 接近 | — |

## 空間抽查

| 判據 | 起點 x,y,z | 方向 x,y,z | 最短米 | 最長米 |
|---|---|---|---|---|
| 車道貫通，兩座樓沒有連成一塊 | -6,2.5,-17.5 | 66,0,51.2 | 70 | 200 |
| 車道天花高 4.9 米 | 25,1,7 | 0,1,0 | 3.7 | 4.1 |
| 窗牆玻璃凹入牆面約半米 | 5.5,19,50 | 0,0,-1 | 5.3 | 5.8 |
| 新翼底層架空 | 86,1,-44 | 0,1,0 | 7.9 | 8.5 |

## 現況

- 複核兩輪，相似度 3.5/5 升至 4/5，嚴重兩項已解除；第二輪餘下各項改完後由建模者自己對照片核對，沒有再交複核。第二階段做了：條磚和批盪紋理、窗後房間、入口和門廳、車道、中庭、校名牌、外置喉管、方格頂框、花園梯級細節、屋頂機組、夜景。
- 更正：空間抽查第一行原來的線在 x−z = 8，落在車道牆（x−z = 9.1）後面的中庭地面層，草模時中庭是空的才通過；中庭做好後先碰到它的深色後牆（室內牆，官方模型只有外殼，照片也沒有拍到，屬推斷）和玻璃門廳的白側牆（2019-09-21 照片有）。兩者都不在車道上；2019-03-03 照片和官方模型的車道都沒有阻隔。現改由車道北口斜穿整條車道，到東南口的劇院牆為止，量得 83.6 米；範圍沒有改。
- 更正：草模筆記寫「清水混凝土」是錯的。2022-11-15 大樓梯和 2019-03-03 車道的原圖放大後，看到的是直貼窄條磚。
- 盲比（複核第二輪的版本 93000460 對後來的版本）：新 7、舊 3、平 1，未分勝負。輸在東南角柱的海報（2019-03-03 兩張）和梯旁矮牆的深淺直條（2022-11-15）；海報已按照片配色放回，矮牆面已還原，改後再做一次盲比，寫這一行時未有結果。
- 草模時的改動：大樓梯按照片改為 13＋7 級並移近 1.4 米，閘高改 2.0 米；圓形劇場鼓身由實牆改為玻璃幕牆加簷帶。
- 和官方三維模型比：最大的 16 道外牆相差 0 至 0.4 米，只有新翼西面一道差 0.7 米，街面差 0.6 米以內。相機由官方模型牆角反算，誤差 1.2 至 7.5 像素。
- 地面：街道和行人路由灣仔街區供應，和街區合併後牆腳旁邊就有地面；這個地標自己不鋪地，單獨看時 26% 的牆腳旁邊是空的。
- 仍欠：由港灣道看不清斜樓梯（機位一帶被喉管擋住）；架空層後牆設備只做主要的；西翼兩條斜帶的細小機件沒有做；外牆按日照定色，比 2019-03 陰天照片亮。觀眾席屋頂兩道尖牆照官方模型 29.5 和 30.5 米剖面定位。
- 夜景沒有照片，燈的明暗屬推斷。花園平台大石板、長椅和花盆照官方屋頂圖，沒有日期。
- 沒有做的檢查：真機、手機。
