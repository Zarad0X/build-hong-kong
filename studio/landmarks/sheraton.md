# sheraton · 工作筆記

流程見 [AGENTS.md](../../AGENTS.md)。未核實的寫「未核實」，不要填造數字。

## 範圍

香港喜來登酒店（Sheraton Hong Kong Hotel & Towers）與裙樓內的崇光尖沙咀店，尖沙咀彌敦道 20 號，中間道、彌敦道、梳士巴利道之間。重現 2023 年 1 月（外牆重新髹色後、崇光結業減價期間）。包括整座酒店四翼、裙樓四面、天台、中間道轉角的下沉入口、酒店正門和大堂。行人路、馬路、地鐵出口玻璃亭和 H Zentre 屬尖沙咀街區。

尖沙咀街區原有一個只有街面的版本（src/districts/ground/tst-south.js），本模型沿用它量得的開間和層高，並補回背面、天台和室內；合併後由維護者移走舊的。

## 證據

| 資料 | 連結 | 它能確立甚麼 | 可靠程度、年代 |
|---|---|---|---|
| 地政總署建築物記錄 | [記錄](https://www.arcgis.com/home/item.html?id=2163df5803044dc3a8f6b6054092fc71) | 塔樓 H 形平面、裙樓輪廓、主水平基準以上高度 | 量度，屋頂 60.6 米、裙樓 19.6 米 |
| 西南角日景 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%A2%B3%E5%A3%AB%E5%B7%B4%E5%88%A9%E9%81%93_Salisbury_Road_Nathan_Road_%E9%A6%99%E6%B8%AF%E5%96%9C%E4%BE%86%E7%99%BB%E9%85%92%E5%BA%97_Sheraton_Hotel_SOGO_Store_January_2023_Px3_02.jpg)、[2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%A2%B3%E5%A3%AB%E5%B7%B4%E5%88%A9%E9%81%93_Salisbury_Road_Nathan_Road_%E9%A6%99%E6%B8%AF%E5%96%9C%E4%BE%86%E7%99%BB%E9%85%92%E5%BA%97_Sheraton_Hotel_SOGO_Store_January_2023_Px3_05.jpg)、[2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%A2%B3%E5%A3%AB%E5%B7%B4%E5%88%A9%E9%81%93_Salisbury_Road_Nathan_Road_%E9%A6%99%E6%B8%AF%E5%96%9C%E4%BE%86%E7%99%BB%E9%85%92%E5%BA%97_Sheraton_Hotel_SOGO_Store_January_2023_Px3_03.jpg) | 開間、層高、窗台顏色、裙樓鰭片、店面；三部相機一併求解 | 照片，選定年月 |
| 中間道轉角日景 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_Middle_Road_Sheraton_Hotel_Sogo_Department_January_2023_Px3_08.jpg)、[2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_Middle_Road_Sheraton_Hotel_Sogo_Department_January_2023_Px3_09.jpg) | 轉角挖空三層、方柱、招牌網箱 | 照片，選定年月 |
| 西端和升降機 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%A2%B3%E5%A3%AB%E5%B7%B4%E5%88%A9%E9%81%93_Salisbury_Road_Nathan_Road_%E9%A6%99%E6%B8%AF%E5%96%9C%E4%BE%86%E7%99%BB%E9%85%92%E5%BA%97_Sheraton_Hotel_SOGO_Store_January_2023_Px3_01.jpg) | 兩條升降機槽、空的海報鋼架 | 照片，選定年月 |
| 南面全景 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%A2%B3%E5%A3%AB%E5%B7%B4%E5%88%A9%E9%81%93_Salisbury_Road_Garden_sculpture_art_n_Sheraton_Hotel_January_2023_Px3_01.jpg) | 25 個開間、天台廣告架、SHERATON 字 | 照片，選定年月 |
| 夜景 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%A2%B3%E5%A3%AB%E5%B7%B4%E5%88%A9%E9%81%93_Salisbury_Road_Nathan_Road_Sheraton_Hotel_SOGO_Store_night_January_2023_Px3.jpg)、[2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_Middle_Road_SOGO_Store_night_January_2023_Px3_01.jpg) | 鰭片橙光、網箱金光、約三分之二房間亮燈 | 照片，同日傍晚 |
| 酒店正門 | [2022-10-19](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_Nathan_Road_%E9%A6%99%E6%B8%AF%E5%96%9C%E4%BE%86%E7%99%BB%E9%85%92%E5%BA%97_Sheraton_Hong_Kong_Hotel_October_2022_Px3_02.jpg)、[2022-10-19](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_Nathan_Road_%E9%A6%99%E6%B8%AF%E5%96%9C%E4%BE%86%E7%99%BB%E9%85%92%E5%BA%97_Sheraton_Hong_Kong_Hotel_October_2022_Px3_01.jpg) | 四扇門、台階、格仔牆、鐵扶手 | 照片，早三個月 |
| 下沉入口 | [2020-03-02](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E4%B8%AD%E9%96%93%E9%81%93_Middle_Road_SOGO_%E9%A6%99%E6%B8%AF%E5%96%9C%E4%BE%86%E7%99%BB%E9%85%92%E5%BA%97%E5%95%86%E5%A0%B4_Sheraton_Hotel_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_March_2020_SSG_04.jpg)、[2021-04-28](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_Middle_Road_April_2021_SS2_SOGO.jpg) | 石級、圓身橫樑、地庫格仔地台 | 照片，早兩年；構造不變，陳設不同 |
| 東端 | [2021-07-22](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_20_Nathan_Road_%E6%A2%B3%E5%A3%AB%E5%B7%B4%E5%88%A9%E9%81%93_Salisbury_Road_Sheraton_Hong_Kong_Hotel_%26_Towers_July_2021_SS2_04.jpg)、[2012-11-20](https://commons.wikimedia.org/wiki/File:HK_TST_Salisbury_Road_Sheraton_Hotel_n_Middle_Road_Multi-Storey_Carpark_Nov-2012.JPG) | 東端窗格、空白牆條、裙樓石牆 | 照片，髹色前 |
| 內院各面 | [2016-01](https://commons.wikimedia.org/wiki/File:Middle_Road,_Hong_Kong_02.jpg) | 南翼背面東段是沒有窗的淺色格、其餘是客房窗 | 照片，拆停車場後、H Zentre 建成前；準確日期未核實 |
| 大堂 | [2012](https://commons.wikimedia.org/wiki/File:Sheraton_Hong_Kong_Hotel_Lobby_2012.jpg)、[2019-11](https://www.flickr.com/photo.gne?id=49113352956) | 格仔雲石地、弧形黑石梯、螺旋廊、格子天花 | 照片，較早年份 |
| 天台泳池 | [2013](https://www.flickr.com/photo.gne?id=9541329264) | 藍色紙皮石、疊石矮牆、竹籬 | 照片，2013 年 |
| 衛星影像 | [Esri 世界影像存檔](https://livingatlas.arcgis.com/wayback/) | 泳池、天台花園、白色屋面、廣告架位置 | 0.28 米一格，2022 年 9 月和 2024 年 |

還缺甚麼：H Zentre 建成後內院的照片；天台機組近照；南翼背面 2023 年的顏色；店舖內部；大堂 2023 年的樣子和它在平面上的準確位置。

複核提到 2021-07-22 的照片窗多是暗的。那是髹色之前（窗台仍是古銅色）的照片；選定的 2023 年 1 月照片裏，多數窗拉上淺綠灰色簾，模型跟 2023 年。

## 特徵表

動手前寫好，`npm run plan -- sheraton` 檢查。

| 特徵 | 必須做到 | 出處 | 依據 | 做法 | 結果 |
|---|---|---|---|---|---|
| ★ 蛋格外牆和漸變窗台 | 窗縮入 0.7 米；12 層橫板由下而上：4 層白、3 層芥黃、2 層赭、3 層灰啡 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%A2%B3%E5%A3%AB%E5%B7%B4%E5%88%A9%E9%81%93_Salisbury_Road_Nathan_Road_%E9%A6%99%E6%B8%AF%E5%96%9C%E4%BE%86%E7%99%BB%E9%85%92%E5%BA%97_Sheraton_Hotel_SOGO_Store_January_2023_Px3_02.jpg) | 照片 | 每條柱和橫板都是立體；窗後用 rooms 酒店房 | 近似：橫板分組、格深和開間對得上七張日景；南面平均色接近（#8d9282，照片 #989382）；中間道看到的窗面仍比照片亮一級（#83887e，照片 #6f6a5c），照片那天較陰 |
| ★ 西端觀光升降機 | 三條白柱夾兩條 1.85 米闊啡色槽，外掛一個圓身玻璃車廂；頂上圓角罩和直徑 3.1 米繩紋圓環 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%A2%B3%E5%A3%AB%E5%B7%B4%E5%88%A9%E9%81%93_Salisbury_Road_Nathan_Road_%E9%A6%99%E6%B8%AF%E5%96%9C%E4%BE%86%E7%99%BB%E9%85%92%E5%BA%97_Sheraton_Hotel_SOGO_Store_January_2023_Px3_01.jpg) | 照片 | 旋轉體車廂、導軌、罩分面 | 近似：白柱、色槽、車廂、圓角罩和繩紋圓環都對得上；槽深減到 0.6 米、白柱只凸出 0.16 米，由中間道斜看兩條黑槽都見得到；環內的營辦商字母按規則不做 |
| ★ 中間道轉角下沉入口 | 石級由行人路向下約 2.3 米到地庫；上面圓身灰橫樑有藍光 SOGO 字；一樓櫥窗、灰線腳、方柱 1.65 米 | [2020-03-02](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E4%B8%AD%E9%96%93%E9%81%93_Middle_Road_SOGO_%E9%A6%99%E6%B8%AF%E5%96%9C%E4%BE%86%E7%99%BB%E9%85%92%E5%BA%97%E5%95%86%E5%A0%B4_Sheraton_Hotel_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_March_2020_SSG_04.jpg)、[2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_Middle_Road_Sheraton_Hotel_Sogo_Department_January_2023_Px3_08.jpg) | 照片 | 真正的梯級、玻璃欄板、黃銅柱、格仔地台、扶手電梯道具 | 近似：石級、級邊坑紋、玻璃下的花崗石斜邊、圓樑、藍光字、方柱、格仔地台都有；地庫盡頭的店、紅啡色柱和收銀枱的準確位置是推斷 |
| ★ 裙樓鰭片和擴張網箱 | 23 對斜出白鰭片（南 11、西 6、北 4、東 2）和 3 處單片，大致每隔一個開間一對；兩個轉角金屬網箱高 3.2 米和 9.7 米，掛藍字「崇光」「SOGO」「そごう」 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%A2%B3%E5%A3%AB%E5%B7%B4%E5%88%A9%E9%81%93_Salisbury_Road_Nathan_Road_%E9%A6%99%E6%B8%AF%E5%96%9C%E4%BE%86%E7%99%BB%E9%85%92%E5%BA%97_Sheraton_Hotel_SOGO_Store_January_2023_Px3_05.jpg) | 照片 | 鰭片立體；網孔用著色器畫斜格 | 近似：數目和位置對得上，藍字是有厚度的立體字；金屬網近看真的有孔，見到後面的框和石牆；崇光的沙漏標誌不做，只留圓環 |
| ★ 酒店正門 | 11 級黑石台階，級面有深淺方格；兩條渦卷鐵扶手配黃銅條；四扇亮鋼玻璃門；門上古銅黑相間的格仔浮雕、珠簾和一排暖燈；兩旁棕櫚 | [2022-10-19](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_Nathan_Road_%E9%A6%99%E6%B8%AF%E5%96%9C%E4%BE%86%E7%99%BB%E9%85%92%E5%BA%97_Sheraton_Hong_Kong_Hotel_October_2022_Px3_02.jpg) | 照片 | 浮雕是八十四塊各自傾斜的方塊，共用一幅古銅金屬貼圖；兩層珠串貼圖；鋼件用共用的不鏽鋼面 | 近似：台階、扶手、鋼門、浮雕、珠簾、光帶都有；照片的石面反光和扶手的拋光較強，門玻璃映着的對面白樓只用一個顏色代替，環內字母不做 |
| ★ 結業減價海報 | 紅底白字 SOGO TST CLOSING SUPER SALE、黃條 EVERYTHING MUST GO!，中間道和彌敦道各一幅，轉角柱一條直幡 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_Middle_Road_Sheraton_Hotel_Sogo_Department_January_2023_Px3_08.jpg) | 照片 | 畫布字 | 符合 |
| 位置與朝向 | 梳士巴利道面長 98.5 米、彌敦道面 70.9 米；全樓比正北偏西 4.24 度 | https://www.arcgis.com/home/item.html?id=2163df5803044dc3a8f6b6054092fc71 | 量度 | landmark.json 的 heading −4.24 | 符合：平面取自建築物記錄，沒有用政府正射影像覆核 |
| 總高、層數、層高 | 裙樓 16 米；客房 12 層、每層 2.74 米；女兒牆頂 57.2 米；廣告架頂 69.7 米 | 記錄 60.6 米減地面約 3.7 米；[2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%A2%B3%E5%A3%AB%E5%B7%B4%E5%88%A9%E9%81%93_Salisbury_Road_Nathan_Road_%E9%A6%99%E6%B8%AF%E5%96%9C%E4%BE%86%E7%99%BB%E9%85%92%E5%BA%97_Sheraton_Hotel_SOGO_Store_January_2023_Px3_05.jpg) 等五張合解 https://www.arcgis.com/home/item.html?id=2163df5803044dc3a8f6b6054092fc71 | 量度 | 照數值 | 符合 |
| 每面的開間和闊度 | 開間 3.77 米；南面 25 間、中間道面 12 間、彌敦道內院 9 間、東端 4 間加一條空白牆 | 五張照片合解的相機 https://www.arcgis.com/home/item.html?id=2163df5803044dc3a8f6b6054092fc71 | 量度 | 同上 | 符合 |
| 裙樓石牆 | 灰米色石板 0.94×0.985 米正方縫，縫中掛小燈；近看有水痕 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%A2%B3%E5%A3%AB%E5%B7%B4%E5%88%A9%E9%81%93_Salisbury_Road_Nathan_Road_%E9%A6%99%E6%B8%AF%E5%96%9C%E4%BE%86%E7%99%BB%E9%85%92%E5%BA%97_Sheraton_Hotel_SOGO_Store_January_2023_Px3_03.jpg) | 照片 | clad.tile 加 weather | 符合：量色 #beb9ae，照片 #bfb9b2，深淺起伏相近；近看有晶粒 |
| 窗簾和玻璃 | 日間約 6 成房間拉上淺綠灰色簾，少數露出暗房 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%A2%B3%E5%A3%AB%E5%B7%B4%E5%88%A9%E9%81%93_Salisbury_Road_Garden_sculpture_art_n_Sheraton_Hotel_January_2023_Px3_01.jpg) | 照片 | rooms hotel 加一層有褶的紗簾，每間深淺和開合不同 | 近似：明暗比例相近，但每扇窗簾的開合是隨機分配，不是逐扇照抄 |
| 南翼背面和內院 | 南翼背面東段 5 間沒有窗、只有橫板和淺粉白牆，其餘是客房窗；脊翼東面 9 間 | [2016-01](https://commons.wikimedia.org/wiki/File:Middle_Road,_Hong_Kong_02.jpg) | 照片 | 同一蛋格；橫板 2023 年顏色按街面推斷 | 近似：照片是 2016 年；髹色後的顏色由街面推斷，內院地面的機器和花槽按衛星圖大致擺放 |
| 店面逐間 | 彌敦道 LONGCHAMP、COACH；中間道 MICHAEL KORS；梳士巴利道 agnès b.；其餘不寫店名 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%A2%B3%E5%A3%AB%E5%B7%B4%E5%88%A9%E9%81%93_Salisbury_Road_Nathan_Road_%E9%A6%99%E6%B8%AF%E5%96%9C%E4%BE%86%E7%99%BB%E9%85%92%E5%BA%97_Sheraton_Hotel_SOGO_Store_January_2023_Px3_05.jpg)、[2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_Middle_Road_Sheraton_Hotel_Sogo_Department_January_2023_Px3_08.jpg) | 照片 | 每間獨立房間、貨架和燈；陳設是推斷 | 近似：店名只寫四個讀得清的；四類手袋、鞋、衣架、植物和人影是照照片的種類擺放，位置是推斷 |
| 屋頂 | 北翼泳池約 17×9 米和 4 把草傘；脊翼花園和白色屋面；南翼機組；廣告架高 12 米、長 87.5 米，背面 13 榀鋼架 | 衛星影像 https://livingatlas.arcgis.com/wayback/ | 量度 | 池邊紙皮石、竹籬、躺椅；機組外形推斷 | 近似：泳池、花園、廣告架按衛星圖量位；機組的外形和高度是推斷 |
| 廣告架畫面 | 淡紫底、藍色圓形；真正的銀行廣告不抄，改用原創抽象圖 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%A2%B3%E5%A3%AB%E5%B7%B4%E5%88%A9%E9%81%93_Salisbury_Road_Garden_sculpture_art_n_Sheraton_Hotel_January_2023_Px3_01.jpg) | 照片 | 畫布 | 近似：底色和圓形位置照照片，文字和標誌改成原創抽象圖 |
| 大堂 | 米白和啡色菱格雲石地；弧形黑石梯約 20 級、黑鐵欄；螺旋廊底；格子天花 | [2019-11](https://www.flickr.com/photo.gne?id=49113352956)、[2012](https://commons.wikimedia.org/wiki/File:Sheraton_Hong_Kong_Hotel_Lobby_2012.jpg) | 照片 | 縮窄成門後一間；平面位置推斷 | 近似：弧梯、菱格地、螺旋廊按 2012 和 2019 年照片做；在樓內的準確位置和大小是推斷 |
| 夜燈 | 鰭片內側橙光、網箱金光、藍字亮；彌敦道一面約六成半客房亮暖燈，南面約四分之一 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%A2%B3%E5%A3%AB%E5%B7%B4%E5%88%A9%E9%81%93_Salisbury_Road_Nathan_Road_Sheraton_Hotel_SOGO_Store_night_January_2023_Px3.jpg) | 照片 | setPreviewView 夜景 | 近似：鰭片、網箱、藍字和亮燈房間都有；每間房亮不亮是隨機分配 |
| 周邊：街道、樹、鄰樓 | 裙樓天台沿彌敦道 5 棵小樹和一排灌木；街道由街區負責 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%A2%B3%E5%A3%AB%E5%B7%B4%E5%88%A9%E9%81%93_Salisbury_Road_Nathan_Road_%E9%A6%99%E6%B8%AF%E5%96%9C%E4%BE%86%E7%99%BB%E9%85%92%E5%BA%97_Sheraton_Hotel_SOGO_Store_January_2023_Px3_01.jpg) | 照片 | grove | 符合：樹在天台沿彌敦道；街道不在本模型內 |

