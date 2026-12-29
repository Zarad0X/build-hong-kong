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
| ★ 蛋格外牆和漸變窗台 | 窗縮入 0.7 米；12 層橫板由下而上：4 層白、3 層黃赭（#dfa53a）、3 層深赭（#cf8c40）、2 層啡（#805c46） | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%A2%B3%E5%A3%AB%E5%B7%B4%E5%88%A9%E9%81%93_Salisbury_Road_Nathan_Road_%E9%A6%99%E6%B8%AF%E5%96%9C%E4%BE%86%E7%99%BB%E9%85%92%E5%BA%97_Sheraton_Hotel_SOGO_Store_January_2023_Px3_02.jpg) | 照片 | 每條柱和橫板都是立體；窗後用 rooms 酒店房 | 近似：橫板分組、格深和開間對得上七張日景；南面平均色接近（#98998a，照片 #959282），彌敦道內院一面仍比照片灰（#7c7d6f，照片 #938b70） |
| ★ 西端觀光升降機 | 三條白柱夾兩條 1.85 米闊啡色槽，外掛一個圓身玻璃車廂；頂上圓角罩和直徑 3.1 米繩紋圓環 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%A2%B3%E5%A3%AB%E5%B7%B4%E5%88%A9%E9%81%93_Salisbury_Road_Nathan_Road_%E9%A6%99%E6%B8%AF%E5%96%9C%E4%BE%86%E7%99%BB%E9%85%92%E5%BA%97_Sheraton_Hotel_SOGO_Store_January_2023_Px3_01.jpg) | 照片 | 旋轉體車廂、導軌、罩分面 | 近似：白柱、色槽、車廂、圓角罩和繩紋圓環都對得上；環內的營辦商字母按規則不做 |
| ★ 中間道轉角下沉入口 | 石級由行人路向下約 2.3 米到地庫；上面圓身灰橫樑有藍光 SOGO 字；一樓櫥窗、灰線腳、方柱 1.65 米 | [2020-03-02](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E4%B8%AD%E9%96%93%E9%81%93_Middle_Road_SOGO_%E9%A6%99%E6%B8%AF%E5%96%9C%E4%BE%86%E7%99%BB%E9%85%92%E5%BA%97%E5%95%86%E5%A0%B4_Sheraton_Hotel_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_March_2020_SSG_04.jpg)、[2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_Middle_Road_Sheraton_Hotel_Sogo_Department_January_2023_Px3_08.jpg) | 照片 | 真正的梯級、玻璃欄板、黃銅柱、格仔地台、扶手電梯道具 | 近似：石級、圓樑、藍光字、方柱、格仔地台都有；地庫盡頭的店和兩旁牆面是推斷 |
| ★ 裙樓鰭片和擴張網箱 | 23 對斜出白鰭片（南 11、西 6、北 4、東 2）和 3 處單片，大致每隔一個開間一對；兩個轉角金屬網箱高 3.2 米和 9.7 米，掛藍字「崇光」「SOGO」「そごう」 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%A2%B3%E5%A3%AB%E5%B7%B4%E5%88%A9%E9%81%93_Salisbury_Road_Nathan_Road_%E9%A6%99%E6%B8%AF%E5%96%9C%E4%BE%86%E7%99%BB%E9%85%92%E5%BA%97_Sheraton_Hotel_SOGO_Store_January_2023_Px3_05.jpg) | 照片 | 鰭片立體；網孔用著色器畫斜格 | 近似：數目和位置對得上，藍字是有厚度的立體字；崇光的沙漏標誌不做，只留圓環 |
| ★ 酒店正門 | 11 級黑石台階，級面有深淺方格；兩條渦卷鐵扶手配黃銅條；四扇亮鋼玻璃門；門上古銅黑相間的格仔浮雕、珠簾和一排暖燈；兩旁棕櫚 | [2022-10-19](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_Nathan_Road_%E9%A6%99%E6%B8%AF%E5%96%9C%E4%BE%86%E7%99%BB%E9%85%92%E5%BA%97_Sheraton_Hong_Kong_Hotel_October_2022_Px3_02.jpg) | 照片 | 每塊浮雕方格深淺角度不同；grove 扇葉棕櫚 | 近似：台階、扶手、鋼門、浮雕、暖燈都有；照片的石面反光、珠簾閃光和扶手的拋光較強，環內字母不做 |
| ★ 結業減價海報 | 紅底白字 SOGO TST CLOSING SUPER SALE、黃條 EVERYTHING MUST GO!，中間道和彌敦道各一幅，轉角柱一條直幡 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_Middle_Road_Sheraton_Hotel_Sogo_Department_January_2023_Px3_08.jpg) | 照片 | 畫布字 | 符合 |
| 位置與朝向 | 梳士巴利道面長 98.5 米、彌敦道面 70.9 米；全樓比正北偏西 4.24 度 | https://www.arcgis.com/home/item.html?id=2163df5803044dc3a8f6b6054092fc71 | 量度 | landmark.json 的 heading −4.24 | 符合：平面取自建築物記錄，沒有用政府正射影像覆核 |
| 總高、層數、層高 | 裙樓 16 米；客房 12 層、每層 2.74 米；女兒牆頂 57.2 米；廣告架頂 69.7 米 | 記錄 60.6 米減地面約 3.7 米；[2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%A2%B3%E5%A3%AB%E5%B7%B4%E5%88%A9%E9%81%93_Salisbury_Road_Nathan_Road_%E9%A6%99%E6%B8%AF%E5%96%9C%E4%BE%86%E7%99%BB%E9%85%92%E5%BA%97_Sheraton_Hotel_SOGO_Store_January_2023_Px3_05.jpg) 等五張合解 https://www.arcgis.com/home/item.html?id=2163df5803044dc3a8f6b6054092fc71 | 量度 | 照數值 | 符合 |
| 每面的開間和闊度 | 開間 3.77 米；南面 25 間、中間道面 12 間、彌敦道內院 9 間、東端 4 間加一條空白牆 | 五張照片合解的相機 https://www.arcgis.com/home/item.html?id=2163df5803044dc3a8f6b6054092fc71 | 量度 | 同上 | 符合 |
| 裙樓石牆 | 灰米色石板 0.94×0.985 米正方縫，縫中掛小燈；近看有水痕 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%A2%B3%E5%A3%AB%E5%B7%B4%E5%88%A9%E9%81%93_Salisbury_Road_Nathan_Road_%E9%A6%99%E6%B8%AF%E5%96%9C%E4%BE%86%E7%99%BB%E9%85%92%E5%BA%97_Sheraton_Hotel_SOGO_Store_January_2023_Px3_03.jpg) | 照片 | clad.tile 加 weather | 符合：量色 #aca492，照片 #baaf9b，深淺起伏相近 |
| 窗簾和玻璃 | 日間約 6 成房間拉上淺綠灰色簾，少數露出暗房 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%A2%B3%E5%A3%AB%E5%B7%B4%E5%88%A9%E9%81%93_Salisbury_Road_Garden_sculpture_art_n_Sheraton_Hotel_January_2023_Px3_01.jpg) | 照片 | rooms hotel，按窗分間 | 近似：明暗比例相近，但每扇窗簾的開合是隨機分配，不是逐扇照抄 |
| 南翼背面和內院 | 南翼背面東段 5 間沒有窗、只有橫板和淺粉白牆，其餘是客房窗；脊翼東面 9 間 | [2016-01](https://commons.wikimedia.org/wiki/File:Middle_Road,_Hong_Kong_02.jpg) | 照片 | 同一蛋格；橫板 2023 年顏色按街面推斷 | 近似：照片是 2016 年；髹色後的顏色由街面推斷，內院地面的機器和花槽按衛星圖大致擺放 |
| 店面逐間 | 彌敦道 LONGCHAMP、COACH；中間道 MICHAEL KORS；梳士巴利道 agnès b.；其餘不寫店名 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%A2%B3%E5%A3%AB%E5%B7%B4%E5%88%A9%E9%81%93_Salisbury_Road_Nathan_Road_%E9%A6%99%E6%B8%AF%E5%96%9C%E4%BE%86%E7%99%BB%E9%85%92%E5%BA%97_Sheraton_Hotel_SOGO_Store_January_2023_Px3_05.jpg)、[2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_Nathan_Road_Middle_Road_Sheraton_Hotel_Sogo_Department_January_2023_Px3_08.jpg) | 照片 | 每間獨立房間、貨架和燈；陳設是推斷 | 近似：店名只寫四個讀得清的；店內貨架和貨品是推斷 |
| 屋頂 | 北翼泳池約 17×9 米和 4 把草傘；脊翼花園和白色屋面；南翼機組；廣告架高 12 米、長 87.5 米，背面 13 榀鋼架 | 衛星影像 https://livingatlas.arcgis.com/wayback/ | 量度 | 池邊紙皮石、竹籬、躺椅；機組外形推斷 | 近似：泳池、花園、廣告架按衛星圖量位；機組的外形和高度是推斷 |
| 廣告架畫面 | 淡紫底、藍色圓形；真正的銀行廣告不抄，改用原創抽象圖 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%A2%B3%E5%A3%AB%E5%B7%B4%E5%88%A9%E9%81%93_Salisbury_Road_Garden_sculpture_art_n_Sheraton_Hotel_January_2023_Px3_01.jpg) | 照片 | 畫布 | 近似：底色和圓形位置照照片，文字和標誌改成原創抽象圖 |
| 大堂 | 米白和啡色菱格雲石地；弧形黑石梯約 20 級、黑鐵欄；螺旋廊底；格子天花 | [2019-11](https://www.flickr.com/photo.gne?id=49113352956)、[2012](https://commons.wikimedia.org/wiki/File:Sheraton_Hong_Kong_Hotel_Lobby_2012.jpg) | 照片 | 縮窄成門後一間；平面位置推斷 | 近似：弧梯、菱格地、螺旋廊按 2012 和 2019 年照片做；在樓內的準確位置和大小是推斷 |
| 夜燈 | 鰭片內側橙光、網箱金光、藍字亮、約三分之二客房亮暖燈 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%A2%B3%E5%A3%AB%E5%B7%B4%E5%88%A9%E9%81%93_Salisbury_Road_Nathan_Road_Sheraton_Hotel_SOGO_Store_night_January_2023_Px3.jpg) | 照片 | setPreviewView 夜景 | 近似：鰭片、網箱、藍字和亮燈房間都有；每間房亮不亮是隨機分配 |
| 周邊：街道、樹、鄰樓 | 裙樓天台沿彌敦道 5 棵小樹和一排灌木；街道由街區負責 | [2023-01-11](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%A2%B3%E5%A3%AB%E5%B7%B4%E5%88%A9%E9%81%93_Salisbury_Road_Nathan_Road_%E9%A6%99%E6%B8%AF%E5%96%9C%E4%BE%86%E7%99%BB%E9%85%92%E5%BA%97_Sheraton_Hotel_SOGO_Store_January_2023_Px3_01.jpg) | 照片 | grove | 符合：樹在天台沿彌敦道；街道不在本模型內 |

