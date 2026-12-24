# 畢打行 · Pedder Building

## 範圍

畢打街 12 號。沿畢打街看三座拱門。中央拱下有通向後排玻璃門的門廊。抬頭找橢圓卷托、葉紋腰帶、柱子和三角楣。 依不同年份照片重建外觀和可見門廳，不復原整座室內。先檢查門頭不堵門、入口深於外框，並從斜角檢查裝飾是否有實際厚度。

## 證據

| 資料 | 連結 | 用途 | 限制 |
|---|---|---|---|
| 正面與頂層 | https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E7%95%A2%E6%89%93%E8%A1%97_Pedder_Street_Pedder_Building_facade_n_China_Building_November_2022_Px3.jpg | 正面與頂層 | 以來源年代及可見範圍為限 |
| 托座與浮雕 | https://commons.wikimedia.org/wiki/File:HK_Central_Pedder_Street_Pedder_Building_windows_lamps_Sept-2012.JPG | 托座與浮雕 | 以來源年代及可見範圍為限 |
| 三拱門廊 | https://commons.wikimedia.org/wiki/File:HK_Central_Pedder_Street_Pedder_Building_Shanghai_Tang_Shop_a.jpg | 三拱門廊 | 以來源年代及可見範圍為限 |
| 側牆與樓層 | https://commons.wikimedia.org/wiki/File:%E7%95%A2%E6%89%93%E8%A1%8C_Pedder_Building_%28Horizontal%29%2C_2019.jpg | 側牆與樓層 | 以來源年代及可見範圍為限 |
| 後段側牆 | https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E5%BE%B7%E8%BC%94%E9%81%93%E4%B8%AD_88_Des_Voeux_Road_Central_September_2020_SS2_67.jpg | 後段側牆 | 以來源年代及可見範圍為限 |
| 巷口 | https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0%E7%AB%99Central_Station_entrance_%E7%95%A2%E6%89%93%E8%A1%97_Pedder_Street_Pedder_House_visitors_Oct-2011.jpg | 巷口 | 以來源年代及可見範圍為限 |
| 古蹟辦 | https://www.amo.gov.hk/en/heritage-trails/cw-trails/central/section-c/c36/index.html | 古蹟辦 | 以來源年代及可見範圍為限 |
| 夜景 | https://commons.wikimedia.org/wiki/File:Pedder_Building_night_view_201612.jpg | 夜景 | 以來源年代及可見範圍為限 |
| 門楣 | https://commons.wikimedia.org/wiki/File:Pedder_entrance.jpg | 門楣 | 以來源年代及可見範圍為限 |
| 室內樓梯 | https://commons.wikimedia.org/wiki/File:Pedder_Building_stairs_2018.jpg | 室內樓梯 | 以來源年代及可見範圍為限 |
| 地塊 | https://www.openstreetmap.org/way/112685823 | 地塊 | 以來源年代及可見範圍為限 |

## 專屬構件與工法

| 構件 | 形態 | 工法 | 公開參考 | 選擇理由 | 重建腳本 | 實作檔（相對 src） | 工廠 | 視角 | 對照及限制 |
|---|---|---|---|---|---|---|---|---|---|
| 渦卷形托座 | sculpt | blender | https://commons.wikimedia.org/wiki/File:HK_Central_Pedder_Street_Pedder_Building_windows_lamps_Sept-2012.JPG | 上寬下窄的橢圓凸面與兩端卷葉 | studio/tools/pedder/bracket.py | landmarks/pedder/close/bracket.js | PedderConsole | detail | 對照斜面及輪廓，槽深依相片推定 |
| 石刻掌葉帶 | sculpt | blender | https://commons.wikimedia.org/wiki/File:HK_Central_Pedder_Street_Pedder_Building_windows_lamps_Sept-2012.JPG | 掌葉表面有脊線、翻卷與背景留空 | studio/tools/pedder/palm.py | landmarks/pedder/close/palm.js | PedderPalm | detail | 對照斜面及輪廓，槽深依相片推定 |
| 門楣鐵花 | sculpt | blender | https://commons.wikimedia.org/wiki/File:HK_Central_Pedder_Street_Pedder_Building_Shanghai_Tang_Shop_a.jpg | 卷曲鐵件有實際截面和端部收細 | studio/tools/pedder/scroll.py | landmarks/pedder/close/scroll.js | PedderScroll | lobby | 對照斜面及輪廓，槽深依相片推定 |
| 樓身與基座 | measured | parametric | https://www.openstreetmap.org/way/112685823 | 按地圖邊界及相片排開間 | - | landmarks/pedder/pedder.js | - | orbit | 平面與相片樓層依據見下 |
| 門廳 | surface | material | https://commons.wikimedia.org/wiki/File:HK_Central_Pedder_Street_Pedder_Building_Shanghai_Tang_Shop_a.jpg | 以可見位置分層處理玻璃及金屬 | - | landmarks/pedder/pedder.js | - | entrance | 核對由街上可見的範圍 |
## 事實清單

