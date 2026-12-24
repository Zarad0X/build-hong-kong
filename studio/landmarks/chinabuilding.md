# 華人行 · China Building

## 範圍

皇后大道中 29 號。窄面直框與長向橫帶在街角交接，臨街基座有橫向招牌、金屬雨棚和黑石商場入口。 依不同年份照片重建外觀和可見門廳，不復原整座室內。先檢查門頭不堵門、入口深於外框，並從斜角檢查裝飾是否有實際厚度。

## 證據

| 資料 | 連結 | 用途 | 限制 |
|---|---|---|---|
| 街角分格 | https://commons.wikimedia.org/wiki/File:China_Building.jpg | 街角分格 | 以來源年代及可見範圍為限 |
| 光帶與扶梯 | https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E7%95%A2%E6%89%93%E8%A1%97_Pedder_Street_Pedder_Building_facade_n_China_Building_November_2022_Px3.jpg | 光帶與扶梯 | 以來源年代及可見範圍為限 |
| 商場入口 | https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E7%9A%87%E5%90%8E%E5%A4%A7%E9%81%93%E4%B8%AD_Queen%27s_Road_%E8%8F%AF%E4%BA%BA%E8%A1%8C_China_Building_lobby_mall_July_2022_Px3_01.jpg | 商場入口 | 以來源年代及可見範圍為限 |
| 商場內部 | https://commons.wikimedia.org/wiki/File:HK_Aon_China_Building_Interior.jpg | 商場內部 | 以來源年代及可見範圍為限 |
| 扶梯 | https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E7%9A%87%E5%90%8E%E5%A4%A7%E9%81%93%E4%B8%AD_Queen%27s_Road_%E8%8F%AF%E4%BA%BA%E8%A1%8C_China_Building_OTIS_escalators_July_2022_Px3.jpg | 扶梯 | 以來源年代及可見範圍為限 |
| 業主樓層 | https://www.ckah.com/zh-hant/hong-kong-properties/leasing/155 | 業主樓層 | 以來源年代及可見範圍為限 |
| 落成年 | https://www.midlandici.com.hk/zh-hk/building/-/B000007663 | 落成年 | 以來源年代及可見範圍為限 |
| 沿街店面 | https://commons.wikimedia.org/wiki/File:HK_Central_night_%E7%9A%87%E5%90%8E%E5%A4%A7%E9%81%93%E4%B8%AD_Queen%27s_Road_sign_view_%E8%8F%AF%E4%BA%BA%E8%A1%8C_Aon_China_Building_Tudor_Rolex_Sept-2010.JPG | 沿街店面 | 以來源年代及可見範圍為限 |
| 側街 | https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E8%98%AD%E6%A1%82%E5%9D%8A_Lan_Kwai_Fong_%E5%BE%B7%E5%B7%B1%E7%AB%8B%E8%A1%97_D%27Aguilar_Street_Queen%27s_Road_%E5%A8%9B%E6%A8%82%E8%A1%8C_Entertainment_Building_February_2023_Px3_01.jpg | 側街 | 以來源年代及可見範圍為限 |
| 地塊 | https://www.openstreetmap.org/way/112685824 | 地塊 | 以來源年代及可見範圍為限 |

## 專屬構件與工法

| 構件 | 形態 | 工法 | 公開參考 | 選擇理由 | 重建腳本 | 實作檔（相對 src） | 工廠 | 視角 | 對照及限制 |
|---|---|---|---|---|---|---|---|---|---|
| 金屬折邊 | sculpt | blender | https://commons.wikimedia.org/wiki/File:China_Building.jpg | 金屬壓條由斜面轉入玻璃槽，外側留滴水折線 | studio/tools/pedder/china.py | landmarks/chinabuilding/close/china.js | ChinaCasing | detail | 對照斜面及輪廓，槽深依相片推定 |
| 樓身與基座 | measured | parametric | https://www.openstreetmap.org/way/112685824 | 按地圖邊界及相片排開間 | - | landmarks/chinabuilding/chinabuilding.js | - | orbit | 平面與相片樓層依據見下 |
| 門廳 | surface | material | https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E7%9A%87%E5%90%8E%E5%A4%A7%E9%81%93%E4%B8%AD_Queen%27s_Road_%E8%8F%AF%E4%BA%BA%E8%A1%8C_China_Building_lobby_mall_July_2022_Px3_01.jpg | 以可見位置分層處理玻璃及金屬 | - | landmarks/chinabuilding/chinabuilding.js | - | entrance | 核對由街上可見的範圍 |
## 事實清單

