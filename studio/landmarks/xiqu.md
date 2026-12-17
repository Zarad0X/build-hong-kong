# xiqu · 戲曲中心精修與驗收

2026-12-14 以 `5abca26` 為基準精修，對照使用者認可的[中銀大廈](boc.md)、[文華東方酒店](mandarin.md)與[環球貿易廣場](icc.md)完成度標準，分別驗收地圖近景與單體。

## 目標和不變項

- **年代與範圍**：現況西九文化區戲曲中心（Revery Architecture／Bing Thom ＋ 呂元祥建築師事務所，2019 年開幕），涵蓋外立面海事級鋁片幕牆、四角拉開帷幕月洞門、發光杏仁窗隙、穹頂屋面、抬升大劇院底下的公共中庭與紅銀波浪燈籠穹頂、空中花園露台及廣東道／柯士甸道西入口廣場。
- **最易辨認的三處細節**：(1) 順應帷幕流向斜向起伏的銀灰拉絲 CNC 鋁片，與四角月洞門頂部交叉直達屋簷的白色帷幕肋條；(2) 半透反光杏仁窗隙內的朱紅／琥珀戲台光帶、廣東道轉角寬闊木色台階與西九指示牌；(3) 公共中庭上方深紅橢圓穹頂內懸垂的 19 排波浪銀色金屬擋板，配暖光燈環、白色弧形回廊與通透室內榕樹。
- **不變項**：沿用 OSM 545997140 座標與朝向（`-4.08°`、總高 `58.26 m`）；保留直接點樓、無立牌、中鍵旋轉、30° 旋轉鍵；保留全數 7 個既有單體機位（`canton`、`gateway`、`atrium`、`gallery`、`roof`、`fins`、`night`），新增 `lantern`（紅燈籠穹頂）。

## 與中銀、文華東方、ICC 對照

