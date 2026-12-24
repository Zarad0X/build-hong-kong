# 遮打大廈 · Chater House

## 範圍

干諾道中 8 號 · KPF。銀藍幕牆轉過圓角，屋頂的玻璃屏與深色百葉錯開。沿遮打道的石質店面，連廊伸向歷山和環球大廈。 配合置地廣場模型，取新一輪商場工程前的混合年代街景。主攻外觀，室內只延伸至玻璃後可見的局部。

## 證據

| 資料 | 連結 | 用途 | 限制 |
|---|---|---|---|
| 北面玻璃冠頂 | https://commons.wikimedia.org/wiki/File:Chater_House_2008.jpg | 北面玻璃冠頂 | 以來源年代和可見範圍為限 |
| 轉角與連廊 | https://commons.wikimedia.org/wiki/File:HK_Chater_House.jpg | 轉角與連廊 | 以來源年代和可見範圍為限 |
| 玻璃折面 | https://commons.wikimedia.org/wiki/File:Chater_House.jpg | 玻璃折面 | 以來源年代和可見範圍為限 |
| 沿街櫥窗 | https://commons.wikimedia.org/wiki/File:HK_Central_Pedder_Street_Chater_House_Sotheby%27s_Auction_outdoor_ads_March_2026_N13P_01.jpg | 沿街櫥窗 | 以來源年代和可見範圍為限 |
| 大堂 | https://commons.wikimedia.org/wiki/File:HK_CH_%E4%B8%AD%E7%92%B0_Central_Chater_House_mall_signs_n_footbridge_April_2022_Px3_01.jpg | 大堂 | 以來源年代和可見範圍為限 |
| 設計說明 | https://www.kpf.com/project/chater-house | 設計說明 | 以來源年代和可見範圍為限 |
| 高度 | https://www.skyscrapercenter.com/building/chater-house/21291 | 高度 | 以來源年代和可見範圍為限 |
| 地塊 | https://www.openstreetmap.org/way/42293731 | 地塊 | 以來源年代和可見範圍為限 |
| 樓身輪廓 | https://www.openstreetmap.org/way/107302756 | 樓身輪廓 | 以來源年代和可見範圍為限 |
| 步行網絡 | https://webfile.hkland.com/assets/financial-reports-and-results/2024/en/ar2023.pdf#page=118 | 步行網絡 | 以來源年代和可見範圍為限 |

## 專屬構件與工法

| 構件 | 形態 | 工法 | 公開參考 | 選擇理由 | 重建腳本 | 實作檔（相對 src） | 工廠 | 視角 | 對照及限制 |
|---|---|---|---|---|---|---|---|---|---|
| 弧角幕牆轉接件 | sculpt | blender | https://commons.wikimedia.org/wiki/File:Chater_House_2008.jpg | 圓角上的壓蓋、槽口和水平翼緣沿同一弧線放樣 | studio/tools/pedder/chater.py | landmarks/chater/close/profile.js | ChaterReturn | detail | 以相片核對層間節奏及陰影，截面尺寸推定 |
| 辦公樓及商場 | measured | parametric | https://www.openstreetmap.org/way/107302756 | 由地圖輪廓控制塔身及橋口位置 | - | landmarks/chater/chater.js | - | orbit | 樓高和樓層分組見下表 |
| 店面及門廳 | surface | material | https://commons.wikimedia.org/wiki/File:Chater_House.jpg | 分層處理玻璃、石板及收口 | - | landmarks/chater/chater.js | - | entrance | 對比門楣和玻璃進深，商戶以參考年代為準 |
## 事實清單

| 事實 | 出處 | 模型是否符合 |
|---|---|---|
| 北面玻璃上方露出百葉及突出屏風 | 北面玻璃冠頂 | 符合外觀，尺寸按影像估計 |
| 大面石牆在街面留櫥窗 | 沿街櫥窗 | 符合外觀，尺寸按影像估計 |
| 外牆玻璃在圓角轉接 | 玻璃折面 | 符合外觀，尺寸按影像估計 |

## 對照記錄

| 方向 | 方法 | 差異 | 處理 |
|---|---|---|---|
| 北面玻璃冠頂 | compare 西北 342°／128 m／47°，相機高 2 m，方位為估算 | 北頂百葉被前方玻璃遮擋，轉角太亮，店面封到地面 | 移出北面百葉和字牌，降低玻璃亮度，抬起牆腳露出櫥窗。此角仰攝屋頂有裁切，另看 roof |

## 現況

弧位每層沿圓弧掃掠一圈鋁蓋。環境倒影使用合成天際線，內部電梯和中庭沒有建模。 連橋與街道在中環核心區共用，單體只保留本樓接駁口。由不同年份相片重構，不代表同一日現況。

## 交付複核

模型版本 ee38207aef2254a54197

| 項目 | 機位 | 來源名 | 從實景核對甚麼 | 結論 | 修正結果或限制 |
|---|---|---|---|---|---|
| 體量與比例 | orbit | 北面玻璃冠頂 | 北側玻璃體突出，頂部有連續深色百葉 | 近似 | 由仰拍及屋頂交叉比對，北側字牌移到外沿，寬度按照片估計 |
| 入口與動線 | entrance | 大堂 | 玻璃入口前有水平雨篷和密直肋 | 近似 | 保留雨篷下亮帶及凹入門扇，內部扶梯略去 |
| 專屬構件 | detail | 玻璃折面 | 幕牆的窄銀色橫檔在弧位連續 | 近似 | 弧面接到直線分格，轉彎半徑未實測 |
| 側背與屋頂 | roof | 設計說明 | 北側玻璃屏比兩側百葉高 | 近似 | 玻璃屏立在北側，平台設備位置為估計 |
| 材質與街區 | street | 沿街櫥窗 | 石牆下有低窗，橋端在轉角 | 近似 | 將牆下緣上移，保留暗框及金屬窗台 |
| 地圖近景 | map-close | 轉角與連廊 | 逐一對照石牆、橋口與弧角窗帶 | 近似 | 普通地圖由兩樓間看上部，近景可辨牆腳，部分入口被鄰樓擋住 |

## 空間抽查

| 判據 | 起點 x,y,z | 方向 x,y,z | 最短米 | 最長米 |
|---|---|---|---|---|
| 北面門扇在外沿內側 | -4.13,2,-31 | 0,0,1 | 8.3 | 8.75 |
| 雨篷突出於玻璃門頂 | -4.13,5.9,-31 | 0,0,1 | 4.1 | 4.4 |
| 北面高層與機房下沿共面 | -1,90,-31 | 0,0,1 | 7 | 7.31 |
