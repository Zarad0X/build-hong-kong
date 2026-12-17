# lippo · 力寶中心精修與驗收

2026-12-14 以 `5abca26` 為基準精修，補齊金鐘道緊鄰[中銀大廈](boc.md)的維港核心雙塔，對照使用者認可的中銀、[文華東方酒店](mandarin.md)與[環球貿易廣場](icc.md)完成度標準，分別驗收地圖近景與單體。

## 目標和不變項

- **年代與範圍**：現況金鐘道 89 號力寶中心（Paul Rudolph ／ 王歐陽 Wong & Ouyang，1988 年落成，對照 2019–2026 年實景），涵蓋 172 m 西座／186 m 東座八角形懸挑「樹熊」玻璃雙塔、十二根架空銀色圓柱與翻領柱頭、金鐘道三層疊瀑水池與入口門面、跨金鐘道／紅棉路行人天橋、玻璃大堂室內及金鐘道電車街景。
- **最易辨認的三處細節**：(1) 雙塔高反差藍銀鏡面玻璃幕牆配深色層間帶與銀色豎框，在地圖與單體均具一致的天空／樓群反射，與鄰近中銀大廈視覺協調；(2) 金鐘道入口三層花崗石飛瀑水簾、夜間水底暖光帶、三環相扣紅色力寶標誌與日黑／夜白發光 `LIPPO CENTRE` 門楣字牌（配下層「力寶軒」字樣與洋紅簕杜鵑花槽）；(3) 玻璃大堂內的暖光八角花崗石花槽坐凳、暗紅釉面陶瓷球形植栽花樽、大柱環形筒燈與金屬抽象浮雕壁畫。
- **不變項**：沿用既有 LandsD 輪廓、座標（`114.16350010 E, 22.27934708 N`）、朝向（`39.46°`）、高度（`186 m`）與全套 9 個單體預設視角；保留直接點樓、無立牌、中鍵旋轉與 30° 旋轉鍵。

## 與中銀、文華東方、ICC 對照

