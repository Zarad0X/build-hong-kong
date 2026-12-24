# 會德豐大廈 · Wheelock House

## 範圍

畢打街 20 號。銀色直肋在深色玻璃外逐層延續。入口有寬石框、上行扶梯和梯級，沿街可見中環站出口與銀行櫥窗。 依不同年份照片重建外觀和可見門廳，不復原整座室內。先檢查門頭不堵門、入口深於外框，並從斜角檢查裝飾是否有實際厚度。

## 證據

| 資料 | 連結 | 用途 | 限制 |
|---|---|---|---|
| 銀肋及機房 | https://commons.wikimedia.org/wiki/File:HK_Wheelock_House.jpg | 銀肋及機房 | 以來源年代及可見範圍為限 |
| 入口扶梯 | https://commons.wikimedia.org/wiki/File:HK_Wheelock_House_Enterance.jpg | 入口扶梯 | 以來源年代及可見範圍為限 |
| 銀行街角 | https://commons.wikimedia.org/wiki/File:HK_tram_169_tour_view_%E4%B8%AD%E7%92%B0_Central_%E5%BE%B7%E8%BC%94%E9%81%93%E4%B8%AD_Des_Voeux_Road_Central_Wheelock_House_Pedder_Street_Landmark_August_2020_SS2_01.jpg | 銀行街角 | 以來源年代及可見範圍為限 |
| 站牌與銀行 | https://commons.wikimedia.org/wiki/File:HK_Central_Pedder_Street_Wheelock_House_Citibank.JPG | 站牌與銀行 | 以來源年代及可見範圍為限 |
| 外牆 | https://commons.wikimedia.org/wiki/File:HK_Tram_tour_view_July_2020_SS2_1301_12.jpg | 外牆 | 以來源年代及可見範圍為限 |
| 樓層資料 | https://www.luxstate.com/hk-commercial/hong-kong/central/wheelock-house | 樓層資料 | 以來源年代及可見範圍為限 |
| 街道 | https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_12_Pedder_Street_Pedder_Building_n_Wheelock_House_facades_October_2020_SS2.jpg | 街道 | 以來源年代及可見範圍為限 |
| 地塊 | https://www.openstreetmap.org/way/112685825 | 地塊 | 以來源年代及可見範圍為限 |

## 專屬構件與工法

| 構件 | 形態 | 工法 | 公開參考 | 選擇理由 | 重建腳本 | 實作檔（相對 src） | 工廠 | 視角 | 對照及限制 |
|---|---|---|---|---|---|---|---|---|---|
| 鋁肋扣蓋 | sculpt | blender | https://commons.wikimedia.org/wiki/File:HK_Wheelock_House.jpg | 凹槽、外凸壓板和兩側斜面為同一截面 | studio/tools/pedder/wheelock.py | landmarks/wheelock/close/wheelock.js | WheelockBlade | detail | 對照斜面及輪廓，槽深依相片推定 |
| 樓身與基座 | measured | parametric | https://www.openstreetmap.org/way/112685825 | 按地圖邊界及相片排開間 | - | landmarks/wheelock/wheelock.js | - | orbit | 平面與相片樓層依據見下 |
| 門廳 | surface | material | https://commons.wikimedia.org/wiki/File:HK_tram_169_tour_view_%E4%B8%AD%E7%92%B0_Central_%E5%BE%B7%E8%BC%94%E9%81%93%E4%B8%AD_Des_Voeux_Road_Central_Wheelock_House_Pedder_Street_Landmark_August_2020_SS2_01.jpg | 以可見位置分層處理玻璃及金屬 | - | landmarks/wheelock/wheelock.js | - | entrance | 核對由街上可見的範圍 |
## 事實清單

| 事實 | 出處 | 模型是否符合 |
|---|---|---|
| 大面直肋延續至塔頂 | 銀肋及機房 | 符合外觀，尺寸按影像估計 |
| 樓名下面有闊階及扶梯 | 入口扶梯 | 符合外觀，尺寸按影像估計 |
| 銀行櫥窗沿街轉角 | 銀行街角 | 符合外觀，尺寸按影像估計 |

## 對照記錄

| 方向 | 方法 | 差異 | 處理 |
|---|---|---|---|
| 銀肋及機房 | compare 東偏南 96°／109 m／45°，相機高 2 m，方位為估算 | 近側轉角在廣角照片中較大，銀肋在背光面近黑 | 讓鋁片離開深色窗面，在每層分縫。以另角近照補回樓名和扶手 |

## 現況

外框和頂部屏障按照片格數估算，樓梯只做到首個平台，沒有延伸地下站廳。 連橋與街道在中環核心區共用，單體只保留本樓接駁口。由不同年份相片重構，不代表同一日現況。

## 交付複核

模型版本 e1d9e670d91f2015331b

| 項目 | 機位 | 來源名 | 從實景核對甚麼 | 結論 | 修正結果或限制 |
|---|---|---|---|---|---|
| 體量與比例 | orbit | 銀肋及機房 | 高窄直條在雙層基座上方連至機房 | 近似 | 銀肋保持連續，仰角疊圖時上端稍窄，玻璃未完全呈現逆光黑色 |
| 入口與動線 | entrance | 入口扶梯 | 中部踏級在兩側扶梯之間，樓名在寬框上 | 近似 | 門廊保留扶梯落差及踏步，平台後的商場不另建模 |
| 專屬構件 | detail | 外牆 | 玻璃外的壓條在側面露出折線和暗槽 | 近似 | 用獨立截面跨過層線，肋面深度按陰影估算 |
| 側背與屋頂 | roof | 銀肋及機房 | 頂層格柵退入邊線，臨街角能看見簷線 | 近似 | 屋面格柵及散熱機組按航拍輪廓近似，風機並非現場點算 |
| 材質與街區 | street | 銀行街角 | 裙房有連續暗色額枋與銀行門窗 | 近似 | 沿街分段處理幕牆和深色門框。招牌綜合不同時間照片 |
| 地圖近景 | map-close | 站牌與銀行 | 深色櫥窗和石面門廊在站牌後分開 | 近似 | 保留站位與地鐵出入口的高差關係，站牌資料為節選，非即時班次 |

## 空間抽查

| 判據 | 起點 x,y,z | 方向 x,y,z | 最短米 | 最長米 |
|---|---|---|---|---|
| 扶梯喉位深入門框 | -6.364,1.95,22 | 0,0,-1 | 10.37 | 10.71 |
| 石面門框先於扶梯 | -6.364,7.9,22 | 0,0,-1 | 6.87 | 7.16 |
| 店面玻璃退入柱後 | 4,1.9,22 | 0,0,-1 | 8.46 | 8.83 |

## 重建與複用

Blender 5.2.3 LTS。`npm run hybrid -- wheelock --rebuild` 重建結果與入庫網格一致。WheelockBlade 在地圖近景與單體各掛接 94 次。樓梯後方的遮光板由地面向上算，避免無意伸到地面以下。街景保留巴士輪廓與路面，近看才加候車人和路線牌。