## 差異清單

由沒有參與建模的複核者，把模型和這裡有日期的實景照片並排比對後填寫（`npm run match`，標準見 studio/QUALITY.md）。

實景狀態 2023-01

建模者 建模子代理（claude-opus-5-6）

草模對照 2026-12-29，4 張照片：塔樓由街區舊版的 L 形改為 H 形四翼；轉角三層挖空的深度和方柱位置、裙樓網箱高度、天台廣告架高度按四張照片的相機改過

交付版本 c8897d8211031af1bbcc：#3 #5 #6 #7 #8 #12 #14 #16 #18 #19 #21 #23 #24 #25 #26 #27 #28 #29；另加地圖上路面以下的隱形深度蓋，令下沉入口和地鐵樓梯不再透過路面

### 複核輪次

| 輪次 | 複核者 | 模型版本 | 行人視角 |
|---|---|---|---|
| 1 | 獨立複核子代理（claude-opus-5-6） | 884b3a5d6c61acef3d7b | 街上 8、近牆 8 |
| 2 | 獨立複核子代理（claude-opus-5-6），第二輪 | 9e0fc3aa2d580e375fd5 | 街上 8、近牆 8 |

### 逐項結論

| 標準 | 結論 | 依據 |
|---|---|---|
| 地圖遠看 | 合格 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%A2%B3%E5%A3%AB%E5%B7%B4%E5%88%A9%E9%81%93_Salisbury_Road_Garden_sculpture_art_n_Sheraton_Hotel_January_2023_Px3_01.jpg) 長方白色塔身、黃赭褐分段的遮陽板、淺紫天台廣告板和米色裙樓都對得上，不看名字也認得出（沿用第 1 輪） |
| 街上看 | 合格 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%A2%B3%E5%A3%AB%E5%B7%B4%E5%88%A9%E9%81%93_Salisbury_Road_Nathan_Road_%E9%A6%99%E6%B8%AF%E5%96%9C%E4%BE%86%E7%99%BB%E9%85%92%E5%BA%97_Sheraton_Hotel_SOGO_Store_January_2023_Px3_05.jpg) 開間、分縫、直鰭、簷篷、舖面次序和招牌都接得上照片，壁燈和射燈的大小已對；餘下是小處。沿街走了南面、西面和中間道一側；東面和內院一側沒有 2023 年照片，未核實 |
| 走近看 | 不合格 | 裙樓石粒近看是模糊像素塊，板縫仍粗黑（10.jpg）。背面大牆仍是無分縫的灰泥，因為沒有照片，不列為差異 |
| 體量與比例 | 合格 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%A2%B3%E5%A3%AB%E5%B7%B4%E5%88%A9%E9%81%93_Salisbury_Road_Nathan_Road_%E9%A6%99%E6%B8%AF%E5%96%9C%E4%BE%86%E7%99%BB%E9%85%92%E5%BA%97_Sheraton_Hotel_SOGO_Store_January_2023_Px3_03.jpg) 西端窗列由上到下褐、赭、黃、白各排的數目一致，內院兩翼、升降機塔和裙樓的高低關係一致；只有東端頂層高窗有輕微差異（沿用第 1 輪） |
| 金屬 | 不合格 | 正門門扇是灰米色平塗，沒有不鏽鋼的亮邊和反光；扶手渦卷斷成一節節（09、10） |
| 玻璃 | 不合格 | 日間已大致合格：紗簾、頂層黑色窗帶和轉角凹入玻璃都對；不合格在夜間，裙樓櫥窗和舖面比 11.jpg 暗得多 |
| 石材磚瓦 | 合格 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%A2%B3%E5%A3%AB%E5%B7%B4%E5%88%A9%E9%81%93_Salisbury_Road_Nathan_Road_%E9%A6%99%E6%B8%AF%E5%96%9C%E4%BE%86%E7%99%BB%E9%85%92%E5%BA%97_Sheraton_Hotel_SOGO_Store_January_2023_Px3_05.jpg) 石板去黃，有逐塊色差和簷下直向水痕，量色 #bfb9b2 → #beb9ae；遮陽板改為灰褐、赭、芥黃（04.jpg）；石粒和板縫歸入走近看 |
| 標誌構件 | 合格 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_Middle_Road_Sheraton_Hotel_Sogo_Department_January_2023_Px3_08.jpg) 由中間道看，兩條黑槽由頂到底清楚可見，轎廂掛在槽前，機頭是平滑弧形；正門浮雕牆有珠簾、頂光和漸暗（09.jpg）；金屬網只餘小處 |
| 入口與地面層 | 不合格 | 西南角已改好大半；正門踏面仍淺藍灰，扶手渦卷有裂縫和白球（09、10）；下沉入口由街上仍看不到梯級和玻璃門（13） |
| 室內 | 不合格 | 商場人影全黑、手袋重複、下層沒有玻璃門（13.jpg，2020 年）；酒店大堂沒有照片，未核實 |
| 綠植 | 不合格 | 平台樹只換了一棵，其餘仍是圓球灌木（04.jpg） |
| 周邊 | 不適用 | 行人路、馬路、樹、欄杆和路牌由專案另一部分負責，鄰樓也不在這個模型內。CLOSING SUPER SALE 是 2023-01 的臨時橫額，14.jpg 的紅色圓點圍板是 2021 年的臨時物，不要求做；15、16 是外牆重新髹色之前，不比顏色；東面 2021 年的圓徽和紅色 Sheraton 字在 2023 年是否仍在，沒有照片可證（沿用第 1 輪） |

