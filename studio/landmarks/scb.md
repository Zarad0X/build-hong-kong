# 渣打銀行大廈 · Standard Chartered Bank Building

## 範圍

德輔道中至皇后大道中的外殼及臨街階梯。塔身取落成後外貌，石階主要依 2010 年照片。

## 證據

| 資料 | 連結 | 用途 | 限制 |
|---|---|---|---|
| 建築師 · 物料與入口 | https://web.p-t-group.com/en/project-detail.php?projects_id=3 | 花崗岩、鋁框、反光玻璃及大樓梯 | 機構或物業資料，見原頁 |
| 大廈資料 | https://property.jll.com.hk/en/office-lease/hong-kong/central/standard-chartered-bank-building-hkg-p-000hhi | 樓齡及地址 | 機構或物業資料，見原頁 |
| 塔身與退台 | https://commons.wikimedia.org/wiki/File:Standard_Chartered_Bank_Building.jpg | 窗組和塔冠 | 現場照片，限相片所示的年代與方向 |
| 門前石階 | https://commons.wikimedia.org/wiki/File:HK_Central_Des_Voeux_Road_Standard_Chartered_Bank_Building_frontdoor_stairs.JPG | 斜角門、鏈柱與石球 | 現場照片，限相片所示的年代與方向 |
| 基座 | https://www.openstreetmap.org/way/295407326 | 地台邊界 | © OpenStreetMap contributors，輪廓參考，非測量圖 |
| 階梯邊界 | https://www.openstreetmap.org/way/1188411137 | 樓梯開口 | © OpenStreetMap contributors，輪廓參考，非測量圖 |
| 塔身分段 1 | https://www.openstreetmap.org/way/295407510 | 第1段輪廓及高度 | © OpenStreetMap contributors，輪廓參考，非測量圖 |
| 塔身分段 2 | https://www.openstreetmap.org/way/295407488 | 第2段輪廓及高度 | © OpenStreetMap contributors，輪廓參考，非測量圖 |
| 塔身分段 3 | https://www.openstreetmap.org/way/295407483 | 第3段輪廓及高度 | © OpenStreetMap contributors，輪廓參考，非測量圖 |
| 塔身分段 4 | https://www.openstreetmap.org/way/295407481 | 第4段輪廓及高度 | © OpenStreetMap contributors，輪廓參考，非測量圖 |
| 塔身分段 5 | https://www.openstreetmap.org/way/295407457 | 第5段輪廓及高度 | © OpenStreetMap contributors，輪廓參考，非測量圖 |
| 塔身分段 6 | https://www.openstreetmap.org/way/295407522 | 第6段輪廓及高度 | © OpenStreetMap contributors，輪廓參考，非測量圖 |

## 事實清單

| 事實 | 出處 | 模型是否符合 |
|---|---|---|
| 兩底邊沿街，北端折角、南端平切 | 基座及階梯邊界 | 符合，折點取整至分米 |
| 六級退台頂部依次為 75、97、119、141、163、185 米 | 塔身分段 1 至 6 | 符合地圖記錄，非實測，樓層標記有重疊，採用分段高度而不累加樓層 |
| 雙向逐級收窄，最上端呈薄片，附藍綠標誌 | 塔身與退台 | 符合大輪廓，標誌及背面配置近似 |
| 斜角窗組以直肋分隔，窗間留石板 | 建築師、塔身與退台 | 近似，按面寬分組，玻璃反射為程序紋理 |
| 街梯左側牆有石球，平台接轉角入口 | 門前石階、階梯邊界 | 符合基本動線，踏步數、右側石球及小字為推定 |

## 對照記錄

| 方向與實景 | 方法 | 差異 | 處理 |
|---|---|---|---|
| 德輔道中樓梯 | compare scb，門前石階 19°、43 米、眼高 1.8 米、水平視角 52° | 相片偏左，第一版斜牆的上層門下有落差 | 加入梯台，將右手街角門改成地面入口，重看 stairs、doors |
| 皇后像廣場仰視 | 將塔身照片與 glass、setbacks 和 crown 對讀 | 圖上同一平面有多排窗，突出的斜角較亮 | 折線在各段獨立，細分窗框、壓條和設備台 |
| 東側街道及南側 | 德輔道街景和基座邊線、rear 與 plan | 沒有完整南面近照 | 依實際邊線概括開間，沒有推演室內 |

## 現況

確認北面折角、退台順序和街梯。欠缺西面毗連處、南入口及屋頂設備的完整正投影。反射不對應當前街景，沒有複製玻璃藝術品。

再以 29°、45 米核對石球及入口，台階寬度、右欄和招牌尺寸仍與照片有偏差。地圖正面被對街樓頂擋住，改從 225° 方位看向塔身。

2026-12-18 本機檢查通過 `npm test`、`studio check`、`build`、`inspect` 六向及實際點選。地圖近景與單體面數相同。桌面及手機模擬可從中環街區往返，未測實體手機。

## 學到甚麼

不要沿一整段外牆套同一門檻標高。轉角的兩扇門共享梯台時，先核對梯台與門檻，才排踏步。 見經驗庫 `landmark-parts`。
