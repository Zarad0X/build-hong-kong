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
| 海報 | 兩處：缺口右牆 8.5 × 11.4 米、劇院角柱 9.1 × 12.2 米 | [2022-12-19](https://commons.wikimedia.org/wiki/File:HK_香港島北_Island_North_Wan_Chai_告士打道_Gloucester_Road_HKAPA_December_2022_Px3_01.jpg)、[2019-03-03](https://commons.wikimedia.org/wiki/File:HK_灣仔_Wan_Chai_告羅士打道_Gloucester_Road_香港演藝學院_HKAPA_March_2019_IX2_03.jpg)、[2019-03-03](https://commons.wikimedia.org/wiki/File:HK_灣仔_Wan_Chai_告羅士打道_Gloucester_Road_香港演藝學院_HKAPA_March_2019_IX2_02.jpg) | 照片 | 兩款不同的原創圖案，字位只畫短線，不抄原圖。依據說明：量度；內容隨節目更換。教學樓東南角柱 2019-03 有過一幅，官方模型的貼圖（圖中海報是 2023-10）那面牆是空的，以較新的為準，不做 | 符合 |
| 周邊：街道、樹、鄰樓 | 街道、行人路、街樹和天橋屬街區；這裏只有高 3.6 米的花園平台、4 道梯級、平台下的窗帶（高 1.25 米）和行政樓入口（闊 4.7 米）、旋轉梯和高 2.9 米的矮牆 | [官方三維模型 11-SW-9D](https://3d.map.gov.hk/)；[2022-11-15](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_North_分域碼頭街_Fenwick_Pier_Street_HKAPA_square_stairs_November_2022_Px3.jpg) | 量度 | 不鋪地面 | 符合 |

## 空間抽查

| 判據 | 起點 x,y,z | 方向 x,y,z | 最短米 | 最長米 |
|---|---|---|---|---|
| 車道貫通，兩座樓沒有連成一塊 | 49,2.5,41 | -1,0,-1 | 70 | 200 |
| 車道天花高 4.9 米 | 25,1,7 | 0,1,0 | 3.7 | 4.1 |
| 窗牆玻璃凹入牆面約半米 | 5.5,19,50 | 0,0,-1 | 5.3 | 5.8 |
| 新翼底層架空 | 86,1,-44 | 0,1,0 | 7.9 | 8.5 |

## 現況

- 複核兩輪，相似度 3.5/5 升至 4/5，嚴重兩項已解除；第二輪餘下各項改完後由建模者自己對照片核對，沒有再交複核。第二階段做了：條磚和批盪紋理、窗後房間、入口和門廳、車道、中庭、校名牌、外置喉管、方格頂框、花園梯級細節、屋頂機組、夜景。
- 更正：草模筆記寫「清水混凝土」是錯的。2022-11-15 大樓梯和 2019-03-03 車道的原圖放大後，看到的是直貼窄條磚。
- 草模時的改動：大樓梯按照片改為 13＋7 級並移近 1.4 米，閘高改 2.0 米；圓形劇場鼓身由實牆改為玻璃幕牆加簷帶。
- 和官方三維模型比：最大的 16 道外牆相差 0 至 0.4 米，只有新翼西面一道差 0.7 米，街面差 0.6 米以內。相機由官方模型牆角反算，誤差 1.2 至 7.5 像素。
- 地面未鋪：26% 的牆腳旁邊沒有地面，街道和行人路由灣仔街區補，`inspect` 這一項要等合併後再看。
- 仍欠：由港灣道看不清斜樓梯（機位一帶被喉管擋住）；架空層後牆設備只做主要的；西翼兩條斜帶的細小機件沒有做；外牆按日照定色，比 2019-03 陰天照片亮。觀眾席屋頂兩道尖牆照官方模型 29.5 和 30.5 米剖面定位。
- 夜景沒有照片，燈的明暗屬推斷。花園平台大石板、長椅和花盆照官方屋頂圖，沒有日期。
- 沒有做的檢查：真機、手機。
