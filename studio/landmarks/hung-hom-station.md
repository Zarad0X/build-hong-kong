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
| C1 出口牌 | [2026-07](https://commons.wikimedia.org/wiki/File:HK_Hung_Hom_MTR_Station_0950am_July_2026_N13P_806.jpg) | 牌上的「服務時間 Service hours」、C1、門旁的方向牌 | 清楚 |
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
| 北面和南面 | 北面玻璃中間 4 格（12.2 米）暖灰啡百葉，下面 2.7 米是一列拉絲不鏽鋼門；牆頂 9 米，和東面一樣，上面是深色玻璃，圓鋼管露在牆頂外；南面 5 格百葉，位置按官方模型 | [2022-10](https://commons.wikimedia.org/wiki/File:Hung_Hom_Station_car_park_2022_10_part1.jpg)、地政總署三維模型 | 量度 | 橫百葉條、逐扇不同的鋼門連拉手、鎖和空白告示 | 近似：北面相符；複核說牆頂應為 10 米，但把 9 米和 10 米按已解機位畫回兩張照片，玻璃頂落在 9 米，而官方貼圖整體偏高約 7%，所以不改；南面只有官方模型 |
| 北面行人路 | 紅磚，牆角一片有坑紋的灰石、一條深色弧帶，沿牆一條黃色觸覺引路帶 | [2026-10](https://commons.wikimedia.org/wiki/File:HK_YTM_KTD_紅磡_Hung_Hom_MTR_Station_暢運道_Cheong_Wan_Road_October_2026_N13P_02.jpg) | 照片 | 只在單體檢視；地圖上由街區接上 | 近似：弧帶和石面的範圍是推斷 |
| 玻璃的顏色 | 深綠色透明玻璃，每格略有不同；高處映天和簷底的坑板、鋼肋，低處映對面樓宇；由大堂望出去是亮的；夜間通透發亮 | [2026-10](https://commons.wikimedia.org/wiki/File:HK_YTM_KTD_紅磡_Hung_Hom_MTR_Station_暢運道_Cheong_Wan_Road_October_2026_N13P_02.jpg)、[2022-05](https://commons.wikimedia.org/wiki/File:Hung_Hom_Station_exterior_2022_05_part1.jpg) | 照片 | `cladding` 的 `glass`，加自己寫的簷底倒影和室內望出去的天光 | 近似：倒影是示意的樓群，不是真的對面 |
| 北角的圓形紅燈牌和方燈箱 | 東面玻璃外，中心 x 71、高 6.35 米，闊 2.3、高 1.95 米的扁圓，紅面、白邊、白色厚身，日夜都亮；北面第一條立柱上一個約 0.66 米的雙面方燈箱，伸出牆面 | [2022-05](https://commons.wikimedia.org/wiki/File:Hung_Hom_Station_exterior_2022_05_part1.jpg)、[2022-05 夜](https://commons.wikimedia.org/wiki/File:2022年5月-紅磡站夜景.jpg)、[2021-02](https://commons.wikimedia.org/wiki/File:Hung_Hom_Station_exterior_20210223_182834.jpg)、[2026-10](https://commons.wikimedia.org/wiki/File:HK_YTM_KTD_紅磡_Hung_Hom_MTR_Station_暢運道_Cheong_Wan_Road_October_2026_N13P_02.jpg) | 量度 | 兩件實體；按規則只做紅色燈牌和燈箱，不畫鐵路公司標誌 | 近似：圓牌由兩張照片定位，相差 0.3 米；圓牌最後見於 2022-05，方燈箱最後見於 2026-10 |
| 入口 | 東面三個，中心 x 62.7、−3.1 和 −68.9 米；銀色圓筒直徑約 2.9 米，中間一條白帶，頂 3.8 米，兩邊弧玻璃，中間敞開，可以走進大堂；門上玻璃白字「紅磡站 Hung Hom Station」，不放標誌 | [2026-07](https://commons.wikimedia.org/wiki/File:HK_Hung_Hom_MTR_Station_0950am_July_2026_N13P_808.jpg)、[2023-11](https://commons.wikimedia.org/wiki/File:HK_紅磡站_Hung_Hom_Station_C_exit_and_entrance_Cheong_Wan_Road_November_2023_R12S_01.jpg)、[平面圖](https://www.mtr.com.hk/archive/en/services/layouts/huh.pdf) | 量度 | 圓筒、弧玻璃、地板圓墊、吊牌；商店名錄只畫色塊，不寫店名 | 近似：C1、C2 位置和尺寸相符；C3 只按平面圖和開間推斷 |
| 牆前舖位外盒 | x 11.5 至 54.3 和 −61.1 至 −14.9 米兩段，不鏽鋼頂帶 3.3 至 3.95 米；北段三塊綠板相連：11.8 至 20.8、21.3 至 39.6、40.1 至 54.3 米（2022-05 和 2022-11；2021-02 中間還有亮燈店面，以較新的為準）；綠板上白色花枝橫跨約七成闊 | [2022-11](https://commons.wikimedia.org/wiki/File:HK_MTR_紅磡站_Hung_Hom_Station_square_暢運道_Cheong_Wan_Road_night_November_2022_Px3_01.jpg)、[2021-02](https://commons.wikimedia.org/wiki/File:Hung_Hom_Station_exterior_20210223_182834.jpg) | 照片 | 色板、拉手；花枝是自己重畫 | 近似：北段接縫由兩張照片量得，差約 1 米；南段只有 −18 至 −15 米一截有照片，其餘按北段推斷 |
| 西面 | 平台上 8.1 米以下被舊車站遮住；以上一條淺灰板，再上是高窗 | 地政總署三維模型、[2022-11](https://commons.wikimedia.org/wiki/File:HK_MTR_紅磡站_Hung_Hom_Station_square_暢運道_Cheong_Wan_Road_night_November_2022_Px3_01.jpg) | 量度 | 實牆、板、玻璃；沒有照片 | 近似：只按官方模型，沒有照片；牆的接縫和雨痕是推斷 |
| 大堂的柱和天花 | 每個波谷三支圓柱，z 11.9、−3.3、−18.5 米，3 米以下包白色圓筒；天花是淺色板，肋和管是灰色；天花在天窗旁較暗，肋邊有影 | [2022-05](https://commons.wikimedia.org/wiki/File:Hung_Hom_Station_concourse_2022_05_part3.jpg)、[2026-03](https://commons.wikimedia.org/wiki/File:紅磡站大堂.jpg) | 量度 | 板縫著色、燈盤、筒燈 | 近似：位置相符 |
| 大堂的光和地面 | 灰白磨光石地，映出玻璃牆、天窗、燈、紅盒和柱；光由東牆和天窗進來，上層樓板下面變暗變暖；柱腳、座椅和閘機下有影 | [2022-05](https://commons.wikimedia.org/wiki/File:Hung_Hom_Station_concourse_2022_05_part3.jpg)、[2023-11](https://commons.wikimedia.org/wiki/File:HK_紅磡_Hung_Hom_暢運道_Cheong_Wan_Road_紅磡站_Hung_Hom_Station_大堂_concourse_November_2023_R12S_02.jpg)、[2026-03](https://commons.wikimedia.org/wiki/File:紅磡站大堂.jpg) | 照片 | 全在表面：地面逐點算反射線碰到大堂哪一部分；沒有改檢視器的燈 | 近似：三張照片的曝光不同，取中間；倒影沒有人和座椅 |
| 上層樓板 | 頂 3.95 米，邊緣兩段淺弧，白色弧形封邊有一排圓燈，綠色玻璃欄板；中間有橢圓開口；西邊是食店 | [2022-05](https://commons.wikimedia.org/wiki/File:Hung_Hom_Station_concourse_2022_05_part3.jpg)、[2026-03](https://commons.wikimedia.org/wiki/File:紅磡站大堂.jpg) | 量度 | 樓板輪廓和 `railing`；南段和開口是推斷 | 近似：北段弧線相符；開口和食店佈置是推斷 |
| 紅色長盒 | 貼着東面玻璃，內面 z 17.6 米，高 3.9 米，深紅板、圓風口、白色和粉紅斜紋；七部售票機在白框內 | [2022-05](https://commons.wikimedia.org/wiki/File:Hung_Hom_Station_concourse_2022_05_part3.jpg)、[2026-03](https://commons.wikimedia.org/wiki/File:紅磡站大堂.jpg)、[2026-07](https://commons.wikimedia.org/wiki/File:HK_Hung_Hom_MTR_Station_concourse_0950am_July_2026_N13P_503.jpg) | 量度 | 盒、風口、機身；地圖和海報是自己畫的圖案 | 近似：位置和顏色相符；機數可能差一部 |
| 閘機、座椅、梯井和升降機 | 南閘機 x −58.3 米六部，北閘機 x 33 米四部；五座一排的黑色座椅，鋼扶手、彎腳；扶手電梯井是灰色鋼板，下面暗，旁邊一道深紅矮牆；綠玻璃升降機 | [2026-07](https://commons.wikimedia.org/wiki/File:HK_Hung_Hom_MTR_Station_concourse_0950am_July_2026_N13P_502.jpg)、[2026-03](https://commons.wikimedia.org/wiki/File:紅磡站大堂.jpg)、[平面圖](https://www.mtr.com.hk/archive/en/services/layouts/huh.pdf) | 照片 | `escalator`、`railing`；中間的閘機按平面圖 | 近似：南北兩組相符，中間一組和梯井深度是推斷 |
| 樓板下的店舖 | 後退約 4.7 米的一列窄店，逐間不同：食品、便利店、成衣、糕餅、玩具，有些落了通花捲閘而裏面亮燈；之間是白牆 | [2026-07](https://commons.wikimedia.org/wiki/File:HK_Hung_Hom_MTR_Station_concourse_0950am_July_2026_N13P_502.jpg) | 照片 | `shopfront` 七種配搭，招牌只做亮色塊，不寫店名 | 近似：店的種類按照片，次序和闊度是推斷 |
| 大堂的字 | 深藍吊牌兩行一組，連箭嘴、列車、輪椅、男女、綠色「出 EXIT」和 C2、A、D 方塊：「屯馬綫」「屯門/烏溪沙」「置富都會」「洗手間」；下面立着的資料牌字太小，留空行；上層欄邊暖白毛筆字「遇見小麵 XIAO NOODLES」，欄板上有彩色貼膜 | [2025-07](https://commons.wikimedia.org/wiki/File:HK_紅磡站_Hung_Hom_Station_concourse_n_sign_n_visitors_July_2025_N13P_01.jpg)、[2026-07](https://commons.wikimedia.org/wiki/File:HK_Hung_Hom_MTR_Station_concourse_0950am_July_2026_N13P_502.jpg) | 照片 | 照片讀得到的字；貼膜的食物是自己畫的 | 近似：字相符，部分牌的位置是推斷 |
| 出口牌和方向牌 | C1 牌寫「紅磡站 C1」「服務時間 Service hours」，時間表留空行；方向牌剛好一格闊，不過立柱，有箭嘴、列車、黃色升降機和兩條線名 | [2026-07](https://commons.wikimedia.org/wiki/File:HK_Hung_Hom_MTR_Station_0950am_July_2026_N13P_806.jpg)、[2026-10](https://commons.wikimedia.org/wiki/File:HK_YTM_KTD_紅磡_Hung_Hom_MTR_Station_暢運道_Cheong_Wan_Road_October_2026_N13P_02.jpg) | 照片 | 自己畫的貼面 | 近似：字相符；C2 牌照 C1 做 |
| 屋面舊痕 | 灰白舊屋面，坡腳較暖較暗；每 1.49 米一道縫，波峰灰色蓋板，每個波谷一條連續的深啡污漬，偶有換過的板；南端波谷一排去水口 | [2021-02](https://commons.wikimedia.org/wiki/File:Hung_Hom_Station_exterior_20210223_182834.jpg)、地政總署三維模型、[衛星圖](https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer) | 照片 | 屋面著色器，遠景也有 | 近似：形式相符，污漬的位置由種子決定 |
| 夜景 | 大堂就是燈：高窗發白光，玻璃牆保持青綠；屋頂邊、外柱和不鏽鋼帶被前地的燈照成淺灰 | [2022-05](https://commons.wikimedia.org/wiki/File:2022年5月-紅磡站夜景.jpg)、[2022-11](https://commons.wikimedia.org/wiki/File:HK_MTR_紅磡站_Hung_Hom_Station_concourse_November_2022_Px3_01.jpg) | 照片 | 室內材質在 `night` 視角發光 | 近似：沒有街燈和四周樓宇 |

## 差異清單

由沒有參與建模的複核者，把模型和這裡有日期的實景照片並排比對後填寫（`npm run match`，標準見 studio/QUALITY.md）。

實景狀態 2026-10

建模者 建模子代理（Claude Opus 5.6）

草模對照 2027-01-02，6 張照片：牆頂以上的玻璃在兩端退到鋼管後面，鋼管和肋腳露在外面；玻璃改成較深較透，鋼肋、柱和百葉由偏藍改成中性灰；南端誤開的天窗補回實頂；草綠板調暗；南牆立柱按百葉兩邊重新分格。

交付版本 68569403030e8b187cff：#2 #18 #19 #20 #22 #23 #24

### 複核輪次

| 輪次 | 複核者 | 模型版本 | 行人視角 |
|---|---|---|---|
| 1 | 獨立複核子代理（Claude Opus 5.6） | 6dcc0d8a9ba015d725bf | 街上 7、近牆 5 |
| 2 | 獨立複核子代理（Claude Opus 5.6），與第 1 輪同一個 | c3689631bbf09ab807e9 | 街上 7、近牆 5 |

### 逐項結論

| 標準 | 結論 | 依據 |
|---|---|---|
| 地圖遠看 | 合格 | [2022-05-20](https://commons.wikimedia.org/wiki/File:Hung_Hom_Station_exterior_2022_05_part1.jpg) 九道不對稱的波浪屋頂、北端上翹的長挑簷、深綠玻璃和青綠圍板的分塊與照片一致；屋頂比官方俯視圖偏白（見輕微差異）（沿用第 1 輪） |
| 街上看 | 合格 | [2026-10-28](https://commons.wikimedia.org/wiki/File:HK_YTM_KTD_紅磡_Hung_Hom_MTR_Station_暢運道_Cheong_Wan_Road_October_2026_N13P_02.jpg) 北面轉角的導向牌、懸挑燈箱、玻璃倒影、灰石鋪地和 195 接得上；東面圍板已分段，圖案放大，直拉手與 191 相符。餘下都是輕微。南端只有 193 夜景一角，這輪沒有再開；西面沒有照片，兩處不當作看過 |
| 走近看 | 不合格 | 磚鋪地改好了，但北面、南面的金屬門走近看像深啡木紋門，材料認錯 |
| 體量與比例 | 不合格 | 東面九個波、十條柱和屋脊、波谷高度與官方正視圖相符；但北面玻璃牆頂約在 9 米，官方約 10 米，牆頂和簷底之間多出一條淺色空帶（沿用第 1 輪） |
| 金屬 | 不合格 | 圓筒門的不鏽鋼合格；北面金屬門像白色膠板，沒有照片裏的拉絲和倒影（沿用第 1 輪） |
| 玻璃 | 不合格 | 看得到室內，但整面是均勻的灰綠薄膜；195 裏上半映着天空和簷底、下半深綠，逐塊不同（沿用第 1 輪） |
| 石材磚瓦 | 照片不足 | 未量色。西面清水混凝土牆沒有任何照片可比；要西面或平台上望過來的近年照片。磚鋪地的差異列在 near（沿用第 1 輪） |
| 標誌構件 | 合格 | [2021-02-23](https://commons.wikimedia.org/wiki/File:Hung_Hom_Station_exterior_20210223_182834.jpg) 紅色圓盤的位置、大小和窗格與 262 相符，257 夜景亦發光；北端燈箱位置與 195 相符。按專案規定不畫港鐵符號，不算差異。圓盤在 2026 年是否仍在，照片未能證實 |
| 入口與地面層 | 合格 | [2026-10-28](https://commons.wikimedia.org/wiki/File:HK_YTM_KTD_紅磡_Hung_Hom_暢運道_Cheong_Wan_Road_MTR_Station_mall_n_exit_and_entrance_October_2026_N13P_02.jpg) 圓筒門、兩道不鏽鋼環夾白帶、黑色顯示屏、紅色防撞條、門內大堂和右邊指示板都在，走得進去；門頂字的差異另列輕微（沿用第 1 輪） |
| 室內 | 不合格 | 氣氛、店舖、電梯井、吊牌都明顯接近照片；但新做的地面倒影有硬邊鋸齒色帶，in12、in44、in49 三個角度都看得到，像一級級梯級 |
| 綠植 | 照片不足 | 193 夜景只見棚尾一小叢植物，官方無日期貼圖在東面南段有矮灌木，模型沒有；缺一張近年日間的南段東面照片，定不了樹種、大小和是否仍在（沿用第 1 輪） |
| 周邊 | 不合格 | 大樓外只有一片淡出的紅磚地；照片裏緊貼的的士站長棚、行車道、欄杆和接到外牆的有蓋通道都沒有（沿用第 1 輪） |

### 差異

| 部位 | 項目 | 照片 | 實景 | 模型 | 嚴重度 | 處理 | 輪次 | 狀態 |
|---|---|---|---|---|---|---|---|---|
| 東面近北端的港鐵標誌 | 標誌構件 | [2021-02-23](https://commons.wikimedia.org/wiki/File:Hung_Hom_Station_exterior_20210223_182834.jpg) | 玻璃牆上一個大紅色圓形發光標誌，白色港鐵符號；257、259、261、264 同一位置都有 | 同一位置只有玻璃，北端也沒有 195 裏的懸挑方形燈箱標誌 | 嚴重 | 照 262 的窗格定位，加一個有厚度的紅色圓盤和白色符號，夜間自發光；北面轉角照 195（2026-10）加懸挑方形雙面燈箱。圓盤最後見於 2022 年，2026 年是否仍在要再找一張東面照片確認 | 1→2 | 複核者確認已修正 |
| 大堂整體光線和地面 | 室內 | [2026-03-19](https://commons.wikimedia.org/wiki/File:紅磡站大堂.jpg) | 淺灰米色磨光石地，映出天窗、燈點和人影；簷底暖色，明暗對比強 | 主要的已改好：地面有柱、燈和天窗的倒影，天花轉暖，鋪位有暖光，不再像未打燈的草模。餘下是天花偏黃，照片是灰米色；夾層下和鋼肋背光面仍比照片亮 | 輕微 | 天花飽和度減一些，保留暖光只在燈點附近；夾層底和店前再壓暗一級 | 1 | 建模者稱已處理 |
| 夾層下的店舖 | 室內 | [2026-07-01](https://commons.wikimedia.org/wiki/File:HK_Hung_Hom_MTR_Station_concourse_0950am_July_2026_N13P_502.jpg) | 一排窄店：便利店、食肆、落閘的鋪位，暖光、發光店招、貨架密，閘是通花捲閘 | 同一款衣架店和空的咖啡座反覆出現，淺米色牆，實心灰捲閘，沒有發光店招 | 一般 | 照 in14、in49 逐個開間重排：通花閘、冷櫃、零食架、暖色燈箱；店招只寫讀得到的字，其餘留無字發光色塊。可用共用櫥窗道具，但逐間換種子 | 1 | 建模者稱已處理 |
| 扶手電梯井 | 室內 | [2026-03-19](https://commons.wikimedia.org/wiki/File:紅磡站大堂.jpg) | 井口內是並排的金屬扶手電梯，深色梯級一路落下 | 前面的井底填滿紅磚鋪地紋理，像一個磚坑；扶手電梯只在遠端露出扶手 | 一般 | 地面鋪地在井口挖空，井底改深色；扶手電梯的梯級和側板由井口一直做到井底 | 1 | 建模者稱已處理 |
| 北面牆頂和簷底的接口 | 體量與比例 | [2021-05-15](https://commons.wikimedia.org/wiki/File:Hung_Hom_Station_15-05-2021.jpg) | 玻璃和百葉一直上到橫向大圓管底下，圓管在簷底外露，接口是深色 | 玻璃停在約 9 米，上面是一條淺米色空帶，露出室內天花和鋸齒形肋腳；看不到完整的圓管 | 一般 | 北面玻璃和百葉的頂提高到約 10 米，窗排按官方正視圖重分；牆頂以上用深色玻璃或收邊封住，圓管放在牆頂外側看得見。南面同樣核對；保留原因：北牆頂維持 9 米：211（2022-10）和 257（2022-05）用解出的機位量度都是約 9 米，官方貼圖比照片高約百分之七。牆頂以上已用深色玻璃和深色簷底封住，圓管在牆外看得見 | 1 | 保留 |
| 東面青綠圍板 | 街上看 | [2021-02-23](https://commons.wikimedia.org/wiki/File:Hung_Hom_Station_exterior_20210223_182834.jpg) | 青綠板是分段的大幅平板，白色花枝圖案橫跨大半幅；段與段之間有亮燈的店面和玻璃 | 兩條各四十多米長的連續青綠板，粗灰柱等距分格，圖案細小，中間沒有店面 | 一般 | 照 262、191 和官方東立面定每段起止，中間換回玻璃和亮燈店面；圖案放大到板寬約七成；減去照片沒有的粗柱。191、262 是 2021 至 2022 年，南段要再找近年照片；保留原因：分段、圖案大小和立柱已照 191、262 改好；沒有換成店面，因為 264（2022-05）和 191（2022-11）同一位置都是連續的青綠板，店面只見於 2021-02 的 262 | 1 | 保留 |
| 東、北面玻璃幕牆 | 玻璃 | [2026-10-28](https://commons.wikimedia.org/wiki/File:HK_YTM_KTD_紅磡_Hung_Hom_MTR_Station_暢運道_Cheong_Wan_Road_October_2026_N13P_02.jpg) | 上半清楚映出天空和波紋簷底，下半深綠，逐塊明暗不同，裏面隱約見燈柱和發光店名 | 每塊同一種灰綠半透明，沒有天空和對面樓的倒影，室內像蒙了一層霧 | 一般 | 玻璃加環境反射和掠射角增強，底色改深綠，每塊輕微改變法線和明度；降低乳白感。夜間保持通透 | 1 | 建模者稱已處理 |
| 東面的士站和路面 | 周邊 | [2021-02-23](https://commons.wikimedia.org/wiki/File:Hung_Hom_Station_exterior_20210223_182834.jpg) | 外牆前是紅磚行人路、欄杆、行車道、的士站長條棚和路面標線；191 有有蓋通道接到外牆 | 只有紅磚地向外淡出，沒有棚、欄杆、路緣和標線 | 一般 | 至少做緊貼大堂的的士站長棚、接到外牆的有蓋通道、路緣和欄杆；路面若由地圖地面層提供，要在地圖視角確認接得上。棚和欄杆可用共用道具；保留原因：的士站長棚、欄杆、路緣、行車道和有蓋行人路屬街區 east-tst，接口已交給街區，街區併入後接上 | 1 | 保留 |
| 北面百葉下的金屬門 | 金屬 | [2026-10-28](https://commons.wikimedia.org/wiki/File:HK_YTM_KTD_紅磡_Hung_Hom_MTR_Station_暢運道_Cheong_Wan_Road_October_2026_N13P_02.jpg) | 一排拉絲不鏽鋼門，偏暖，有直向倒影、門縫、鎖和小告示 | 平塗灰白板，只有幾條直縫，沒有反光 | 一般 | 換成拉絲不鏽鋼材質（低飽和暖灰、各向反光、每扇略有色差），貼圖加鎖孔、把手和無字告示；百葉同時由冷灰改成 259 的暖灰褐 | 1 | 建模者稱已處理 |
| 北面東端的導向牌 | 街上看 | [2026-10-28](https://commons.wikimedia.org/wiki/File:HK_YTM_KTD_紅磡_Hung_Hom_MTR_Station_暢運道_Cheong_Wan_Road_October_2026_N13P_02.jpg) | 深藍牌剛好填滿轉角第一塊玻璃的寬度，貼在玻璃面；有箭嘴、列車、升降機圖示和兩條綫名 | 牌跨過直框，字被窗框切開，綫名偏大，這個角度看不到列車和升降機圖示 | 一般 | 牌移到轉角第一格、貼在玻璃外面並對齊窗框；補列車和黃色升降機圖示，綫名縮回原來比例 | 1 | 建模者稱已處理 |
| 大堂吊牌 | 室內 | [2025-07-26](https://commons.wikimedia.org/wiki/File:HK_紅磡站_Hung_Hom_Station_concourse_n_sign_n_visitors_July_2025_N13P_01.jpg) | 左牌有列車圖示、屯馬綫、屯門/烏溪沙、綠底「出 EXIT」和淺色 C2 方塊；右牌有輪椅、男女圖示和綠色出口；字帶米黃色；下面有指示立牌 | 左牌只有屯馬綫、C2、置富都會，右牌只有洗手間和 A D；沒有圖示、沒有綠色出口、這塊牌沒有屯門/烏溪沙；字純白 | 一般 | 照 in49 重畫兩塊牌的貼圖，補圖示、綠色出口方塊和方向字，字色改米黃；柱之間加指示立牌，讀不清的字留空 | 1 | 建模者稱已處理 |
| 遇見小麵店招和夾層欄板 | 室內 | [2026-07-01](https://commons.wikimedia.org/wiki/File:HK_Hung_Hom_MTR_Station_concourse_0950am_July_2026_N13P_502.jpg) | 粗毛筆體立體發光字，暖白色；玻璃欄板有同店的圖案和店名，in12 另有 McCafé 深色欄板 | 店招用普通黑體，白字紅邊；欄板全是空白綠玻璃 | 一般 | 店招按照片描出毛筆字形，側面改暖白發光；欄板加店名貼圖，食物廣告用原創佔位圖 | 1 | 建模者稱已處理 |
| 「服務時間」「Service hours」 | 街上看 | [2026-07-01](https://commons.wikimedia.org/wiki/File:HK_Hung_Hom_MTR_Station_concourse_0950am_July_2026_N13P_502.jpg) | 看過的照片裏讀不到這兩句 | 模型寫有這兩句 | 一般 | 補一張讀得到這兩句的有日期照片作出處，否則刪去 | 1 | 建模者稱已處理 |
| 北面行人路鋪地 | 走近看 | [2026-10-28](https://commons.wikimedia.org/wiki/File:HK_YTM_KTD_紅磡_Hung_Hom_MTR_Station_暢運道_Cheong_Wan_Road_October_2026_N13P_02.jpg) | 較大的紅磚，夾一片灰色條紋石和弧形深色帶，另有黃色觸覺引路帶 | 全片同一種細磚，顏色偏啡，沒有引路帶和灰石 | 輕微 | 鋪地貼圖換磚的大小和顏色，照 195 加黃色引路帶和灰石區；不加面數 | 1 | 建模者稱已處理 |
| 圓筒門上的站名 | 入口與地面層 | [2026-10-28](https://commons.wikimedia.org/wiki/File:HK_YTM_KTD_紅磡_Hung_Hom_暢運道_Cheong_Wan_Road_MTR_Station_mall_n_exit_and_entrance_October_2026_N13P_02.jpg) | 站名左邊有港鐵符號，英文是無襯線字，和中文靠近 | 沒有符號，英文是細的襯線字，離中文遠 | 輕微 | 英文改無襯線、略加粗並靠近中文，左邊補符號；保留原因：英文已改無襯線、加粗並靠近中文；左邊的港鐵符號按專案規定不畫 | 1 | 保留 |
| 屋頂顏色和波谷污漬 | 地圖遠看 | [2021-02-23](https://commons.wikimedia.org/wiki/File:Hung_Hom_Station_exterior_20210223_182834.jpg) | 屋面灰白帶舊；官方俯視圖（無日期）偏米黃，波谷有連續的深褐積污 | 屋面很白，波谷只有斷續的淡污點 | 輕微 | 屋面底色略暗略暖，波谷污漬加深並連成帶；只改貼圖 | 1 | 建模者稱已處理 |
| 候車椅 | 室內 | [2026-07-01](https://commons.wikimedia.org/wiki/File:HK_Hung_Hom_MTR_Station_concourse_0950am_July_2026_N13P_502.jpg) | 黑色連排椅，有金屬扶手和弧形椅腳 | 方形黑板拼成，沒有扶手，椅腳是直塊 | 輕微 | 換成有扶手和金屬腳的連排椅，可做成共用道具 | 1 | 建模者稱已處理 |
| 大堂地面倒影（這輪新出現） | 室內 | [2023-11-11](https://commons.wikimedia.org/wiki/File:HK_紅磡_Hung_Hom_暢運道_Cheong_Wan_Road_紅磡站_Hung_Hom_Station_大堂_concourse_November_2023_R12S_02.jpg) | 整片均勻的淺灰磨光石地，倒影是柔和的直向光痕，沒有色塊邊界 | 地面中間一條米黃色區，邊緣呈梯級狀鋸齒，和旁邊灰白區硬生生分開；in49 裏像一級級台階，近紅牆一大片粉紅 | 一般 | 倒影貼圖加大模糊並隨距離淡出，取消米黃和灰白之間的硬邊，強度減低；底色統一用淺灰石，紅牆的染色只留牆腳一小段 | 2 | 建模者稱已處理 |
| 北面和南面百葉下的金屬門 | 走近看 | [2026-10-28](https://commons.wikimedia.org/wiki/File:HK_YTM_KTD_紅磡_Hung_Hom_MTR_Station_暢運道_Cheong_Wan_Road_October_2026_N13P_02.jpg) | 淺色偏暖的拉絲不鏽鋼，面上有明亮倒影 | 深啡色直紋，近看像木皮門；把手、鎖和告示已有 | 一般 | 底色改成淺暖灰、飽和度大減，直紋對比減弱並改細，加金屬反光；門縫由粗黑線改細 | 2 | 建模者稱已處理 |
| 由室內望出去的東面玻璃（這輪新出現） | 室內 | [2026-03-19](https://commons.wikimedia.org/wiki/File:紅磡站大堂.jpg) | 透明，清楚看到外面的樓和天橋 | 淡白藍色，上面浮着一格格方塊樓影 | 輕微 | 倒影只放在玻璃外面，室內一側改為透明 | 2 | 建模者稱已處理 |
| 青綠圍板 | 街上看 | [2021-02-23](https://commons.wikimedia.org/wiki/File:Hung_Hom_Station_exterior_20210223_182834.jpg) | 兩段青綠板之間有一個亮燈店面（2021 年）；191 夜景裏花枝圖案仍是白色，直拉手是銀色 | 段與段之間只有窄縫，沒有店面；夜間圖案變成深色，直拉手日間是黑色 | 輕微 | 中間一段換成亮燈店面，先找近年照片確認；夜間圖案保持淺色，拉手改不鏽鋼；保留原因：夜間圖案已保持淺色，直拉手已改不鏽鋼；兩段之間不加店面，較新的 264（2022-05）和 191（2022-11）都沒有，只有 2021-02 的 262 有 | 2 | 保留 |
| 北面玻璃頂和簷底之間 | 街上看 | [2026-10-28](https://commons.wikimedia.org/wiki/File:HK_YTM_KTD_紅磡_Hung_Hom_MTR_Station_暢運道_Cheong_Wan_Road_October_2026_N13P_02.jpg) | 玻璃和百葉直上到波紋簷底，中間沒有淺色帶；257 夜景只有一線燈光 | 仍有一條淺米色帶和鋸齒形肋腳；圓管已看得見 | 輕微 | 玻璃頂升到簷底，或用深色收邊封住淺色帶 | 2 | 建模者稱已處理 |
| 北面行人路 | 街上看 | [2026-10-28](https://commons.wikimedia.org/wiki/File:HK_YTM_KTD_紅磡_Hung_Hom_MTR_Station_暢運道_Cheong_Wan_Road_October_2026_N13P_02.jpg) | 黃色觸覺引路帶橫過紅磚路 | 已有灰石區和深色弧帶，這個角度看不到黃色引路帶 | 輕微 | 照 195 補黃色引路帶 | 2 | 建模者稱已處理 |
| 紅色圓盤和燈箱的側邊 | 標誌構件 | [2022-05-14](https://commons.wikimedia.org/wiki/File:2022年5月-紅磡站夜景.jpg) | 圓盤側邊窄而暗；195 的燈箱較薄 | 圓盤有一圈厚白邊，側看像白色圓餅；燈箱偏厚，底面全黑 | 輕微 | 圓盤減薄，側邊改深灰金屬；燈箱減薄，底面改淺色 | 2 | 建模者稱已處理 |

### 招牌和文字

| 模型上的文字 | 結論 | 依據 |
|---|---|---|
| 紅磡站 | 照片讀得到 | [2026-10-28](https://commons.wikimedia.org/wiki/File:HK_YTM_KTD_紅磡_Hung_Hom_暢運道_Cheong_Wan_Road_MTR_Station_mall_n_exit_and_entrance_October_2026_N13P_02.jpg) |
| Hung Hom Station | 照片讀得到 | [2026-10-28](https://commons.wikimedia.org/wiki/File:HK_YTM_KTD_紅磡_Hung_Hom_暢運道_Cheong_Wan_Road_MTR_Station_mall_n_exit_and_entrance_October_2026_N13P_02.jpg) |
| 屯馬綫 | 照片讀得到 | [2026-10-28](https://commons.wikimedia.org/wiki/File:HK_YTM_KTD_紅磡_Hung_Hom_MTR_Station_暢運道_Cheong_Wan_Road_October_2026_N13P_02.jpg) |
| Tuen Ma Line | 照片讀得到 | [2026-10-28](https://commons.wikimedia.org/wiki/File:HK_YTM_KTD_紅磡_Hung_Hom_MTR_Station_暢運道_Cheong_Wan_Road_October_2026_N13P_02.jpg) |
| 屯門/烏溪沙 | 照片讀得到 | [2025-07-26](https://commons.wikimedia.org/wiki/File:HK_紅磡站_Hung_Hom_Station_concourse_n_sign_n_visitors_July_2025_N13P_01.jpg) |
| Tuen Mun / Wu Kai Sha | 照片讀得到 | [2025-07-26](https://commons.wikimedia.org/wiki/File:HK_紅磡站_Hung_Hom_Station_concourse_n_sign_n_visitors_July_2025_N13P_01.jpg) |
| EXIT | 照片讀得到 | [2025-07-26](https://commons.wikimedia.org/wiki/File:HK_紅磡站_Hung_Hom_Station_concourse_n_sign_n_visitors_July_2025_N13P_01.jpg) |
| 置富都會 | 照片讀得到 | [2025-07-26](https://commons.wikimedia.org/wiki/File:HK_紅磡站_Hung_Hom_Station_concourse_n_sign_n_visitors_July_2025_N13P_01.jpg) |
| Fortune Metropolis | 照片讀得到 | [2025-07-26](https://commons.wikimedia.org/wiki/File:HK_紅磡站_Hung_Hom_Station_concourse_n_sign_n_visitors_July_2025_N13P_01.jpg) |
| 洗手間 | 照片讀得到 | [2025-07-26](https://commons.wikimedia.org/wiki/File:HK_紅磡站_Hung_Hom_Station_concourse_n_sign_n_visitors_July_2025_N13P_01.jpg) |
| Toilets | 照片讀得到 | [2025-07-26](https://commons.wikimedia.org/wiki/File:HK_紅磡站_Hung_Hom_Station_concourse_n_sign_n_visitors_July_2025_N13P_01.jpg) |
| AD出 | 照片讀得到 | [2025-07-26](https://commons.wikimedia.org/wiki/File:HK_紅磡站_Hung_Hom_Station_concourse_n_sign_n_visitors_July_2025_N13P_01.jpg) |
| 東鐵綫 | 照片讀得到 | [2026-10-28](https://commons.wikimedia.org/wiki/File:HK_YTM_KTD_紅磡_Hung_Hom_MTR_Station_暢運道_Cheong_Wan_Road_October_2026_N13P_02.jpg) |
| East Rail Line | 照片讀得到 | [2026-10-28](https://commons.wikimedia.org/wiki/File:HK_YTM_KTD_紅磡_Hung_Hom_MTR_Station_暢運道_Cheong_Wan_Road_October_2026_N13P_02.jpg) |
| 車票 | 照片讀得到 | [2023-11-11](https://commons.wikimedia.org/wiki/File:HK_紅磡_Hung_Hom_暢運道_Cheong_Wan_Road_紅磡站_Hung_Hom_Station_大堂_concourse_November_2023_R12S_02.jpg) |
| Tickets | 照片讀得到 | [2023-11-11](https://commons.wikimedia.org/wiki/File:HK_紅磡_Hung_Hom_暢運道_Cheong_Wan_Road_紅磡站_Hung_Hom_Station_大堂_concourse_November_2023_R12S_02.jpg) |
| 客務中心 | 照片讀得到 | [2026-07-01](https://commons.wikimedia.org/wiki/File:HK_Hung_Hom_MTR_Station_concourse_0950am_July_2026_N13P_502.jpg) |
| Customer Service Centre | 照片讀得到 | [2026-07-01](https://commons.wikimedia.org/wiki/File:HK_Hung_Hom_MTR_Station_concourse_0950am_July_2026_N13P_502.jpg) |
| 遇見小麵 | 照片讀得到 | [2026-07-01](https://commons.wikimedia.org/wiki/File:HK_Hung_Hom_MTR_Station_concourse_0950am_July_2026_N13P_502.jpg) |
| XIAO NOODLES | 照片讀得到 | [2026-07-01](https://commons.wikimedia.org/wiki/File:HK_Hung_Hom_MTR_Station_concourse_0950am_July_2026_N13P_502.jpg) |
| 服務時間 | 照片讀得到 | [2026-07-01](https://commons.wikimedia.org/wiki/File:HK_Hung_Hom_MTR_Station_0950am_July_2026_N13P_806.jpg) |
| Service hours | 照片讀得到 | [2026-07-01](https://commons.wikimedia.org/wiki/File:HK_Hung_Hom_MTR_Station_0950am_July_2026_N13P_806.jpg) |

### 量色

| 材料 | 照片 | 照片顏色 | 模型顏色 | 差別 | 說明 |
|---|---|---|---|---|---|
| 屋面 | [2021-02-23](https://commons.wikimedia.org/wiki/File:Hung_Hom_Station_exterior_20210223_182834.jpg) | #b7c2c4 | #b9c7cd | 接近 | — |
| 東面玻璃 | [2021-02-23](https://commons.wikimedia.org/wiki/File:Hung_Hom_Station_exterior_20210223_182834.jpg) | #4b524b | #304946 | 色相差 41°，同屬偏綠；太乾淨：大片深淺起伏 3.2，照片 7.0，缺污漬、水痕或修補的色差 | — |
| 青綠圍板 | [2021-02-23](https://commons.wikimedia.org/wiki/File:Hung_Hom_Station_exterior_20210223_182834.jpg) | #668841 | #6d9136 | 太鮮豔：飽和度 51，照片 42 | — |
| 大堂地面 | [2023-11-11](https://commons.wikimedia.org/wiki/File:HK_紅磡_Hung_Hom_暢運道_Cheong_Wan_Road_紅磡站_Hung_Hom_Station_大堂_concourse_November_2023_R12S_02.jpg) | #a4a8a3 | #acb0ad | 接近 | — |
| 大堂天花 | [2023-11-11](https://commons.wikimedia.org/wiki/File:HK_紅磡_Hung_Hom_暢運道_Cheong_Wan_Road_紅磡站_Hung_Hom_Station_大堂_concourse_November_2023_R12S_02.jpg) | #bca892 | #b5aea1 | 太灰：飽和度 7，照片 14 | — |

## 空間抽查

| 判據 | 起點 x,y,z | 方向 x,y,z | 最短米 | 最長米 |
|---|---|---|---|---|
| 相鄰兩支外柱之間全空，柱距一個波長 | 73.7,1.6,27.09 | -1,0,0 | 15.2 | 16.2 |
| 外柱和玻璃牆的立柱之間留有行人路 | 70.88,1.6,26.8 | 0,0,-1 | 2.4 | 2.9 |
| 北端挑出的簷底在行人頭上很高 | 80,1.6,10 | 0,1,0 | 8.5 | 11 |

## 現況

- 細節階段完成；獨立覆核兩輪，第二輪沒有嚴重差異，餘下的由建模者一次過修正，沒有第三輪。新舊盲比 11 比 2 選新版。大堂可以由街上經 C1、C2、C3 走進去。
- **只有官方模型的部分**：整幅西牆、南牆的分格和百葉。西牆 8.1 米以下被舊車站遮住。
- **推斷**：C3 入口的樣子和位置、南段舖位分格、上層南半段和橢圓開口、兩條樓梯的走向、梯井深度、中間一組閘機、升降機以南的圍欄、C2 出口牌的準確位置。
- **有日期的東西**：綠色膠膜是 2022-11 的樣子，之後沒有找到舖位外面的照片；2021-02 那張牆腳的白色圍板沒有做，因為 2022-05 的照片已經沒有。
- 地圖近景的梯井用平面蓋住，因為街區的平台就在 y 0；單體檢視才挖下去。
- 鋼管、鋼肋和柱不用 `weather`：它把有蓋的地方一律變暗，室內的鋼會黑一截白一截。百葉和金屬板同樣原因不用。簷底、屋頂邊、外盒和西牆有用。
- 單體檢視的紅磚地四邊淡出；地圖上不出現，由街區 `east-tst` 接上。它取代街區的簡化樓 33613722。
- 鐵路公司和商店的標誌不做；北角的紅燈牌和方燈箱做實體和燈，不畫標誌。
- 的士站簷篷、有蓋行人路、欄杆、路緣和行車路不在這座裏，屬街區 `east-tst`；接口（位置、闊度）已交給街區。
- 大堂地面的倒影是著色器畫的：屋頂、路邊、上層和柱逐層疊上去，邊緣隨距離化開，只用灰色，紅色只在紅牆腳。人和店舖招牌不在倒影裏。
- 北面的黃色引路帶和灰石只在單體檢視的地面上；地圖上的行人路由街區負責。
- 像不像（自評，5 分滿）：東北面 2022-05 4、東面 2021-02 4、北面 2022-10 4、東北角夜景 2022-05 4、入口夜景 2022-11 4、大堂望南 2022-05 4、大堂望北 2026-03 4、大堂由 C1 望南 2023-11 4、大堂指示牌 2025-07 4、北面近看 2026-10 3.5、C1 入口 2026-10 4。最大的差距是沒有人和真廣告，玻璃映的是示意樓群，北面沒有路和車站設施。
- 用時：草模約 30 分鐘，細節階段約 50 分鐘，第一輪修改約 40 分鐘，第二輪後的修正約 30 分鐘；token 數沒有量度。