## 空間抽查

| 判據 | 起點 x,y,z | 方向 x,y,z | 最短米 | 最長米 |
|---|---|---|---|---|
| 酒店正門由彌敦道凹入約 5 米，沒有被封死 | -55.25,5.5,4.55 | 1,0,0 | 10 | 12 |
| 下沉入口真的向下約 2.3 米 | -41.05,0.5,-30.85 | 0,-1,0 | 2.3 | 3.1 |
| 南北兩翼之間是空的內院，直到脊翼東牆 | 10.75,40,1.55 | -1,0,0 | 20 | 32 |

## 現況

- 狀態：製作和自查完成，等獨立複核。選定年月是 2023 年 1 月；下沉入口、東端、內院、大堂和泳池的照片較舊，見「證據」。
- 和 16 張照片逐張比對，其中七張用解算的相機，其餘憑眼對位。自評像不像（1 至 5）：西端（01、06）4；西南角（02、03）4；中間道轉角（04、05）4；南面（07、08）3.5；酒店正門（09、10）3.5；夜景（11、12）3.5；下沉入口（13）4、（14）3；東端（15、16）3，照片是髹色前。
- 量色（照片 01）：白塔身 #cecabe，模型 #bebdb6；裙樓石板 #baaf9b，模型 #aca492；蛋格外牆南面 #959282，模型 #98998a；彌敦道內院一面 #938b70，模型 #7c7d6f，仍然偏灰，因為照片有斜陽的暖光，模型那一面在陰影裏。酒店正門（照片 09）：浮雕牆 #5d4d3e，模型 #594733；門後 #a5a399，模型 #8c8a7d；台階 #828689，模型 #71797e。
- 檢查：`inspect` 完整版沒有 FAIL，包括在地圖上點選打開單體；三項空間抽查通過；`gaps` 由 34 處減到 0；`flicker` 由 730 平方米減到 3 平方米，剩下的是同一種白色；`site` 沒有破洞和懸空件。遠景約 7 千三角面、28 次繪製、35 KB；近景約 14 萬三角面。
- 沒有在實體手機上測試。
- 對照同區另一座的複核意見自查一遍後改好：招牌由疊片改為立體字；廣告逐幅不同，按照片的類別和顏色自畫；每間店的貨品不同；正門重新量色，餐廳層和夜燈重新調過。
- 仍有的差別：中間道轉角二樓餐廳的玻璃，日間比照片亮；廣告裏的人像是簡化畫法；轉角一樓的深色人像和照片同類，但不是同一幅。
- 平面沒有用政府正射影像覆核，因為該伺服器沒有回應；平面取自地政總署建築物記錄，另以衛星圖和照片相機核對。
- 下沉入口和地鐵樓梯低於路面約 2.3 米。地圖上街區的路面會蓋住它們，要由街區在這兩處留洞。單體檢視沒有這個問題。
- 未核實：H Zentre 建成後的內院；天台機組的外形和高度；南翼背面 2023 年的顏色；地庫盡頭和各店內部；大堂 2023 年的樣子和它在樓內的位置；每晚哪些房間亮燈。
- 刻意不做：酒店和崇光的標誌、銀行廣告原圖、東端 2021 年前的圓環和字（髹色後沒有照片證明仍在）。
- 用時約 60 分鐘，包括電腦重啟一次。token 沒有量度，粗略估計 60 至 90 萬。

## 學到甚麼

牆腳由離地 2 厘米開始，站在街上就會由牆底望穿整座樓。牆由地面以下 8 厘米開始，再在店舖後面鋪一塊看不見的地台，`gaps` 的 34 處裂縫和「有頂沒地板」的提醒一次過消失。

`roadside.fade` 的 side 1 是沿線前進時的右手邊。輪廓由西北角順時針走，外面是 side -1；放錯了邊，行人路會鋪在樓底下，而數字檢查只會說地面邊緣是硬邊。

`match` 永遠用日間光。夜景要在單體檢視裏看，才知道店舖和招牌夠不夠亮。