| 事實 | 出處 | 模型是否符合 |
|---|---|---|
| 窄向直肋和長向水平帶相交 | 街角分格 | 符合外觀，尺寸按影像估計 |
| 畢打街可望見上行扶梯 | 扶梯 | 符合外觀，尺寸按影像估計 |
| 皇后大道中有退入商場的步廊 | 商場入口 | 符合外觀，尺寸按影像估計 |

## 對照記錄

| 方向 | 方法 | 差異 | 處理 |
|---|---|---|---|
| 街角分格 | compare 南 175°／108 m／38°，相機高 2 m，方位為估算 | 照片中兩層轉角廣告與其他年份內容不同 | 保留橫幅位置，以原創幾何光紋代替廣告影像，門廊獨立退入 |

## 現況

斜角折框、扶梯與燈列用不同幾何實現，空間只延伸到後方玻璃門。窗面反光由程式合成。 連橋與街道在中環核心區共用，單體只保留本樓接駁口。由不同年份相片重構，不代表同一日現況。

## 交付複核

模型版本 3ae352a165ff08346a21

| 項目 | 機位 | 來源名 | 從實景核對甚麼 | 結論 | 修正結果或限制 |
|---|---|---|---|---|---|
| 體量與比例 | orbit | 街角分格 | 畢打街端比臨皇后大道中一側窄，窗帶走向不同 | 近似 | 轉角兩組窗帶分開，照片的幕牆高光更強，仰角稍有殘差 |
| 入口與動線 | entrance | 商場入口 | 黑石門廊內可以望見亮色天花及兩側櫥窗 | 近似 | 凹位延至後排玻璃，兩行燈具獨立鋪設，沒有完整店內動線 |
| 專屬構件 | detail | 街角分格 | 直框在窄面外凸，長面層線較粗 | 近似 | 外框及折邊按近照重建，壓條深度由明暗推斷 |
| 側背與屋頂 | roof | 業主樓層 | 設備區在天面內部，靠牆留空 | 近似 | 保留較高機房和小風機，設備的數量及排布仍為估算 |
| 材質與街區 | street | 扶梯 | 上行扶梯朝畢打街，基座有環繞屏幕 | 近似 | 扶手、踏步和後段平台分離，展示內容改為原創峰形亮紋 |
| 地圖近景 | map-close | 沿街店面 | 櫥窗與商場入口在雨篷下交替 | 近似 | 在地圖及單體都可見黑色門框和深廊。店名並非當期完整名錄 |

## 空間抽查

| 判據 | 起點 x,y,z | 方向 x,y,z | 最短米 | 最長米 |
|---|---|---|---|---|
| 商場入口穿入兩排燈下 | -22,2,-3.36 | 1,0,0 | 14.71 | 15.02 |
| 上楣先於門廊盡端 | -22,5.6,-3.36 | 1,0,0 | 8.62 | 8.93 |
| 鄰舖與後排門深度不同 | -22,2,-14 | 1,0,0 | 10.56 | 10.86 |

## 重建與複用

Blender 5.2.3 LTS。`npm run hybrid -- chinabuilding --rebuild` 重建結果與入庫網格一致。ChinaCasing 在地圖近景與單體各掛接 28 次。轉角疊圖需同時看到兩個街面，單側視角會把長面和窄面壓成同一組窗帶。