### 差異

| 部位 | 項目 | 照片 | 實景 | 模型 | 嚴重度 | 處理 | 輪次 | 狀態 |
|---|---|---|---|---|---|---|---|---|
| 酒店正門上方浮雕牆 | 標誌構件 | [2022-10-19](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_Nathan_Road_%E9%A6%99%E6%B8%AF%E5%96%9C%E4%BE%86%E7%99%BB%E9%85%92%E5%BA%97_Sheraton_Hong_Kong_Hotel_October_2022_Px3_02.jpg) | 深色底上垂着一層細密的珠簾，頂上一排燈把上半截照成金銅色，方格是微微翹起的瓦片，愈往下愈暗，與黑色融成一片 | 橙、金、灰、黑的平塗方格，邊界生硬，像馬賽克色板；只有上端幾條短線，沒有珠簾，也沒有由上而下的燈光。平均色接近（#5d4d3e → #594733），錯在明暗分布和質感 | 嚴重 | 方格改用一張深古銅金屬貼圖，色差收窄，加由上而下的漸變光；整幅牆前加一層透明的細直珠串貼圖（垂到門楣），格子用法線做翹邊；燈珠縮小並連成光帶 | 1→2 | 複核者確認已修正 |
| 觀光升降機槽（由中間道一側看） | 標誌構件 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_Middle_Road_Sheraton_Hotel_Sogo_Department_January_2023_Px3_08.jpg) | 兩條黑色升降機槽由頂到底清楚可見，轎廂掛在黑槽前面，弧形機頭蓋着槽口 | 同一角度兩條黑槽完全看不見，整片是白牆，轎廂像半嵌在白牆裏 | 嚴重 | 把機槽的深度改淺，或收窄／縮短外側和中間白色直肋的凸出，令斜看時仍見黑底和路軌；轎廂移到肋線之外。改後用 04 的機位核對，正面 01、03 的槽寬保持不變 | 1→2 | 複核者確認已修正 |
| 西南角和東北角的崇光金屬網 | 標誌構件 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%A2%B3%E5%A3%AB%E5%B7%B4%E5%88%A9%E9%81%93_Salisbury_Road_Nathan_Road_%E9%A6%99%E6%B8%AF%E5%96%9C%E4%BE%86%E7%99%BB%E9%85%92%E5%BA%97_Sheraton_Hotel_SOGO_Store_January_2023_Px3_05.jpg) | 銀灰色的疊層金屬網，直向波紋、透光，看得到後面的骨架和橫檔，有明顯的亮暗條紋 | 亮度已接近（量色 #908576 → #969184），粗黑直縫去掉，有淡淡的直向明暗；但近看仍是不透的圓點板，看不到網後骨架，直紋比照片弱；「崇光」兩字的位置也比照片低約半個字 | 輕微 | 網孔改成密而細的直向拉伸網紋，加強直向明暗條和幾道橫檔；「崇光」上移 | 1 | 建模者稱已處理 |
| 機頭弧形底面 | 標誌構件 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%A2%B3%E5%A3%AB%E5%B7%B4%E5%88%A9%E9%81%93_Salisbury_Road_Nathan_Road_%E9%A6%99%E6%B8%AF%E5%96%9C%E4%BE%86%E7%99%BB%E9%85%92%E5%BA%97_Sheraton_Hotel_SOGO_Store_January_2023_Px3_03.jpg) | 機頭底部是一道平滑的弧，厚身，陰影連續 | 底面是幾段折線，邊緣呈鋸齒，像一塊灰色薄片 | 輕微 | 弧線分段增至 16 段以上並用平滑法線，底面用白牆同色 | 1→2 | 複核者確認已修正 |
| 正門台階扶手 | 入口與地面層 | [2022-10-19](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_Nathan_Road_%E9%A6%99%E6%B8%AF%E5%96%9C%E4%BE%86%E7%99%BB%E9%85%92%E5%BA%97_Sheraton_Hong_Kong_Hotel_October_2022_Px3_02.jpg) | 黑色鍛鐵花扶手：上沿一排捲草花紋、直枝帶鐵花，下端是一對厚實圓滑的渦卷和拋光球頭，扶手面是木色 | 上沿鐵花已加，直枝也有花；但下端渦卷由分開的短段砌成，段與段之間有白色裂縫；圓球是死白的大膠球；木色扶手只有上半截，下半截變藍灰色 | 一般 | 渦卷改成一條連續的扁鐵掃掠形，法線平滑；圓球縮小並改透明玻璃或拋光鋼；木色扶手一直做到捲頭前，捲頭用拋光鋼 | 1 | 建模者稱已處理 |
| 酒店正門四扇門和門旁玻璃盒 | 金屬 | [2022-10-19](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_Nathan_Road_%E9%A6%99%E6%B8%AF%E5%96%9C%E4%BE%86%E7%99%BB%E9%85%92%E5%BA%97_Sheraton_Hong_Kong_Hotel_October_2022_Px3_01.jpg) | 門框是香檳色不鏽鋼，有明暗反光；門旁石牆的玻璃盒是細銀邊框，分兩格，內襯琥珀色斑紋 | 玻璃盒已改為銀框、琥珀底，像樣得多，但框偏白偏粗；四扇門變成灰米色平塗，與門後顏色混在一起，看不出不鏽鋼，玻璃上也沒有對街反光 | 一般 | 門框提亮成香檳色拉絲鋼，用明暗條紋貼圖或反射貼圖做出亮邊和暗邊；玻璃加淡淡的對街樓宇反光 | 1 | 建模者稱已處理 |
| 正門台階和兩旁石墩 | 入口與地面層 | [2022-10-19](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_Nathan_Road_%E9%A6%99%E6%B8%AF%E5%96%9C%E4%BE%86%E7%99%BB%E9%85%92%E5%BA%97_Sheraton_Hong_Kong_Hotel_October_2022_Px3_01.jpg) | 深色拋光石：踏面近黑並有倒影，只有踢面有灰黑相間的方格，旁邊的階梯石墩也是深色拋光 | 石墩側面改深了，但墩頂和全部踏面仍是啞光淺藍灰，沒有倒影；踢面方格的黑白對比比上一輪更強，整段樓梯反而更花 | 一般 | 踏面和墩頂直接改深灰（約 #4a4f50）加淺色前緣線，減少天空反射的藍；踢面收回到中灰和深灰兩色，每格之間加細縫 | 1 | 建模者稱已處理 |
| 客房窗 | 玻璃 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_Middle_Road_Sheraton_Hotel_Sogo_Department_January_2023_Px3_08.jpg) | 每格是銀色鋁框的窗，框內再分扇，窗下有白色窗台；大部分窗後是打褶的淺綠白紗簾，間中有深色空窗 | 打褶的淺綠白紗簾和深色空窗都有了，遠看已像；近看仍沒有銀色鋁框和窗台，玻璃直接貼到白色格子邊；窗面偏亮（量色亮度 55，照片 45；兩邊受光未必相同） | 輕微 | 窗貼圖四周加一圈淺色鋁框和窗台陰影，整體壓暗約一成 | 1 | 建模者稱已處理 |
| 塔身最高一排窗（南面、內院） | 玻璃 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%A2%B3%E5%A3%AB%E5%B7%B4%E5%88%A9%E9%81%93_Salisbury_Road_Garden_sculpture_art_n_Sheraton_Hotel_January_2023_Px3_01.jpg) | 女兒牆下是一條近黑的窗帶，密密的直框，在淺色外牆頂部形成清楚的深色橫線 | 淡灰綠色的平帶，直框幾乎看不到，與下面的窗混在一起，頂部深色橫線消失 | 一般 | 窗帶玻璃改近黑並加密直向窗框；內院和升降機旁那一排同樣處理 | 1→2 | 複核者確認已修正 |
| 橫向遮陽板的顏色 | 石材磚瓦 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_Middle_Road_Sheraton_Hotel_Sogo_Department_January_2023_Px3_08.jpg) | 由下而上是芥黃、赭、灰褐，都偏灰啞；最高幾排是灰褐色 | 黃和橙很鮮，最高幾排是紅褐色。最高一排小樣：照片 #6c6862（飽和度約 9），模型 #332920（約 37）；取樣很細，只作方向參考 | 一般 | 最高幾排改灰褐，去掉紅色；中間橙色改赭、下面改芥黃，飽和度整體降低約兩至三成 | 1→2 | 複核者確認已修正 |
| 東端頂層兩層高的窗 | 體量與比例 | [2021-07-22](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_20_Nathan_Road_%E6%A2%B3%E5%A3%AB%E5%B7%B4%E5%88%A9%E9%81%93_Salisbury_Road_Sheraton_Hong_Kong_Hotel_%26_Towers_July_2021_SS2_04.jpg) | 東面頂部各開間和南面最東兩個開間是兩層高的整幅玻璃窗，中間沒有橫板（2021 年；07.jpg 的 2023 年東端仍見整格深色高窗） | 同一位置被一道褐色橫向遮陽板切成上下兩格 | 輕微 | 這幾個開間刪去頂部那道橫板，換成一整幅深色分格玻璃 | 1 | 建模者稱已處理 |
| 裙樓石板近看 | 走近看 | [2022-10-19](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_Nathan_Road_%E9%A6%99%E6%B8%AF%E5%96%9C%E4%BE%86%E7%99%BB%E9%85%92%E5%BA%97_Sheraton_Hong_Kong_Hotel_October_2022_Px3_01.jpg) | 淺色花崗石，看得到黑白灰的石粒，板縫是淺色細縫，近地一截的石粒更粗 | 有石粒了，但近看是模糊的方形像素塊，不是黑白灰的細粒；板縫仍是粗黑線，行人視角 3 米（356°、311°）最明顯；量色 #bfb9b2 → #beb9ae，顏色已對 | 一般 | 石粒貼圖提高解像度或縮小重複尺寸，加少量深色細點；縫寬減半，顏色改成比石面深兩至三成的灰褐，不要近黑 | 1 | 建模者稱已處理 |
| 裙樓上段的舊痕和色差 | 石材磚瓦 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%A2%B3%E5%A3%AB%E5%B7%B4%E5%88%A9%E9%81%93_Salisbury_Road_Nathan_Road_%E9%A6%99%E6%B8%AF%E5%96%9C%E4%BE%86%E7%99%BB%E9%85%92%E5%BA%97_Sheraton_Hotel_SOGO_Store_January_2023_Px3_05.jpg) | 石板帶灰，逐塊深淺不同，簷下、射燈座和板縫下有向下的灰黑水痕，整面有塵污 | 偏黃的均勻米色，水痕很淡；北面更明顯：小樣 #908b82 → #b2aa97，飽和度約 10 → 15（曝光不同，只比偏色） | 一般 | 石板底色略減黃，逐塊色差加大；在簷口下、射燈座下和窗簷下加直向灰黑水痕 | 1→2 | 複核者確認已修正 |
| 西南角地面層 | 入口與地面層 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%A2%B3%E5%A3%AB%E5%B7%B4%E5%88%A9%E9%81%93_Salisbury_Road_Nathan_Road_%E9%A6%99%E6%B8%AF%E5%96%9C%E4%BE%86%E7%99%BB%E9%85%92%E5%BA%97_Sheraton_Hotel_SOGO_Store_January_2023_Px3_05.jpg) | 轉角是升到簷底的玻璃間，下接白色石櫃和提款機，旁邊石牆掛着大幅街區地圖和海報框；上面一道寬而平的灰色橫樑；右邊是見到石牆的落地階梯 | 玻璃間、玻璃筒、石櫃、提款機、海報框、地圖和階梯石牆都有了，位置大致對；餘下：橫樑仍是窄的深色邊框，上面多了一截石牆，照片是整條寬灰樑直頂簷篷；地圖幾乎全白，看不到街道；海報框太大太黑 | 輕微 | 橫樑加高到簷篷底並改中灰；地圖加淡黃街區色塊和街道線；海報框縮小 | 1 | 建模者稱已處理 |
| 中間道轉角下沉入口 | 入口與地面層 | [2021-04-28](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_Middle_Road_April_2021_SS2_SOGO.jpg) | 寬闊的灰花崗石梯級一級級落到門口，中間平台轉折，兩邊玻璃欄板配石腳和銅色邊柱；門口有玻璃門，地氈鋪在梯腳之後 | 由街上看不到梯級，玻璃欄板之間直接是地氈，像斜坡；沒有門；圓鼓形門楣是一截截平面 | 一般 | 梯級做出踏面和防滑條，按照片加中段平台；補一排玻璃門；門楣圓面加分段或平滑法線；保留原因：石級、級邊坑紋、玻璃欄河下的花崗石斜邊、門框、柱和收銀枱已補；沒有加中段平台：14.jpg 三條梯段都是連續石級，看不到平台 | 1 | 保留 |
| 中間道轉角扶手電梯和大柱 | 街上看 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_Middle_Road_Sheraton_Hotel_Sogo_Department_January_2023_Px3_08.jpg) | 扶手電梯外側是一塊由高到低的淺色斜石面；大柱是暖灰石板，分三段橫縫 | 外側已改成跟扶梯的斜石面，補丁感沒有了；大柱改暖灰並有橫縫。餘下：斜面前端仍接着一截方正矮牆；大柱面光滑，沒有石板質感 | 輕微 | 矮牆前端改成一直斜到地面；大柱用與裙樓同一張石粒貼圖 | 1 | 建模者稱已處理 |
| 中間道轉角上層的凹入玻璃 | 玻璃 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_Middle_Road_Sheraton_Hotel_Sogo_Department_January_2023_Px3_08.jpg) | 深深凹在天花下的透明玻璃，後面是暗的樓層和小燈；夜間（12.jpg）看到裏面的陳設和人影 | 凸到前面的灰色不透板，黑框很粗；夜圖是一整片均勻黃光 | 一般 | 玻璃後退到照片的深度，改用有樓板、燈和陳設的室內貼圖，框改細 | 1→2 | 複核者確認已修正 |
| SOGO 商場櫥窗和下沉入口 | 室內 | [2020-03-02](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E4%B8%AD%E9%96%93%E9%81%93_Middle_Road_SOGO_%E9%A6%99%E6%B8%AF%E5%96%9C%E4%BE%86%E7%99%BB%E9%85%92%E5%BA%97%E5%95%86%E5%A0%B4_Sheraton_Hotel_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_March_2020_SSG_04.jpg) | 2020 年：暖光很深，燈軌、人、衣架、展台和不同貨品層層疊疊；門口裏面看到一排玻璃門和深色柱 | 加了軌道燈、人影和深色柱，LONGCHAMP 一格較有深度；但人影是全黑剪影，左邊梯口擠着幾個像假人的黑影；貨品仍是同一款手袋；下層見不到照片那一排玻璃門，梯級和中段平台由街上仍看不到；上層右半是空的深藍板 | 一般 | 黑影改成有衣着顏色、半明半暗的人，梯口的移走；MICHAEL KORS、COACH、LONGCHAMP 各用不同貨架和貨品形狀；下層盡頭加一排玻璃門和暗角；上層補衣架和衣飾 | 1 | 建模者稱已處理 |
| 梳士巴利道地面舖面 | 街上看 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%A2%B3%E5%A3%AB%E5%B7%B4%E5%88%A9%E9%81%93_Salisbury_Road_Nathan_Road_%E9%A6%99%E6%B8%AF%E5%96%9C%E4%BE%86%E7%99%BB%E9%85%92%E5%BA%97_Sheraton_Hotel_SOGO_Store_January_2023_Px3_05.jpg) | 櫥窗深色而有內容：綠植、衣飾、藍色燈箱；agnès b. 是粗而亮的白色手寫體；卸貨口旁是灰石牆和淺灰門 | 櫥窗改深並有綠植，agnès b. 清楚讀到，白板改成灰門。餘下：相鄰兩個櫥窗是同一叢植物；agnès b. 的筆劃太粗，中間被直框切開，照片是修長的手寫體；東段幾格仍是淡青空窗 | 輕微 | agnès b. 改較幼的手寫筆劃並放在直框前面；兩個櫥窗換不同陳設；東段補藍色燈箱 | 1 | 建模者稱已處理 |
| 裙樓牆燈和射燈 | 街上看 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%A2%B3%E5%A3%AB%E5%B7%B4%E5%88%A9%E9%81%93_Salisbury_Road_Nathan_Road_%E9%A6%99%E6%B8%AF%E5%96%9C%E4%BE%86%E7%99%BB%E9%85%92%E5%BA%97_Sheraton_Hotel_SOGO_Store_January_2023_Px3_05.jpg) | 柱上的壁燈是灰色斜面小燈，上段的射燈細小，近看才見 | 壁燈是黑色大方盒，上段兩排深色方塊又大又整齊，遠看成了點陣 | 輕微 | 壁燈改灰色斜面並縮小；射燈縮小約一半，顏色近石面 | 1→2 | 複核者確認已修正 |
| SHERATON 橫額字（南面天台邊） | 街上看 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%A2%B3%E5%A3%AB%E5%B7%B4%E5%88%A9%E9%81%93_Salisbury_Road_Garden_sculpture_art_n_Sheraton_Hotel_January_2023_Px3_01.jpg) | 細筆劃的字跨在白色女兒牆上緣，下半在牆前，在廣告標誌左邊收住 | 筆劃改細了，但整行仍在廣告板前面，沒有跨到白色女兒牆，最後的 N 仍貼着圓形標誌；由 03 看，字疊在藍色圓形上 | 輕微 | 整行下移約半個字高，字距收窄，或把佔位廣告的圓形右移 | 1 | 建模者稱已處理 |
| MORTON'S 招牌 | 街上看 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%A2%B3%E5%A3%AB%E5%B7%B4%E5%88%A9%E9%81%93_Salisbury_Road_Nathan_Road_%E9%A6%99%E6%B8%AF%E5%96%9C%E4%BE%86%E7%99%BB%E9%85%92%E5%BA%97_Sheraton_Hotel_SOGO_Store_January_2023_Px3_05.jpg) | 粗細對比很大的裝飾字體，下面兩行小字兩側各有一條灰色橫條 | 普通襯線字，沒有灰色橫條 | 輕微 | 貼圖換成接近的裝飾字體，補兩條灰條 | 1→2 | 複核者確認已修正 |
| 夜間客房和裙樓 | 玻璃 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%A2%B3%E5%A3%AB%E5%B7%B4%E5%88%A9%E9%81%93_Salisbury_Road_Nathan_Road_Sheraton_Hotel_SOGO_Store_night_January_2023_Px3.jpg) | 窗光由紗簾透出，每格明暗不同；南面只有少數房亮，西面較多；地面舖面和下沉入口很亮，廣告板是最亮的白光 | 南面亮房減到約三分之一，有簾紋，明暗不同，天台廣告板也亮了，這部分好了；但裙樓仍然昏暗：照片裏上層廣告櫥窗、紅色大海報和地面舖面是全幅最亮的一帶，模型只有兩三塊白板亮，其餘灰沉；轉角玻璃間幾乎不發光 | 一般 | 提高上層廣告櫥窗、紅色海報、地面舖面和轉角玻璃間的自發光，簷篷下加一排暖光照到牆身和地面 | 1 | 建模者稱已處理 |
| 裙樓平台的樹 | 綠植 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_Middle_Road_Sheraton_Hotel_Sogo_Department_January_2023_Px3_08.jpg) | 疏落的小樹：枝葉分層、看得到枝幹和天空，有一棵深色針葉狀的樹，顏色灰綠 | 只有靠升降機的一棵改成疏枝，但葉色鮮綠；其餘三團仍是又圓又密的灌木；沒有深綠的針葉形樹 | 一般 | 其餘幾團換成同一種疏葉小樹（大小不一、見枝幹），靠升降機一棵改深綠分層的針葉形，全部減鮮並偏灰綠 | 1 | 建模者稱已處理 |
| 正門兩旁的扇葉葵 | 綠植 | [2022-10-19](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_Nathan_Road_%E9%A6%99%E6%B8%AF%E5%96%9C%E4%BE%86%E7%99%BB%E9%85%92%E5%BA%97_Sheraton_Hong_Kong_Hotel_October_2022_Px3_02.jpg) | 葉子大而下垂，嫩綠透光，葉尖散開，伸出花架之外 | 葉片已變大下垂，伸出花架；但葉面是平的螢光綠，每片像完整圓扇，叢也偏大，遮住兩邊門扇 | 輕微 | 綠色減鮮並由葉心到葉尖漸變，葉尖裂開散垂，整叢縮小約兩成 | 1 | 建模者稱已處理 |
| 扶手電梯旁的黃色小牌 | 街上看 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_Middle_Road_Sheraton_Hotel_Sogo_Department_January_2023_Px3_08.jpg) | 直幅紅色橫額下面有一塊帶銀框的黃色小牌，上有紅字，太糊不能逐字讀 | 上一輪有，這一輪整塊不見了，橫額下面直接是石牆 | 輕微 | 放回黃底銀框小牌，文字留空或只做模糊的紅色橫線，不寫讀不到的字 | 2 | 建模者稱已處理 |
| 簷篷射燈 | 街上看 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%A2%B3%E5%A3%AB%E5%B7%B4%E5%88%A9%E9%81%93_Salisbury_Road_Nathan_Road_%E9%A6%99%E6%B8%AF%E5%96%9C%E4%BE%86%E7%99%BB%E9%85%92%E5%BA%97_Sheraton_Hotel_SOGO_Store_January_2023_Px3_05.jpg) | 白色小射燈裝在玻璃簷篷上面，向上照廣告，數目不多 | 簷篷前緣底下等距掛着一排白色小方塊，近看很搶眼 | 輕微 | 白色方塊移到簷篷上面並對準各廣告板；底下如要保留照明，改成嵌入的細燈 | 2 | 建模者稱已處理 |
| 裙樓頂 MORTON'S 一層的玻璃 | 玻璃 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%A2%B3%E5%A3%AB%E5%B7%B4%E5%88%A9%E9%81%93_Salisbury_Road_Nathan_Road_%E9%A6%99%E6%B8%AF%E5%96%9C%E4%BE%86%E7%99%BB%E9%85%92%E5%BA%97_Sheraton_Hotel_SOGO_Store_January_2023_Px3_05.jpg) | 深藍黑色玻璃，淺色細框，簷底是暖灰色 | 玻璃受光處是淡灰綠，框是粗黑線，簷底偏深青綠 | 輕微 | 玻璃改深藍黑，框改淺灰並收細，簷底改暖灰 | 2 | 建模者稱已處理 |
| 酒店正門上方簷篷（西面） | 入口與地面層 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%A2%B3%E5%A3%AB%E5%B7%B4%E5%88%A9%E9%81%93_Salisbury_Road_Nathan_Road_%E9%A6%99%E6%B8%AF%E5%96%9C%E4%BE%86%E7%99%BB%E9%85%92%E5%BA%97_Sheraton_Hotel_SOGO_Store_January_2023_Px3_03.jpg) | 平放的簷篷，下面有一排外伸的橫肋 | 一塊向外翹起的平玻璃，看不到橫肋 | 輕微 | 簷篷放平，底下加與沿街簷篷相同的橫肋 | 2 | 建模者稱已處理 |

