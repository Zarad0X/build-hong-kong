# mw-tower · 工作筆記

流程見 [AGENTS.md](../../AGENTS.md)。未核實的寫「未核實」，不要填造數字。

## 範圍

上環文咸東街 111 號 MW Tower（2015 年的照片上叫 BLINK，官方記錄現在仍用這個名）。重現 2020 至 2025 年的樣子；2015 年的白色門框和 BLINK 字已經拆去，那兩張照片只用來讀鋁板。只做這一座和它自己的台階、石墩；街道、行人路、鄰樓由街區 `jervois` 提供。

## 證據

| 資料 | 連結 | 它能確立甚麼 | 可靠程度、年代 |
|---|---|---|---|
| 右邊是本樓的斜面照 | [維基共享](https://commons.wikimedia.org/wiki/File:%E9%A6%99%E6%B8%AF_Hong_Kong_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E6%9D%B1%E8%A1%97_113_%E8%99%9F_113_Bonham_Strand,_2022.jpg) | 左邊六列鋁板的摺向、玻璃、石墩、門、警鐘、標字 | 2022-11，清楚 |
| 正面照 | [維基共享](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E8%A1%97_Bonham_Strand_shops_n_buildings_March_2020_SS2_07.jpg) | 入口全寬、下半鋁板、右端 | 2020-03，下面被車擋住 |
| 由西面看的兩張 | [03](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E8%A1%97_Bonham_Strand_shops_n_buildings_March_2020_SS2_03.jpg)、[25](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E8%A1%97_Bonham_Strand_shops_n_buildings_March_2020_SS2_25.jpg) | 塔樓玻璃的銅金色、鋁板側面 | 2020-03 |
| BLINK 時期正面 | [整幢](https://commons.wikimedia.org/wiki/File:HK_Sheung_Wan_%E4%B8%8A%E7%92%B0%E6%96%87%E5%92%B8%E6%9D%B1%E8%A1%97_111%E8%99%9F_Bonham_Strand_Blink_office_building_Jan-2015_LG2.jpg)、[近照](https://commons.wikimedia.org/wiki/File:HK_Sheung_Wan_%E4%B8%8A%E7%92%B0%E6%96%87%E5%92%B8%E6%9D%B1%E8%A1%97_111%E8%99%9F_Bonham_Strand_Blink_office_building_name_sign_Jan-2015_LG2.jpg) | 十列鋁板由底到約 20 行 | 2015-01；入口已改 |
| 物業網頁 | [尚簽物業](https://valueproperties.com.hk/en-US/buildings/m-w-tower) | 塔樓正面、鋁板最高幾行、標準層平面、2009 年落成 | 相片 2025-05 上載，拍攝日期不明 |
| 建築物記錄 | [Esri 中國（香港）轉載](https://www.arcgis.com/home/item.html?id=2163df5803044dc3a8f6b6054092fc71) | 平台 4 層、塔樓 23 層、天台海拔、平面 | 官方；只取尺寸 |
| 地圖輪廓 | [OpenStreetMap](https://www.openstreetmap.org/way/1215805535) | 位置 | 比官方記錄窄約 0.5 米 |

還缺甚麼：塔樓側面和背面沒有街上的照片；屋頂只有衛星圖；夜間沒有照片；建築師找不到。

## 特徵表

`npm run plan -- mw-tower` 檢查。

| 特徵 | 必須做到 | 出處 | 依據 | 做法 | 結果 |
|---|---|---|---|---|---|
| ★ 摺疊鋁板的分格 | 皮層闊 10 列、由底到頂 23 個半格，等邊三角形，直邊每格約 0.95 米；直線是連續的豎縫，另兩組線斜 30 度；底和頂各切掉半個三角形，共 240 塊 | [2015-01](https://commons.wikimedia.org/wiki/File:HK_Sheung_Wan_%E4%B8%8A%E7%92%B0%E6%96%87%E5%92%B8%E6%9D%B1%E8%A1%97_111%E8%99%9F_Bonham_Strand_Blink_office_building_name_sign_Jan-2015_LG2.jpg)、[2020-03](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E8%A1%97_Bonham_Strand_shops_n_buildings_March_2020_SS2_07.jpg)、[2022-11](https://commons.wikimedia.org/wiki/File:%E9%A6%99%E6%B8%AF_Hong_Kong_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E6%9D%B1%E8%A1%97_113_%E8%99%9F_113_Bonham_Strand,_2022.jpg)、[2025-05](https://valueproperties.com.hk/en-US/buildings/m-w-tower) | 照片 | 每塊獨立的多邊形，由格位計算 | 符合 |
| ★ 每塊板的摺向和深度 | 每塊有一個角縮入約 0.14 米，另外兩角在同一平面：縮上角的最亮，縮下角的最暗，縮尖角的居中；逐塊按照片，不是隨機 | [2015-01](https://commons.wikimedia.org/wiki/File:HK_Sheung_Wan_%E4%B8%8A%E7%92%B0%E6%96%87%E5%92%B8%E6%9D%B1%E8%A1%97_111%E8%99%9F_Bonham_Strand_Blink_office_building_name_sign_Jan-2015_LG2.jpg)、[2020-03](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E8%A1%97_Bonham_Strand_shops_n_buildings_March_2020_SS2_07.jpg)、[2022-11](https://commons.wikimedia.org/wiki/File:%E9%A6%99%E6%B8%AF_Hong_Kong_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E6%9D%B1%E8%A1%97_113_%E8%99%9F_113_Bonham_Strand,_2022.jpg)、[2025-05](https://valueproperties.com.hk/en-US/buildings/m-w-tower) | 照片 | 四張照片用格線拉正，逐塊讀出，寫成 24 行 10 字的表；板邊有側面，縫後是黑色 | 近似：逐塊由照片讀出，少數受反光影響的靠肉眼判斷，可能有個別錯向；最高幾行只有斜看的照片 |
| ★ 三角玻璃和穿孔板 | 下面一條 19 塊玻璃（6、7、6），上面一條 17 塊（7、6、4）；鋁框約 5 厘米，室內暖黃燈；兩對穿孔板：下條右端、上條左端；另有十三處側邊穿孔 | [2015-01](https://commons.wikimedia.org/wiki/File:HK_Sheung_Wan_%E4%B8%8A%E7%92%B0%E6%96%87%E5%92%B8%E6%9D%B1%E8%A1%97_111%E8%99%9F_Bonham_Strand_Blink_office_building_name_sign_Jan-2015_LG2.jpg)、[2020-03](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E8%A1%97_Bonham_Strand_shops_n_buildings_March_2020_SS2_07.jpg)、[2022-11](https://commons.wikimedia.org/wiki/File:%E9%A6%99%E6%B8%AF_Hong_Kong_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E6%9D%B1%E8%A1%97_113_%E8%99%9F_113_Bonham_Strand,_2022.jpg) | 照片 | 透明玻璃，後面是有天花燈管的真房間 | 近似：玻璃和面板的位置、數目符合；室內是畫出來的燈光，不是實物 |
| ★ 店名「MW」和 Tower | 門楣上方的玻璃後，約 1.5 米闊、1.1 米高：粗襯線的 M 和 W 上下錯開相疊，右上角草書 Tower，銅色；門楣左端小字 111 Bonham Strand | [2020-03](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E8%A1%97_Bonham_Strand_shops_n_buildings_March_2020_SS2_07.jpg)、[2022-11](https://commons.wikimedia.org/wiki/File:%E9%A6%99%E6%B8%AF_Hong_Kong_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E6%9D%B1%E8%A1%97_113_%E8%99%9F_113_Bonham_Strand,_2022.jpg) | 照片 | canvas 字形，五層疊出厚度 | 近似：字的位置、大小和相疊符合；字款用系統字體，M 的襯線和 Tower 的草書不是原字 |
| 位置與朝向 | 臨街 7.7 米、深 15.7 米，正面朝 193 度；左鄰 113 號、右鄰利文商業大廈，兩邊貼牆 | https://www.openstreetmap.org/way/1215805535 | 量度 | 地圖輪廓；官方記錄的平台闊 8.25 米，見現況 | 近似：闊度按地圖輪廓，比官方記錄窄約 0.5 米，橫向尺寸統一乘 0.935 |
| 總高、層數、層高 | 平台 4 層，天台高出街面 14.3 米；塔樓 23 層，主天台 83.5 米，層高 3.0 米 | https://www.arcgis.com/home/item.html?id=2163df5803044dc3a8f6b6054092fc71 | 量度 | 按記錄減街面 3.2 米 | 符合 |
| 鋁板皮層和塔樓外框的高度 | 鋁板由 5.4 米到 16.3 米，比平台天台高約 2 米；塔樓正面的外框到約 90.9 米 | [2015-01](https://commons.wikimedia.org/wiki/File:HK_Sheung_Wan_%E4%B8%8A%E7%92%B0%E6%96%87%E5%92%B8%E6%9D%B1%E8%A1%97_111%E8%99%9F_Bonham_Strand_Blink_office_building_name_sign_Jan-2015_LG2.jpg)、[2020-03](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E8%A1%97_Bonham_Strand_shops_n_buildings_March_2020_SS2_07.jpg)、[2025-05](https://valueproperties.com.hk/en-US/buildings/m-w-tower)；用格線解出相機後量得，兩張照片得出的眼高是 1.6 和 2.0 米 | 量度 | 高度分開寫成常數 | 符合 |
| 塔樓退後和平面 | 塔樓正面比平台退後 1.65 米，深約 9.5 米，後面兩角切去；前半是辦公室，後半是升降機和樓梯 | https://www.arcgis.com/home/item.html?id=2163df5803044dc3a8f6b6054092fc71 ；標準層平面 https://valueproperties.com.hk/en-US/buildings/m-w-tower | 量度 | 平面多邊形 | 近似：退後和深度符合；後角切去的大小由衛星圖和標準層平面估計 |
| 塔樓正面：開間、玻璃與金屬 | 三格玻璃，左邊一格窄（1.8 米，可開的窗），右邊兩格各 2.6 米；每層 1.9 米玻璃、約 1 米淺灰窗間板；玻璃遠看是淺灰，映到對面樓時是銅金色；兩側深灰藍金屬直柱各闊約 0.63 米，凸出約 0.25 米，頂部同色橫樑 | [2025-05](https://valueproperties.com.hk/en-US/buildings/m-w-tower)、[2020-03](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E8%A1%97_Bonham_Strand_shops_n_buildings_March_2020_SS2_03.jpg) | 照片 | 整幅同一種鏡面玻璃（自寫的反射：越過對面樓映天空，否則映古銅色樓面），直柱每層一縫 | 近似：開間、分層和直柱符合；反射的是抽象的樓面和天空，不是對面樓的實樣 |
| 入口與地面層 | 兩旁是淺灰石墩（左 0.72 米、右 1.12 米闊，頂 5.4 米有壓頂），凸出於鋁板；深色金屬門框退入約 0.8 米；左邊窄門、中間四扇對開玻璃門、右邊不銹鋼門；門頂 3.2 米，上面一排橫窗到 4.6 米；一級約 0.15 米高的灰石台階；簷底四盞射燈；左石墩側面三個紅色警鐘和消防入水掣標字 | [2020-03](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E8%A1%97_Bonham_Strand_shops_n_buildings_March_2020_SS2_07.jpg)、[2022-11](https://commons.wikimedia.org/wiki/File:%E9%A6%99%E6%B8%AF_Hong_Kong_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E6%9D%B1%E8%A1%97_113_%E8%99%9F_113_Bonham_Strand,_2022.jpg) | 照片 | 逐件按量得的位置 | 近似：門、石墩、橫窗和警鐘的位置符合；門的下半部被車擋住，由 2022 年斜面照補 |
| 大堂 | 暖色雲石牆、淺色天花有兩道黑色燈槽、灰色接待枱，右邊是深色 | [2020-03](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E8%A1%97_Bonham_Strand_shops_n_buildings_March_2020_SS2_07.jpg)、[2022-11](https://commons.wikimedia.org/wiki/File:%E9%A6%99%E6%B8%AF_Hong_Kong_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E6%9D%B1%E8%A1%97_113_%E8%99%9F_113_Bonham_Strand,_2022.jpg) | 照片 | 簡單房間，雲石用 canvas | 近似：顏色和燈槽按照片；深度和接待枱後面是估計 |
| 主要牆面：材料、顏色、舊痕 | 鋁板是啞面銀灰，乾淨，只有玻璃窗下有淡水痕；兩側和背面是沒有窗的灰褐色批盪 | 鋁板：[2022-11](https://commons.wikimedia.org/wiki/File:%E9%A6%99%E6%B8%AF_Hong_Kong_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E6%9D%B1%E8%A1%97_113_%E8%99%9F_113_Bonham_Strand,_2022.jpg)；側面：七張衛星圖上看得見的牆面取色 | 推斷 | aluminium 只有色差；側面用 weather 輕水痕 | 近似：鋁板顏色量過；側面的灰色由衛星圖取，沒有街上照片，未核實 |
| 屋頂 | 前面三分一是下沉的天台，臨街有玻璃屏；後面的機房整塊較高，兩後角切去，有女兒牆 | 七張衛星圖（2020 年代，不同角度） | 推斷 | 機房高度約 88.6 米是估計 | 近似：機房高度、女兒牆和機件未核實 |
| 背面 | 每層三個窗和一個外伸小平台 | 標準層平面 https://valueproperties.com.hk/en-US/buildings/m-w-tower | 推斷 | 窗的位置按平面，高度是估計 | 近似：窗的位置按平面，高度未核實 |

## 差異清單

由沒有參與建模的複核者，把模型和這裡有日期的實景照片並排比對後填寫（`npm run match`，標準見 studio/QUALITY.md）。

實景狀態 2026-07

建模者 建模子代理（Claude Opus 5.6）

草模對照 2026-12-27，5 張照片：塔樓兩個窗間板分開（西邊一格是淺灰金屬板，其餘是同色鍍膜玻璃），加一條銅色豎框；低層玻璃改映對面樓的銅金色；鋁板由暖白改中性銀灰，縮入的角較暗，縫後改成逐塊黑底，不再露出室內；門框由黑改深銅褐；M 和 W 由分開改為相疊；石墩調亮。比例、板的摺向和玻璃位置與五張照片對得上，沒有改。

交付版本 93aa501a75ef1361f460：#1 #2 #3 #11 #12 #13

### 複核輪次

| 輪次 | 複核者 | 模型版本 | 行人視角 |
|---|---|---|---|
| 1 | 獨立複核子代理（Claude Opus 5.6） | 6b4fe35f176a8db188c0 | 街上 8、近牆 8 |
| 2 | 獨立複核子代理（Claude Opus 5.6） | 34fe096dc12404137979 | 街上 8、近牆 8 |

### 逐項結論

| 標準 | 結論 | 依據 |
|---|---|---|
| 地圖遠看 | 照片不足 | 沒有整座樓的遠景、航拍或天台照片；最遠只有街上仰望的 vp-front。模型遠看是白色和芥末黃橫紋加米色光身側牆，側牆、背面、天台都無從核對（沿用第 1 輪） |
| 街上看 | 合格 | [2022-11-05](https://commons.wikimedia.org/wiki/File:%E9%A6%99%E6%B8%AF_Hong_Kong_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E6%9D%B1%E8%A1%97_113_%E8%99%9F_113_Bonham_Strand,_2022.jpg) 石柱橫縫、圓孔、入水掣的字、警鐘、門框和台階的位置都接得上。東西側牆和背面沒有照片，未核對；單體檢視兩邊仍沒有鄰樓 |
| 走近看 | 合格 | [2022-11-05](https://commons.wikimedia.org/wiki/File:%E9%A6%99%E6%B8%AF_Hong_Kong_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E6%9D%B1%E8%A1%97_113_%E8%99%9F_113_Bonham_Strand,_2022.jpg) 圓孔已凹入，有小凹槽和勒腳，兩組字已靠近；字仍比照片小，約佔柱內側三分一闊，照片約一半，屬輕微 |
| 體量與比例 | 合格 | [2025-05](https://valueproperties.com.hk/en-US/buildings/m-w-tower) 折板裙樓上退縮出細長塔樓，左邊一列小窗、右邊大玻璃和深色邊框都對。塔樓和裙樓的闊度比有疑問，見差異；總層數沒有逐層核實（沿用第 1 輪） |
| 金屬 | 不合格 | 折板的摺法對，但明暗跳得太大，縫隙太黑並露出淡藍（沿用第 1 輪） |
| 玻璃 | 合格 | [2025-05](https://valueproperties.com.hk/en-US/buildings/m-w-tower) 仰望的灰藍、斜看的古銅和 45.jpg 都接近，量色兩處都接近。最底一排缺了金色反光，屬輕微。遠看和俯看沒有照片，只能說條紋沒有了；中段灰白轉古銅的位置無從核對 |
| 石材磚瓦 | 合格 | [2022-11-05](https://commons.wikimedia.org/wiki/File:%E9%A6%99%E6%B8%AF_Hong_Kong_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E6%9D%B1%E8%A1%97_113_%E8%99%9F_113_Bonham_Strand,_2022.jpg) 橫縫齊層和勒腳已改對；量色 #e1e1e0 對 #cccbc8，模型略暗。牆腳仍沒有照片裏的灰黑污漬，橫縫隔遠看成黑色虛線，都屬輕微 |
| 標誌構件 | 不合格 | 三角折板和窗組一眼認得出；門楣上的 MW 顏色過橙過鮮（沿用第 1 輪） |
| 入口與地面層 | 不合格 | 門的位置、橫楣、雨棚和台階都對；拉手形狀不對，右側金屬板做成平灰板（沿用第 1 輪） |
| 室內 | 合格 | [2020-03-24](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E8%A1%97_Bonham_Strand_shops_n_buildings_March_2020_SS2_07.jpg) 石牆變暖並有雲紋，層架、燈槽和灰石櫃枱已補上；牆色偏黃，屬輕微。照片是 2020 年，沒有 2026 年的室內照片 |
| 綠植 | 不適用 | 照片裏門前和裙樓都沒有固定綠植（沿用第 1 輪） |
| 周邊 | 不合格 | 單體檢視裏兩邊緊貼的樓都沒有，側牆由街面起全部外露。地圖上有沒有鄰樓補上，這次的圖看不到（沿用第 1 輪） |

### 差異

| 部位 | 項目 | 照片 | 實景 | 模型 | 嚴重度 | 處理 | 輪次 | 狀態 |
|---|---|---|---|---|---|---|---|---|
| 塔樓幕牆 | 玻璃 | [2025-05](https://valueproperties.com.hk/en-US/buildings/m-w-tower) | 連續的反光玻璃：上段映着天空，灰藍帶白，層間板只是淡淡的橫帶；底層和左列低層窗才透出古銅色。45.jpg 斜看時玻璃和層間板都是相近的暗古銅色 | 主要的已改好：黃白橫紋沒有了，仰望是淺灰藍，斜看低層是古銅色，層間板只略暗，遠看也不再是條紋。剩下兩處：vp-front 機位塔樓最底一排右邊大玻璃變成灰白，上一輪這裏是金色，照片是金黃帶弧形的反光；大玻璃的灰白仍很均勻，像不透光的板 | 輕微 | 同一種玻璃內把對面樓的反射提高：在街上仰望，最底一排大玻璃映回淡金銅色，由左到右弧形落下；灰白部分由下至上略有深淺，逐塊略有不同。量色：上面灰白 #b5bcc1 對照片 #b6bfc7，斜看 #96856d 對 45.jpg #8c7b68 | 1 | 建模者稱已處理 |
| 裙樓三角折板 | 金屬 | [2022-11-05](https://commons.wikimedia.org/wiki/File:%E9%A6%99%E6%B8%AF_Hong_Kong_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E6%9D%B1%E8%A1%97_113_%E8%99%9F_113_Bonham_Strand,_2022.jpg) | 緞面銀灰，相鄰折面明暗柔和過渡，縫是細線 | 亮面近白、暗面深灰，隨機拼花感強；縫隙是粗黑楔形，左邊幾處由縫裏露出淡藍色 | 一般 | 各板底色差收窄（最暗由 0.68 調到 0.76，隨機色差減到 2%），粗糙度提高；板縫由 16 毫米收到 11 毫米；板的側面和兩邊封條改為啞光深灰，不再映出淡藍；第二輪後：板縫再收到 7 毫米，縫後的側面和通風板的側面改為深啡黑，不再映出淡藍 | 1 | 建模者稱已處理 |
| 門楣上的 MW 和 Tower | 標誌構件 | [2020-03-24](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E8%A1%97_Bonham_Strand_shops_n_buildings_March_2020_SS2_07.jpg) | 啞光的暗啡銅色立體字，和後面的暖色石牆相近 | 鮮橙紅色，比周圍跳出很多；Tower 也偏右 | 一般 | 改為啞光深啡銅，邊更深；M、W、Tower 分三層，按 46.jpg 的位置重排，Tower 由 M 的右肩開始；第二輪後：量 46.jpg 的字面是 #6b432f 至 #764833，模型由 #7e5039 減紅到 #775237 | 1 | 建模者稱已處理 |
| 大堂 | 室內 | [2020-03-24](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E8%A1%97_Bonham_Strand_shops_n_buildings_March_2020_SS2_07.jpg) | 暖黃燈光打在有紋理的石牆上，天花有發亮的燈槽和點點射燈，門後看得到層架和燈 | 牆是偏灰的平塗米色，天花燈槽暗，門後只有一塊灰藍櫃枱和深藍板 | 一般 | 石牆加雲紋和暖光，天花燈槽兩邊加光線，加射燈；接待枱後加黑框亮燈層架，枱身改灰雲石 | 1 | 建模者稱已處理 |
| 兩邊石柱 | 石材磚瓦 | [2022-11-05](https://commons.wikimedia.org/wiki/File:%E9%A6%99%E6%B8%AF_Hong_Kong_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E6%9D%B1%E8%A1%97_113_%E8%99%9F_113_Bonham_Strand,_2022.jpg) | 大塊石板，橫縫齊層；柱腳有一圈略凸的勒腳，近地面有灰黑污漬 | 石塊像砌磚般左右錯縫，直縫位置不一；石面直落地面，沒有勒腳，很乾淨 | 一般 | 按 34 和 46 量得的高度重做齊層橫縫，整塊石板；加凸出的勒腳和牆腳污漬；內側石板退後 5 厘米 | 1 | 建模者稱已處理 |
| 大門右側和拉手 | 入口與地面層 | [2020-03-24](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E8%A1%97_Bonham_Strand_shops_n_buildings_March_2020_SS2_07.jpg) | 最右一扇旁是拉絲的深色金屬板，有直向反光；拉手是細身的黑色長方框（見 34.jpg） | 右側是一塊沒有反光的平灰板；拉手是上下端外伸的工字形 | 一般 | 右側改深色拉絲金屬；拉手改成長方框；西邊窄門落到行人路面，加門禁和對講面板 | 1 | 建模者稱已處理 |
| 兩邊鄰樓和街面 | 周邊 | [2020-03-24](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E8%A1%97_Bonham_Strand_shops_n_buildings_March_2020_SS2_07.jpg) | 東邊緊貼利文商業大廈，西邊緊貼有露台的舊唐樓（34.jpg），MW 的側牆在街上低層看不到；馬路有白色分道線和沙井蓋（46.jpg），對面路邊有黃線（45.jpg） | 兩邊是空地，大片光身米色側牆由地面外露；馬路是一塊平塗灰板 | 一般 | 鄰樓、馬路和標線在地圖上由街區 jervois 畫出，試放過，兩邊緊貼；側牆改為衛星圖量得的灰色；保留原因：單體檢視不另做鄰樓，免得和街區重複；側牆在街上看不到，沒有照片可依 | 1 | 保留 |
| 左柱底部 | 走近看 | [2022-11-05](https://commons.wikimedia.org/wiki/File:%E9%A6%99%E6%B8%AF_Hong_Kong_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E6%9D%B1%E8%A1%97_113_%E8%99%9F_113_Bonham_Strand,_2022.jpg) | 正面是一個圓形黑孔；內側的入水掣四行字很大，差不多佔滿石塊的闊度，字上方有一道黑色小凹槽 | 黑孔是貼在面上的小方塊；字縮得很小，兩組相隔較遠，沒有凹槽 | 輕微 | 正面改圓孔，字放大到差不多佔滿石板，上面加小凹槽 | 1 | 建模者稱已處理 |
| 塔樓與裙樓的闊度 | 體量與比例 | [2025-05](https://valueproperties.com.hk/en-US/buildings/m-w-tower) | 塔樓底部約為裙樓頂闊度的七成，兩邊露出的肩位明顯 | 塔樓底部約為裙樓頂的八成，兩肩較窄 | 輕微 | 覆核過，沒有改；保留原因：官方記錄塔樓闊 8.37 米、平台 8.25 米，即差不多同闊；在 vp-front 上量塔樓底與鋁板頂的闊度比約 0.82，模型約 0.80。左邊深色直柱容易看漏，所以像七成 | 1 | 保留 |
| 裙樓三角窗的窗框 | 玻璃 | [2020-03-24](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E8%A1%97_Bonham_Strand_shops_n_buildings_March_2020_SS2_07.jpg) | 細身銀灰框，窗後燈光明亮偏暖 | 框較粗，偏白偏亮，窗後偏暗 | 輕微 | 框由 52 毫米收到 36 毫米，顏色同鋁板，室內燈加亮 | 1 | 建模者稱已處理 |
| 石柱橫縫 | 石材磚瓦 | [2022-11-05](https://commons.wikimedia.org/wiki/File:%E9%A6%99%E6%B8%AF_Hong_Kong_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E6%9D%B1%E8%A1%97_113_%E8%99%9F_113_Bonham_Strand,_2022.jpg) | 細而連續的灰色縫 | 改後的橫縫在幾米外斷成黑色虛線（43、45 機位），比上一輪的灰縫搶眼 | 輕微 | 橫縫由真的空隙改為畫在石面上的中灰細線，隨距離變淡，不再斷成黑色虛線 | 2 | 建模者稱已處理 |
| 大堂石牆顏色 | 室內 | [2020-03-24](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E8%A1%97_Bonham_Strand_shops_n_buildings_March_2020_SS2_07.jpg) | 偏粉的淺啡色，燈光處較亮 | 改後偏橙黃，幾幅牆亮度相近（目測，未量色） | 輕微 | 石牆減黃減飽和。同一位置量色：上段 #8b6f54 對照片 #987d65，下段 #7a563a 對 #826c58，仍比照片略黃 | 2 | 建模者稱已處理 |
| 塔樓左邊框 | 街上看 | [2025-05](https://valueproperties.com.hk/en-US/buildings/m-w-tower) | 左邊框外側是深藍灰色，下端被鄰樓遮住 | 仰望時左邊框外側是啡灰色；由西面斜看，深藍邊框的下端停在側牆半空。上一輪已有，當時漏報 | 輕微 | 邊框外側改為深藍灰，不再映出啡色；裙樓側牆頂加一條金屬收口，邊框落在收口線上 | 2 | 建模者稱已處理 |

### 招牌和文字

| 模型上的文字 | 結論 | 依據 |
|---|---|---|
| F.S. INLET | 照片讀得到 | [2022-11-05](https://commons.wikimedia.org/wiki/File:%E9%A6%99%E6%B8%AF_Hong_Kong_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E6%9D%B1%E8%A1%97_113_%E8%99%9F_113_Bonham_Strand,_2022.jpg) |
| 消防入水掣 | 照片讀得到 | [2022-11-05](https://commons.wikimedia.org/wiki/File:%E9%A6%99%E6%B8%AF_Hong_Kong_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E6%9D%B1%E8%A1%97_113_%E8%99%9F_113_Bonham_Strand,_2022.jpg) |
| SPRINKLER INLET | 照片讀得到 | [2022-11-05](https://commons.wikimedia.org/wiki/File:%E9%A6%99%E6%B8%AF_Hong_Kong_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E6%9D%B1%E8%A1%97_113_%E8%99%9F_113_Bonham_Strand,_2022.jpg) |
| 花灑入水掣 | 照片讀得到 | [2022-11-05](https://commons.wikimedia.org/wiki/File:%E9%A6%99%E6%B8%AF_Hong_Kong_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E6%9D%B1%E8%A1%97_113_%E8%99%9F_113_Bonham_Strand,_2022.jpg) |
| 111 Bonham Strand | 照片讀得到 | [2022-11-05](https://commons.wikimedia.org/wiki/File:%E9%A6%99%E6%B8%AF_Hong_Kong_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E6%9D%B1%E8%A1%97_113_%E8%99%9F_113_Bonham_Strand,_2022.jpg) |
| Tower | 照片讀得到 | [2020-03-24](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E8%A1%97_Bonham_Strand_shops_n_buildings_March_2020_SS2_07.jpg) |

### 量色

| 材料 | 照片 | 照片顏色 | 模型顏色 | 差別 | 說明 |
|---|---|---|---|---|---|
| pale panel | [2015-01-01](https://commons.wikimedia.org/wiki/File:HK_Sheung_Wan_%E4%B8%8A%E7%92%B0%E6%96%87%E5%92%B8%E6%9D%B1%E8%A1%97_111%E8%99%9F_Bonham_Strand_Blink_office_building_name_sign_Jan-2015_LG2.jpg) | #898887 | #989a9a | 接近 | — |
| dark panel | [2015-01-01](https://commons.wikimedia.org/wiki/File:HK_Sheung_Wan_%E4%B8%8A%E7%92%B0%E6%96%87%E5%92%B8%E6%9D%B1%E8%A1%97_111%E8%99%9F_Bonham_Strand_Blink_office_building_name_sign_Jan-2015_LG2.jpg) | #afaeb0 | #8e9090 | 太暗：亮度 60，照片 71（先確認兩邊同是受光面或同是陰影）；太花：大片深淺起伏 5.6，照片 2.3 | 2015 年這張照片正面受光較強；2020 和 2022 年同類的板較深，取中間 |
| stone pier | [2020-03-24](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E8%A1%97_Bonham_Strand_shops_n_buildings_March_2020_SS2_07.jpg) | #e1e1e0 | #cbcac6 | 接近 | — |
| door frame | [2020-03-24](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E8%A1%97_Bonham_Strand_shops_n_buildings_March_2020_SS2_07.jpg) | #312b2e | #1f1b1b | 接近 | — |
| tower glass | [2025-05](https://valueproperties.com.hk/en-US/buildings/m-w-tower) | #b6bfc7 | #b5bcc1 | 接近 | — |
| bronze glass | [2020-03-24](https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%96%87%E5%92%B8%E8%A1%97_Bonham_Strand_shops_n_buildings_March_2020_SS2_03.jpg) | #8c7b68 | #96856d | 接近 | — |

## 空間抽查

| 判據 | 起點 x,y,z | 方向 x,y,z | 最短米 | 最長米 |
|---|---|---|---|---|
| 大門退入石墩之間，沒有封到街線 | -0.2,2.6,12 | 0,0,-1 | 5.0 | 5.4 |
| 塔樓正面退在鋁板之後 | 0,30.8,12 | 0,0,-1 | 6.1 | 6.5 |

## 現況

- 三種模型齊備。地圖遠景沒有路和鄰樓；單體檢視另有一塊紅磚行人路和短短一段路面，只為讓牆腳落地，邊緣是直切的，不代表實景的範圍。
- 相機由鋁板的格線解出，四張照片和模型疊得上；2022 年那張經過透視校正，機位只是大致。
- 官方記錄的平台高 14.3 米是天台板；鋁板再高約 2 米，是女兒牆。左鄰 113 號的石柱頂在照片裏比鋁板頂高約 0.9 米。
- 平台闊度：地圖輪廓 7.71 米，官方記錄 8.25 米。街區用地圖輪廓，所以跟它，免得插進鄰樓。
- 兩側貼牆各讓 3 厘米。
- 塔樓和平台差不多同闊：官方記錄 8.37 和 8.25 米；物業網頁的照片因為塔樓退後，看起來約 0.82，模型約 0.80。
- 鄰樓、馬路和標線由街區 `jervois` 畫，這裏不重複；所以單體檢視會看到貼牆的側面，在街上是看不到的。
- 第二輪複核沒有嚴重差異。之後再改一次（沒有第三輪複核）：最底一排大玻璃映回金銅色；板縫收窄並封住淡藍；石墩橫縫改畫成會隨距離變淡的灰線；大堂石牆和「MW」字按 2020 年照片量色減黃減紅；塔樓邊框改深藍灰，下端落在裙樓頂的收口線。
- 仍有分別：最底一排的反射比照片淡，弧線是抽象的，不是對面樓的實樣；斜看時板角的黑影仍比照片重；大堂石牆仍略黃；字面比照片略淺；消防入水掣的字比照片小；牆腳污漬較淡；側牆頂的收口線沒有照片，是推斷。
- 未核實：建築師；塔樓側面、背面和屋頂；夜間的燈光。

