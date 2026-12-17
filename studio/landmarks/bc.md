# bc · 百老匯電影中心精修與驗收

2026-12-14 以 `5abca26` 為基準精修，對照使用者認可的[中銀大廈](boc.md)、[文華東方酒店](mandarin.md)與[環球貿易廣場](icc.md)完成度標準，分別驗收地圖近景與單體。

## 目標和不變項

- **年代與範圍**：現況油麻地百老匯電影中心（EDGE Design Institute，1996 年啟用，對照 2020–2026 年實景），涵蓋六邊形冷白分格主體、屋頂三維字牌與機房、深凹斜切木窗、白色馬賽克柱廊與墨綠海報燈箱、Kubrick 書店與玻璃導演字帶、7-Eleven 與麥當勞轉角、眾坊街巨幅原創電影海報與三株大王椰子／紅磚花槽、駿發花園門坊與轉角標誌牌，以及 2026 年售票大堂室內。
- **最易辨認的三處細節**：(1) 臨廣場一側的冷白分格牆身、深凹斜切木窗反光玻璃、白色微馬賽克圓柱與每柱掛設的深墨綠「現正放映／下期放映」海報燈箱，配 Kubrick 玻璃橫向電影人名字貼紙；(2) 面向眾坊街的南端巨幅原創專題放映海報（《光影油麻地》）、天台六支鵝頸射燈、下方麥當勞門面、紅陶馬賽克花槽與三株高大王椰子，配對側「駿發花園 PROSPEROUS GARDEN」三色雕塑牌及廣場西側「駿發 H 花園」白磚牌坊；(3) 售票大堂內的金屬升降機門、懸挑白色 `bcinephile` 書隅門楣、圓柱預告螢幕、左牆發光自助購票機與弧形墨綠馬賽克票務櫃檯。
- **不變項**：沿用 OSM 160323956 六邊形輪廓、座標（`114.168981 E, 22.310665 N`）、朝向（`80.5°`）與總高（`17 m`）；保留直接點樓、無立牌、中鍵旋轉、30° 旋轉鍵；保留原 4 個機位（`plaza`、`entrance`、`foyer`、`orbit`），新增 `corner`、`kubrick`、`roof`、`night` 共 8 個視角。

## 與中銀、文華東方、ICC 對照

