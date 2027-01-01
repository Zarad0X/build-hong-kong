# mirador · 工作筆記

流程見 [AGENTS.md](../../AGENTS.md)。未核實的寫「未核實」，不要填造數字。

## 範圍

美麗都大廈 Mirador Mansion，尖沙咀彌敦道 54–64B 號，四面臨街：彌敦道、麼地道、東面的內街和加拿分道。重現 2020 年代中期的樣子。包括平台、塔樓、中央天井和小天井、天台、四個通道口和地面商場通道；不包括四邊的行人路、樹和地鐵站入口，那些屬街區。

模型座標：+Z 是彌敦道正面，+X 是麼地道，−X 是加拿分道，−Z 是內街。y 0 是主水平基準上 4.9 米。

## 證據

| 資料 | 連結 | 它能確立甚麼 | 可靠程度、年代 |
|---|---|---|---|
| 官方三維模型 | [官方三維模型](https://3d.map.gov.hk/)，`npm run ruler -- mirador --faces --datum 4.9` | 平面、高度、外挑、天井、天台小屋、每面的窗和冷氣機 | 尺寸可靠；貼圖沒有日期，街面那組拍於 2020-06 之後，因為謝瑞麟和六福已經不在 |
| 政府記錄 | [建築物記錄](https://www.arcgis.com/home/item.html?id=2163df5803044dc3a8f6b6054092fc71) | 塔樓 14 層、頂 55.5 mPD；平台 3 層 | 層數可靠；平台頂寫 22.4 mPD，和模型的 15.3 不符，不採用 |
| 整幢正面和南端 | [2010-01-02](https://commons.wikimedia.org/wiki/File:HK_TST_ISQUARE_mall_glass_wall_window_view_Nathan_Road_Mirador_Mansion.JPG)、[2010-01-02](https://commons.wikimedia.org/wiki/File:HK_TST_Isquare_mall_interior_glass_wall_windows_view_Nathan_Road_02.JPG) | 正面三段顏色，麼地道一邊最高三層退縮 | 隔着玻璃拍，剛翻新 |
| 西北角仰望 | [2017-06-29](https://commons.wikimedia.org/wiki/File:Mirador_Mansion_%28blue_sky%29.jpg) | 北端白牆、外挑、三段顏色 | 清楚 |
| 天台俯瞰 | [2013-08-08](https://commons.wikimedia.org/wiki/File:13-08-08-hongkong-by-RalfR-095.jpg)、[2013-08-08](https://commons.wikimedia.org/wiki/File:13-08-08-hongkong-by-RalfR-096.jpg) | 小屋、白邊天井、碟形天線；當時的紅棕地磚已不採用 | 清楚，但舊 |
| 正門、北角、加拿分道 | [2020-06-17](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_June_2020_SS2_02.jpg)、[2020-06-17](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_June_2020_SS2_06.jpg)、[2020-06-17](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_June_2020_SS2_11.jpg) | 正門位置和字、北角外挑底、北面的窗和冷氣機 | 清楚 |
| 麼地道、加拿分道店面 | [2022-06-30](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E9%BA%BC%E5%9C%B0%E9%81%93_Mody_Road_June_2022_Px3_06.jpg)、[2022-06-30](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E9%BA%BC%E5%9C%B0%E9%81%93_Mody_Road_June_2022_Px3_08.jpg)、[2022-11-29](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%8A%A0%E6%8B%BF%E5%88%86%E9%81%93_Carnarvon_Road_shop_Lee%27s_Jewellery_November_2022_Px3_02.jpg)、[2022-12-17](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%8A%A0%E6%8B%BF%E5%88%86%E9%81%93_Carnarvon_Road_Mirador_Mansion_basement_shop_Salon_Square_December_2022_Px3.jpg) | 四個舖面 | 清楚，只有這幾間 |
| 內街 | [2015-04-04](https://commons.wikimedia.org/wiki/File:Mody_Road_Looking_north_into_Bristol_Avenue.jpg) | 東面平台兩層深窗和水泥直片 | 舊 |
| 加拿分道 LALWANI、Salon Square 入口 | [2022-11-29](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%8A%A0%E6%8B%BF%E5%88%86%E9%81%93_Carnarvon_Road_shop_L_clothing_November_2022_Px3_01.jpg) | LALWANI BESPOKE TAILOR & CLOTHIERS 的字和櫥窗 | 清楚 |
| 場內通道、樓梯、升降機 | [2024-03-24](https://globalphotos.org/hk-tsim5.htm)、[2010-01-02](https://commons.wikimedia.org/wiki/File:HK_TST_night_%E7%BE%8E%E9%BA%97%E9%83%BD%E5%A4%A7%E5%BB%88_Mirador_Mansion_interior_lobby_shops.JPG) | 通道兩層高、樓上圍欄走廊、地磚；升降機停 G、1、2、3、5…15；告示寫一、二樓是商場 | 網頁的資料夾按日期分，寫 2024-03-24；相片檔內只有 2024-04-15 的修圖時間 |
| 中央天井 | [1999-06](https://www.ocf.berkeley.edu/~yoshizo/sino/hkexchange/june/mirador/mirador.html) | 白色走廊矮牆、晾衫、冷氣機 | 只有兩張 350 點闊的小圖，很舊 |
| 最新外牆 | [2026-01-20](https://commons.wikimedia.org/wiki/File:HK_YTM_TST_Tsim_Sha_Tsui_Nathan_Road_n_Humphreys_Avenue_facade_Chong_Hing_Building_January_2026_N13P.jpg) | 北端白牆有銹水，西北角的牆褪成灰紫；沒有搭棚或重髹 | 只見一角 |
| 落成年份 | [Gwulo](https://gwulo.com/node/4063) | 1959 年；佔彌敦道、麼地道、碧仙桃路、加拿分道四面 | 二手資料；1959 年的照片仍在施工 |

還缺甚麼：2023 年之後的東面、南面和天台照片；中央天井的清楚照片；建築師；2024 年之後的店舖。

## 特徵表

| 特徵 | 必須做到 | 出處 | 依據 | 做法 | 結果 |
|---|---|---|---|---|---|
| 位置與朝向 | 正面向 266°；平台約 58.4 × 59.5 米，前面闊、後面窄（南牆由 x 27.9 斜到 30.9 米） | [官方三維模型](https://3d.map.gov.hk/)，`npm run ruler -- mirador --faces --datum 4.9` | 量度 | 平面多邊形 | 符合。牆差 0.2 米以內 |
| 總高、層數、層高 | 共 17 層：平台 3 層（地下、一、二樓）至 10.4 米，塔樓 14 層，每層 2.907 米，天台 51.1 米，女兒牆 52.1 米，最高小屋 55.9 米 | [官方三維模型](https://3d.map.gov.hk/)，`npm run ruler -- mirador --faces --datum 4.9`；[建築物記錄](https://www.arcgis.com/home/item.html?id=2163df5803044dc3a8f6b6054092fc71) | 量度 | 每層一條窗帶 | 符合。平台東北角女兒牆高了約 0.9 米 |
| ★ 正面外挑 | 整個正面由平台頂起外挑 3.0 米，闊 54.5 米，底面 10.1 米高，沒有柱 | [2017-06-29](https://commons.wikimedia.org/wiki/File:Mirador_Mansion_%28blue_sky%29.jpg)、[2020-06-17](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_June_2020_SS2_06.jpg)；[官方三維模型](https://3d.map.gov.hk/)，`npm run ruler -- mirador --faces --datum 4.9` | 量度 | 塔樓前加一塊長方體 | 符合。底面有橫樑、喉管和水漬；喉管的走法是推斷 |
| ★ 正面三段顏色 | 12 個開間，每個 4.54 米；兩端各兩個開間的窗下牆褐紫紅，中間八個淺灰；開間之間中灰直柱 | [2017-06-29](https://commons.wikimedia.org/wiki/File:Mirador_Mansion_%28blue_sky%29.jpg)、[2010-01-02](https://commons.wikimedia.org/wiki/File:HK_TST_ISQUARE_mall_glass_wall_window_view_Nathan_Road_Mirador_Mansion.JPG)、[2026-01-20](https://commons.wikimedia.org/wiki/File:HK_YTM_TST_Tsim_Sha_Tsui_Nathan_Road_n_Humphreys_Avenue_facade_Chong_Hing_Building_January_2026_N13P.jpg) | 照片 | 逐開間上色 | 符合。2、8、2；四面色帶同一種漆，2026-01 照片正式量得褐紫紅；2017 年照片南半較暗是影子，2010、2014 年照片和官方圖都沒有，沒有畫成油漆 |
| ★ 北端白牆 | x −30.5，由正面向後 14.5 米；四行小窗，大小不一；窗下有銹水直流的痕 | [2026-01-20](https://commons.wikimedia.org/wiki/File:HK_YTM_TST_Tsim_Sha_Tsui_Nathan_Road_n_Humphreys_Avenue_facade_Chong_Hing_Building_January_2026_N13P.jpg)、[2017-06-29](https://commons.wikimedia.org/wiki/File:Mirador_Mansion_%28blue_sky%29.jpg)；[官方三維模型](https://3d.map.gov.hk/)，`npm run ruler -- mirador --faces --datum 4.9` | 照片 | 白牆板加四行窗，水痕用 weather | 符合。中段有幾個大而黑、沒有窗扇的洞，窗楣線斷續，另有剝漆斑，都照 2026-01 照片；最低六層的窗照上面樓層推斷 |
| ★ 麼地道外挑和退縮 | 五個開間外挑 2.7 米（x 28.5 至 31.2，z −5.9 至 17.0），只到 42.1 米，最高三層退入成露台；兩旁各一條 2.3 米闊的白色橫百葉由下到頂 | [2010-01-02](https://commons.wikimedia.org/wiki/File:HK_TST_Isquare_mall_interior_glass_wall_windows_view_Nathan_Road_02.JPG)、[2010-01-02](https://commons.wikimedia.org/wiki/File:HK_TST_ISQUARE_mall_glass_wall_window_view_Nathan_Road_Mirador_Mansion.JPG)；[官方三維模型](https://3d.map.gov.hk/)，`npm run ruler -- mirador --faces --datum 4.9` | 量度 | 另一塊體量，百葉用重複的橫條 | 符合 |
| 東面（內街） | 八個開間，每個 4.53 米，首尾褐紫紅；北段突出 6.6 米，白牆小窗，近轉角一行弧形露台 | [官方三維模型](https://3d.map.gov.hk/)，`npm run ruler -- mirador --faces --datum 4.9`；街上只見平台，[2015-04-04](https://commons.wikimedia.org/wiki/File:Mody_Road_Looking_north_into_Bristol_Avenue.jpg) | 量度 | 同一套窗帶，弧形露台另做 | 近似：窗和開間照官方圖；弧形露台只做半圓矮牆，沒有晾衫和雜物 |
| 北面（加拿分道） | 十個開間，每個 4.5 米；由東起兩個褐紫紅、七個灰白、一個褐紫紅 | [2020-06-17](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_June_2020_SS2_11.jpg)；[官方三維模型](https://3d.map.gov.hk/)，`npm run ruler -- mirador --faces --datum 4.9` | 量度 | 同一套窗帶 | 近似：最低六層照 2020-06 照片從街角斜望點算，位置可差一層 |
| ★ 冷氣機分佈 | 正面 168 格共約 278 部，平均每格 1.7 部；0 至 5 部的格數是 27、36、83、14、6、2；窗口機放窗內，分體機在窗下鐵架。照下面的表逐格放，不可以平均 | [2017-06-29](https://commons.wikimedia.org/wiki/File:Mirador_Mansion_%28blue_sky%29.jpg)、[2020-06-17](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_June_2020_SS2_11.jpg)；[官方三維模型](https://3d.map.gov.hk/)，`npm run ruler -- mirador --faces --datum 4.9` | 量度 | 逐格的資料表，InstancedMesh | 近似：每格的數目和位置照點算表，每格可差一部；機款有窗口機、舊機、分體機和雙風扇大機幾種；平台上成組疊放的鐵架照麼地道 2022-06 照片和官方圖 |
| ★ 銹鐵簷棚 | 正面 20 格有整格闊的坑紋棚，深約 1.2 米，褐色或銹橙，多數連着兩三格，位置照表；其他面較少（東面上十層 6 個） | [2017-06-29](https://commons.wikimedia.org/wiki/File:Mirador_Mansion_%28blue_sky%29.jpg)、[2010-01-02](https://commons.wikimedia.org/wiki/File:HK_TST_ISQUARE_mall_glass_wall_window_view_Nathan_Road_Mirador_Mansion.JPG)；[官方三維模型](https://3d.map.gov.hk/)，`npm run ruler -- mirador --faces --datum 4.9` | 量度 | 坑紋板逐個放 | 近似：位置逐格重數兩次：9 樓第 4 格、8 樓第 5 格確有棚，補回；13 樓第 5 格是旁邊那塊棚的貼圖斜拉過來，6 樓第 6 格是兩部深色的機，都不是棚；顏色改深；加拿分道轉角兩個開間照 2020-06 照片加黑色闊棚、竹枝和垂下的帆布 |
| 喉管 | 幾乎每格窗下有一條淺色橫喉，長度不齊，接入開間柱旁的直喉；北端直喉有銹水 | [2017-06-29](https://commons.wikimedia.org/wiki/File:Mirador_Mansion_%28blue_sky%29.jpg)、[2020-06-17](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_June_2020_SS2_06.jpg) | 照片 | 逐格長短不同 | 近似：有橫喉、直喉、彎喉和銹水；每格的長度是推斷 |
| 補牆、籠和晾衫 | 正面兩處綠色鐵籠（13 樓第 11 格、11 樓第 8 格）；15 樓第 5 格堆滿雜物和竹枝；窗框白、灰、綠混雜。東北兩面陰影裏的照片看不清，不寫數 | [官方三維模型](https://3d.map.gov.hk/)，`npm run ruler -- mirador --faces --datum 4.9` | 推斷 | 只做看得見的幾處 | 近似：看得見的籠、雜物和晾衫照位置放；衣物的款式是推斷 |
| 主要牆面 | 批盪髹漆，2026-01-20 陰天照片量得：北端白 #bbb9ba、色帶 #796d72（紅高於藍）、直柱中性灰，沒有偏藍；2017 年照片偏藍是藍天下的陰影 | [2020-06-17](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_June_2020_SS2_06.jpg)、[2026-01-20](https://commons.wikimedia.org/wiki/File:HK_YTM_TST_Tsim_Sha_Tsui_Nathan_Road_n_Humphreys_Avenue_facade_Chong_Hing_Building_January_2026_N13P.jpg) | 照片 | 批盪加 weather 舊痕 | 近似：顏色照片量得；平台的剝落、黑霉和鏽痕位置照 2020、2022 年照片目測，形狀是推斷 |
| 玻璃與窗框 | 每格一條橫窗，窗台高約 1.0 米，窗高 1.4 米，分 5 至 8 扇，款式逐戶不同 | [官方三維模型](https://3d.map.gov.hk/)，`npm run ruler -- mirador --faces --datum 4.9`；[2017-06-29](https://commons.wikimedia.org/wiki/File:Mirador_Mansion_%28blue_sky%29.jpg) | 量度 | 窗帶加 rooms | 近似：每格的窗分扇和窗簾照類別抽選，不是逐戶對照；晚上有部分單位亮燈，哪幾戶是推斷 |
| ★ 正門 | x 5.9 至 10.4 米（由南數第 4 個開間）；黑石牌銀字「美麗都大廈 MIRADOR MANSION」，兩旁花崗石柱，1.08 米以下黑、以上紅褐，三級黑石台階；牌上面是露天的黑洞，見到冷氣機和喉管 | [2020-06-17](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_June_2020_SS2_02.jpg)、[2010-01-02](https://commons.wikimedia.org/wiki/File:HK_TST_night_%E7%BE%8E%E9%BA%97%E9%83%BD%E5%A4%A7%E5%BB%88_Mirador_Mansion_name_entrance_Nathan_Road_62.JPG)；[官方三維模型](https://3d.map.gov.hk/)，`npm run ruler -- mirador --faces --datum 4.9` | 照片 | 真開口，可以走進 | 符合。樑上綠字「58 NATHAN ROAD 彌敦道58號」、柱側告示（只畫線條）和消防入水掣的鋼框都有；石面是橫向流紋 |
| 四個通道口和商場 | 彌敦道 x 5.9–10.4、內街 x −8.2 至 −4.0、加拿分道 z 4.1–6.9、麼地道 z −13.8 至 −8.7；通道闊 2.8 至 5 米，約 7.6 米高，樓上一圈黑欄杆走廊，方格地磚，光管 | [2024-03-24](https://globalphotos.org/hk-tsim5.htm)、[2010-01-02](https://commons.wikimedia.org/wiki/File:HK_TST_night_%E7%BE%8E%E9%BA%97%E9%83%BD%E5%A4%A7%E5%BB%88_Mirador_Mansion_interior_lobby_shops.JPG)；[官方三維模型](https://3d.map.gov.hk/)，`npm run ruler -- mirador --faces --datum 4.9` | 照片 | 口的位置是量度；場內怎樣相連是推斷，每條通道轉一個彎就到盡頭 | 近似：開口符合；照 2024-03 照片約一半落閘（55 間中 28 間，哪一間落閘是推斷），其餘開着，貨架是自己畫的貼圖；吊牌的字全部來自 2024-03 照片，哪一間賣甚麼、每塊牌掛在哪一點、樓梯和升降機的位置是推斷；樓上兩層商場只做到走廊欄杆 |
| 平台外牆 | 一、二樓各一排深窗，三面有水泥直片分隔，上下是白色水泥帶；掛滿分體機；白色端牆一直平落到店招，沒有挑簷 | [2015-04-04](https://commons.wikimedia.org/wiki/File:Mody_Road_Looking_north_into_Bristol_Avenue.jpg)、[2022-06-30](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E9%BA%BC%E5%9C%B0%E9%81%93_Mody_Road_June_2022_Px3_08.jpg)；[官方三維模型](https://3d.map.gov.hk/)，`npm run ruler -- mirador --faces --datum 4.9` | 照片 | 窗洞退入，直片重複 | 近似：窗洞、直片和水泥帶照官方圖，直片凸出 24 厘米；加拿分道中段貼圖拉花，做普通捲閘；23 道捲閘的新舊、貼紙和其中 5 幅塗鴉（每幅不同，沒有字）是推斷；剝落斑、簷下黑霉和端牆深鏽痕照 2020-06 和 2022-06 照片的大小和位置，邊緣形狀是程式畫的 |
| 四面店舖 | 只寫有日期照片的：謝瑞麟、六福（2020-06），日本城、7-Eleven（2022-06），Lee's Jewellery 多福珠寶、LALWANI（2022-11），Salon Square（2022-12），FASHIONS CLOTHIERS、BOBBY'S LEATHER FACTORY OUTLET、winerack、HK LIQUOR（2024-03），mendoza（2015-04）；謝瑞麟、六福只有 2020 年照片，mendoza 只有 2015 年照片，2026 年未核實；其他是沒有字的舊牌 | [2022-06-30](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E9%BA%BC%E5%9C%B0%E9%81%93_Mody_Road_June_2022_Px3_06.jpg)、[2022-11-29](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%8A%A0%E6%8B%BF%E5%88%86%E9%81%93_Carnarvon_Road_shop_Lee%27s_Jewellery_November_2022_Px3_02.jpg)、[2022-12-17](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%8A%A0%E6%8B%BF%E5%88%86%E9%81%93_Carnarvon_Road_Mirador_Mansion_basement_shop_Salon_Square_December_2022_Px3.jpg) | 照片 | 店面資料由街區搬入 close/ | 近似：有日期的名字才寫；TSL 等連鎖店用字體，沒有做商標；店內貨品是示意 |
| ★ 中央天井 | 東西 17.8 米、南北 22 米（x −12.4 至 5.4，z −5.6 至 16.4），由天台開到平台頂；西邊再有一塊斜鐵皮棚，由 x −14.2 斜到 −12.5 米；中間升降機塔到 55.7 米，用一條有摺形白頂的走廊連到東邊；四邊每層開放走廊，白色矮牆 | [2013-08-08](https://commons.wikimedia.org/wiki/File:13-08-08-hongkong-by-RalfR-095.jpg)；[官方三維模型](https://3d.map.gov.hk/)，`npm run ruler -- mirador --faces --datum 4.9`；走廊 [1999-06](https://www.ocf.berkeley.edu/~yoshizo/sino/hkexchange/june/mirador/mirador.html) | 照片 | 真的開口；走廊逐層 | 近似：走廊、矮牆、冷氣機和晾衫照 1999 年照片，每格放甚麼是推斷 |
| 小天井 | 20 個成對的小天井，約 1.5 至 3 米見方，白色圍邊高 1.1 米 | [官方三維模型](https://3d.map.gov.hk/)，`npm run ruler -- mirador --faces --datum 4.9`；[2013-08-08](https://commons.wikimedia.org/wiki/File:13-08-08-hongkong-by-RalfR-095.jpg) | 量度 | 樓板開孔到平台頂 | 近似：位置和圍邊符合；井內窗和冷氣機是推斷，天井的蓋沒有做 |
| ★ 天台 | 灰米色方磚，磚縫有深色舊漬，夾不規則的補地（官方圖和現時正射影像；2013 年照片仍大半是紅棕磚，以較新的為準）；三座高 4.7 米的升降機房和水箱房、四座 3.5 米小屋、五座斜頂梯屋；大碟形天線一個；全部位置照官方模型 | [2013-08-08](https://commons.wikimedia.org/wiki/File:13-08-08-hongkong-by-RalfR-095.jpg)、[2013-08-08](https://commons.wikimedia.org/wiki/File:13-08-08-hongkong-by-RalfR-096.jpg)；[官方三維模型](https://3d.map.gov.hk/)，`npm run ruler -- mirador --faces --datum 4.9` | 照片 | 逐座放，地磚分色 | 近似：小屋、補地、喉管位置照官方圖；電視天線的位置是推斷，大碟形天線現時的圖看不到，沒有做 |
| 東面平台天台 | 內街一邊平台退出 8 米的露台，分成約七戶，有鐵皮棚和太陽傘 | [官方三維模型](https://3d.map.gov.hk/)，`npm run ruler -- mirador --faces --datum 4.9` | 量度 | 分隔牆、棚、傘各約數個 | 近似：七戶分隔、棚和傘照官方圖；棚的高度是推斷 |
| 周邊 | 彌敦道一邊街面由北高 0.6 米斜到南低 0.4 米；四邊街道、樹、地鐵站入口由街區做 | [官方三維模型](https://3d.map.gov.hk/)，`npm run ruler -- mirador --faces --datum 4.9` | 量度 | 地面平放，店面底部遷就 | 近似：街面平放；行人路、樹和欄杆由街區畫 |

### 正面冷氣機和簷棚逐格數

由官方正面貼圖數，貼圖斜拍，每格可差一部；「棚」是整格闊的坑紋簷棚。由北（第 1 格）到南（第 12 格）。3 樓是塔樓最低一層。

| 樓層 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 16 樓 | 2 棚 | 2 棚 | 2 | 2 | 2 | 1 | 2 | 2 | 2 | 2 | 0 棚 | 1 |
| 15 樓 | 2 | 2 | 2 | 2 | 1 | 0 | 0 棚 | 0 | 0 棚 | 2 | 2 | 0 |
| 14 樓 | 2 | 4 | 2 | 2 | 0 | 0 | 0 | 2 | 1 | 2 | 4 | 0 |
| 13 樓 | 2 | 2 | 2 | 2 | 0 | 1 棚 | 2 棚 | 1 | 1 | 1 | 0 | 0 |
| 12 樓 | 2 | 2 | 2 | 4 | 0 | 2 棚 | 2 | 3 | 3 | 2 | 2 | 2 |
| 11 樓 | 2 | 2 | 2 | 1 | 1 | 2 | 0 | 0 | 0 棚 | 1 | 0 棚 | 0 棚 |
| 10 樓 | 2 | 2 | 2 | 2 | 2 | 1 | 3 | 2 | 4 | 2 | 2 | 2 |
| 9 樓 | 1 | 3 | 1 | 2 棚 | 2 | 2 棚 | 3 | 3 | 3 | 1 | 2 | 3 |
| 8 樓 | 1 棚 | 2 棚 | 2 | 3 | 0 棚 | 4 | 2 | 1 | 2 | 2 | 1 | 0 |
| 7 樓 | 2 | 1 | 2 | 3 | 0 | 1 | 2 | 2 | 2 | 2 | 3 | 2 |
| 6 樓 | 1 | 2 | 2 | 5 | 2 | 2 | 2 | 5 | 1 棚 | 0 棚 | 1 棚 | 0 |
| 5 樓 | 2 | 2 | 2 | 1 | 2 | 2 | 2 | 2 | 3 | 2 | 2 | 0 |
| 4 樓 | 2 | 2 | 1 | 1 | 1 | 2 | 1 | 1 | 2 | 2 | 0 | 1 |
| 3 樓 | 2 | 3 | 1 棚 | 4 | 1 | 1 | 1 | 1 | 2 | 1 | 0 | 3 |

其他面照同一方法數，逐格寫在 `src/landmarks/mirador/counts.js`：東面八個開間約 147 部，加拿分道一面約 175 部，麼地道外挑五格約 136 部；連白牆和小窗全幢約 910 部。東面、東北翼和北端白牆最低六層，以及南面東段最低七層，官方貼圖重複或拉花，那些樓層是照上面樓層的比例推斷；加拿分道一面最低六層照 2020-06-17 照片點算，每件東西可高低差一層。

## 差異清單

由沒有參與建模的複核者，把模型和這裡有日期的實景照片並排比對後填寫（`npm run match`，標準見 studio/QUALITY.md）。

實景狀態 2026-01

建模者 建模子代理（claude-opus-5-6）

草模對照 2026-12-31，6 張照片：和照片、官方模型比過後改了：升降機塔改成窄身闊頂、頂上兩格露天水箱（2013）；中庭連接部分由密封長廊改成有斜矮牆的露天樓梯（2013）；麼地道外挑頂由 41.1 改到 42.1 米；水箱房頂由 54.9 改到 55.5 米；加拿分道轉角的平台牆改成實牆小窗（2017）；平台正面窗改矮；小天井圍邊加闊 0.3 米；天台加灰色補面；灰紫色減紅（2026）；四條通道封好對面一端，不再透光

交付版本 166a2d56cda6478e6b5a：#1,#2,#3,#5,#6,#7,#9,#10,#11,#19,#21,#22,#23,#24,#25；另改地圖：選中時的鏡頭由 86 度改為 150 度，避開 iSQUARE；另把近景雜點的重複計算收起來，畫面逐點不變

### 複核輪次

| 輪次 | 複核者 | 模型版本 | 行人視角 |
|---|---|---|---|
| 1 | 獨立複核子代理（claude-opus-5-6） | 5d8ffbd592ee84063f95 | 街上 8、近牆 8 |
| 2 | 獨立複核子代理（claude-opus-5-6） | dbe098ded50f9e1ca700 | 街上 8、近牆 8 |

### 逐項結論

| 標準 | 結論 | 依據 |
|---|---|---|
| 地圖遠看 | 合格 | [2026-01-20](https://commons.wikimedia.org/wiki/File:HK_YTM_TST_Tsim_Sha_Tsui_Nathan_Road_n_Humphreys_Avenue_facade_Chong_Hing_Building_January_2026_N13P.jpg) 2026-01 的白端牆和褐紫紅色帶，分塊和量色都接近；餘下只是污漬不足。天台只有 2013 年照片 |
| 街上看 | 不合格 | 鐵架穿出招牌、水管和電線懸空；舊牌字印和塗鴉重複；兩處整幅空白圍板。彌敦道只有入口一段（2020）、加拿芬道只有南端（2015）有照片，莫地道東段和加拿芬道其餘店面沒有有日期的照片 |
| 走近看 | 不合格 | 捲閘、磚地和石柱近看已有材料感；但西面和東北轉角的圍板走到 3 至 5 米仍是整片平塗色塊 |
| 體量與比例 | 合格 | [2020-06-17](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_June_2020_SS2_06.jpg) 端牆的挑簷已刪，白牆一直平落到店招（2020-06）；基座豎板凸出，與 35.jpg（2015）、36.jpg（2022）一致；天井西緣由俯視圖估約 x=-15 米，合乎任務單的官方數字 |
| 金屬 | 合格 | [2020-06-17](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_June_2020_SS2_02.jpg) 招牌框是連續扭曲的街景反光，扶手同是不鏽鋼（2020-06）；7-Eleven 斜台是啞灰拉絲，與 36.jpg（2022）一致 |
| 玻璃 | 合格 | [2017-06-29](https://commons.wikimedia.org/wiki/File:Mirador_Mansion_(blue_sky).jpg) 塔樓窗逐戶不同，有深淺、窗簾、窗扇和窗口機，疏密接近；地面空櫥窗另列在 street（沿用第 1 輪） |
| 石材磚瓦 | 不合格 | 沒有剝落露底，鏽痕太短，霉像圓點。端牆白漆量色相符（#bbb9ba 對 #b7b6b5），中段窗下牆仍太乾淨 |
| 標誌構件 | 合格 | [2020-06-17](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_June_2020_SS2_02.jpg) 「美麗都大廈 MIRADOR MANSION」黑底銀字的字形、排列、門牌小字和六福側招的位置一致；框的反光另列在 metal（沿用第 1 輪） |
| 入口與地面層 | 合格 | [2022-12-17](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%8A%A0%E6%8B%BF%E5%88%86%E9%81%93_Carnarvon_Road_Mirador_Mansion_basement_shop_Salon_Square_December_2022_Px3.jpg) Salon Square 入口有框、進深、綠地墊、條牆和價目燈箱（2022-12）；主入口的橫紋石柱、告示和消防掣框與 10.jpg（2020）一致；梯級不明顯屬小處 |
| 室內 | 不合格 | 明暗和吊牌已像樣，但店口有黑白網點破圖和全黑門洞；2024 年照片裏凌亂的喉管、零食籃架和剝落的樑也未做到 |
| 綠植 | 不合格 | 04.jpg（2026-01）彌敦道行人路有濃密行道樹，模型沒有（沿用第 1 輪） |
| 周邊 | 不合格 | 缺緊貼北面的港鐵出入口和莫地道口的黃白通風口；鄰樓由地圖提供，這裏看不到（沿用第 1 輪） |

### 差異

| 部位 | 項目 | 照片 | 實景 | 模型 | 嚴重度 | 處理 | 輪次 | 狀態 |
|---|---|---|---|---|---|---|---|---|
| 外牆兩端開間的色帶 | 地圖遠看 | [2026-01-20](https://commons.wikimedia.org/wiki/File:HK_YTM_TST_Tsim_Sha_Tsui_Nathan_Road_n_Humphreys_Avenue_facade_Chong_Hing_Building_January_2026_N13P.jpg) | 2026 年彌敦道面北端兩個開間的窗下牆是暖褐紫紅，粗取約 RGB 127,116,118（旁邊白牆 178,179,179）；官方貼圖四面的色帶也是紫紅褐 | 色相已改好：#7b6f6f 對照片 #796d72，由藍轉為褐紫紅。但色帶太乾淨，深淺起伏 5.8，照片 11.8 | 輕微 | 色帶貼圖加逐格色差、窗台下水痕和褪色斑，起伏加到約 10 至 12；平均色不要再動 | 1 | 建模者稱已處理 |
| 地下商場通道 | 室內 | [2020-06-17](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_June_2020_SS2_02.jpg) | 通道很光：白光管、左邊全亮的店面、灰色金屬牆上兩個大燈箱、吊扇、一路重疊的吊牌，盡頭仍然亮；02.jpg 夜間也是全場最亮的地方 | 主要已改好：通道有光管、吊扇、吊牌、亮店和兩個燈箱。餘下：燈箱那面牆是米色板，不是灰色金屬；10.jpg 機位和正對入口的機位都看不到「58 NATHAN ROAD 彌敦道58號」 | 輕微 | 燈箱牆改灰色拉絲金屬板，連上方的灰色斜簷；綠字白牌放在入口招牌後第一道樑的正面，由街上抬頭要看得到 | 1 | 建模者稱已處理 |
| 北面和莫地道面的三層基座 | 石材磚瓦 | [2020-06-17](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_June_2020_SS2_06.jpg) | 白灰漆大片剝落露出底灰和淡紅底色，窗下一條寬鏽痕直落幾米，簷底、窗台和冷氣機旁發黑；37.jpg 莫地道面更是又黑又舊 | 多了黑霉點、短鏽痕，莫地道面也壓暗了。但霉是一粒粒散開的圓點，鏽痕只有約一米，看不到剝落露出的底灰和淡紅底色；量色仍說中段淺色窗下牆起伏 0.5，照片 12.4 | 一般 | 貼圖加 0.5 至 2 米的不規則剝落斑（灰底和淡紅底兩種，邊緣清楚）；霉改成沿簷底連續的黑帶再向下化開；端牆小窗和百葉之間加一條寬約 0.4 米、直落三四米的深鏽痕。只改貼圖 | 1 | 建模者稱已處理 |
| 北面西端白色端牆與基座的交接 | 體量與比例 | [2020-06-17](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_June_2020_SS2_06.jpg) | 白牆由塔樓一直平落到 TSL 店招，中間沒有挑簷；橫向挑簷只在左邊的開間 | 約 7.5 米和 10 米高有兩道凸出的挑簷通長繞過轉角，下面還有幾條垂直管 | 一般 | 刪去端牆這一段（約 z=18 至 30 米）的兩道挑簷，牆面與塔樓端牆拉平並用同一白灰漆；保留小窗、百葉和一條帶鏽的喉管 | 1→2 | 複核者確認已修正 |
| 行人路鋪地 | 走近看 | [2022-06-30](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E9%BA%BC%E5%9C%B0%E9%81%93_Mody_Road_June_2022_Px3_06.jpg) | 莫地道 2022 年是紅褐小磚，人字和順排，粗取約 RGB 155,107,96；38.jpg 的 Lee's 門前也是紅褐磚 | 莫地道、加拿芬道和北面已是紅褐小磚，彌敦道保留灰磚。仍偏淡偏勻：#af887d 對 #94746d，起伏 3.2，照片 8.1（照片是濕地） | 輕微 | 加逐塊深淺、黑縫、補過的灰磚和油漬，亮度略降；不用照濕地的深色 | 1 | 建模者稱已處理 |
| 四面地面店舖 | 街上看 | [2022-06-30](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E9%BA%BC%E5%9C%B0%E9%81%93_Mody_Road_June_2022_Px3_08.jpg) | 店面一間貼一間：發光招牌、貼滿的燈箱、深色石腳、側招和堆疊的冷氣機，沒有空白的牌 | 西南轉角已照做，捲閘有幾種，加了鏽和貼紙。但十多塊舊牌的字印都是同一種花斑；同一個黑圈塗鴉在 7-Eleven 旁、北面和 TSL 旁重複，同一個綠色塗鴉在東南轉角兩邊同時見到 | 一般 | 字印改成脫落招牌字留下的方塊筆劃痕，每塊字數、位置和深淺不同；塗鴉做四五款並且多數捲閘不放，相鄰兩面不可同款；貼紙位置打散 | 1 | 建模者稱已處理 |
| 沒有有日期照片支持的字 | 街上看 | [2022-11-29](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%8A%A0%E6%8B%BF%E5%88%86%E9%81%93_Carnarvon_Road_shop_Lee%27s_Jewellery_November_2022_Px3_02.jpg) | 相關照片只讀到大廈名、六福、Lee's、日本城、7-Eleven、mendoza 等；38.jpg 右邊鄰店只見一個 L | 無出處的字已刪或已有出處：44、45、46、56、41.jpg（2024）和 40.jpg（2022）讀到通道店名、winerack 和 LALWANI。餘下 TSL 謝瑞麟仍不在核對清單，只有 2020 年照片；mendoza 只有 2015 年照片 | 輕微 | 把 TSL 和 mendoza 列入核對清單並寫明照片年份；找 2023 年後的西北、東南轉角照片，找不到就在說明寫「2026 年未核實」 | 1 | 建模者稱已處理 |
| 立體字 | 街上看 | [2020-06-17](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_June_2020_SS2_06.jpg) | TSL 謝瑞麟是薄身白色發光字，斜看仍然筆劃分明 | 行人斜看時 TSL 謝瑞麟和「粵港澳湛周生生」的字身太厚，筆劃糊成一團 | 一般 | 字的厚度減到 2 至 3 厘米，側面用深色，中文細筆劃改貼圖 | 1→2 | 複核者確認已修正 |
| 外牆的冷氣機、水管和電線 | 街上看 | [2022-06-30](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E9%BA%BC%E5%9C%B0%E9%81%93_Mody_Road_June_2022_Px3_08.jpg) | 招牌上方大型冷氣機三四部疊放在鐵架上，後面是成束的水管和電線 | 已有成組冷氣機、雙風扇款、鐵架、水管和垂線。但鐵架斜撐穿出日本城和 7-Eleven 招牌正面，變成一段段黑短線；直管上端停在半空；電線垂在 7-Eleven 的字上，線頭懸空 | 一般 | 鐵架和斜撐退到招牌頂之上或牌後；水管上端加彎頭入牆或接到簷底；電線由機身接到牆上的管，不越過牌面；機身加灰塵和鏽 | 1 | 建模者稱已處理 |
| 7-Eleven 店面 | 街上看 | [2022-06-30](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E9%BA%BC%E5%9C%B0%E9%81%93_Mody_Road_June_2022_Px3_06.jpg) | 玻璃下面是約一米高的石腳、百葉和不鏽鋼斜台；店內是白光燈盤和彩色貨品；紅柱上是綠框 7-Eleven 牌，轉角另有綠框側招和 7CAFE 圓牌 | 主要已改好：深色石腳、百葉、不鏽鋼斜台、彩色貨架、綠框牌和圓牌都有。餘下：圓牌在 36、37.jpg 機位只見一個杯，看不到 7CAFE 字；右邊門口仍是灰暗的書架似貨架 | 輕微 | 圓牌照 37.jpg 加紅 7 和黑色 CAFE 橫過杯身；右邊店面換成同一款彩色貨架和長條燈盤 | 1 | 建模者稱已處理 |
| Salon Square 樓梯入口 | 入口與地面層 | [2022-12-17](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%8A%A0%E6%8B%BF%E5%88%86%E9%81%93_Carnarvon_Road_Mirador_Mansion_basement_shop_Salon_Square_December_2022_Px3.jpg) | 入口內見到向下的梯級、綠色地墊、金屬條牆、掛花圈的牆和發光價目牌 | 主要已改好：黑框、進深、綠地墊、金屬條側牆、發光價目牌、頂燈和盡頭的窗。餘下：由街上看不出有向下的梯級，像一間平房間；花環沒有扶手，懸在半空；其他門洞已有門框和進深 | 輕微 | 地墊後面第一級的邊加亮條，盡頭牆底再落低，令人看到地面斷開；花環改成掛在一條斜扶手上 | 1 | 建模者稱已處理 |
| 入口招牌的不鏽鋼框 | 金屬 | [2020-06-17](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_June_2020_SS2_02.jpg) | 鏡面不鏽鋼框，反光是扭曲而連續的街景明暗 | 框上是一段段長短不一的灰白橫條，像條碼 | 一般 | 去掉橫條貼圖，改低粗糙度金屬加街景環境反射，用輕微法線起伏造扭曲；扶手也用同一種不鏽鋼，不要淺灰塑膠 | 1→2 | 複核者確認已修正 |
| 北面港鐵出入口和莫地道口通風口 | 周邊 | [2020-06-17](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_June_2020_SS2_06.jpg) | 北面行人路上緊貼大廈有一座長形尖沙咀站出入口：不鏽鋼弧邊頂篷、灰黃牆板、樓梯口；37.jpg 西南角外有黃白色斜頂通風口 | 兩處都是空地 | 一般 | 兩座按照片做簡單體量：頂篷用拉絲不鏽鋼，牆板灰黃分色；通風口黃邊白身加深色百葉。如果另有港鐵或街區圖層負責，就寫明由誰做，不要留空；保留原因：兩處都在行人路上，由尖沙咀街區畫，地標不畫。街區已有加拿分道的港鐵出入口，位置、弧邊頂篷和灰黃牆板對得上 2020-06 照片；麼地道口黃白斜頂通風口街區未有，已回報。 | 1 | 保留 |
| 彌敦道行道樹 | 綠植 | [2026-01-20](https://commons.wikimedia.org/wiki/File:HK_YTM_TST_Tsim_Sha_Tsui_Nathan_Road_n_Humphreys_Avenue_facade_Chong_Hing_Building_January_2026_N13P.jpg) | 2026-01 大廈和北鄰樓前有一排濃密闊葉樹，遮住低層；06.jpg（2017）有棕櫚 | 四面都沒有樹 | 一般 | 彌敦道行人路按官方貼圖的樹位放共用闊葉行道樹，莫地道面放一棵大樹；棕櫚只有 2017 年的照片，要先核對；保留原因：行道樹由尖沙咀街區畫，地標不畫。街區現時這一段只有近麼地道口一棵，官方正視圖另見正門北邊一棵小樹和正門以南一棵大樹，已回報。 | 1 | 保留 |
| 天台 | 地圖遠看 | [2013-08-08](https://commons.wikimedia.org/wiki/File:13-08-08-hongkong-by-RalfR-095.jpg) | 2013 年俯瞰，天台是不規則的灰褐和紅褐舊補丁，天台屋舊而髒；官方貼圖（沒有日期）的天台屋頂也是褐灰色 | 補丁邊緣已不規則，天台屋頂轉為褐灰，盆栽是一盆盆。餘下：整體偏淡偏灰，幾乎沒有照片的大片紅褐色；天台屋側牆仍然偏白，水痕很少 | 輕微 | 近西北端加兩三片大的紅褐舊防水層；天台屋側牆加由頂落下的灰黑水痕；保留原因：天台屋側牆的水痕已加；大片紅褐只見於 2013 年照片，較新的官方屋頂圖（2020-06 之後）同一位置是灰褐色，所以不加 | 1 | 保留 |
| 基座的窗間豎板 | 體量與比例 | [2015-04-04](https://commons.wikimedia.org/wiki/File:Mody_Road_Looking_north_into_Bristol_Avenue.jpg) | 基座窗與窗之間有一片片凸出牆面的灰色混凝土豎板，斜看很有節奏（2015 年；36.jpg 右上角 2022 年仍見） | 窗是平貼的，只有藍灰窗框，斜看沒有凸出 | 輕微 | 把藍灰豎框改成凸出約 20 至 30 厘米的灰色豎板，用實例化薄盒，三面基座共用 | 1→2 | 複核者確認已修正 |
| 天井寬度 | 體量與比例 | [2013-08-08](https://commons.wikimedia.org/wiki/File:13-08-08-hongkong-by-RalfR-095.jpg) | 照片只見天台，看不清天井；官方屋頂圖的天井西緣約在 x=-15 米，東緣約 5.5 米 | 天井西緣約在 x=-12.5 米，窄了約 2.5 米 | 輕微 | 用航拍和官方屋頂圖再量西緣：如果 x=-15 至 -12.5 米是較低的平台，就把它做出來，否則把天井加寬 | 1→2 | 複核者確認已修正 |
| 入口石柱 | 入口與地面層 | [2020-06-17](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_June_2020_SS2_02.jpg) | 紅褐石有橫向流紋，柱側貼滿告示（07.jpg 近看），消防入水掣在不鏽鋼框的凹箱裏 | 石面是紅黑粗粒點，沒有告示，消防掣只是一塊牌 | 輕微 | 石材貼圖改橫向流紋、減低點狀對比；柱側加四五張告示（文字用示意線條）；消防掣加不鏽鋼框 | 1→2 | 複核者確認已修正 |
| 日本城招牌 | 街上看 | [2022-06-30](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E9%BA%BC%E5%9C%B0%E9%81%93_Mody_Road_June_2022_Px3_06.jpg) | 亮黃發光牌，藍字筆劃幼，JHC 有藍色波浪劃過 | 字已變幼，有波浪。牌面仍是淡黃，照片是飽和的亮黃 | 輕微 | 底色加飽和度、減白，自發光略提高；右邊的 JHC 小側招放大到照片的比例 | 1 | 建模者稱已處理 |
| TSL 轉角店外牆 | 街上看 | [2020-06-17](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_June_2020_SS2_06.jpg) | 櫥窗兩旁是米灰石板，只有燈箱周圍是木色 | 整幅牆是飽和的橙紅色 | 輕微 | 如果保留 TSL，外牆改米灰石板分縫，橙紅改成木紋褐色 | 1→2 | 複核者確認已修正 |
| 通道店口的破圖和黑門洞 | 室內 | [2024-03-24](https://globalphotos.org/hk-tsim5.htm) | 店口是清楚的捲閘、玻璃或貨架，沒有全黑的開口 | 45、56、41.jpg 機位的多間店，靠門框一邊有一條黑白網點碎片，蓋住衣服和貨架；盡頭左邊有幾個連續的全黑開口 | 一般 | 兩塊面重疊在同一深度或陰影出錯：把房間貼圖、側牆和門框錯開幾厘米，或關掉這些面的投影；黑開口換成捲閘或亮店。改後在這三個機位再拍 | 2 | 建模者稱已處理 |
| 通道的舊樑、喉管和貨架 | 室內 | [2024-03-24](https://globalphotos.org/hk-tsim5.htm) | 2024 年：白漆樑剝落，粗喉管和電線纏成一團；鐵絲籃架堆滿袋裝零食；約一半以上店舖落閘 | 樑和天花是乾淨的淨色；喉管筆直，電線只是幾條交叉直線；籃架是藍灰層板放彩色書本似的方塊；多數店是同樣全白的亮店 | 一般 | 樑用基座的剝落灰漆貼圖；加幾束下垂的喉管電線；籃架改透空鐵絲貼圖加袋裝零食；中段多放幾道 46.jpg 那種褐色舊捲閘，店內牆壓暗一級 | 2 | 建模者稱已處理 |
| 西面和東北轉角的圍板 | 走近看 | [2022-06-30](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E9%BA%BC%E5%9C%B0%E9%81%93_Mody_Road_June_2022_Px3_08.jpg) | 有日期的街景裏，店面一間貼一間，沒有整幅空白板；這兩個位置本身沒有照片 | 266° 和 41° 行人視角各有一幅整間店闊的淨色板，只有幾條直縫，3 米外幾乎佔滿畫面 | 一般 | 沒有照片就用已有的舊捲閘或中性玻璃店面；若保留圍板，加板縫、螺絲、污腳、撕剩的海報和一道小門 | 2 | 建模者稱已處理 |
| 通道吊牌的字款 | 街上看 | [2024-03-24](https://globalphotos.org/hk-tsim5.htm) | H.K. Broadway Custom Tailor 是深紅花體字，下有百老匯洋服和 No.61；44.jpg 的美居地產三行字佔滿牌面，有 9D舖 | Broadway 用普通襯線字；美居地產只有兩行小字，四周留白 | 輕微 | 兩塊牌照片重排：花體字用貼圖；美居地產分三行放大，加 9D舖；牌邊加銀色舊框 | 2 | 建模者稱已處理 |
| Salon Square 門前地面 | 入口與地面層 | [2020-06-17](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_June_2020_SS2_06.jpg) | 門前是平的行人路 | 04、11.jpg 機位都見到一塊褐色長方塊由行人路外緣露出，像地下梯井的外殼 | 輕微 | 梯井外殼不要伸到行人路外緣，或縮短、隱藏朝外的面；在地圖上再看一次 | 2 | 建模者稱已處理 |

### 招牌和文字

| 模型上的文字 | 結論 | 依據 |
|---|---|---|
| 六福 | 照片讀得到 | [2020-06-17](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_June_2020_SS2_02.jpg) |
| MIRADOR | 照片讀得到 | [2020-06-17](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_June_2020_SS2_02.jpg) |
| MANSION | 照片讀得到 | [2020-06-17](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_June_2020_SS2_02.jpg) |
| 彌敦道62號 | 照片讀得到 | [2020-06-17](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_June_2020_SS2_02.jpg) |
| LUKFOOK | 照片讀得到 | [2020-06-17](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_June_2020_SS2_02.jpg) |
| F.S. INLET | 照片讀得到 | [2020-06-17](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_June_2020_SS2_02.jpg) |
| 消防入水掣 | 照片讀得到 | [2020-06-17](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_June_2020_SS2_02.jpg) |
| Lee's | 照片讀得到 | [2022-11-29](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%8A%A0%E6%8B%BF%E5%88%86%E9%81%93_Carnarvon_Road_shop_Lee%27s_Jewellery_November_2022_Px3_02.jpg) |
| 多福珠寶 | 照片讀得到 | [2022-11-29](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%8A%A0%E6%8B%BF%E5%88%86%E9%81%93_Carnarvon_Road_shop_Lee%27s_Jewellery_November_2022_Px3_02.jpg) |
| SALE | 照片讀得到 | [2022-11-29](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%8A%A0%E6%8B%BF%E5%88%86%E9%81%93_Carnarvon_Road_shop_Lee%27s_Jewellery_November_2022_Px3_02.jpg) |
| SALON SQUARE | 照片讀得到 | [2022-12-17](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%8A%A0%E6%8B%BF%E5%88%86%E9%81%93_Carnarvon_Road_Mirador_Mansion_basement_shop_Salon_Square_December_2022_Px3.jpg) |
| HAIR TREATMENT | 照片讀得到 | [2022-12-17](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%8A%A0%E6%8B%BF%E5%88%86%E9%81%93_Carnarvon_Road_Mirador_Mansion_basement_shop_Salon_Square_December_2022_Px3.jpg) |
| JEWELLERY CO.,LTD. | 照片讀得到 | [2022-11-29](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%8A%A0%E6%8B%BF%E5%88%86%E9%81%93_Carnarvon_Road_shop_Lee%27s_Jewellery_November_2022_Px3_02.jpg) |
| LEE'S JEWELLERY | 照片讀得到 | [2022-11-29](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%8A%A0%E6%8B%BF%E5%88%86%E9%81%93_Carnarvon_Road_shop_Lee%27s_Jewellery_November_2022_Px3_02.jpg) |
| LALWANI | 照片讀得到 | [2022-11-29](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%8A%A0%E6%8B%BF%E5%88%86%E9%81%93_Carnarvon_Road_shop_L_clothing_November_2022_Px3_01.jpg) |
| BESPOKE TAILOR & CLOTHIERS | 照片讀得到 | [2022-11-29](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%8A%A0%E6%8B%BF%E5%88%86%E9%81%93_Carnarvon_Road_shop_L_clothing_November_2022_Px3_01.jpg) |
| welcome to | 照片讀得到 | [2022-06-30](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E9%BA%BC%E5%9C%B0%E9%81%93_Mody_Road_June_2022_Px3_06.jpg) |
| 日本城 | 照片讀得到 | [2022-06-30](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E9%BA%BC%E5%9C%B0%E9%81%93_Mody_Road_June_2022_Px3_06.jpg) |
| JHC | 照片讀得到 | [2022-06-30](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E9%BA%BC%E5%9C%B0%E9%81%93_Mody_Road_June_2022_Px3_06.jpg) |
| jhceshop.com | 照片讀得到 | [2022-06-30](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E9%BA%BC%E5%9C%B0%E9%81%93_Mody_Road_June_2022_Px3_06.jpg) |
| ELEVEN | 照片讀得到 | [2022-06-30](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E9%BA%BC%E5%9C%B0%E9%81%93_Mody_Road_June_2022_Px3_06.jpg) |
| CAFÉ | 照片讀得到 | [2022-06-30](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E9%BA%BC%E5%9C%B0%E9%81%93_Mody_Road_June_2022_Px3_08.jpg) |
| mendoza | 照片讀得到 | [2015-04-04](https://commons.wikimedia.org/wiki/File:Mody_Road_Looking_north_into_Bristol_Avenue.jpg) |
| 美麗都大廈 | 照片讀得到 | [2020-06-17](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_June_2020_SS2_02.jpg) |
| FASHIONS | 照片讀得到 | [2024-03-24](https://globalphotos.org/hk-tsim5.htm) |
| CLOTHIERS | 照片讀得到 | [2024-03-24](https://globalphotos.org/hk-tsim5.htm) |
| BOBBY'S | 照片讀得到 | [2024-03-24](https://globalphotos.org/hk-tsim5.htm) |
| LEATHER | 照片讀得到 | [2024-03-24](https://globalphotos.org/hk-tsim5.htm) |
| FACTORY | 照片讀得到 | [2024-03-24](https://globalphotos.org/hk-tsim5.htm) |
| OUTLET | 照片讀得到 | [2024-03-24](https://globalphotos.org/hk-tsim5.htm) |
| winerack | 照片讀得到 | [2024-03-24](https://globalphotos.org/hk-tsim5.htm) |
| winerack.com.hk | 照片讀得到 | [2024-03-24](https://globalphotos.org/hk-tsim5.htm) |
| 眼鏡堂 | 照片讀得到 | [2024-03-24](https://globalphotos.org/hk-tsim5.htm) |
| OPTICAL ALLEY | 照片讀得到 | [2024-03-24](https://globalphotos.org/hk-tsim5.htm) |
| FAVOURITE FASHIONS | 照片讀得到 | [2024-03-24](https://globalphotos.org/hk-tsim5.htm) |
| 美居地產 | 照片讀得到 | [2024-03-24](https://globalphotos.org/hk-tsim5.htm) |
| 兌換 | 照片讀得到 | [2024-03-24](https://globalphotos.org/hk-tsim5.htm) |
| CHANGE | 照片讀得到 | [2024-03-24](https://globalphotos.org/hk-tsim5.htm) |
| A. BEAUTY SHOES CO. | 照片讀得到 | [2024-03-24](https://globalphotos.org/hk-tsim5.htm) |
| 美一皮鞋公司 | 照片讀得到 | [2024-03-24](https://globalphotos.org/hk-tsim5.htm) |
| ASTOR CO. | 照片讀得到 | [2024-03-24](https://globalphotos.org/hk-tsim5.htm) |
| JEWELLERY & WATCH | 照片讀得到 | [2024-03-24](https://globalphotos.org/hk-tsim5.htm) |
| FLETCHER JONES CO. | 照片讀得到 | [2024-03-24](https://globalphotos.org/hk-tsim5.htm) |
| CUSTOM TAILOR | 照片讀得到 | [2024-03-24](https://globalphotos.org/hk-tsim5.htm) |
| Custom Tailor | 照片讀得到 | [2024-03-24](https://globalphotos.org/hk-tsim5.htm) |
| 百老匯洋服 | 照片讀得到 | [2024-03-24](https://globalphotos.org/hk-tsim5.htm) |
| 培記工藝 | 照片讀得到 | [2024-03-24](https://globalphotos.org/hk-tsim5.htm) |
| PUI KEE ARTS | 照片讀得到 | [2024-03-24](https://globalphotos.org/hk-tsim5.htm) |
| 58 NATHAN ROAD | 照片讀得到 | [2020-06-17](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_June_2020_SS2_02.jpg) |
| 彌敦道58號 | 照片讀得到 | [2020-06-17](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_June_2020_SS2_02.jpg) |
| MIRADOR MANSIONS | 照片讀得到 | [2024-03-24](https://globalphotos.org/hk-tsim5.htm) |
| LADIES & GENTS CUSTOM TAILORS | 照片讀得到 | [2024-03-24](https://globalphotos.org/hk-tsim5.htm) |
| MEI KUI | 照片讀得到 | [2024-03-24](https://globalphotos.org/hk-tsim5.htm) |
| PROPERTY AGENCY CO. | 照片讀得到 | [2024-03-24](https://globalphotos.org/hk-tsim5.htm) |
| 9D舖 | 照片讀得到 | [2024-03-24](https://globalphotos.org/hk-tsim5.htm) |
| H.K. | 照片讀得到 | [2024-03-24](https://globalphotos.org/hk-tsim5.htm) |
| Broadway | 照片讀得到 | [2024-03-24](https://globalphotos.org/hk-tsim5.htm) |
| No.61 | 照片讀得到 | [2024-03-24](https://globalphotos.org/hk-tsim5.htm) |

### 量色

| 材料 | 照片 | 照片顏色 | 模型顏色 | 差別 | 說明 |
|---|---|---|---|---|---|
| 端牆白漆 | [2026-01-20](https://commons.wikimedia.org/wiki/File:HK_YTM_TST_Tsim_Sha_Tsui_Nathan_Road_n_Humphreys_Avenue_facade_Chong_Hing_Building_January_2026_N13P.jpg) | #bbb9ba | #b7b6b5 | 接近 | — |
| 褐紫色帶 | [2026-01-20](https://commons.wikimedia.org/wiki/File:HK_YTM_TST_Tsim_Sha_Tsui_Nathan_Road_n_Humphreys_Avenue_facade_Chong_Hing_Building_January_2026_N13P.jpg) | #796d72 | #7b6f70 | 接近 | — |
| 紅褐鋪地 | [2022-06-30](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E9%BA%BC%E5%9C%B0%E9%81%93_Mody_Road_June_2022_Px3_06.jpg) | #94746d | #98786e | 接近 | 照片是雨後的濕地，色較深而飽和 |
| 中段淺色窗下牆 | [2020-06-17](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_June_2020_SS2_06.jpg) | #dfe3df | #b1b1ad | 太暗：亮度 72，照片 90（先確認兩邊同是受光面或同是陰影） | 兩邊都在陰面；照片 2020 年陰天曝光高，牆已接近全白 |
| 端牆白漆（基座） | [2020-06-17](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_June_2020_SS2_06.jpg) | #9ea1a3 | #b4b4b3 | 接近 | 同上，兩幅牆一齊比 |

## 空間抽查

| 判據 | 起點 x,y,z | 方向 x,y,z | 最短米 | 最長米 |
|---|---|---|---|---|
| 正門通道真的走得進去 | 8.1,1.6,34 | 0,0,-1 | 30 | 70 |
| 內街通道真的走得進去 | -6.1,1.6,-34 | 0,0,1 | 30 | 70 |
| 中央天井由天台開到平台頂 | 1.5,60,12 | 0,-1,0 | 49 | 50.5 |
| 正面外挑底面離行人路 | 0,1.6,31.2 | 0,1,0 | 8.3 | 8.8 |
| 麼地道最高三層退入 | 40,46,5 | -1,0,0 | 11 | 12 |

## 現況

- **做了甚麼**：四面外牆逐格按點算表做窗、冷氣機、簷棚、喉管、晾衫；平台四條街的店面和上兩層；可以走進的地下商場；中央天井的走廊；天台和後平台；夜景。
- **和官方模型比**：主要的牆差 0.2 米以內，天台和小屋的高度差 0.5 米以內。`ruler` 說北牆差 2.3 米，是把兩道平行的牆當成一道：北端白牆在 x −30.45 米，退後的加拿分道牆在 x −28.2 米，相隔 2.25 米；模型的兩道牆在 −30.5 和 −28.2，各自對得上，所以沒有移牆。`ruler` 取三米內面積最大的一個平面，所以另有兩處也讀成後面的牆：麼地道外挑（說差 2.7 米；直接打射線，外牆在 x 31.2 米，和量度一致）和中央天井（說差 1 至 1.3 米，是走廊後牆，矮牆在量得的位置；走廊深 1.3 米是推斷）。
- **天台顏色以哪個為準**：官方圖（街面那組拍於 2020-06 之後）和現時的正射影像都是灰米色，兩者一致，所以取灰米色；2013-08-08 照片的紅棕磚較舊，只留在天井內西面低處的小屋頂。
- **牆色以哪個為準**：2026-01-20 的照片最新而且是陰天，顏色照它。2010-01 照片和官方圖的正面都是由北到南 2、8、2 個開間三段；2014-12 照片北端兩個開間較深，以南一直是淺色。只有 2017-06 照片南半較暗，是對面樓的影子，沒有畫。
- **店面**：珠寶櫃是一個零件（`close/cases.js`），Lee's、六福、謝瑞麟各自配色。Lee's 和 LALWANI 照 2022-11-29 兩張照片，Salon Square 照 2022-12 兩張照片（價目只畫線條），麼地道轉角照 2022-06-30 照片做黑石腳落地玻璃和藍灰圖像招牌，店名看不清所以不寫；六福、謝瑞麟和正門石柱照 2020-06-17 照片，日本城和 7-Eleven 照 2022-06-30 照片。燈箱海報是自己畫的戒指圖案；六福正門一段（窗右邊）照片拍不到，是推斷；謝瑞麟彌敦道一面的櫥窗只在照片邊緣見到，櫃內是推斷。
- **通道取 2024 年**：2010-01-02 照片裏的 L&K TAILOR 紅色直招和地上燈箱沒有放，因為 2024-03-24 的照片已見不到同一批招牌；同一張 2010 年照片的粗斜管是喉管，保留，今天是否仍在未核實。正門內右牆兩個燈箱照 2020-06-17 照片。
- **中央天井的梯塔**：只有 2013 年天台照片見到摺形白頂，塔身沒有照片，所以只做平身的梯井，每層一個窄口，是推斷。
- **加拿分道口的一塊隱形板**：現場陽光被對面樓擋住，單獨看模型時對面沒有樓，通道左牆會有斜光斑，所以在通道口放一塊看不見、只投影的板。
- **招牌的年代混在一起**：彌敦道和謝瑞麟是 2020-06，麼地道是 2022-06，加拿分道是 2022-11 和 12，內街轉角是 2015-04，場內是 2024-03。謝瑞麟再找過較新的有日期照片，沒有找到，所以保留 2020 年；官方圖同一位置已是另一間店。只在官方圖讀到的「港信大藥粧」「周生生」等字已刪。「HK LIQUOR」照片只拍到「HK LIQ」，後面三個字母是推斷。升降機旁銅牌在 2024-03-24 的照片裏寫的是「MIRADOR MANSIONS」，有 S，和正門牌不同，照寫。官方圖顯示其中幾間已經換了，但那些圖沒有日期，所以不用它的字，只用它的顏色和分界，招牌留空。
- **未核實**：建築師；四條通道在場內怎樣相連；樓梯和升降機的確實位置；中央天井 1999 年之後的樣子；東、南兩面和天台 2013 年之後的近照；2024 年之後的店舖；夜景沒有照片可對。
- **機位**：2017 西北角、2010 西南面、2020 加拿分道、2013 天台四張由樓角解出，角點差畫面闊的 0.1% 至 1.6%；2020 正門和 2015 內街是目測。
- **街區**：尖沙咀街區原有的美麗都大廈正面、切口、普通樓和視角已拆去，東牆四個截面改記為地標自己畫。
- **近景模型**：約 58.7 萬個三角面。通道的貨架、捲閘、舊牌、剝漆和鏽痕全部是程式畫的貼圖（`close/prints.js`），平台只有近看才有的部件在 `close/ways.js`；地圖模型的腳本由 84 KB 增至 93 KB，因為平台的字、疊機和入口的位置表也用在遠景。
- **天井闊度**：官方模型的三角面和正射影像都量得開口西緣在 x −12.4 米，複核者看到的 −15 米是斜鐵皮棚外的女兒牆（x −15.4 至 −14.9 米）。天井沒有加闊，補了鐵皮棚和女兒牆。
- **鋪地**：麼地道、加拿分道在 2022 年是紅褐小磚，彌敦道在 2020 年是灰磚。這裏只畫單體檢視的一圈，內街沒有照片，照旁邊的街用紅褐磚，是推斷；街上的由街區畫。
