# palace · 香港故宮文化博物館精修與驗收

2026-12-14 以 `5abca26` 為基準精修，補齊西九文化區四座核心地標（`icc`、`mplus`、`xiqu`、`palace`），對照使用者認可的[中銀大廈](boc.md)、[文華東方酒店](mandarin.md)與[環球貿易廣場](icc.md)完成度標準，分別驗收地圖近景與單體。

## 目標和不變項

- **年代與範圍**：現況西九文化區香港故宮文化博物館（許李嚴建築師事務所有限公司，2022 年開幕，對照 2022–2026 年實景），涵蓋上寬下窄香檳金摺面鋁板外殼、平滑底裙、鏽銅東中庭凸盒、朱紅九排銅釘正門、三座沿樓層疊升的玻璃中庭（東中庭、南中庭大樓梯、西中庭觀景台）、博物館廣場與瓦當玻璃長廊，以及西側藝術公園海濱。
- **最易辨認的三處細節**：(1) 帶微摺面線條的香檳金曲面鋁板與平滑金屬底裙，及東中庭切口內懸挑的鏽銅色鋼框玻璃盒；(2) 朱紅正門七扇均色門扇上 9×9 排金色門釘、銅綠門楣與透明反光底層玻璃幕牆，配博物館廣場中軸兩側地坪玻璃天窗及帶筒瓦／瓦當齒飾簷口的玻璃長廊；(3) 南中庭大樓梯左側雕塑曲面白色實心扶欄牆、左三分之二深灰石級座席配暖光邊帶、右三分之一暖光步梯與上方金色琉璃瓦曲面天花。
- **不變項**：沿用 OSM 791245504 座標（`114.155140 E, 22.301579 N`）、朝向（`-0.27°`）與屋面高度（`46.6 m`）；保留直接點樓、無立牌、中鍵旋轉與 30° 旋轉鍵；保留全數既有 8 個機位並新增 `facade`（摺面鋁板與中庭）共 9 個視角。

## 與中銀、文華東方、ICC 對照

