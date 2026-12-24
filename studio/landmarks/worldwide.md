# 環球大廈 · World-Wide House

## 範圍

德輔道中 19 號 · 王歐陽。兩個互相咬合的方形塔身一高一低。由街角的雙層屏幕繞到深色石門廳，再看商場旁的有蓋行人道。 配合置地廣場模型，取新一輪商場工程前的混合年代街景。主攻外觀，室內只延伸至玻璃後可見的局部。

## 證據

| 資料 | 連結 | 用途 | 限制 |
|---|---|---|---|
| 雙塔與天橋 | https://commons.wikimedia.org/wiki/File:HK_World_Wide_House.jpg | 雙塔與天橋 | 以來源年代和可見範圍為限 |
| 辦公門廳 | https://commons.wikimedia.org/wiki/File:World_Wide_House_Office_Entrance_201506.jpg | 辦公門廳 | 以來源年代和可見範圍為限 |
| 轉角雙屏 | https://commons.wikimedia.org/wiki/File:HK_Central_Des_Voeux_Road_Central_Pedder_Street_Worldwide_House_ads_BEA_Bank_November_2020_SS2.jpg | 轉角雙屏 | 以來源年代和可見範圍為限 |
| 港鐵入口 | https://commons.wikimedia.org/wiki/File:Central_Exit_A_18-11-2021.jpg | 港鐵入口 | 以來源年代和可見範圍為限 |
| 商場 | https://commons.wikimedia.org/wiki/File:Interior_of_World-wide_House_shopping_arcade.jpg | 商場 | 以來源年代和可見範圍為限 |
| 建築師說明 | https://www.wongouyang.com/projects/worldwide-house/ | 建築師說明 | 以來源年代和可見範圍為限 |
| 樓層資料 | https://www.hkexnews.hk/listedco/listconews/sehk/2009/0730/ltn20090730833_c.pdf#page=163 | 樓層資料 | 以來源年代和可見範圍為限 |
| 地塊 | https://www.openstreetmap.org/way/42293733 | 地塊 | 以來源年代和可見範圍為限 |
| 樓身輪廓 | https://www.openstreetmap.org/way/295407372 | 樓身輪廓 | 以來源年代和可見範圍為限 |
| 步行網絡 | https://webfile.hkland.com/assets/financial-reports-and-results/2024/en/ar2023.pdf#page=118 | 步行網絡 | 以來源年代和可見範圍為限 |

## 專屬構件與工法

| 構件 | 形態 | 工法 | 公開參考 | 選擇理由 | 重建腳本 | 實作檔（相對 src） | 工廠 | 視角 | 對照及限制 |
|---|---|---|---|---|---|---|---|---|---|
| 圓角黑鋁窗帶 | sculpt | blender | https://commons.wikimedia.org/wiki/File:HK_World_Wide_House.jpg | 水平窗檻在圓角收邊並沿弧線分格 | studio/tools/pedder/worldwide.py | landmarks/worldwide/close/profile.js | WorldwideBelt | detail | 以相片核對層間節奏及陰影，截面尺寸推定 |
| 辦公樓及商場 | measured | parametric | https://www.openstreetmap.org/way/295407372 | 由地圖輪廓控制塔身及橋口位置 | - | landmarks/worldwide/worldwide.js | - | orbit | 樓高和樓層分組見下表 |
| 店面及門廳 | surface | material | https://commons.wikimedia.org/wiki/File:HK_Central_Des_Voeux_Road_Central_Pedder_Street_Worldwide_House_ads_BEA_Bank_November_2020_SS2.jpg | 分層處理玻璃、石板及收口 | - | landmarks/worldwide/worldwide.js | - | entrance | 對比門楣和玻璃進深，商戶以參考年代為準 |
## 事實清單

| 事實 | 出處 | 模型是否符合 |
|---|---|---|
| 兩個相交的方形塔體有不同高度 | 建築師說明 | 符合外觀，尺寸按影像估計 |
| 辦公入口有踏級及黃色中英文字 | 辦公門廳 | 符合外觀，尺寸按影像估計 |
| 轉角裝有上下兩幅屏幕 | 轉角雙屏 | 符合外觀，尺寸按影像估計 |

## 對照記錄

| 方向 | 方法 | 差異 | 處理 |
|---|---|---|---|
| 雙塔與天橋 | compare 南 177°／119 m／38°，相機高 2 m，方位為估算 | 最初橫向深帶在弧角中斷，反射過亮 | 包覆弧角，調暗窗玻璃。保留兩層屏幕，代以自製圖案，兩翼高差按屋頂照片估計 |

## 現況

先核對兩翼相交範圍再分開排窗。出租層數不等於立面行數，約 107 米含屋頂設備，西側貼鄰牆簡化。 連橋與街道在中環核心區共用，單體只保留本樓接駁口。由不同年份相片重構，不代表同一日現況。

## 交付複核

模型版本 9b7e4ce44e36e34abf86

| 項目 | 機位 | 來源名 | 從實景核對甚麼 | 結論 | 修正結果或限制 |
|---|---|---|---|---|---|
| 體量與比例 | orbit | 建築師說明 | 兩個方形平面相交，其中一側高一段 | 近似 | 後側翼高一個模型層，出租樓層及屋頂標高不作測量值 |
| 入口與動線 | entrance | 辦公門廳 | 踏級上方有黃色中英文樓名 | 近似 | 修出門扇前平台及兩側欄杆，踏步尺度由入口照片推算 |
| 專屬構件 | detail | 雙塔與天橋 | 中段深帶繞過圓角，玻璃分縫可見 | 近似 | 加上連續深帶，窗上的城市反射按材質生成 |
| 側背與屋頂 | roof | 樓身輪廓 | 兩組方形機房各有退縮 | 近似 | 高低兩塊重疊處能讀到屋頂台階，風扇數量推定 |
| 材質與街區 | street | 轉角雙屏 | 轉角有上下兩面大屏，底下保留櫥窗 | 近似 | 雙屏外框與掃描紋保留，圖案為自製 |
| 地圖近景 | map-close | 雙塔與天橋 | 比較兩翼台階、轉角屏幕與深色橫帶 | 近似 | 近景可見雙屏及商場一側入口，普通地圖亦可辨兩翼高低差 |

## 空間抽查

| 判據 | 起點 x,y,z | 方向 x,y,z | 最短米 | 最長米 |
|---|---|---|---|---|
| 主入口平台後的門扇 | -33,2.41,7.94 | 1,0,0 | 9.4 | 9.85 |
| 踏級上方黃字門楣 | -33,4.96,7.94 | 1,0,0 | 7.2 | 7.65 |
| 弧角旁的中段設備帶 | -33,57.96,7.94 | 1,0,0 | 9.95 | 10.35 |
