# 交易廣場 · 中環

1985 年一、二座啟用，第三座其後落成。這次以富臨閣重建後的平台為參考。圖則目錄與照片見 research/SOURCES.md。

- [巴馬丹拿](https://web.p-t-group.com/en/project-detail.php?projects_id=2)記載 52、52、32 層，OSM 的三座外框分別登記高 188、188、144 米。沿每座外框生成石材水平帶、圓角反光窗帶和機房。比對[第二座](https://commons.wikimedia.org/wiki/File:HK_Central_Exchange_Square_Two_2.JPG)、[第三座](https://commons.wikimedia.org/wiki/File:Three_Exchange_Square.JPG)及怡和大廈一側。下層四層的分配、玻璃單元寬度、門廊位置、背面及頂層收口為估計，未核實設備位置。塔高採用地圖記錄，未有施工高程。
- [富臨閣照片](https://commons.wikimedia.org/wiki/File:The_Forum_at_Exchange_Square_201501.jpg)與 [Aedas](https://www.aedas.com/en/project/the-forum/) 支持折角玻璃、斜格、台階與疊水。角點抬高、燈光、花槽及水池尺寸按照片估形。未重建平台所有藝術品或地下巴士站路線。
- OSM 26434739、32530560、148554953、148554950、32530568 為平台和建築基準。107302753、1356576713、295407418 取康樂廣場局部連接。假定平台高 8.2 米，步道寬、上蓋、支承和級數估計，後續應補足銜接路線的斷面測量。地圖上這段步道和樓梯改由 `src/districts/ground/walkways.js` 繪畫，只有單體檢視仍用這裏的版本。
- 檢查單體與地圖近景、手機模擬、地圖點選及平台俯視。入口框架依賴共用 edge 方法，曾漏引致生成中斷，已補上重測。

## 證據

| 資料 | 連結 | 它能確立甚麼 | 可靠程度、年代 |
|---|---|---|---|
| 二座仰望（2007） | https://commons.wikimedia.org/wiki/File:HK_Central_Exchange_Square_Two_2.JPG | 圓角窗帶、石材水平帶、機電層 | 照片，2007-04 |
| 三座仰望（2005） | https://commons.wikimedia.org/wiki/File:Three_Exchange_Square.JPG | 三座的圓角和中段機電層 | 照片，2005-12 |
| 富臨閣與水景（2015） | https://commons.wikimedia.org/wiki/File:The_Forum_at_Exchange_Square_201501.jpg | 折角玻璃體、斜格、掀起的入口、石級流水 | 照片，2015-01 |
| 平台與天橋（2016） | https://commons.wikimedia.org/wiki/File:HK_Central_Connaught_Road_Exchange_Square_footbridge_n_sign_October_2016_DSC.jpg | 平台沿干諾道中的一段和天橋的關係 | 照片，2016-10 |

## 專屬構件與工法

這一版只改地圖上的公共行人道，樓身沿用舊模型。以下按現有模型記錄，沒有重做構件。

| 構件 | 形態 | 工法 | 公開參考 | 選擇理由 | 重建腳本 | 實作檔（相對 src） | 工廠 | 視角 | 對照及限制 |
|---|---|---|---|---|---|---|---|---|---|
| 三座的圓角窗帶 | measured | parametric | https://commons.wikimedia.org/wiki/File:HK_Central_Exchange_Square_Two_2.JPG | 樓層帶沿地圖外框逐層重複 | - | landmarks/exchange/exchange.js | - | twin | 圓角和分層與 2007 年照片相近，窗格闊度是估計 |
| 富臨閣折角玻璃體 | measured | parametric | https://commons.wikimedia.org/wiki/File:The_Forum_at_Exchange_Square_201501.jpg | 由角點連成平面，沒有自由曲面 | - | landmarks/exchange/exchange.js | - | forum | 頂面太平，照片的尖角明顯高得多 |

## 交付複核

模型版本 ddd97834c9bde08b154c

由建模者把 2026-12-27 的 `npm run inspect -- exchange` 截圖和上面四張照片並排看過，不是獨立複核。

| 項目 | 機位 | 來源名 | 從實景核對甚麼 | 結論 | 修正結果或限制 |
|---|---|---|---|---|---|
| 體量與比例 | twin | 二座仰望（2007） | 相連的圓角塔身、收進的中央一段、中段一條機電層 | 近似 | 機電層在模型是紅褐色，照片偏灰 |
| 入口與動線 | lobby | 平台與天橋（2016） | 一座入口在平台上，可由沿路的天橋進入 | 近似 | 門廊和招牌的位置沒有近照，屬估計 |
| 專屬構件 | forum | 富臨閣與水景（2015） | 斜格玻璃、掀起的入口一角 | 近似 | 折角比照片平，玻璃偏淺 |
| 側背與屋頂 | three | 三座仰望（2005） | 三座較矮，圓角窗帶和中段機電層相同 | 近似 | 天台設備沒有資料 |
| 材質與街區 | cascade | 富臨閣與水景（2015） | 平台的淺色鋪地、花槽和梯級水景 | 近似 | 水景在模型是藍色淺級，照片是石牆流水 |
| 地圖近景 | map-close | 平台與天橋（2016） | 平台邊緣和干諾道中的天橋相接，沒有重疊的第二條行人道 | 近似 | 天橋由街區繪畫，平台的坡度是推斷 |

## 空間抽查

| 判據 | 起點 x,y,z | 方向 x,y,z | 最短米 | 最長米 |
|---|---|---|---|---|
| 三座之間是高約 8 米的平台，中間沒有懸空物 | 0,60,0 | 0,-1,0 | 51.5 | 52.1 |
| 一座和二座之間由上望下直到平台，兩塔沒有黏在一起 | 40,250,20 | 0,-1,0 | 241.5 | 242.1 |

## 現況

- 2026-12-27：地圖上不再畫康樂廣場的行人道、柱和怡和大廈旁的樓梯，改由中環天橋（`src/districts/ground/walkways.js`）繪畫，免得兩條疊在一起。單體檢視的幾何與上一版逐個零件相同。
- 維護者決定豁免這一版的獨立實景對照。樓身從未做過獨立對照，上表列出的差別都還在。