### 招牌和文字

| 模型上的文字 | 結論 | 依據 |
|---|---|---|
| そごう | 照片讀得到 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%A2%B3%E5%A3%AB%E5%B7%B4%E5%88%A9%E9%81%93_Salisbury_Road_Nathan_Road_%E9%A6%99%E6%B8%AF%E5%96%9C%E4%BE%86%E7%99%BB%E9%85%92%E5%BA%97_Sheraton_Hotel_SOGO_Store_January_2023_Px3_05.jpg) |
| 崇光 | 照片讀得到 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%A2%B3%E5%A3%AB%E5%B7%B4%E5%88%A9%E9%81%93_Salisbury_Road_Nathan_Road_%E9%A6%99%E6%B8%AF%E5%96%9C%E4%BE%86%E7%99%BB%E9%85%92%E5%BA%97_Sheraton_Hotel_SOGO_Store_January_2023_Px3_05.jpg) |
| SOGO | 照片讀得到 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%A2%B3%E5%A3%AB%E5%B7%B4%E5%88%A9%E9%81%93_Salisbury_Road_Nathan_Road_%E9%A6%99%E6%B8%AF%E5%96%9C%E4%BE%86%E7%99%BB%E9%85%92%E5%BA%97_Sheraton_Hotel_SOGO_Store_January_2023_Px3_05.jpg) |
| SHERATON | 照片讀得到 | [2022-10-19](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_Nathan_Road_%E9%A6%99%E6%B8%AF%E5%96%9C%E4%BE%86%E7%99%BB%E9%85%92%E5%BA%97_Sheraton_Hong_Kong_Hotel_October_2022_Px3_01.jpg) |
| MORTON'S | 照片讀得到 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%A2%B3%E5%A3%AB%E5%B7%B4%E5%88%A9%E9%81%93_Salisbury_Road_Nathan_Road_%E9%A6%99%E6%B8%AF%E5%96%9C%E4%BE%86%E7%99%BB%E9%85%92%E5%BA%97_Sheraton_Hotel_SOGO_Store_January_2023_Px3_05.jpg) |
| OF CHICAGO | 照片讀得到 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%A2%B3%E5%A3%AB%E5%B7%B4%E5%88%A9%E9%81%93_Salisbury_Road_Nathan_Road_%E9%A6%99%E6%B8%AF%E5%96%9C%E4%BE%86%E7%99%BB%E9%85%92%E5%BA%97_Sheraton_Hotel_SOGO_Store_January_2023_Px3_05.jpg) |
| THE STEAKHOUSE | 照片讀得到 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%A2%B3%E5%A3%AB%E5%B7%B4%E5%88%A9%E9%81%93_Salisbury_Road_Nathan_Road_%E9%A6%99%E6%B8%AF%E5%96%9C%E4%BE%86%E7%99%BB%E9%85%92%E5%BA%97_Sheraton_Hotel_SOGO_Store_January_2023_Px3_05.jpg) |
| HONG KONG | 照片讀得到 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%A2%B3%E5%A3%AB%E5%B7%B4%E5%88%A9%E9%81%93_Salisbury_Road_Nathan_Road_%E9%A6%99%E6%B8%AF%E5%96%9C%E4%BE%86%E7%99%BB%E9%85%92%E5%BA%97_Sheraton_Hotel_SOGO_Store_January_2023_Px3_05.jpg) |
| SOGO TST | 照片讀得到 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_Middle_Road_Sheraton_Hotel_Sogo_Department_January_2023_Px3_08.jpg) |
| CLOSING | 照片讀得到 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_Middle_Road_Sheraton_Hotel_Sogo_Department_January_2023_Px3_08.jpg) |
| SUPER SALE | 照片讀得到 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_Middle_Road_Sheraton_Hotel_Sogo_Department_January_2023_Px3_08.jpg) |
| EVERYTHING MUST GO! | 照片讀得到 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_Middle_Road_Sheraton_Hotel_Sogo_Department_January_2023_Px3_08.jpg) |
| LONGCHAMP | 照片讀得到 | [2020-03-02](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E4%B8%AD%E9%96%93%E9%81%93_Middle_Road_SOGO_%E9%A6%99%E6%B8%AF%E5%96%9C%E4%BE%86%E7%99%BB%E9%85%92%E5%BA%97%E5%95%86%E5%A0%B4_Sheraton_Hotel_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_March_2020_SSG_04.jpg) |
| COACH | 照片讀得到 | [2021-04-28](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_Middle_Road_April_2021_SS2_SOGO.jpg) |
| agnès b. | 照片讀得到 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%A2%B3%E5%A3%AB%E5%B7%B4%E5%88%A9%E9%81%93_Salisbury_Road_Nathan_Road_%E9%A6%99%E6%B8%AF%E5%96%9C%E4%BE%86%E7%99%BB%E9%85%92%E5%BA%97_Sheraton_Hotel_SOGO_Store_January_2023_Px3_05.jpg) |
| MICHAEL KORS | 照片讀得到 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_Middle_Road_Sheraton_Hotel_Sogo_Department_January_2023_Px3_08.jpg) |
| Hong Kong Hotel & Towers | 照片讀得到 | [2022-10-19](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_Nathan_Road_%E9%A6%99%E6%B8%AF%E5%96%9C%E4%BE%86%E7%99%BB%E9%85%92%E5%BA%97_Sheraton_Hong_Kong_Hotel_October_2022_Px3_01.jpg) |
| TST | 照片讀得到 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_Middle_Road_Sheraton_Hotel_Sogo_Department_January_2023_Px3_08.jpg) |
| CLOSING SUPER SALE | 照片讀得到 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_Middle_Road_Sheraton_Hotel_Sogo_Department_January_2023_Px3_08.jpg) |
| EVERYTHING | 照片讀得到 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_Middle_Road_Sheraton_Hotel_Sogo_Department_January_2023_Px3_08.jpg) |
| MUST | 照片讀得到 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_Middle_Road_Sheraton_Hotel_Sogo_Department_January_2023_Px3_08.jpg) |