| 事實 | 出處 | 模型是否符合 |
|---|---|---|
| 三拱依中央較高較寬的門洞展開 | 三拱門廊 | 符合外觀，尺寸按影像估計 |
| 石柱之間有橢圓托座和小片葉紋 | 托座與浮雕 | 符合外觀，尺寸按影像估計 |
| 側巷長面分排開窗，頂層後退 | 側牆與樓層 | 符合外觀，尺寸按影像估計 |

## 對照記錄

| 方向 | 方法 | 差異 | 處理 |
|---|---|---|---|
| 正面與頂層 | compare 東南 143°／51 m／39°，相機高 2 m，方位為估算 | 仰攝時深門楣與側拱容易被遮去 | 分開外拱和內層橫楣，側門同樣留空。站位靠右的殘差仍在 |

## 現況

掌葉、渦卷和鐵花採原創截面重建。文字位置按不同年代門面綜合，燈具數量、石材風化和內部首段踏級屬估計。 連橋與街道在中環核心區共用，單體只保留本樓接駁口。由不同年份相片重構，不代表同一日現況。

## 交付複核

模型版本 6937c0ea344d686e9f69

| 項目 | 機位 | 來源名 | 從實景核對甚麼 | 結論 | 修正結果或限制 |
|---|---|---|---|---|---|
| 體量與比例 | orbit | 側牆與樓層 | 畢打街端為三開間，側巷牆長接近正面四倍 | 近似 | 按地塊窄端對街，後翼在樓頂退台下連續，照片拍攝點與軸線有偏差 |
| 入口與動線 | entrance | 三拱門廊 | 中央拱下的內門楣退後，側面另有進口 | 近似 | 前後兩排石柱間留空，可望見銅欄及台階，未還原店內陳列 |
| 專屬構件 | detail | 托座與浮雕 | 兩個托座在外柱下方，葉片在窗台下翻起 | 近似 | 按近照補窄窗格、柱腳、掌葉陰影及暖光吊燈，石刻表面裂紋省略 |
| 側背與屋頂 | roof | 後段側牆 | 後牆上排拱口，較低窗帶向巷子轉折 | 近似 | 長面和頂層按可見開口排布，天面中央隆起的高度為估計 |
| 材質與街區 | street | 正面與頂層 | 樓名在中央拱頂上方，楣板窄於三拱總寬 | 近似 | 以立體筆畫、退入的內門及窄灰縫重現。未復刻歷年商舖橫額 |
| 地圖近景 | map-close | 巷口 | 巷口向會德豐一側開，長牆和三拱深度可辨 | 近似 | 地圖焦點移到門前以避開對面塔樓。街廓仍會遮擋側牆，卷托與鐵花均在近景保留 |

## 空間抽查

| 判據 | 起點 x,y,z | 方向 x,y,z | 最短米 | 最長米 |
|---|---|---|---|---|
| 中央拱下能直望後排門 | 0,2,32 | 0,0,-1 | 10.48 | 10.79 |
| 中央上楣較內門靠前 | 0,7.84,32 | 0,0,-1 | 6.5 | 6.94 |
| 側拱下視線穿過門廊 | 10,2,23.26 | -1,0,0 | 15.74 | 16.11 |
| 巷口拱頂收住外牆 | 10,7.4,23.26 | -1,0,0 | 3.28 | 3.61 |

## 重建與複用

Blender 5.2.3 LTS。`npm run hybrid -- pedder --rebuild` 重建結果與入庫網格一致。PedderConsole 在地圖近景與單體各掛接 2 次。另有 11 組掌葉與 46 個鐵花。Blender 分割銳邊後用座標及相鄰面序重新排序頂點，消除不同執行緒下同形不同索引的差異。用前後兩排射線排查封死的拱孔。
