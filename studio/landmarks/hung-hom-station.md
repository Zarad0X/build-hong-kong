# hung-hom-station · 工作筆記

流程見 [AGENTS.md](../../AGENTS.md)。

## 範圍

紅磡站 C 出口的大堂（暢運道，平台層），重現 2022 至 2026 年的面貌。包括整幅波浪屋頂、鋼管和鋼肋、外柱、四面牆、三個出入口、牆前的舖位外盒，以及走得進去的大堂：地面、上層、閘機、售票機、扶手電梯和店舖。不包括四周的平台、行車路、的士站簷篷、行人天橋和後面的停車場，它們屬於街區 `east-tst`。

坐標：+X 沿大堂向北，+Z 向東（行車路一側），y 0 是平台面，即主水平基準以上 13.7 米。地圖上用 `mapDatum` 抬高 9.5 米，街面約 4.2 米，和旁邊的紅館一樣。

**方向**：揚起挑出路面的一端是**北端**，不是南端。紅館在大堂南面（照片左後方），停車場在西面；官方模型北端的屋頂也比南端伸出得遠。

## 證據

| 資料 | 連結 | 它能確立甚麼 | 可靠程度、年代 |
|---|---|---|---|
| 地政總署三維模型（Open3Dhk） | [下載頁](https://3d.map.gov.hk/) | 屋頂平面和剖面、波浪數目、四面牆的位置、外柱、西面和南面 | 屋頂可靠；牆面貼圖的高度偏差約 7%，沒有日期 |
| 測高點 | [地政總署](https://portal.csdi.gov.hk/) | 平台 13.6 至 13.8 米，西面舊車站屋頂 21.7 米 | 官方記錄 |
| 東北面 | [2022-05](https://commons.wikimedia.org/wiki/File:Hung_Hom_Station_exterior_2022_05_part1.jpg) | 北端、東牆北半、柱、標誌的位置 | 清楚 |
| 東面波浪 | [2021-02](https://commons.wikimedia.org/wiki/File:Hung_Hom_Station_exterior_20210223_182834.jpg) | 九個波、剖面、鋼管端口、舖位外盒。牆腳圍板是臨時的 | 清楚 |
| 北面 | [2022-10](https://commons.wikimedia.org/wiki/File:Hung_Hom_Station_car_park_2022_10_part1.jpg) | 十八條鋼肋、百葉和金屬板、玻璃分格 | 清楚 |
| 東北角夜景 | [2022-05](https://commons.wikimedia.org/wiki/File:2022年5月-紅磡站夜景.jpg) | 鋼管、肋腳、牆內立柱、牆頂和屋頂之間的玻璃 | 清楚 |
| 東面中段夜景 | [2022-11](https://commons.wikimedia.org/wiki/File:HK_MTR_紅磡站_Hung_Hom_Station_square_暢運道_Cheong_Wan_Road_night_November_2022_Px3_01.jpg) | 第二個轉門、綠色外盒、室內 | 清楚 |
| 南端夜景 | [2022-11](https://commons.wikimedia.org/wiki/File:HK_MTR_紅磡站_Hung_Hom_Station_square_暢運道_Cheong_Wan_Road_night_November_2022_Px3_03.jpg) | 南端的短翹邊、東南角 | 清楚 |
| 入口 | [2023-11](https://commons.wikimedia.org/wiki/File:HK_紅磡站_Hung_Hom_Station_C_exit_and_entrance_Cheong_Wan_Road_November_2023_R12S_01.jpg) | 圓筒門框、門上的站名 | 清楚 |
| 北面玻璃近看 | [2026-10](https://commons.wikimedia.org/wiki/File:HK_YTM_KTD_紅磡_Hung_Hom_MTR_Station_暢運道_Cheong_Wan_Road_October_2026_N13P_02.jpg) | 玻璃的綠色、反射、壓型鋼板簷底 | 清楚 |
| 大堂，由北端上層望南 | [2022-05](https://commons.wikimedia.org/wiki/File:Hung_Hom_Station_concourse_2022_05_part3.jpg) | 天花、柱、上層樓板邊、紅色長盒、售票機、地面黑帶 | 清楚，已解機位 |
| 大堂，由南端上層望北 | [2026-03](https://commons.wikimedia.org/wiki/File:紅磡站大堂.jpg) | 天窗、燈、座椅、閘機、梯井、玻璃欄板 | 清楚，已解機位 |
| 大堂，由 C1 入口望南 | [2023-11](https://commons.wikimedia.org/wiki/File:HK_紅磡_Hung_Hom_暢運道_Cheong_Wan_Road_紅磡站_Hung_Hom_Station_大堂_concourse_November_2023_R12S_02.jpg) | 圓管、柱、指示牌、樓板下的店舖 | 清楚，已解機位 |
| 大堂指示牌 | [2025-07](https://commons.wikimedia.org/wiki/File:HK_紅磡站_Hung_Hom_Station_concourse_n_sign_n_visitors_July_2025_N13P_01.jpg) | 出口、洗手間、路線的字 | 清楚 |
| 大堂夜景和橢圓開口 | [2022-11](https://commons.wikimedia.org/wiki/File:HK_MTR_紅磡站_Hung_Hom_Station_concourse_November_2022_Px3_01.jpg)、[天花](https://commons.wikimedia.org/wiki/File:HK_MTR_紅磡站_Hung_Hom_Station_concourse_ceiling_November_2022_Px3.jpg) | 夜間燈光、上層中間的開口 | 開口大小是推斷 |
| 售票機和店舖 | [2026-07](https://commons.wikimedia.org/wiki/File:HK_Hung_Hom_MTR_Station_concourse_0950am_July_2026_N13P_503.jpg) | 機身、白色牆框 | 清楚 |
| C1 入口近看 | [2026-07](https://commons.wikimedia.org/wiki/File:HK_Hung_Hom_MTR_Station_0950am_July_2026_N13P_808.jpg) | 入口是敞開的圓筒，沒有門扇；右邊的商店名錄 | 清楚 |
| 南段舖位外面 | [2016-04](https://commons.wikimedia.org/wiki/File:Hung_Hom_Station_new_southern_concourse_outside_shops.jpg) | 不鏽鋼門框和玻璃店面 | 清楚，但年代較早 |
| 車站平面圖 | [港鐵](https://www.mtr.com.hk/archive/en/services/layouts/huh.pdf) | 出入口 C1、C2、C3，閘機、扶手電梯、上層的大致位置 | 2026-02；示意圖，沒有比例 |
| 衛星圖 | [Esri World Imagery](https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer) | 白色屋面、九條天窗、波谷的污跡 | 沒有日期；只用來核對 |
| 航空照片 | [地政總署](https://mapapi.geodata.gov.hk/) | 屋頂外形、九條天窗、白色屋面；和模型的屋頂邊、波谷疊合，相差 1 米以內 | 官方；照片沒有寫日期 |
| 年份和建築師 | [維基百科](https://en.wikipedia.org/wiki/Hung_Hom_station) | Foster and Partners 設計，1998 年完成 | 二手；建築師網站讀不到，未核對 |

**量法**：七張照片（2021-02、2021-03、2022-05 兩張、2022-10、2022-11 兩張）用同一組點一起解機位，平均誤差 0.7 至 1.5 像素。已知的只有官方模型的平面、北端高度和一張街上照片的眼高；解出來的波峰、波谷和官方剖面相差不超過約 0.2 米，所以開間、肋距、管徑和玻璃行高由照片讀出。三張大堂照片用肋腳和柱腳另外解機位，平均誤差 3.1 至 3.7 像素，室內位置準確至約 0.3 米，越遠越差。

還缺甚麼：西面完全沒有照片，南面只有一張夜景照到東南角，兩面都只按官方模型；舖位外盒最新的照片是 2022-11；梯井的深度、上層西邊的櫃位和兩條樓梯的走向沒有照片量得到。

## 特徵表

| 特徵 | 必須做到 | 出處 | 依據 | 做法 | 結果 |
|---|---|---|---|---|---|
| ★ 連續波浪屋頂 | 九個波峰、十個波谷，波長 16.46 米；波谷 10.85 米，波峰 13.74 米（平台面起計）；南坡短而陡，北坡長而緩，波谷是圓的 | 地政總署三維模型、[2021-02](https://commons.wikimedia.org/wiki/File:Hung_Hom_Station_exterior_20210223_182834.jpg) | 量度 | 一條量得的剖面曲線沿 x 重複 | 符合：官方屋面分段高差 0.1 米以內（南端短翹邊除外），六張照片的波形重合 |
| ★ 北端揚起挑出 | 同一緩坡在 x 83.2 米處切斷，離最後一排柱 9 米，邊高 13.2 米；南端只翹出 3.4 米，高 12.9 米 | 地政總署三維模型、[2022-10](https://commons.wikimedia.org/wiki/File:Hung_Hom_Station_car_park_2022_10_part1.jpg) | 量度 | 剖面曲線的兩個切口 | 近似：北端符合；南端短翹邊高差 0.1 至 0.3 米 |
| ★ 簷底鋼肋 | 18 條深灰鋼肋，中距 3.06 米，厚約 0.22 米；肋腳圓頭包住鋼管，底 9.5 米，向波峰收窄到約 0.45 米；肋尖伸出屋頂邊 | [2022-10](https://commons.wikimedia.org/wiki/File:Hung_Hom_Station_car_park_2022_10_part1.jpg)、[2022-05](https://commons.wikimedia.org/wiki/File:2022年5月-紅磡站夜景.jpg) | 量度 | 量得的肋底曲線，實例排列 | 符合：三張照片中數目、弧線和收窄相符。2022-05 夜景裏的「級」是影，不是形狀 |
| ★ 波谷圓鋼管和柱 | 每個波谷一條橫向鋼管，直徑約 0.58 米，中心高 10 米，東端開口伸出首條肋約 1 米；下面一支灰色圓柱，直徑 0.48 米，離玻璃 3 米，柱頂收細 | [2021-02](https://commons.wikimedia.org/wiki/File:Hung_Hom_Station_exterior_20210223_182834.jpg)、[2022-05](https://commons.wikimedia.org/wiki/File:Hung_Hom_Station_exterior_2022_05_part1.jpg) | 量度 | 開口圓筒和深色內壁 | 近似：位置、管徑和端口相符；柱頂接頭簡化 |
| ★ 陡坡玻璃天窗 | 九條橫貫大堂的天窗，長 45.3 米；玻璃平面只闊 2.06 米，上下各有白邊；30 格，格闊 1.49 米；只到玻璃牆為止，簷篷上沒有 | 地政總署三維模型、[2022-11](https://commons.wikimedia.org/wiki/File:HK_MTR_紅磡站_Hung_Hom_Station_square_暢運道_Cheong_Wan_Road_night_November_2022_Px3_01.jpg) | 量度 | 深藍綠玻璃和白色分格；室內見天色 | 符合：闊度按官方屋頂貼圖和衛星圖改窄 |
| 位置、朝向和標高 | 牆身 151.3 × 47.5 米，屋頂 160.5 × 54.4 米；長軸北偏東 5.5 度；平台面在主水平基準以上 13.7 米 | 地政總署三維模型、測高點、[2022-05](https://commons.wikimedia.org/wiki/File:Hung_Hom_Station_exterior_2022_05_part1.jpg) | 量度 | `heading`、`mapDatum` | 符合：四面牆和官方模型相差 0.1 米以內 |
| 東面玻璃牆 | 每個波 5 格，格闊 3.29 米，7 行，行高 1.24 米，頂 9 米；上面到屋頂是 1.65 米一格的高窗；深色立柱在玻璃後面，外面淺灰壓條 | [2021-02](https://commons.wikimedia.org/wiki/File:Hung_Hom_Station_exterior_20210223_182834.jpg)、[2022-11](https://commons.wikimedia.org/wiki/File:HK_MTR_紅磡站_Hung_Hom_Station_square_暢運道_Cheong_Wan_Road_night_November_2022_Px3_01.jpg) | 量度 | 真玻璃，看得到室內 | 近似：分格相符；每格接縫是兩條淺灰壓條夾黑縫，下面三行按半格分，照片中是約三分二和三分一 |
| 北面和南面 | 北面玻璃中間 4 格（12.2 米）灰色百葉，下面 2.7 米是暖灰金屬板；南面 5 格百葉，位置按官方模型 | [2022-10](https://commons.wikimedia.org/wiki/File:Hung_Hom_Station_car_park_2022_10_part1.jpg)、地政總署三維模型 | 量度 | 橫百葉條、分縫金屬板 | 近似：北面相符；南面只有官方模型 |
| 玻璃的顏色 | 綠色透明玻璃，日間看得到天花的肋、上層和閘機；近看映出對面樓宇；夜間通透發亮 | [2026-10](https://commons.wikimedia.org/wiki/File:HK_YTM_KTD_紅磡_Hung_Hom_MTR_Station_暢運道_Cheong_Wan_Road_October_2026_N13P_02.jpg)、[2022-05](https://commons.wikimedia.org/wiki/File:Hung_Hom_Station_exterior_2022_05_part1.jpg) | 照片 | `cladding` 的 `glass`，半透明 | 近似：日夜都望到大堂；模型沒有對面樓宇的倒影 |
| 入口 | 東面三個，中心 x 62.7、−3.1 和 −68.9 米；銀色圓筒直徑約 2.9 米，中間一條白帶，頂 3.8 米，兩邊弧玻璃，中間敞開，可以走進大堂；門上玻璃白字「紅磡站 Hung Hom Station」，不放標誌 | [2026-07](https://commons.wikimedia.org/wiki/File:HK_Hung_Hom_MTR_Station_0950am_July_2026_N13P_808.jpg)、[2023-11](https://commons.wikimedia.org/wiki/File:HK_紅磡站_Hung_Hom_Station_C_exit_and_entrance_Cheong_Wan_Road_November_2023_R12S_01.jpg)、[平面圖](https://www.mtr.com.hk/archive/en/services/layouts/huh.pdf) | 量度 | 圓筒、弧玻璃、地板圓墊、吊牌；商店名錄只畫色塊，不寫店名 | 近似：C1、C2 位置和尺寸相符；C3 只按平面圖和開間推斷 |
| 牆前舖位外盒 | x 11.5 至 54.3 和 −61.1 至 −14.9 米兩段，凸出約 0.5 米，不鏽鋼頂帶 3.3 至 3.95 米，下面窗位貼青綠色膠膜，上有白色花藤線畫（2022-11，最新的照片） | [2022-11](https://commons.wikimedia.org/wiki/File:HK_MTR_紅磡站_Hung_Hom_Station_square_暢運道_Cheong_Wan_Road_night_November_2022_Px3_01.jpg)、[2021-02](https://commons.wikimedia.org/wiki/File:Hung_Hom_Station_exterior_20210223_182834.jpg) | 照片 | 不鏽鋼框和色板；白線畫 | 近似：位置、分格和顏色相符；圖案是自己畫的，南段分格和凸出深度是推斷 |
| 西面 | 平台上 8.1 米以下被舊車站遮住；以上一條淺灰板，再上是高窗 | 地政總署三維模型、[2022-11](https://commons.wikimedia.org/wiki/File:HK_MTR_紅磡站_Hung_Hom_Station_square_暢運道_Cheong_Wan_Road_night_November_2022_Px3_01.jpg) | 量度 | 實牆、板、玻璃；沒有照片 | 近似：只按官方模型，沒有照片；牆的接縫和雨痕是推斷 |
| 大堂的柱和天花 | 每個波谷三支圓柱，z 11.9、−3.3、−18.5 米，3 米以下包白色圓筒；天花是淺色板，肋和管是灰色 | [2022-05](https://commons.wikimedia.org/wiki/File:Hung_Hom_Station_concourse_2022_05_part3.jpg)、[2026-03](https://commons.wikimedia.org/wiki/File:紅磡站大堂.jpg) | 量度 | 板縫著色、燈盤、筒燈 | 近似：位置相符；地面反光較弱 |
| 上層樓板 | 頂 3.95 米，邊緣兩段淺弧，白色弧形封邊有一排圓燈，綠色玻璃欄板；中間有橢圓開口；西邊是食店 | [2022-05](https://commons.wikimedia.org/wiki/File:Hung_Hom_Station_concourse_2022_05_part3.jpg)、[2026-03](https://commons.wikimedia.org/wiki/File:紅磡站大堂.jpg) | 量度 | 樓板輪廓和 `railing`；南段和開口是推斷 | 近似：北段弧線相符；開口和食店佈置是推斷 |
| 紅色長盒 | 貼着東面玻璃，內面 z 17.6 米，高 3.9 米，深紅板、圓風口、白色和粉紅斜紋；七部售票機在白框內 | [2022-05](https://commons.wikimedia.org/wiki/File:Hung_Hom_Station_concourse_2022_05_part3.jpg)、[2026-03](https://commons.wikimedia.org/wiki/File:紅磡站大堂.jpg)、[2026-07](https://commons.wikimedia.org/wiki/File:HK_Hung_Hom_MTR_Station_concourse_0950am_July_2026_N13P_503.jpg) | 量度 | 盒、風口、機身；地圖和海報是自己畫的圖案 | 近似：位置和顏色相符；機數可能差一部 |
| 閘機、座椅、梯井和升降機 | 南閘機 x −58.3 米六部，北閘機 x 33 米四部；黑色座椅；紅色細磚梯井連扶手電梯；綠玻璃升降機 | [2022-05](https://commons.wikimedia.org/wiki/File:Hung_Hom_Station_concourse_2022_05_part3.jpg)、[2026-03](https://commons.wikimedia.org/wiki/File:紅磡站大堂.jpg)、[平面圖](https://www.mtr.com.hk/archive/en/services/layouts/huh.pdf) | 照片 | `escalator`、`railing`；中間的閘機按平面圖 | 近似：南北兩組相符，中間一組和梯井深度是推斷 |
| 樓板下的店舖 | 後退約 4.7 米的一列亮燈店面，之間是白牆 | [2023-11](https://commons.wikimedia.org/wiki/File:HK_紅磡_Hung_Hom_暢運道_Cheong_Wan_Road_紅磡站_Hung_Hom_Station_大堂_concourse_November_2023_R12S_02.jpg) | 照片 | `shopfront`，不寫店名 | 近似：店舖數目和貨物是推斷 |
| 大堂的字 | 深藍吊牌「車票」「客務中心」「洗手間」「屯馬綫」「東鐵綫」和出口字母；上層欄邊「遇見小麵 XIAO NOODLES」 | [2025-07](https://commons.wikimedia.org/wiki/File:HK_紅磡站_Hung_Hom_Station_concourse_n_sign_n_visitors_July_2025_N13P_01.jpg)、[2026-07](https://commons.wikimedia.org/wiki/File:HK_Hung_Hom_MTR_Station_concourse_0950am_July_2026_N13P_502.jpg) | 照片 | 照片讀得到的字，不放鐵路公司標誌 | 近似：字相符，部分牌的位置是推斷 |
| 屋面舊痕 | 每 1.49 米一道縫，波峰灰色蓋板，波谷啡黑污漬，偶有換過的板；南端波谷一排去水口 | [2021-02](https://commons.wikimedia.org/wiki/File:Hung_Hom_Station_exterior_20210223_182834.jpg)、地政總署三維模型、[衛星圖](https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer) | 照片 | 屋面著色器，遠景也有 | 近似：形式相符，污漬的位置由種子決定 |
| 夜景 | 大堂就是燈：高窗發白光，玻璃牆透出綠白色 | [2022-05](https://commons.wikimedia.org/wiki/File:2022年5月-紅磡站夜景.jpg)、[2022-11](https://commons.wikimedia.org/wiki/File:HK_MTR_紅磡站_Hung_Hom_Station_concourse_November_2022_Px3_01.jpg) | 照片 | 室內材質在 `night` 視角發光 | 近似：比照片暗一點，沒有街燈 |

## 空間抽查

| 判據 | 起點 x,y,z | 方向 x,y,z | 最短米 | 最長米 |
|---|---|---|---|---|
| 相鄰兩支外柱之間全空，柱距一個波長 | 73.7,1.6,27.09 | -1,0,0 | 15.2 | 16.2 |
| 外柱和玻璃牆的立柱之間留有行人路 | 70.88,1.6,26.8 | 0,0,-1 | 2.4 | 2.9 |
| 北端挑出的簷底在行人頭上很高 | 80,1.6,10 | 0,1,0 | 8.5 | 11 |

## 現況

- 細節階段完成，等獨立覆核。大堂可以由街上經 C1、C2、C3 走進去。
- **只有官方模型的部分**：整幅西牆、南牆的分格和百葉。西牆 8.1 米以下被舊車站遮住。
- **推斷**：C3 入口的樣子和位置、南段舖位分格、上層南半段和橢圓開口、兩條樓梯的走向、梯井深度、中間一組閘機、升降機以南的圍欄、C2 出口牌的準確位置。
- **有日期的東西**：綠色膠膜是 2022-11 的樣子，之後沒有找到舖位外面的照片；2021-02 那張牆腳的白色圍板沒有做，因為 2022-05 的照片已經沒有。
- 地圖近景的梯井用平面蓋住，因為街區的平台就在 y 0；單體檢視才挖下去。
- 鋼管、鋼肋和柱不用 `weather`：它把有蓋的地方一律變暗，室內的鋼會黑一截白一截。百葉和金屬板同樣原因不用。簷底、屋頂邊、外盒和西牆有用。
- 單體檢視的紅磚地四邊淡出；地圖上不出現，由街區 `east-tst` 接上。它取代街區的簡化樓 33613722。
- 鐵路公司和商店的標誌不做。
- 像不像（自評，5 分滿）：東北面 2022-05 4、東面 2021-02 4、北面 2022-10 4、東北角夜景 2022-05 3.5、入口夜景 2022-11 3.5、南端夜景 2022-11 3.5、大堂望南 2022-05 4、大堂望北 2026-03 3.5、大堂由 C1 望南 2023-11 4、C1 入口 2026-10 4。最大的差距是大堂沒有人、沒有廣告，地面反光弱，玻璃沒有對面樓宇的倒影。
- 用時：草模約 30 分鐘，細節階段約 50 分鐘（由合併主線起計）；token 數沒有量度。
