# 香港麗晶酒店 · Regent Hong Kong

2026-12-13　基準版本 `0ce8d3a`。以 2023 年重開後的面貌建模。白色窗帶在折角處連續轉向，三層退台可以從海上辨認。背面由棕櫚車道接到紅磚車庭、噴泉和門廊。

## 配準與範圍

WGS84 經度 114.17404406，緯度 22.29343657，登記朝向 -3.667°。沿用文化中心局部米制座標，+X 向東、+Z 向南，轉向後以建築自身為準。海旁步道為 0，水面為 −2.48 米。OSM 184694956 及 100220083 確定平台和折角窗帶，以地圖分段推算 13、15、17 層輪廓。大堂約高於海濱 5.18 米，泳池層約 14.16 米，客房層距估計 3.49 米，女兒牆約 64 米。泳池輪廓另參考 184733408。

- [酒店外觀與噴泉入口](<https://hongkong.regenthotels.com/wp-content/uploads/sites/266/2025/10/Regent-Hong-Kong-Fact-Sheet-EN-2025-1.pdf#page=2>)
- [酒店資料](<https://hongkong.regenthotels.com/>)
- [地界與平台](<https://www.openstreetmap.org/way/184694956>)
- [客房折線](<https://www.openstreetmap.org/way/100220083>)
- [OpenStreetMap 184733408](<https://www.openstreetmap.org/way/184733408>)

照片及影像服務列在[來源索引](../../src/landmarks/regent/sources.md)，用作外觀對照，沒有在網頁分發。窗簾開合、燈光、噴泉水線、泳池傢具與機房位置按外觀估計。沒有室內平面。

## 與中銀定稿對照

[生成器](../../src/landmarks/regent/regent.js)以 Three.js 配合 [kowloon-parts](../../src/shared/kowloon-parts.js) 繪製，隨機種子 184694956。固定幾何採實例及曲面合批。與[中銀](boc.md)一樣，遠景保留辨識輪廓，中景借用材質，近景同步換外觀和點選網格。街區共用地面，只有單體能獨自選擇細節視角。

- 地圖 `?map=regent` 的遠景 59,358 個三角形，近景 361,344 個三角形、73 個網格，按實例展開計數。近景保留小部件，地圖沒有單體的棚燈。
- 單體 `?building=regent&view=harbour` 與 `view=fountain`，街區 `?building=tst&view=regent`。相機數值見生成器的 `detailViews`，正交採跨度，透視採距離與垂直視角。
- [同機位前後](https://github.com/Zarad0X/build-hong-kong/raw/81c7cdbded870eaa73c522de2a8e48de0a2610ba/studio/evidence/east-before-after.png)對照街區和地圖。舊版沒有此單體。[單體細節](https://github.com/Zarad0X/build-hong-kong/raw/81c7cdbded870eaa73c522de2a8e48de0a2610ba/studio/evidence/east-details.png)列出各處近景。

## 驗收與迭代

本機打包版 Chrome 桌面 1372 × 890 與觸控模擬 390 × 844，檢查街區十一處點選、單體預設、旋轉、縮放回切、2D／3D、深連結和重開。未在低階手機實機測量。驗收命令見[海濱回歸工具](https://github.com/Zarad0X/build-hong-kong/blob/baf7103cc0f110a4b6464b2baf06f8d2374827a9/studio/tools/trio/README.md)。

鏡面渲染早於透明材質時，玻璃、噴泉和店名會消失。僅在這批場景延後水面繪製，復測噴泉、餐廳和夜景。 回退時按同一版本一併還原模型註冊、街區接縫、相機和縮圖。線上校驗使用 `npm run pages:check`。

2026-12-30：棕櫚車道由 20 米收窄到 12.6 米（車道約 8 米，衛星圖），磚色調暗；棕櫚和灌木改用共用 `grove`。坡道其餘形狀沿用舊模型，未核實。

維護者豁免（2026-12-30，模型版本 0062a411ce9d304bb14f）：以上改動沒有做獨立複核，只由製作者對過衛星圖；整座模型也從未做過獨立實景對照。

## 專屬構件與工法

2026-12-30 按現有生成器補記，造型沒有因此改動。沒有 Blender 構件。

| 構件 | 形態 | 工法 | 公開參考 | 選擇理由 | 重建腳本 | 實作檔（相對 src） | 工廠 | 視角 | 對照及限制 |
|---|---|---|---|---|---|---|---|---|---|
| 折角客房窗帶與三層退台 | measured | parametric | https://www.openstreetmap.org/way/100220083 | 窗帶沿地圖折線放樣，13、15、17 層逐級退 | - | landmarks/regent/regent.js | - | ribbon | 層數和層高由地圖分段及外觀估計；未做獨立實景對照 |
| 棕櫚車道 | measured | parametric | https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer | 車道是等闊的帶，闊度由衛星圖量；樹用共用部件 | - | landmarks/regent/regent.js | - | palms | 闊度 12.6 米、車道約 8 米；坡道其餘形狀沿用舊模型，未核實 |
| 噴泉車庭 | measured | parametric | https://hongkong.regenthotels.com/wp-content/uploads/sites/266/2025/10/Regent-Hong-Kong-Fact-Sheet-EN-2025-1.pdf#page=2 | 水池和水柱是迴轉體，車庭是紅磚平面 | - | landmarks/regent/regent.js | - | fountain | 水線和燈光按外觀估計 |

## 空間抽查

| 判據 | 起點 x,y,z | 方向 x,y,z | 最短米 | 最長米 |
|---|---|---|---|---|
| 棕櫚車道的路面在半途 | -37.7,14,-90 | 0,-1,0 | 11.1 | 11.6 |