### 量色

| 材料 | 照片 | 照片顏色 | 模型顏色 | 差別 | 說明 |
|---|---|---|---|---|---|
| 白色塔身 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%A2%B3%E5%A3%AB%E5%B7%B4%E5%88%A9%E9%81%93_Salisbury_Road_Nathan_Road_%E9%A6%99%E6%B8%AF%E5%96%9C%E4%BE%86%E7%99%BB%E9%85%92%E5%BA%97_Sheraton_Hotel_SOGO_Store_January_2023_Px3_02.jpg) | #cdc9be | #bebdb6 | 接近 | — |
| 裙樓石牆 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%A2%B3%E5%A3%AB%E5%B7%B4%E5%88%A9%E9%81%93_Salisbury_Road_Nathan_Road_%E9%A6%99%E6%B8%AF%E5%96%9C%E4%BE%86%E7%99%BB%E9%85%92%E5%BA%97_Sheraton_Hotel_SOGO_Store_January_2023_Px3_05.jpg) | #bfb9b2 | #bab4a9 | 接近 | — |
| 網箱 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%A2%B3%E5%A3%AB%E5%B7%B4%E5%88%A9%E9%81%93_Salisbury_Road_Nathan_Road_%E9%A6%99%E6%B8%AF%E5%96%9C%E4%BE%86%E7%99%BB%E9%85%92%E5%BA%97_Sheraton_Hotel_SOGO_Store_January_2023_Px3_05.jpg) | #908576 | #969184 | 接近 | — |
| 客房窗面整體 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_Middle_Road_Sheraton_Hotel_Sogo_Department_January_2023_Px3_08.jpg) | #6f6a5c | #7a7f76 | 接近 | — |
| 南面整體 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%A2%B3%E5%A3%AB%E5%B7%B4%E5%88%A9%E9%81%93_Salisbury_Road_Garden_sculpture_art_n_Sheraton_Hotel_January_2023_Px3_01.jpg) | #989382 | #878c7d | 接近 | — |
| 浮雕牆 | [2022-10-19](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_Nathan_Road_%E9%A6%99%E6%B8%AF%E5%96%9C%E4%BE%86%E7%99%BB%E9%85%92%E5%BA%97_Sheraton_Hong_Kong_Hotel_October_2022_Px3_02.jpg) | #5d4d3e | #4a3826 | 接近 | — |
| 正門 | [2022-10-19](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_Nathan_Road_%E9%A6%99%E6%B8%AF%E5%96%9C%E4%BE%86%E7%99%BB%E9%85%92%E5%BA%97_Sheraton_Hong_Kong_Hotel_October_2022_Px3_02.jpg) | #a5a399 | #8b8f89 | 太乾淨：大片深淺起伏 5.4，照片 11.9，缺污漬、水痕或修補的色差 | — |
| 台階 | [2022-10-19](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_Nathan_Road_%E9%A6%99%E6%B8%AF%E5%96%9C%E4%BE%86%E7%99%BB%E9%85%92%E5%BA%97_Sheraton_Hong_Kong_Hotel_October_2022_Px3_02.jpg) | #828689 | #545d62 | 太暗：亮度 39，照片 55（先確認兩邊同是受光面或同是陰影） | — |

