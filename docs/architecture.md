# 程式結構

`src/` 是手寫源碼，沒有建置步驟。`npm start` 直接把它當靜態網站提供，`npm run build` 只是把腳本合併壓縮成發佈用的 `site/`。

## 一個地標由甚麼組成

| 東西 | 位置 | 作用 |
|---|---|---|
| 登記資料 | [`src/landmarks.js`](../src/landmarks.js) 的一個物件 | 名稱、位置、尺度、來源、視角按鈕 |
| 生成器 | `src/<名稱>.js`，定義一個全域函數 | 回傳 `THREE.Group`，也就是模型本身 |
| 生成器登記 | [`src/models.js`](../src/models.js) | 把地標 ID 對到生成器函數 |
| 腳本標籤 | [`src/index.html`](../src/index.html) | 生成器腳本要排在 `models.js` 之前 |
| 縮圖 | `src/thumbs/<id>.png` | 目錄裏的小圖 |
| 工作筆記 | `studio/landmarks/<id>.md` | 來源、尺寸依據、驗收記錄 |

`npm run new` 一次建立以上全部。之後通常只需要改生成器和登記資料這兩個檔案。

## 登記欄位

| 欄位 | 必填 | 說明 |
|---|---|---|
| `id` | 是 | 小寫英數與連字號。用於網址、縮圖檔名和工具命令 |
| `name`、`english`、`district`、`year` | 是 | 目錄和詳情卡顯示。`short` 可另給目錄用的短名 |
| `coordinates` | 是 | `[經度, 緯度]`，WGS84，經度在前。取建築輪廓中心，對應模型原點。`npm run outline -- <OSM way>` 可從 OpenStreetMap 輪廓算出 |
| `heading` | 是 | 模型的 −Z 軸最終指向的羅盤方位，度。0 是正北，90 是正東，即從上方看順時針轉。例如中銀大廈是 15.9：它的 +X 沿最長的外牆，整體比正南北向順時針偏了約 16 度。`npm run outline` 會算出一個讓 +X 貼齊最長外牆的值 |
| `height` | 是 | 模型最高點，米。`npm run inspect` 會與實際模型比對 |
| `breadth` | 是 | 最寬一側，米。用來決定單體檢視的取景寬度 |
| `shape`、`credit` | 是 | 詳情卡的一句描述，以及單體檢視標題下的建築師或年代 |
| `sources` | 建議 | `[["標籤", "https://…"], …]`，在單體檢視底部列出。只放連結。這是來源的正式記錄處 |
| `builtBy` | 建議 | 建模者署名，顯示在單體檢視 |
| `azimuth` | 是 | 單體檢視開啟時的水平角，弧度 |
| `focusZoom`、`pinBearing` | 是 | 在地圖上選中時的縮放級別和方位角。`pinCoordinates` 可另指定鏡頭中心 |
| `views` | 否 | 單體檢視的按鈕，`[["id", "標籤"], …]`。鏡頭參數在生成器的 `detailViews` |
| `scenery` | 否 | 地圖上照常繪製但不可點選的群組名稱，例如地面、街道、樹 |
| `shadows` | 否 | `true` 時單體檢視開啟陰影。生成器要為網格設 `castShadow` 和 `receiveShadow` |
| `thumbnailVersion` | 否 | 換縮圖後加一，讓瀏覽器重新載入 |

最早的一批地標把視角按鈕、不可點選群組和陰影寫在 [`src/app.js`](../src/app.js) 裏的表格。新地標一律用上面的登記欄位，不需要改 `app.js`。

## 生成器的約定

