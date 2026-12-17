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
| `id` | 是 | 簡短的小寫英數與連字號，例如 `blue-house`。用於網址、縮圖檔名、筆記檔名和工具命令，定了就不要改 |
| `name`、`english`、`district`、`year` | 是 | 目錄和詳情卡顯示。`short` 可另給目錄用的短名 |
| `coordinates` | 是 | `[經度, 緯度]`，WGS84，經度在前。取建築輪廓中心，對應模型原點。`npm run outline -- <OSM way>` 可從 OpenStreetMap 輪廓算出 |
| `heading` | 是 | 模型的 −Z 軸最終指向的羅盤方位，度。0 是正北，90 是正東，即從上方看順時針轉。例如中銀大廈是 15.9：它的 +X 沿最長的外牆，整體比正南北向順時針偏了約 16 度。`npm run outline` 會算出一個讓 +X 貼齊最長外牆的值 |
| `height` | 是 | 模型最高點，米。`npm run inspect` 會與實際模型比對 |
| `breadth` | 是 | 最寬一側，米。用來決定單體檢視的取景寬度 |
| `shape`、`credit` | 是 | 詳情卡的一句描述，以及單體檢視標題下的建築師或年代 |
| `sources` | 建議 | `[["標籤", "https://…"], …]`，在單體檢視底部列出。只放連結。這是來源的正式記錄處 |
| `builtBy` | 建議 | 建模者署名，顯示在單體檢視。填貢獻者希望顯示的名字或帳號；由 agent 代做時向貢獻者問清楚，不要自己編 |
| `azimuth` | 是 | 單體檢視開啟時的水平角，弧度 |
| `focusZoom`、`pinBearing` | 是 | 在地圖上選中時的縮放級別和方位角。`pinCoordinates` 可另指定鏡頭中心 |
| `views` | 否 | 單體檢視的按鈕，`[["id", "標籤"], …]`。鏡頭參數在生成器的 `detailViews` |
| `scenery` | 否 | 地圖上照常繪製但不可點選的群組名稱，例如地面、街道、樹 |
| `closeUp` | 是 | `[米, 像素, 像素]`。地圖拉近時換上完整外觀的門檻，見「三種細節」。建築類地標必填 |
| `shadows` | 否 | `true` 時單體檢視開啟陰影。生成器要為網格設 `castShadow` 和 `receiveShadow` |
| `thumbnailVersion` | 否 | 換縮圖後加一，讓瀏覽器重新載入 |

最早的一批地標把視角按鈕、不可點選群組和陰影寫在 [`src/app.js`](../src/app.js) 裏的表格。新地標一律用上面的登記欄位，不需要改 `app.js`。

## 三種細節

同一個生成器要建三個模型，由傳入的參數決定：

| 參數 | 用在哪裡 | 要求 |
|---|---|---|
| `"map"` | 地圖遠景。同時有幾十個在畫面上 | 輕。形體、開口和主色要對，省略室內和小物。表面效果在這裡不生效 |
| `"mapExterior"` | 地圖拉近之後，替換掉遠景模型 | 完整。與單體版同樣的部件、同樣的表面效果 |
| 不傳 | 單體檢視 | 完整 |

**在地圖上拉近看到的，必須和點進去看到的一樣。** 訪客多數時候是在地圖上看，不會每一棟都點進去。地圖近景粗糙，等於這個地標粗糙。

做法：