## 空間抽查

| 判據 | 起點 x,y,z | 方向 x,y,z | 最短米 | 最長米 |
|---|---|---|---|---|
| 酒店正門由彌敦道凹入約 5 米，沒有被封死 | -55.25,5.5,4.55 | 1,0,0 | 10 | 12 |
| 下沉入口真的向下約 2.3 米 | -41.05,0.5,-30.85 | 0,-1,0 | 2.3 | 3.1 |
| 南北兩翼之間是空的內院，直到脊翼東牆 | 10.75,40,1.55 | -1,0,0 | 20 | 32 |

## 現況

- 狀態：獨立複核兩輪，像不像由 2.9 分升到 3.3 分，兩項嚴重差別都已確認解決。第二輪之後再改了 18 項仍開著的差別（一般 7、輕微 11），**這次修改沒有再經複核**，差異清單裏標「建模者稱已處理」的都是建模者自己對照片的判斷。選定年月是 2023 年 1 月；下沉入口、東端、內院、大堂和泳池的照片較舊，見「證據」。
- 和 16 張照片逐張比對，其中七張用解算的相機，其餘憑眼對位。第二輪複核前的自評像不像（1 至 5）：西端（01、06）4；西南角（02、03）4；中間道轉角（04、05）4；南面（07、08）3.5；酒店正門（09、10）3.5；夜景（11、12）3.5；下沉入口（13）4、（14）3；東端（15、16）3，照片是髹色前。
- 量色（改後，照片 → 模型）：白塔身 #cdc9be → #bebdb6；裙樓石牆 #bfb9b2 → #bab4a9；網箱 #908576 → #969184；中間道看到的客房窗面 #6f6a5c → #7a7f76；南面整體 #989382 → #878c7d；浮雕牆 #5d4d3e → #4a3826；正門 #a5a399 → #8b8f89；台階 #828689 → #545d62。台階比照片暗：照片裏踏面反射天光，模型的拋光石反射不到那麼多，複核要求踏面用深灰，取了中間。
- 檢查：`inspect` 完整版沒有 FAIL，包括在地圖上點選打開單體；三項空間抽查通過；`gaps` 0 處；`flicker` 3 平方米，是同一種白色；`site` 沒有破洞和懸空件。遠景約 7 千 7 百三角面、28 次繪製、43 KB；近景約 21 萬三角面。
- 沒有在實體手機上測試。
- 第一輪複核後改的主要是：正門浮雕和珠簾、升降機槽、客房窗和紗簾、頂層近黑窗帶、金屬網、石面晶粒和水痕、西南角玻璃升降機房和街區圖、扶手電梯外側斜石面、轉角二樓餐廳、店舖貨品、夜燈。
- 第二輪複核後改的（未再複核）：扶手電梯旁的黃色小牌放回，字讀不到，只有模糊紅線；簷篷下一排白方塊拿走，射燈放到簷篷上；正門扶手渦卷改成連續扁鐵，白球改小；門扇有拉絲鋼的明暗邊和對街倒影；踏面改深；石面改為圓粒、板縫變幼變淺；店內人像有衣着顏色，手袋分款式；夜間裙樓櫥窗和牆腳加亮；平台樹改疏葉見枝，靠升降機兩棵改深色分層；客房窗調暗並加鋁框；另有地圖、招牌字、簷篷、棕葵和高層玻璃等小處。
- 第二輪複核的圖沒有拍到兩項：東端頂層高窗（第 11 項）和下沉入口中段平台（第 15 項）。前者只有建模者的判斷，後者保留不改。
- 保留一項：複核建議下沉入口加中段平台。照片 14 的三條梯段都是連續石級，看不到平台，所以沒有加。
- 仍有的差別：廣告裏的人像是簡化畫法；轉角一樓的深色人像和照片同類，但不是同一幅。
- 平面沒有用政府正射影像覆核，因為該伺服器沒有回應；平面取自地政總署建築物記錄，另以衛星圖和照片相機核對。
- 下沉入口和地鐵樓梯低於路面約 2.3 米。街區和底圖的路面不寫深度，路面以下的東西會透出來，所以地圖上的近景模型在路面下 2 厘米鋪了一塊只寫深度、不上色的蓋（`sheraton_lid`，向外 80 米，14 個三角面），只在兩個開口留洞。它不接點擊、沒有影子、不算入大小，單體檢視沒有它。這是第二輪複核後加的，沒有再複核；在街區裏由 12 個角度看過，站在兩個開口邊都看得到底，其他地方沒有東西透出，開關前後只有兩個開口附近的畫面不同。80 米以外、近景仍開着的低角度沒有逐一看。
- 未核實：H Zentre 建成後的內院；天台機組的外形和高度；南翼背面 2023 年的顏色；地庫盡頭和各店內部；大堂 2023 年的樣子和它在樓內的位置；每晚哪些房間亮燈。
- 刻意不做：酒店和崇光的標誌、銀行廣告原圖、東端 2021 年前的圓環和字（髹色後沒有照片證明仍在）。
- 用時：製作約 60 分鐘，包括電腦重啟一次；第一輪複核後約 25 分鐘，第二輪複核後約 30 分鐘。token 沒有量度，粗略估計合共 110 至 160 萬。

