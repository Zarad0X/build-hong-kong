# 太子大廈 · Prince’s Building

## 範圍

遮打道 10 號 · 香港置地。從皇后像廣場望向深窗格和退台上的直立屏片。銅色豎片包圍商場櫥窗，北面廊橋通往文華東方。 配合置地廣場模型，取新一輪商場工程前的混合年代街景。主攻外觀，室內只延伸至玻璃後可見的局部。

## 證據

| 資料 | 連結 | 用途 | 限制 |
|---|---|---|---|
| 廣場望向太子 | https://commons.wikimedia.org/wiki/File:%E5%A4%AA%E5%AD%90%E5%A4%A7%E5%BB%88_Prince%27s_Building_%28Vertical%29%2C_2018.jpg | 廣場望向太子 | 以來源年代和可見範圍為限 |
| 窄面與樓頂 | https://commons.wikimedia.org/wiki/File:HK_Princes_Building.jpg | 窄面與樓頂 | 以來源年代和可見範圍為限 |
| 轉角石面 | https://commons.wikimedia.org/wiki/File:Chanel_Store_in_Prince%27s_Building%2C_Central%2C_Hong_Kong--2014-12.jpg | 轉角石面 | 以來源年代和可見範圍為限 |
| 銅色店面 | https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E5%BE%B7%E8%BC%94%E9%81%93_Des_Voeux_Road_%E5%A4%AA%E5%AD%90%E5%A4%A7%E5%BB%88_Prince%27s_Building_shop_%E6%84%9B%E9%A6%AC%E4%BB%95_Hermes_clothing_night_August_2019_IX2.jpg | 銅色店面 | 以來源年代和可見範圍為限 |
| 門楣 | https://commons.wikimedia.org/wiki/File:HK_Central_%E4%B8%AD%E7%92%B0_%E5%A4%AA%E5%AD%90%E5%A4%A7%E5%BB%88_Prince%27s_Building_entrance_Xmas_trees_Dec-2010.JPG | 門楣 | 以來源年代和可見範圍為限 |
| 屋頂平台 | https://www.openstreetmap.org/way/1323550621 | 屋頂平台 | 以來源年代和可見範圍為限 |
| 年代與商場 | https://zh.wikipedia.org/wiki/太子大廈 | 年代與商場 | 以來源年代和可見範圍為限 |
| 地塊 | https://www.openstreetmap.org/way/42293788 | 地塊 | 以來源年代和可見範圍為限 |
| 樓身輪廓 | https://www.openstreetmap.org/way/107324768 | 樓身輪廓 | 以來源年代和可見範圍為限 |
| 步行網絡 | https://webfile.hkland.com/assets/financial-reports-and-results/2024/en/ar2023.pdf#page=118 | 步行網絡 | 以來源年代和可見範圍為限 |

## 專屬構件與工法

| 構件 | 形態 | 工法 | 公開參考 | 選擇理由 | 重建腳本 | 實作檔（相對 src） | 工廠 | 視角 | 對照及限制 |
|---|---|---|---|---|---|---|---|---|---|
| 深窗斜口與滴水線 | sculpt | blender | https://commons.wikimedia.org/wiki/File:%E5%A4%AA%E5%AD%90%E5%A4%A7%E5%BB%88_Prince%27s_Building_%28Vertical%29%2C_2018.jpg | 窗格內縮、倒角與下沿需連續收口 | studio/tools/pedder/prince.py | landmarks/prince/close/profile.js | PrinceReveal | detail | 以相片核對層間節奏及陰影，截面尺寸推定 |
| 辦公樓及商場 | measured | parametric | https://www.openstreetmap.org/way/107324768 | 由地圖輪廓控制塔身及橋口位置 | - | landmarks/prince/prince.js | - | orbit | 樓高和樓層分組見下表 |
| 店面及門廳 | surface | material | https://commons.wikimedia.org/wiki/File:Chanel_Store_in_Prince%27s_Building%2C_Central%2C_Hong_Kong--2014-12.jpg | 分層處理玻璃、石板及收口 | - | landmarks/prince/prince.js | - | entrance | 對比門楣和玻璃進深，商戶以參考年代為準 |
## 事實清單

| 事實 | 出處 | 模型是否符合 |
|---|---|---|
| 面向廣場的格窗和北側黑白轉角分層 | 廣場望向太子 | 符合外觀，尺寸按影像估計 |
| 店鋪有通高的銅色屏片 | 銅色店面 | 符合外觀，尺寸按影像估計 |
| 頂部直立屏片圍住後退的機房 | 窄面與樓頂 | 符合外觀，尺寸按影像估計 |

## 對照記錄

| 方向 | 方法 | 差異 | 處理 |
|---|---|---|---|
| 廣場望向太子 | compare 東北 60°／100 m／42°，相機高 2 m，方位為估算 | 原先側窗組離簷口太遠，黑白轉角比例不明顯 | 提高外窗組至十八排，改成十九開間，角柱包到兩面。簷口仰角仍略有差別 |

## 現況

每格重用一圈有厚度的斜窗洞，窗簾獨立退到框內。機房扇數和店面更換時間無實測。 連橋與街道在中環核心區共用，單體只保留本樓接駁口。由不同年份相片重構，不代表同一日現況。

## 交付複核

模型版本 0f6c86ad930d14e0d4d7

| 項目 | 機位 | 來源名 | 從實景核對甚麼 | 結論 | 修正結果或限制 |
|---|---|---|---|---|---|
| 體量與比例 | orbit | 廣場望向太子 | 前排深窗組在屋頂屏片之前收住 | 近似 | 東北角疊圖可辨兩重簷線，近側豎框比例較照片厚 |
| 入口與動線 | entrance | 門楣 | 入口縮入櫥窗後方，上有深色樓名門楣 | 近似 | 門扇後退約兩米，未延伸至商場通道深處 |
| 專屬構件 | detail | 窄面與樓頂 | 窗格內斜面在窗台前形成陰影 | 近似 | 以斜口包圍後方深色玻璃，滴水線尺寸估算 |
| 側背與屋頂 | roof | 屋頂平台 | 長向機房兩側有後退平台和豎向屏片 | 近似 | 保留退級與百葉，風扇按可用面積配置 |
| 材質與街區 | street | 銅色店面 | 透光銅色豎片跨層，轉角延至側街 | 近似 | 燈帶分隔上下屏片，店面取較早時期 |
| 地圖近景 | map-close | 轉角石面 | 比較塔窗及商場轉角的交界 | 近似 | 可辨深窗、淺色石材與銅色格幕，路對面的鄰樓在普通地圖保留 |

## 空間抽查

| 判據 | 起點 x,y,z | 方向 x,y,z | 最短米 | 最長米 |
|---|---|---|---|---|
| 東入口門扇退後至門楣內側 | 35,2.2,-3.36 | -1,0,0 | 9.2 | 9.7 |
| 淺色樓身前的突出窗組 | 35,47,-3.36 | -1,0,0 | 13.2 | 13.8 |
| 門頂金屬收口先於門扇 | 35,4.5,-3.36 | -1,0,0 | 7.1 | 7.4 |
