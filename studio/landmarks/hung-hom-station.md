# hung-hom-station · 工作筆記

流程見 [AGENTS.md](../../AGENTS.md)。

## 範圍

紅磡站 C 出口的大堂（暢運道，平台層），重現 2022 至 2026 年的面貌。包括整幅波浪屋頂、鋼管和鋼肋、外柱、四面牆、轉門、牆前的舖位外盒，以及隔着玻璃看到的大堂地面和上層樓板。不包括四周的平台、行車路、的士站簷篷、行人天橋和後面的停車場，它們屬於街區 `east-tst`。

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
| 轉門 | [2023-11](https://commons.wikimedia.org/wiki/File:HK_紅磡站_Hung_Hom_Station_C_exit_and_entrance_Cheong_Wan_Road_November_2023_R12S_01.jpg) | 圓筒門框、門上的站名 | 清楚 |
| 北面玻璃近看 | [2026-10](https://commons.wikimedia.org/wiki/File:HK_YTM_KTD_紅磡_Hung_Hom_MTR_Station_暢運道_Cheong_Wan_Road_October_2026_N13P_02.jpg) | 玻璃的綠色、反射、壓型鋼板簷底 | 清楚 |
| 年份和建築師 | [維基百科](https://en.wikipedia.org/wiki/Hung_Hom_station) | Foster and Partners 設計，1998 年完成 | 二手；建築師網站讀不到，未核對 |

**量法**：七張照片（2021-02、2021-03、2022-05 兩張、2022-10、2022-11 兩張）用同一組點一起解機位，平均誤差 0.7 至 1.5 像素。已知的只有官方模型的平面、北端高度和一張街上照片的眼高；解出來的波峰、波谷和官方剖面相差不超過約 0.2 米，所以開間、肋距、管徑和玻璃行高由照片讀出。

還缺甚麼：西面和南面沒有日間照片；屋頂只有官方模型的貼圖；南半段地面層在 x −25 以南看不清楚。

## 特徵表

| 特徵 | 必須做到 | 出處 | 依據 | 做法 | 結果 |
|---|---|---|---|---|---|
| ★ 連續波浪屋頂 | 九個波峰、十個波谷，波長 16.46 米；波谷 10.85 米，波峰 13.74 米（平台面起計）；南坡短而陡，北坡長而緩，波谷是圓的 | 地政總署三維模型、[2021-02](https://commons.wikimedia.org/wiki/File:Hung_Hom_Station_exterior_20210223_182834.jpg) | 量度 | 一條量得的剖面曲線沿 x 重複 | 符合：官方屋面分段高差 0.1 米以內（南端短翹邊除外），六張照片的波形重合 |
| ★ 北端揚起挑出 | 同一緩坡在 x 83.2 米處切斷，離最後一排柱 9 米，邊高 13.2 米；南端只翹出 3.4 米，高 12.9 米 | 地政總署三維模型、[2022-10](https://commons.wikimedia.org/wiki/File:Hung_Hom_Station_car_park_2022_10_part1.jpg) | 量度 | 剖面曲線的兩個切口 | 近似：北端符合；南端短翹邊高差 0.1 至 0.3 米 |
| ★ 簷底鋼肋 | 18 條深灰鋼肋，中距 3.06 米，厚約 0.22 米；肋腳圓頭包住鋼管，底 9.5 米，向波峰收窄到約 0.45 米；肋尖伸出屋頂邊 | [2022-10](https://commons.wikimedia.org/wiki/File:Hung_Hom_Station_car_park_2022_10_part1.jpg)、[2022-05](https://commons.wikimedia.org/wiki/File:2022年5月-紅磡站夜景.jpg) | 量度 | 量得的肋底曲線，實例排列 | 近似：數目和弧線相符；照片中肋身離鋼管約 4 米處有一級收窄，未做 |
| ★ 波谷圓鋼管和柱 | 每個波谷一條橫向鋼管，直徑約 0.58 米，中心高 10 米，東端開口伸出首條肋約 1 米；下面一支灰色圓柱，直徑 0.48 米，離玻璃 3 米，柱頂收細 | [2021-02](https://commons.wikimedia.org/wiki/File:Hung_Hom_Station_exterior_20210223_182834.jpg)、[2022-05](https://commons.wikimedia.org/wiki/File:Hung_Hom_Station_exterior_2022_05_part1.jpg) | 量度 | 開口圓筒和深色內壁 | 近似：位置和管徑相符；柱頂接頭未做 |
| ★ 陡坡玻璃天窗 | 九條橫貫大堂的深綠天窗，長 45.3 米、平面闊 3 米，只到玻璃牆為止，簷篷上沒有；高出屋面，向波谷直落 | 地政總署三維模型、[2022-11](https://commons.wikimedia.org/wiki/File:HK_MTR_紅磡站_Hung_Hom_Station_square_暢運道_Cheong_Wan_Road_night_November_2022_Px3_01.jpg) | 量度 | 平玻璃和白色分格，室內見光 | 近似：位置和闊度相符；格數 30 是由屋頂貼圖點算 |
| 位置、朝向和標高 | 牆身 151.3 × 47.5 米，屋頂 160.5 × 54.4 米；長軸北偏東 5.5 度；平台面在主水平基準以上 13.7 米 | 地政總署三維模型、測高點、[2022-05](https://commons.wikimedia.org/wiki/File:Hung_Hom_Station_exterior_2022_05_part1.jpg) | 量度 | `heading`、`mapDatum` | 符合：四面牆和官方模型相差 0.1 米以內 |
| 東面玻璃牆 | 每個波 5 格，格闊 3.29 米，7 行，行高 1.24 米，頂 9 米；上面到屋頂是 1.65 米一格的高窗；深色立柱在玻璃後面，外面淺灰壓條 | [2021-02](https://commons.wikimedia.org/wiki/File:Hung_Hom_Station_exterior_20210223_182834.jpg)、[2022-11](https://commons.wikimedia.org/wiki/File:HK_MTR_紅磡站_Hung_Hom_Station_square_暢運道_Cheong_Wan_Road_night_November_2022_Px3_01.jpg) | 量度 | 真玻璃，看得到室內 | 近似：分格相符；高窗後面的支撐未做 |
| 北面和南面 | 北面玻璃中間 4 格（12.2 米）灰色百葉，下面 2.7 米是暖灰金屬板；南面 5 格百葉，位置按官方模型 | [2022-10](https://commons.wikimedia.org/wiki/File:Hung_Hom_Station_car_park_2022_10_part1.jpg)、地政總署三維模型 | 量度 | 橫百葉條、分縫金屬板 | 近似：北面相符；南面只有官方模型，未有照片核對 |
| 玻璃的顏色 | 綠色，日間外面看是深綠近黑，映天處灰藍；夜間通透 | [2026-10](https://commons.wikimedia.org/wiki/File:HK_YTM_KTD_紅磡_Hung_Hom_MTR_Station_暢運道_Cheong_Wan_Road_October_2026_N13P_02.jpg)、[2022-05](https://commons.wikimedia.org/wiki/File:Hung_Hom_Station_exterior_2022_05_part1.jpg) | 照片 | `cladding` 的 `glass`，半透明 | 近似：日間接近；夜間室內燈光未做，照片中通透得多 |
| 轉門入口 | 東面兩個，中心 x 62.8 和 −3.3 米；銀色圓筒直徑約 2.9 米，門框帶高 0.75 米，頂 3.8 米；門上玻璃白字「紅磡站 Hung Hom Station」，不放標誌 | [2023-11](https://commons.wikimedia.org/wiki/File:HK_紅磡站_Hung_Hom_Station_C_exit_and_entrance_Cheong_Wan_Road_November_2023_R12S_01.jpg)、[2022-11](https://commons.wikimedia.org/wiki/File:HK_MTR_紅磡站_Hung_Hom_Station_square_暢運道_Cheong_Wan_Road_night_November_2022_Px3_01.jpg) | 量度 | 圓筒、弧玻璃、門扇 | 近似：位置和尺寸相符；門內和指示牌未做 |
| 牆前舖位外盒 | x 11.5 至 54.3 米一段，凸出約 0.5 米，不鏽鋼頂帶 3.3 至 3.95 米，下面是青綠色板；南面由 x −14.9 米起另有一段 | [2022-11](https://commons.wikimedia.org/wiki/File:HK_MTR_紅磡站_Hung_Hom_Station_square_暢運道_Cheong_Wan_Road_night_November_2022_Px3_01.jpg)、[2021-02](https://commons.wikimedia.org/wiki/File:Hung_Hom_Station_exterior_20210223_182834.jpg) | 照片 | 金屬框和色板；凸出深度、南段終點是推斷 | 近似：位置和顏色相符；板上的圖案未做，凸出深度是推斷 |
| 西面 | 平台上 8.1 米以下被舊車站遮住；以上一條淺灰板，再上是高窗 | 地政總署三維模型、[2022-11](https://commons.wikimedia.org/wiki/File:HK_MTR_紅磡站_Hung_Hom_Station_square_暢運道_Cheong_Wan_Road_night_November_2022_Px3_01.jpg) | 量度 | 實牆、板、玻璃；沒有照片 | 近似：只按官方模型，沒有照片核對 |
| 室內 | 淺色地面；每個波谷再有三支圓柱，相距 14 米；西邊有上層樓板 | [2022-11](https://commons.wikimedia.org/wiki/File:HK_MTR_紅磡站_Hung_Hom_Station_square_暢運道_Cheong_Wan_Road_night_November_2022_Px3_01.jpg)、[2022-05](https://commons.wikimedia.org/wiki/File:2022年5月-紅磡站夜景.jpg) | 推斷 | 草模只放樓板和柱，樓板深度未核實 | 未做：只有樓板和柱，櫃位、閘機、燈和店舖留待細節階段 |

## 空間抽查

| 判據 | 起點 x,y,z | 方向 x,y,z | 最短米 | 最長米 |
|---|---|---|---|---|
| 相鄰兩支外柱之間全空，柱距一個波長 | 73.7,1.6,27.09 | -1,0,0 | 15.2 | 16.2 |
| 外柱和玻璃牆的立柱之間留有行人路 | 70.88,1.6,26.8 | 0,0,-1 | 2.4 | 2.9 |
| 北端挑出的簷底在行人頭上很高 | 80,1.6,10 | 0,1,0 | 8.5 | 11 |

## 現況

- 做到草模：體量、屋頂、鋼構、玻璃分格、入口和主色，已和照片比對。細節、室內、夜景、舊痕和地圖近景還沒有做。
- 未核實：南段外盒的終點、室內樓板的深度和高度、南面和西面的顏色。
- 屋面的舊痕和簷底剝落（2022-05 照片清楚見到）留待細節階段；屋頂和簷底現時是淨色。
- 鐵路公司標誌不做，站名只在兩個轉門上方。
- 地圖上它取代街區 `east-tst` 的簡化樓 33613722。四周路面只在單體檢視出現，邊緣是硬切，由街區的平台接上。
- 像不像（自評，5 分滿）：東北面 2022-05 3.5、東面 2021-02 3.5、北面 2022-10 4、東北角夜景 2022-05 3、轉門 2022-11 3、南端 2022-11 3.5。夜景照片只用來比形狀。
- 用時：草模階段約 30 分鐘；token 數沒有量度。