## 學到甚麼

牆腳由離地 2 厘米開始，站在街上就會由牆底望穿整座樓。牆由地面以下 8 厘米開始，再在店舖後面鋪一塊看不見的地台，`gaps` 的 34 處裂縫和「有頂沒地板」的提醒一次過消失。

`roadside.fade` 的 side 1 是沿線前進時的右手邊。輪廓由西北角順時針走，外面是 side -1；放錯了邊，行人路會鋪在樓底下，而數字檢查只會說地面邊緣是硬邊。

`match` 永遠用日間光。夜景要在單體檢視裏看，才知道店舖和招牌夠不夠亮。

斜看深槽時，見到多少黑色由凸出的白柱決定，不是由槽深決定：視線與牆成約 22 度，1.85 米闊的槽只看得到 0.7 米深。白柱側面塗白、又凸出半米，黑槽就會完全消失。

單體檢視的行人路是半透明淡出的，本來不寫深度。地面以下的玻璃會隔着路面浮出來，要把那一層的 `depthWrite` 打開。

共用的樹是按八至十四米高的樹做葉片。三四米的平台小樹直接縮矮，葉子會大得像生菜；在縮小到三分之一的組內種原大的樹，枝和葉才合比例。

地圖的路面先畫而且不寫深度，任何低於 0 的東西都會透出來。地標自己帶一塊只寫深度的蓋、在開口留洞，就不用改街區；`renderOrder` 要在路面之後、建築之前。