- [同機位前後對照](https://github.com/Zarad0X/build-hong-kong/raw/81c7cdbded870eaa73c522de2a8e48de0a2610ba/studio/evidence/bc-before-after.png)（左 `5abca26`，右精修版），包含 `?map=bc` 地圖近景與單體多機位。
- **地圖近景（`?map=bc`）**：遠景簡模僅 10,208 面，接入三檔 LOD（`levels.bc = [68, 36, 80]`）；拉近切入 `mapExterior`（66,690 面），冷白分格立面、深凹木窗反射、墨綠柱身燈箱、眾坊街巨幅海報與大王椰子、紅磚花槽、復古三球街燈及駿發花園牌坊均清晰可辨，且嚴格收在油麻地街廓與駿發花園中庭界線內。
- **單體**：桌面及手機模擬支援 8 個視角，涵蓋外立面、Kubrick 柱廊、眾坊街角、2026 年售票大堂室內、屋頂機房與油麻地夜色射燈。

## 來源與配準

| 部位或控制點 | 來源網址與日期 | 類型 | 採用值與單位 | 誤差、衝突或未知 |
|---|---|---|---|---|
| 六邊形平面輪廓、座標與朝向 | [OSM way 160323956](https://www.openstreetmap.org/way/160323956) | 實測／地圖輪廓 | `114.168981 E, 22.310665 N`，heading `80.5°`，長約 `70 m` | 沿用既有配準 |
| 主立面分格、深凹木窗、屋頂字牌與柱廊比例 | [EDGE 原改建圖及實景](https://www.edgedesign.com.hk/1995-broadway-cinematheque-1)、[旅發局實景](https://www.discoverhongkong.com/eng/neighbourhoods/west-kowloon/walking-tour-through-west-kowloon-artistic-neighbourhoods.html) | 圖則推算 | 屋簷高 `4.42 m`、女兒牆高 `15.05 m`、字牌頂約 `17 m`、西面 8 根圓柱柱距約 `8.1 m` | 具體結構板厚與屋面機房高度屬比例估計 |
| 白磚柱身、墨綠燈箱、Kubrick 玻璃貼紙、眾坊街巨幅海報、大王椰子、三球街燈、駿發花園牌坊與轉角標誌 | [Wikimedia Commons 2020–2026 實景](https://commons.wikimedia.org/wiki/Category:Broadway_Cinematheque) | 照片估計 | 冷白分格批盪、白馬賽克圓柱、高身墨綠燈箱、南牆 `10.55 × 6.45 m` 原創巨幅海報與 6 支天台射燈、3 株 11.5–12.7 m 大王椰子、紅陶花槽、駿發牌坊與轉角三色雕塑牌 | 所有電影海報與巨幅海報皆為原創示意圖樣；常設店招（broadway cinematheque、kubrick、bcinephile、McDonald's、駿發花園）依實景還原 |
| 2026 年售票大堂室內 | [Wikimedia Commons 室內實景](https://commons.wikimedia.org/wiki/Category:Broadway_Cinematheque)、[戲院官方資料](https://www.cinema.com.hk/en/cinema/8) | 照片估計 | 白色馬賽克左牆＋兩部發光自助購票機、柱身預告螢幕、不鏽鋼升降機門、`bcinephile` 書櫃、弧形墨綠馬賽克票務櫃檯與木條天花 | 影廳內部未建模，大堂進深與機電管徑屬近似 |

## 內容與資產

- [src/landmarks/bc/bc.js](../../src/landmarks/bc/bc.js) 支援 `"map"`（10,208 面）、`"mapExterior"`（66,690 面）與單體（70,800 面）。
- 複用 [src/architectural-finishes.js](../../src/architectural-finishes.js)（`glass` 鍵名 `upper`、`shop`、`kubrick` 遠近一致；`satin`、`masonry`、`contact`、`spray`）與 [src/boc-map-lod.js](../../src/boc-map-lod.js)（`levels.bc = [68, 36, 80]`）。
- 原創縮圖 [src/thumbs/bc.png](../../src/thumbs/bc.png)（384×384，`thumbnailVersion: 2`）。

## 驗收

| 場景 | 必查項 | 實際裝置、證據、結果、殘留問題 |
|---|---|---|
| 比例與定位 | 六面外殼、地圖街廓貼合、眾坊街花槽與駿發牌坊位置、屋頂機房 | 通過（桌面 1372×890 與手機模擬 390×844，見[對照圖](https://github.com/Zarad0X/build-hong-kong/raw/81c7cdbded870eaa73c522de2a8e48de0a2610ba/studio/evidence/bc-before-after.png)） |
| 近景與材質 | 白磚柱廊、墨綠燈箱、Kubrick 玻璃反射與導演字帶、巨幅海報與椰樹、大堂室內 | 通過；首輪目測揪出並修正 7 處幾何與曝光問題（屋頂樓板與外牆 Z-fighting、西南切角地台黑三角凸出、駿發牌坊與椰樹位置、大堂與夜景射燈過曝、柱身螢幕字裁切、轉角雕塑條重疊字樣） |
| 桌面與手機 | `?map=bc` 直達 LOD2、直接點樓開單體、8 個視角 `aria-pressed`、深連結、`2D/3D`、縮放回差、跨 3 棟快取重開 | 通過（桌面與 390×844 手機模擬，0 pageerror / 0 WebGL error） |
| 特殊互動 | 夜間射燈與大堂暖光切換、日間復原 | 通過（眾坊街巨幅海報暖光投射、柱廊與三球街燈亮燈，切回日間無殘留） |
| 效能與兼容 | 遠景 10,208 面、近景 66,690 面、單體 70,800 面、近景首次建立 11.5 ms（僅建 1 次）、熱快取 15 次旋轉間隔中位數：桌面 16.7 ms（p95 17.5 ms）、手機模擬 16.7 ms（p95 17.5 ms） | 開發機表現極輕量流暢；**實體手機真機待驗** |
| 打包與上線 | `npm run build` 打包物 `site/` 已本機實測通過（`?map=bc`、`?building=bc&view=corner`、`?building=bc&view=foyer`，0 報錯）；待使用者確認後再提交並同步正式站 | 打包通過，正式站待驗 |

## 本輪學到甚麼

- 多邊形平面內若把樓板直接依外牆輪廓擠出，立面邊緣會在斜角下與 `ShapeGeometry` 外牆產生 Z-fighting；將樓板輪廓向內收進 `0.14–0.16 m` 可徹底根除。同樣地，矩形室內地台靠近切角幕牆時須扣回內側，避免深色地台角凸出室外人行道。
- 面向內側的牌坊招牌必須旋轉 `Math.PI`（或雙面各置一塊面向各自法線的牌面），否則從廣場回看文字會左右鏡像。
- **回退方法**：還原 `src/landmarks/bc/bc.js`、`src/thumbs/bc.png`、`src/landmarks/bc/landmark.json` 與 `src/app.js` 中 `bc` 的 LOD／視角／`architectural` 項目即可退回 `5abca26`。已於 `boc-map-lod` 與 `architectural-finishes` 經驗卡追加 `bc` 案例。