- 單位是米。套用 `heading` 之前，+X 向東、+Y 向上、+Z 向南。原點在地面、輪廓中心。
- 函數接收一個參數：地圖上是 `"map"`，單體檢視不傳。地圖版要輕，減少分段、去掉室內。
- 頂層群組要命名。`scenery` 靠名稱比對，`npm run inspect` 也會列出。
- 共用幾何與材質。地圖會把幾何和材質都相同的網格合併成一次繪製，重複構件用 `InstancedMesh`。
- 貼圖在程式裏用 canvas 繪製，不載入圖片檔。玻璃、石材等共用表面可用 [`makeHKFinishes`](../src/architectural-finishes.js)。
- `root.userData.detailViews` 以視角 ID 為鍵，給出鏡頭。帶 `distance` 的是透視鏡頭（另需 `target`、`theta`、`phi`、`fieldOfView`），帶 `span` 和 `frameWidth` 的是正交取景。可加 `mobile` 覆寫窄屏參數，`note`、`exposure`、`lightScale` 調說明文字與光照。
- `root.userData.setPreviewView(id)` 在切換視角時被呼叫，可用來顯示或隱藏部件。`root.userData.tick()` 每分鐘呼叫一次，用於時鐘之類的動態部件。

[`studio/templates/generator.js`](../studio/templates/generator.js) 是一份可執行的最小範例。

## 地圖怎樣把模型放上去

[`src/app.js`](../src/app.js) 的 `landmarkLayer` 是一個 MapLibre 自訂圖層，內含一個 Three.js 場景。

1. 每個地標用 `"map"` 參數生成一次，按經緯度換算成場景座標，再按 `heading` 旋轉。
2. [`src/map-batching.js`](../src/map-batching.js) 把同幾何同材質的網格合併，並按尺寸分級。
3. 每幀按投影大小隱藏不足半個像素的小部件。
4. 部分地標在拉近時換上更精細的外觀，由 [`src/boc-map-lod.js`](../src/boc-map-lod.js) 管理，同時最多保留兩份。
5. 周圍的城市體塊由底圖圖磚裏的建築輪廓和高度即時拉伸而成。地標「可點選網格」的包圍盒（套用朝向前量度）向外加 6 米的範圍內，原有輪廓會被略去。所以模型裏放了哪些可點選的東西，決定了哪些真實鄰居會消失：只建主樓，鄰樓仍以灰色體塊出現；把鄰樓也建進去，它們的灰色體塊就會讓位。列在 `scenery` 的群組不計入這個範圍。

點選靠射線與非 `scenery` 的網格相交。`app.js` 裏還有幾張按 ID 寫的舊表（近景精細外觀的 `levels`、`?map=<id>` 的特寫鏡頭），只服務最早的一批地標，新地標不需要加入。地址列的 `#<id>` 會選中該地標，`#<id>@經度,緯度,縮放,方位,俯仰` 另外還原鏡頭。`?building=<id>&view=<視角>` 直接打開單體檢視。

MapLibre GL JS 4.7.1 和 Three.js 0.160.1 隨專案提供，授權文件見 `src/vendor/`。底圖圖磚由 OpenFreeMap 提供，資料屬 OpenStreetMap 貢獻者。

## 工具

| 命令 | 作用 |
|---|---|
| `npm start` | 在 http://127.0.0.1:8765/ 提供 `src/` |
| `npm run new -- <id> <中文名> "<English>" <經度>,<緯度>` | 建立一個可以立即顯示的新地標骨架 |
| `npm run inspect -- <id>` | 檢查登記資料，量度模型，並把六向視圖、單體和地圖截圖存到 `shots/<id>/` |
| `npm run thumb -- <id>` | 生成目錄縮圖（160 × 160，透明底） |
| `npm run outline -- <OSM way 編號或網址>` | 從 OpenStreetMap 輪廓算出中心座標、朝向、寬度和以米計的輪廓點 |
| `npm run inspect -- --all` | 量度全部地標並列出警告，不截圖 |
| `npm run studio -- find｜show｜init｜check｜review` | 查詢和檢查[經驗庫](../studio/EVOLUTION.md) |
| `npm test` | 檢查登記資料與工具本身 |
| `npm run build` | 打包成 `site/` |

`inspect` 和 `thumb` 使用本機已安裝的 Chrome、Chromium 或 Edge，不需要另裝套件。找不到時用環境變數 `CHROME` 指定路徑。地圖截圖需要網絡載入底圖。