- [同機位前後對照](https://github.com/Zarad0X/build-hong-kong/raw/81c7cdbded870eaa73c522de2a8e48de0a2610ba/studio/evidence/palace-before-after.png)（左 `5abca26`，右精修版），包含 `?map=palace` 地圖近景與單體多機位。
- **地圖近景（`?map=palace`）**：遠景簡模由原本 347,742 面大幅降至 **15,435 面（減幅 95.5%）**；拉近切入 `mapExterior`（246,131 面，首次建立僅 35.7 ms），外殼香檳金摺面、平滑底裙、鏽銅東中庭盒、九排銅釘朱紅門、瓦當長廊、地坪天窗與多層次摺疊葉簇樹群均清晰可辨。
- **單體**：桌面及手機模擬支援 9 個視角，涵蓋三座疊升中庭室內、朱紅正門特寫、折面鋁板與柔和夜景洗牆。

## 來源與配準

| 部位或控制點 | 來源網址與日期 | 類型 | 採用值與單位 | 誤差、衝突或未知 |
|---|---|---|---|---|
| 平面輪廓與朝向 | [OSM way 791245504](https://www.openstreetmap.org/way/791245504) | 實測／地圖輪廓 | `114.155140 E, 22.301579 N`，heading `-0.27°` | 沿用既有配準 |
| 高度、外挑輪廓與三座中庭位置 | [ArchDaily 平剖面](https://www.archdaily.com/993693/hong-kong-palace-museum-rocco-design-architects-associates)、[Arup 工程資料](https://www.arup.com/projects/hong-kong-palace-museum/)、[館方導覽圖](https://www.hkpm.org.hk/files/guide-map/HKPM_GuideMap_2024_V.24-1723445296.pdf) | 圖則推算 | 屋頂簷高 `42.80 m`、總高 `46.6 m`、底層挑空 `4.59 m`、東／南／西三中庭標高 `0.13 / 12.36 / 24.94 m` | 內部展廳及機房細部屬近似 |
| 香檳金摺面鋁板、平滑底裙、鏽銅中庭盒、九排金釘門扇、瓦當長廊與南中庭曲面樓梯 | [Wikimedia Commons 2022–2026 實景](https://commons.wikimedia.org/wiki/Category:Hong_Kong_Palace_Museum)、[華通幕牆資料](https://www.wahtungfacade.com/en/projects/%E6%95%85%E5%AE%AE%E6%96%87%E5%8C%96%E5%8D%9A%E7%89%A9%E9%A4%A8-) | 照片估計 | 東立面 `4.59–12.48 m` 平滑大板底裙、上方帶摺線曲面橫板、7 扇朱紅門各 9×9 金釘、中軸兩側 8 組地坪天窗、長廊每 0.65 m 瓦當簷飾、南中庭曲面白色扶欄與深灰／暖光雙分樓梯 | 鋁板孔洞穿孔密度與屋面機電細部為近似重建 |

## 內容與資產

- [src/landmarks/palace/palace-museum.js](../../src/landmarks/palace/palace-museum.js) 支援 `"map"`（15,435 面）、`"mapExterior"`（246,131 面）與單體（296,646 面）。
- 複用 [src/architectural-finishes.js](../../src/architectural-finishes.js)（`glass` 鍵名 `skylight`、`atrium`、`ground`、`rail` 遠近一致；`satin`、`masonry`、`contact`、`spray`）與 [src/boc-map-lod.js](../../src/boc-map-lod.js)（`levels.palace = [79, 40, 92]`）。
- 原創渲染縮圖 [src/thumbs/palace.png](../../src/thumbs/palace.png)（384×384，`thumbnailVersion: 2`）。

## 驗收

| 場景 | 必查項 | 實際裝置、證據、結果、殘留問題 |
|---|---|---|
| 比例與定位 | 四面外挑、東／南／西三中庭切口、博物館廣場、西濱海堤 | 通過（桌面 1372×890 與手機模擬 390×844，見[對照圖](https://github.com/Zarad0X/build-hong-kong/raw/81c7cdbded870eaa73c522de2a8e48de0a2610ba/studio/evidence/palace-before-after.png)） |
| 近景與材質 | 香檳金鋁板與平滑底裙、鏽銅凸盒無 Z-fighting、九排門釘朱紅門、瓦當長廊、南中庭曲面扶欄與雙色梯級 | 通過；首輪目測修正 4 處問題（降低鋁板金屬度避免陰影發暗、錯開東中庭銅帶防 Z-fighting、將地坪天窗移回中軸兩側深色石區、擴大夜景洗牆光束角） |
| 桌面與手機 | `?map=palace` 直達 LOD2、直接點樓開單體（移出 `palace_museum_formed_panels` 令外殼可拾取）、9 個視角 `aria-pressed`、深連結、`2D/3D`、縮放回差、跨 3 棟快取重開 | 通過（桌面與 390×844 手機模擬，0 pageerror / 0 WebGL error） |
| 特殊互動 | 夜間洗牆＋中庭暖光外溢＋地坪天窗發光，切回日間無殘留 | 通過 |
| 效能與兼容 | 遠景 15,435 面（較原 347,742 降 95.5%）、近景首次建立 35.7 ms（僅建 1 次）、熱快取 15 次旋轉間隔中位數：桌面 16.6 ms（p95 17.7 ms）、手機模擬 16.3 ms（p95 18.0 ms） | 開發機表現流暢；**低階真機待驗** |
| 打包與上線 | 本批四棟完成後一併執行 `npm run build`、建立 PR 與正式站核驗 | 待驗 |

## 本輪學到甚麼

- 在無環境貼圖的標準光照下，淺色金屬外牆（香檳金）若將 `metalness` 設高於 `0.45`，背光面會迅速轉暗成深褐色；配合 `hk.satin` 時將 `metalness` 維持在 `0.24–0.28` 並調亮漫射底圖，最貼近香港故宮實景的柔和金屬光澤。
- 舊版在 `src/app.js` 的 `landscape` 集合中曾排除 `palace_museum_formed_panels`，接入輕量遠景外殼時須同步移出，才能確保地圖直接點選建築外殼生效。
- **回退方法**：還原 `src/landmarks/palace/palace-museum.js`、`src/thumbs/palace.png`、`src/landmarks/palace/landmark.json` 與 `src/app.js` 中 `palace` 的 LOD／視角／`architectural` 項目即可退回 `5abca26`。已於 `boc-map-lod` 與 `architectural-finishes` 經驗卡追加 `palace` 案例。