1. 用 `const hk=window.makeHKFinishes(root,detail)` 取得表面效果。石材分縫 `hk.masonry`、反射玻璃 `hk.glass`、金屬光澤 `hk.satin`、接觸陰影 `hk.contact` 只在後兩種模型生效；遠景模型用同一個材質的純色頂替，所以材質本身的顏色要選對。
2. 玻璃用 `hk.glass("名稱", 材質, …)` 登記，三種模型用同一個名稱。地圖在中距離會把遠景模型的玻璃換成有反射的那一份。玻璃反射的是一幅白天的天空，所以單體檢視若有夜景視角，要在切到夜景時把 `hk.strength.value` 調低（例如 0.15），否則玻璃會在夜裏發亮。
3. 在 `src/landmarks.js` 的登記項寫 `closeUp:[米數, 30, 78]`。這個米數在畫面上超過後兩個像素值時，地圖依次換上反射玻璃和完整外觀。單棟建築用它最寬一側的寬度；院落、屋邨這類大範圍的地標用其中一個立面的寬度（一般不超過 60 米），否則整片範圍還很小的時候就會換上完整模型，白費工夫。沒有這一項，地標永遠停留在遠景模型。
4. 只用 `detail==="map"` 來省略東西。不要用它來省略入口、門洞、招牌這類在街上一眼看得見的部分的形體，只省略它們的細部。

`npm run inspect` 會分別建這三個模型並比較面數，檢查 `closeUp` 是否存在，並拍一張貼近地面的地圖截圖 `map-close.png`（這一張不畫周圍的樓，否則窄街裏只會拍到鄰樓），用來和 `viewer.png` 對照。這只是正面一個角度：其他幾面用 `#@經度,緯度,縮放,方位,俯仰` 的連結自己去看。

最早的一批地標把門檻寫在 `src/app.js` 的 `levels` 表裏，效果相同。

## 生成器的約定

- 單位是米。套用 `heading` 之前，+X 向東、+Y 向上、+Z 向南。原點在地面、輪廓中心。
- 主立面放在 +Z。`heading` 是背面（−Z）指向的方位，所以正面朝向 `heading + 180`。把真實世界裏向東 e 米、向南 s 米的一點換成模型座標：`x = e·cos h + s·sin h`，`z = −e·sin h + s·cos h`，h 是 `heading` 的弧度。`npm run outline -- <way> --in <id>` 會替你做這個換算。
- 函數接收一個參數，決定建上面三種模型的哪一種。
- 頂層群組要命名。`scenery` 靠名稱比對，`npm run inspect` 也會列出。
- 共用幾何與材質。地圖會把幾何和材質都相同的網格合併成一次繪製，重複構件用 `InstancedMesh`。
- 貼圖在程式裏用 canvas 繪製，不載入圖片檔。玻璃、石材等共用表面可用 [`makeHKFinishes`](../src/architectural-finishes.js)。
- `root.userData.detailViews` 以視角 ID 為鍵，給出鏡頭。`target` 是注視點 `[x, y, z]`。`theta` 是鏡頭繞注視點所站的位置：0 在 +Z 一側回望正面，1.57 在 +X 一側，3.14 在背後。`phi` 是俯仰：0 垂直俯視，1.57 與注視點同高。帶 `distance`（米）和 `fieldOfView`（度）的是透視鏡頭；帶 `span` 和 `frameWidth` 的是正交取景，畫面至少容納上下 `span` 米、左右 `frameWidth` 米。可加 `mobile` 覆寫窄屏參數，`note`、`exposure`、`lightScale` 調說明文字與光照。
- `root.userData.setPreviewView(id)` 在切換視角時被呼叫，可用來顯示或隱藏部件。`root.userData.tick()` 每分鐘呼叫一次，用於時鐘之類的動態部件。

[`studio/templates/generator.js`](../studio/templates/generator.js) 是一份可執行的最小範例。

### 共用表面 `makeHKFinishes`

`const hk=window.makeHKFinishes(root,detail)` 回傳一組以米為單位的程序化表面工具，貼圖都由程式繪製。

| 成員 | 用途 |
|---|---|
| `hk.far`、`hk.atlas` | 目前是否為地圖遠景、地圖近景。用來決定省略甚麼 |
| `hk.glass(name,material,amount,height,pitch)` | 讓一個材質成為會反射天際線的玻璃。`name` 在遠近兩版要一致 |
| `hk.satin(material,weight)` | 拉絲金屬的柔和反光 |
| `hk.masonry(material,width,height,type)` | 按米制排板的石材或磚面 |
| `hk.lettering(group,text,w,h,x,y,z,angle,color,font)` | 在指定位置加一塊標字 |
| `hk.contact(group,x,y,z,w,d,opacity)` | 柱腳、牆根的接觸陰影 |
| `hk.spray(seed,count)` | 一簇葉片幾何，用固定種子 |
| `hk.canvas(w,h,paint)`、`hk.rng(seed)` | 繪製自己的貼圖，以及可重現的隨機數 |
| `hk.finish()` | 建模結束時呼叫，統一設定陰影 |