- [同機位前後對照](https://github.com/Zarad0X/build-hong-kong/raw/81c7cdbded870eaa73c522de2a8e48de0a2610ba/studio/evidence/lippo-before-after.png)（左 `5abca26`，右精修版），包含 `?map=lippo` 同機位全塔地圖近景（與中銀大廈同框）及單體多機位。
- **地圖近景（`?map=lippo`）**：遠景合併同截面連續樓層，由 91,990 面降至 59,488 面（-35%）同時接入鏡面反光幕牆；拉近切入 `mapExterior`（241,530 面，首次建立僅 27.9 ms），懸挑樹熊輪廓、銀色架空巨柱、三層飛瀑、三環紅標與跨路天橋均清晰可辨。
- **單體**：由原 810,714 面精煉至 393,866 面（-51%），大幅減少重複次毫米線框並提升反射、飛瀑、大堂與夜景寫實度。

## 來源與配準

| 部位或控制點 | 來源網址與日期 | 類型 | 採用值與單位 | 誤差、衝突或未知 |
|---|---|---|---|---|
| 塔樓核心定位與基地輪廓 | [地政總署地形圖](https://static.csdi.gov.hk/csdi-webpage/apidoc/TopographicMapAPI) | 實測／地圖輪廓 | `114.16350010 E, 22.27934708 N`，heading `39.46°` | 沿用既有配準 |
| 雙塔高度、樓層截面序列、柱網與天橋標高 | [Paul Rudolph Institute 圖紙](https://www.paulrudolph.institute/198406-lippo)、[Wong & Ouyang 資料](https://www.wongouyang.com/projects/lippo-centre/)、[M+ 收藏圖則](https://www.mplus.org.hk/en/collection/objects/first-floor-plan-bond-centre-now-lippo-centre-19841988-queensway-admiralty-hong-kong-ca16-7-5/) | 圖則推算 | 東座 `186 m`、西座 `172 m`、大堂標高 `5.0 m`、天橋 `5.57 m`、柱頂 `29.0 m` | 樓層間細微退進以標準輪廓代碼近似 |
| 藍銀鏡面幕牆、三環標誌、三層飛瀑、大堂花槽／浮雕與金鐘道夜景 | [Wikimedia Commons 2019–2026 實景](https://commons.wikimedia.org/wiki/Category:Lippo_Centre,_Hong_Kong) | 照片估計 | 藍銀反射幕牆、三層白沫水簾與水底暖燈、三環紅標＋發光 `LIPPO CENTRE`＋力寶軒、八角暖光花崗石凳、暗紅陶瓷花樽、成片辦公室夜景燈帶 | 室內浮雕構圖為原創幾何重塑，高層辦公室亮燈分佈為示意 |

## 內容與資產

- [src/landmarks/lippo/lippo-centre.js](../../src/landmarks/lippo/lippo-centre.js)、[src/landmarks/lippo/lippo-centre-towers.js](../../src/landmarks/lippo/lippo-centre-towers.js)、[src/landmarks/lippo/lippo-centre-podium.js](../../src/landmarks/lippo/lippo-centre-podium.js) 支援 `"map"`（59,488 面）、`"mapExterior"`（241,530 面）與單體（393,866 面）。
- 複用 [src/architectural-finishes.js](../../src/architectural-finishes.js)（`glass` 鍵名 `skin`、`podium`、`opaque`、`dark`、`clear`、`canopy` 遠近一致；`satin`、`masonry`、`contact`、`spray`）與 [src/boc-map-lod.js](../../src/boc-map-lod.js)（`levels.lippo = [108, 34, 68]`），保留單體環境反射（`lippo-reflection`）協同效果。
- 原創渲染縮圖 [src/thumbs/lippo.png](../../src/thumbs/lippo.png)（384×384，`thumbnailVersion: 2`）。

## 驗收

| 場景 | 必查項 | 實際裝置、證據、結果、殘留問題 |
|---|---|---|
| 比例與定位 | 雙塔錯落懸挑、天橋接駁、與鄰近中銀大廈比例和距離 | 通過（桌面 1372×890 與手機模擬 390×844，見[對照圖](https://github.com/Zarad0X/build-hong-kong/raw/81c7cdbded870eaa73c522de2a8e48de0a2610ba/studio/evidence/lippo-before-after.png)） |
| 近景與材質 | 藍銀鏡面玻璃層次、三環標誌、三層飛瀑、大堂暖光天花與八角石凳、成片辦公室夜景 | 通過；首輪目測調深塔身藍銀反射底色避免逆光過白，並微調 `?map=lippo` 機位令 186 m 雙塔頂與水池全入鏡 |
| 桌面與手機 | `?map=lippo` 直達 LOD2、直接點樓開單體、9 個視角 `aria-pressed`、深連結、`2D/3D`、縮放回差、跨 3 棟快取重開 | 通過（桌面與 390×844 手機模擬，0 pageerror / 0 WebGL error） |
| 特殊互動 | 夜間日黑／夜白 `LIPPO CENTRE` 切換、水池暖帶與成片辦公室燈光，切回日間無殘留 | 通過 |
| 效能與兼容 | 遠景 59,488 面（-35%）、近景 241,530 面、單體 393,866 面（-51%）、近景首次建立 27.9 ms（僅建 1 次）、熱快取 15 次旋轉中位數：桌面 16.3 ms（p95 17.8 ms）、手機模擬 16.5 ms（p95 17.3 ms） | 開發機表現極流暢；**低階真機待驗** |
| 打包與上線 | 本批四棟完成後一併打包、建立 PR 與正式站核驗 | 待驗 |

## 本輪學到甚麼

- 同時疊加自訂 `envMap` 與 `makeHKFinishes` 的 `hk.glass` Fresnel 反射時，若底色偏淺且兩者強度皆高於 `0.7`，高塔幕牆會在正面日光下過白；將底色壓深至寶石藍灰並把兩者強度分攤在 `0.45–0.55`，既能保留單體環境映射，又能在地圖上與鄰樓中銀大廈維持一致的反光語言。
- **回退方法**：還原 `src/landmarks/lippo/lippo-centre*.js`、`src/thumbs/lippo.png`、`src/landmarks/lippo/landmark.json` 與 `src/app.js` 中 `lippo` 相關登記即可退回 `5abca26`。已於 `boc-map-lod` 與 `architectural-finishes` 經驗卡追加 `lippo` 案例。