- [同機位前後對照](https://github.com/Zarad0X/build-hong-kong/raw/81c7cdbded870eaa73c522de2a8e48de0a2610ba/studio/evidence/xiqu-before-after.png)（左 `5abca26`，右精修版），包含 `?map=xiqu` 地圖近景與單體多機位。
- **地圖近景（`?map=xiqu`）**：遠景由原本 570,306 面降至 33,543 面（減幅 94%）；拉近切入 `mapExterior`（515,864 面），斜向金屬鱗片、交叉白色帷幕肋條、發光朱紅／琥珀窗隙、反光扇窗、金屬穹頂與木紋入口台階均清晰可辨。
- **單體**：桌面及手機模擬支援 8 個視角；修復舊版入口左右兩側白色牆體突出遮擋月洞門的問題，並修正初試斜向鋁片的分段裂縫及紅穹頂遮擋銀色擋板的高程偏差。

## 來源與配準

| 部位或控制點 | 來源網址與日期 | 類型 | 採用值與單位 | 誤差、衝突或未知 |
|---|---|---|---|---|
| 平面輪廓與朝向 | [OSM way 545997140](https://www.openstreetmap.org/way/545997140) | 實測／地圖輪廓 | `114.167220 E, 22.302170 N`，heading `-4.08°` | 沿用既有配準 |
| 總高、簷高與中庭核心 | [Revery Architecture](https://reveryarchitecture.com/projects/xiqu-centre/)、[館方中庭平面](https://webmedia.westkowloon.hk/documents/xc_atrium_floorplan_202408.pdf) | 圖則推算 | 屋頂最高 `58.26 m`、簷口 `44.5 m`、中庭橢圓核心約 `25 × 17 m` | 上層兩處空中花園與屋頂細分屬估計 |
| 斜向鋁片、交叉帷幕肋條、發光杏仁窗隙與木色台階 | [Wikimedia Commons 2019–2026 實景](https://commons.wikimedia.org/wiki/Category:Xiqu_Centre)、[鋁片工程節點](https://www.usmodernist.org/AJ/A-2019-05.pdf#page=68) | 照片估計 | 連續斜向流場鋁片、四門交叉 X 肋條、六道半透反光朱紅／琥珀杏仁窗隙、6 級木紋入口台階 | 實際鋁片逾萬塊，此處以每跨 0.48 m 參數鱗片近似 |
| 中庭紅銀波浪燈籠穹頂、室內榕樹與戲劇直幅 | [Wikimedia Commons 2019–2026 實景](https://commons.wikimedia.org/wiki/Category:Xiqu_Centre)（大廳及天花實景） | 照片估計 | 深紅橢圓穹頂內 19 排波浪銀白垂直擋板、外環 60 道白肋、暖光回廊燈槽、4 幅原創幾何戲曲掛幅 | 掛幅採原創圖樣，未複製具體演出海報 |

## 內容與資產

- [src/landmarks/xiqu/xiqu-centre.js](../../src/landmarks/xiqu/xiqu-centre.js) 支援 `"map"`（33,543 面）、`"mapExterior"`（515,864 面）與單體（524,892 面）。
- 複用 [src/architectural-finishes.js](../../src/architectural-finishes.js)（`glass` 鍵名 `fanlight`、`slit`、`shop` 遠近一致；`satin`、`masonry`、`contact`、`spray`）與 [src/boc-map-lod.js](../../src/boc-map-lod.js)（`levels.xiqu = [94, 48, 104]`）。
- 原創縮圖 [src/thumbs/xiqu.png](../../src/thumbs/xiqu.png)（384×384，`thumbnailVersion: 2`）。

## 驗收

| 場景 | 必查項 | 實際裝置、證據、結果、殘留問題 |
|---|---|---|
| 比例與定位 | 四面、斜俯視、月洞門淨空、鋁片連續性、屋頂 | 通過（桌面 1372×890 與手機模擬 390×844，見[對照圖](https://github.com/Zarad0X/build-hong-kong/raw/81c7cdbded870eaa73c522de2a8e48de0a2610ba/studio/evidence/xiqu-before-after.png)） |
| 近景與材質 | 斜向鋁片無裂縫、半透杏仁紅窗、紅穹頂懸垂銀擋板、中庭樹葉與回廊燈槽 | 通過；首輪目測揪出並修正 3 處幾何／遮擋缺陷（斜向流場 `sign` 跳變裂縫、擋板高程誤用全域半徑、不透明窗玻璃遮住紅光） |
| 桌面與手機 | `?map=xiqu` 直達 LOD2、直接點樓開單體、8 個視角 `aria-pressed`、深連結、`2D/3D`、縮放回差、跨 3 棟快取重開 | 通過（桌面與 390×844 手機模擬，0 pageerror / 0 WebGL error） |
| 特殊互動 | 夜間燈籠光效切換與日間復原 | 通過（四門及六道杏仁窗隙亮燈、屋簷金光環，切回日間無殘留） |
| 效能與兼容 | 遠景 33,543 面（較原 570,306 降 94%）、近景首次建立 205.8 ms（僅建 1 次）、熱快取 15 次旋轉間隔中位數：桌面 16.6 ms（p95 17.4 ms）、手機模擬 16.5 ms（p95 17.3 ms） | 開發機通過；近景首次建立約 206 ms 可能有短暫停頓，**低階真機待驗** |
| 打包與上線 | `npm run build` 打包物 `site/` 已本機實測通過（`?map=xiqu`、`?building=xiqu&view=lantern`，0 報錯）；待使用者確認後再提交並同步正式站 | 打包通過，正式站待驗 |

## 本輪學到甚麼

- 實景照片顯示戲曲中心外牆並非豎直百葉，而是沿帷幕流線斜向起伏並以白色 X 形肋條拉開門洞；參數流場必須保持連續可導（避免 `Math.sign` 突變），否則會在反曲點出現黑縫。
- 半透明反光玻璃若漏設 `transparent: true`，會完全擋住後方發光層與夜景燈光；逐張目測單體與夜景截圖能即時發現這類遮擋。
- **回退方法**：還原 `src/landmarks/xiqu/xiqu-centre.js`、`src/thumbs/xiqu.png`、`src/landmarks/xiqu/landmark.json` 與 `src/app.js` 中 `xiqu` 的 LOD／視角／`architectural` 項目即可退回 `5abca26`。已於 `boc-map-lod` 與 `architectural-finishes` 經驗卡追加 `xiqu` 案例。