用法可參考 [`src/bc.js`](../src/bc.js) 和 [`src/clock.js`](../src/clock.js)。不用它也可以，直接用 `MeshStandardMaterial` 和自己畫的 canvas 貼圖。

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
| `npm run new -- <id> <中文名> "<English>" <經度>,<緯度>` | 建立一個可以立即顯示的新地標骨架。最後一項可改為 `way/<OSM way 編號>`，位置、朝向和輪廓會一併填好 |
| `npm run inspect -- <id>` | 檢查登記資料，量度模型，在地圖上實際點一次模型，並把六向視圖、正上方俯視、單體和地圖截圖存到 `shots/<id>/` |
| `npm run compare -- <id> <照片> --bearing <度> --distance <米>` | 從攝影者的位置渲染模型，與照片並排和疊合。不帶參數會列出全部選項 |
| `npm run references -- <id>` | 從維基共享資源、維基數據和維基百科取回照片、已登記的事實和條目全文，存到 `shots/<id>/refs/`，並給每張有拍攝位置的照片備好 `compare` 命令 |
| `npm run context -- <id>` | 列出 OpenStreetMap 在地標周圍記錄的入口、街道、車站、樓梯、樹、街燈和鄰樓，位置換算成模型座標，完整資料存到 `shots/<id>/context.json` |
| `npm run thumb -- <id>` | 生成目錄縮圖（160 × 160，透明底） |
| `npm run outline -- <OSM way 編號或網址>` | 從 OpenStreetMap 輪廓算出中心座標、朝向、各面朝向、寬度和以米計的輪廓點 |
| `npm run outline -- "<名稱或地址>"` | 在 OpenStreetMap 搜尋，列出候選的 way 編號 |
| `npm run outline -- <way> --in <id>` | 把鄰樓、庭院或街道的輪廓換算到某個地標的座標系 |
| `npm run inspect -- --all` | 量度全部地標並列出警告，不截圖 |
| `npm run studio -- find｜show｜init｜check｜review` | 查詢和檢查[經驗庫](../studio/EVOLUTION.md) |
| `npm test` | 檢查登記資料與工具本身 |
| `npm run build` | 打包成 `site/` |

`inspect` 和 `thumb` 使用本機已安裝的 Chrome、Chromium 或 Edge，不需要另裝套件。找不到時用環境變數 `CHROME` 指定路徑。地圖截圖需要網絡載入底圖。

## 街區組合與沿邊構件

- `?building=central` 與 `?building=tst` 是獨立街區，兩者都不計入地標數目。街區持有群組樹，載入時單體模型快取上限調至兩份。成員透過 `district` 生成，各自校正座標、朝向及材質的本地變換。街區按鈕不參與地圖拾取。
- `src/landmark-parts.js` 的 `makeLandmarkParts(id,detail)` 提供局部米制板件和實例合批。`ring` 按輪廓繞向取得每條邊，`pt(u,y,t)` 由邊中點沿邊走 u 米、向上 y 米、向外 t 米。`edge` 單獨使用時按端點順序決定正面。`slab` 只適用於無孔簡單多邊形。以 `done(views)` 完成組裝。實例見中環廣場、終審法院與交易廣場。
- 多個單體共用的街道與建築宜先以街區米制坐標製作。置地廣場地圖模型把橋端和對街裙樓從街區轉回單體，終審法院地圖近景以子群組的逆向變換加入廣場。同一物件在 `district` 只建一次。`makeLandmarkParts` 的 `gallery` 適合兩端連接幕牆的平直封閉橋，`walk` 適合有蓋敞開步道。跨地標的橋要把共同端點和標高一起檢查，例見 `src/statue-square.js` 與 `src/exchange.js`。
