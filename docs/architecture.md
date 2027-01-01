# 程式結構

`src/` 是手寫源碼，開發時沒有建置步驟：`npm start` 直接提供 `src/`，只有 `registry.js` 由開發伺服器從各地標資料夾即時拼出。`npm run build` 把共用腳本合成一個檔，每個地標另成一兩個檔，供發佈用的 `site/`。打包版另有 [`src/sw.js`](../src/sw.js)：檔名帶雜湊的檔案看過一次就留在訪客的裝置上，下次打開不用再下載；頁面本身永遠向網絡取，所以更新照常即時生效。縮圖打包時轉成索引色（[`tools/thumbs.mjs`](../tools/thumbs.mjs)），原檔不變。

## 一個地標由甚麼組成

**一個地標就是一個資料夾 `src/landmarks/<id>/`。** 網站只讀這個資料夾中的模型腳本。離線重建腳本和工作筆記在 `studio/`，見 [Blender 構件](../studio/PLAYBOOK.md#blender-構件)。

| 東西 | 位置 | 作用 |
|---|---|---|
| 登記資料 | `src/landmarks/<id>/landmark.json` | 名稱、位置、尺度、來源、視角按鈕、生成器名稱，見下面「登記欄位」 |
| 遠景腳本 | `src/landmarks/<id>/*.js` | 地圖遠景模型要用的生成器。地標進入畫面前才下載。其中一個定義 `window.<builder>` |
| 近景腳本 | `src/landmarks/<id>/close/*.js` | 只有地圖近景和單體檢視才用的部分：大量數據、室內、雕塑等。訪客走近或點開時才下載 |
| 舊的來源說明 | `src/landmarks/<id>/sources.json`、`sources.md`、`about.md` | 頁面不載入。較早的地標才有；新地標的來源寫在 `landmark.json` 和工作筆記 |
| 縮圖 | `src/thumbs/<id>.png` | 目錄裏的小圖 |
| 工作筆記 | `studio/landmarks/<id>.md` | 來源、尺寸依據、驗收記錄。截圖只放連結，見 AGENTS.md「底線」 |

`npm run new` 一次建立以上全部。資料夾外的共用程式只有以下幾類，改它們要在 PR 裏單獨說明：

| 位置 | 內容 |
|---|---|
| `src/app.js`、`src/loader.js` | 地圖、單體檢視和按需載入 |
| `src/architectural-finishes.js`、`src/landmark-parts.js`、`src/map-batching.js`、`src/boc-map-lod.js`、`src/steps.js` | 共用表面、構件、合批、近景切換和分段建造 |
| `src/shared/` | 幾個地標共用的輔助函數，例如九龍的街道構件、反光水面；`props/` 是樹和巴士等[共用街道道具](props.md)，按需載入，不在共用包裏 |
| `src/districts/` | 中環和尖沙咀兩個街區，由成員地標組成 |
| `src/districts/ground/`、`streets.js` | 地標之間的街面：瀝青、行車線、安全島、鋪地和海水。開場的地標建好後就下載，任何縮放級都在，見[街面](#街面) |
| `src/districts/ground/far-city.js` | 全港約 4 萬座普通樓，每座一個方盒，由 `npm run far-city` 從底圖 14 級的瓦片生成。底圖拉遠後沒有樓的資料，所以遠處用方盒；拉近、那一格的輪廓建好後才換上。**地圖上的東西不因為拉遠而隱藏，只換成較省的版本** |

## 街面

地標之間的馬路和海濱由 `src/districts/streets.js` 登記，每一片有中心點和範圍，邊緣淡入底圖。資料由 `npm run ground -- <id> <overpass.json> <經度> <緯度>` 從 OpenStreetMap 的記錄轉成，車道數、單雙程、安全島、斑馬線和高架路都照記錄；沒有車道數的路按等級估計闊度。`surface.js` 把整片畫成一個網格、一次繪製，紋理由着色器按米計算，不用貼圖。高架路的高度和柱位是估計。

同一片還可以有簡化街區樓和街樹，見 [blocks.md](blocks.md)。`blocks` 範圍內的底圖樓會收起，換上這些樓。行人天橋見 [walkways.md](walkways.md)。

街面比地標自己的地面低約 0.4 米，所以地標畫了自己的前庭時會蓋住它，不用另外挖空。

## 按需載入

頁面一開始只載入共用腳本和 `registry.js`（所有地標的登記資料，不含模型）。`src/loader.js` 按需要取各地標的腳本：

1. 地圖在建某個地標的遠景模型之前，下載它資料夾裏的 `*.js`。畫面內的先建，其餘在空閒時逐個下載。
2. 地圖拉近到 `closeUp` 的門檻、或者打開單體檢視時，再下載 `close/*.js`。
3. `uses` 列出的其他地標（例如文化中心借用鐘樓的構件）跟着按同一層下載。
4. `"props"` 列出的共用道具種類（例如 `["tree"]`）也按同一層下載：遠景層取 `src/shared/props/core.js` 和 `<種類>.js`，近景層再取 `<種類>-*.js`（例如榕樹的 Blender 樹幹）。共用道具不在頁面一開始的共用包裏，沒用到的訪客不會下載。腳本呼叫了 `HK_PROPS.<種類>(...)` 卻沒有在 `"props"` 列出，`npm test` 會報錯。

所以**遠景模型要用的放資料夾根，只有近景才用的放 `close/`**。`npm test` 會在沒有瀏覽器的情況下逐個地標驗證：

- 只載入資料夾根的腳本，遠景模型能建出來，而且 `close/` 沒有被提前下載；
- 資料夾根的每一個腳本，遠景模型都真的用到。用不到的會報錯，並提示移到 `close/`；
- 加上 `close/` 之後，地圖近景和單體模型都能建出來。

腳本之間只在呼叫時互相引用（`window.名稱`），不要在載入時就讀別的檔案定義的東西：同一資料夾裏的腳本按字母順序載入，打包後也是如此。共用道具是例外：`core.js` 一定先於各種類的檔案執行。

## 地圖預算

地圖上同時有幾十個遠景模型，每一個都由每位訪客下載和繪製，不管他看不看那一處。所以遠景模型有預算，記在 `tools/map-budget.json`，`npm test` 逐個地標檢查：

| 指標 | 量的是甚麼 | 新地標上限 |
|---|---|---|
| `triangles` | 遠景模型（`"map"`）的三角面，實例逐個計 | 200,000 |
| `drawCalls` | 按 `app.js` 的方式合批之後剩下的網格數，大致等於每幀的繪製次數 | 150 |
| `scriptKB` | 資料夾根的腳本大小，也就是地圖要下載的部分 | 100 |

已登記的地標可以比記錄多 10%（至少 2,000 面、5 次繪製、4 KB），小修改不用動預算。超出時，先把細節移到近景模型（`"mapExterior"`，腳本放 `close/`），它只在拉近時建，同時顯示電腦最多八個、手機最多兩個。遠景確實需要時，用 `npm run budget -- --write <id>` 記下新數字，並在 PR 裏說明理由；預算檔的改動在 PR 的差異裏一眼可見。地標變輕了也可以這樣把預算降下來。

近景模型（地圖近景 `"mapExterior"` 和單體）同一時間最多顯示八個（手機兩個）。電腦上，看過的會留着，合共到約 500 MB 才由離得最遠的拆起，來回看不用重建。它可以比遠景細得多，但拉近時手機要即時建好和畫出它。`npm test` 量兩者中較大的一個的三角面（實例逐個計），超過 60 萬只會提示、不會報錯：面數和還原度關係不大。看到提示時，先找可以改成實例、或近看也看不到的重複細節，把細節放到材質與紋理（見[真實感](realism.md)）。`npm run budget` 的 close 欄列出這個數字。

`scriptKB` 只計地標自己的資料夾；放進 `src/shared/` 的程式每位訪客都要下載，屬於共用程式，要在 PR 裏單獨說明（`npm run ready` 會把它列出來）。`npm run budget` 列出全部地標和總量。數字在 Node 裏量，不經瀏覽器；實際幀率還受畫面上可見的部分、細小構件的距離剔除和設備影響。

`npm run perf` 量整區：打包之後在四個街區（或指定的地標、機位）看下載量、可以操作的時間、主線程工作量、長停頓、繪製、三角面、着色器、記憶體和轉動時每帧的工作量。加 `-- --against origin/main` 會把另一個版本也打包，兩邊輪流量，標出變差的項目；改共用程式時把這個表貼在 PR。加 `-- --tour` 會在六個地方之間走兩圈，約一分鐘：顯示卡有沒有拒絕過命令、回到起點畫面是否一樣、第二圈有沒有留下更多東西。改合批、釋放、上傳或共用貼圖之後要走一次，單看一個地方看不出這些錯。次數和 MB 每次都差不多，時間只和同一部電腦比較。

## 地圖是平的

底圖的街道、按圖磚拉伸的鄰樓和所有地標都站在同一個高度 0 的平面上，地圖沒有地形。地標若自帶山坡（斜的基座、層層的台地、整座山），這片地面會浮在周圍街道之上，還會穿過旁邊的建築。中環至半山自動扶梯的第一版就是這樣：一塊 680 米長、最高 157 米的灰色斜坡體橫過大館一帶的街區。

所以**遠景模型的地面留在街道高度**。`npm test` 量的是 `scenery` 群組（地面、街道、植栽）裏接近水平（坡度不超過 32 度，牆和樹幹不算）、最低點高出地圖 20 米以上的面積，新地標不可超過 2,000 平方米。屋頂不屬於 `scenery`，建築本身多高都不受影響。規則寫在 `tools/terrain.mjs`，`npm run terrain -- <id>` 列出數字。規則訂立前已經這樣做的地標記在 `tools/terrain-baseline.json`，只可維持，不可再加。

山坡上的地標這樣處理：

- 遠景模型和地圖近景把基地當作已經平整：建築底部放在 0，只保留緊貼建築的台階、矮擋土牆和平台邊緣，高度以街道一側為準，地面與底圖的街道接得上。
- 斜坡、整段樓梯、山體和背景樹林只放在單體檢視（生成器的 `detail` 為 `undefined` 時）。單體不在地圖上，可以完整還原高差。
- 沿山坡延伸的線狀地標（扶梯、纜車、山徑）在地圖上按平面走線畫，高差寫進筆記和單體檢視。
- 地圖近景（`"mapExterior"`）也站在地圖上，同樣不要抬高地面。`npm run terrain` 會一併列出近景的數字；部分舊地標（如青馬大橋、大澳）在近景放了山體，暫時只提示、不報錯。

## 登記欄位

`landmark.json` 是一個 JSON 物件，不能寫註釋；說明寫在工作筆記裏。

| 欄位 | 必填 | 說明 |
|---|---|---|
| `id` | 是 | 簡短的小寫英數與連字號，例如 `blue-house`，必須與資料夾同名。用於網址、縮圖檔名、筆記檔名和工具命令，定了就不要改 |
| `builder` | 是 | 生成器函數名，例如 `buildBlueHouse`。要由資料夾根的某個腳本以 `window.buildBlueHouse=` 定義 |
| `order` | 是 | 目錄裏的排序，數字小的在前。`npm run new` 會取下一個空位 |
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
| `focusFrom` | 否 | 窄街上的樓用：選中時鏡頭放在街道上空的 `eye`（[x, z, 離地高度]），望向 `look`（[x, z]），單位是地標自己的米，免得被對面的樓擋住。沿街斜看 25 至 30 米、高約 20 米，可以看到地面至約 18 米；平面圖模式仍用上一行 |
| `views` | 否 | 單體檢視的按鈕，`[["id", "標籤"], …]`。鏡頭參數在生成器的 `detailViews` |
| `viewAngles` | 否 | 不想在生成器寫完整鏡頭時，只調整某個視角的預設取景：`{"north": {"theta": 3.14, "phi": 1.55}}`。可用 `theta`、`phi`、`target`（三個數）、`distance`（給了就用人眼高度的鏡頭）、`fieldOfView`、`spanByHeight`（取景高度為模型高度的倍數）。生成器的 `detailViews` 有同一視角時以它為準 |
| `viewerLight` | 否 | 單體檢視的光影，見下面「單體檢視的光影」 |
| `viewerNote` | 否 | 單體檢視畫面底部的提示，取代預設的操作說明，例如鐘樓的「香港時間 · 每分鐘更新」。生成器的 `detailViews` 可按視角給 `note` |
| `mapDatum` | 否 | 模型原點不在街面時，放上地圖要抬高的米數。生成器也可以在 `userData.mapDatum` 給，例如碼頭按自己的水位算 |
| `separationControl` | 否 | `true` 時單體檢視顯示「分離」滑桿，生成器要提供 `userData.setSeparation` |
| `scenery` | 否 | 地圖上照常繪製但不可點選的群組名稱，例如地面、街道、樹 |
| `closeUp` | 是 | `[米, 像素, 像素]`。地圖拉近時換上完整外觀的門檻，見「三種細節」。建築類地標必填 |
| `shadows` | 否 | `true` 時單體檢視開啟陰影。生成器要為網格設 `castShadow` 和 `receiveShadow` |
| `occlusion` | 否 | `true` 時近景模型的凹位自動變暗，見下面「凹處變暗」 |
| `uses` | 否 | 生成器會呼叫的其他地標，例如 `["clock"]`。它們的腳本會一起載入 |
| `streets` | 否 | 地標在哪一片[街面](#街面)裏，例如 `"admiralty"`，範圍要容得下整座。自己沒有畫地面的地標用：單體檢視會在四周鋪上那一片的地面，外圍約 25 至 40 米淡出，不算地標的面數、範圍和點選；天橋、平台、樓、樹和下沉的路不在內。地圖照舊，不多下載 |
| `beside` | 否 | 和它相連的其他地標，例如 `["convention-plaza"]`，兩座相距不可超過 5 米。單體檢視會把它們的遠景模型放在真實位置，免得看到街上看不到的接口；不算這座的面數、範圍和點選，也不當作地面。載入失敗時照樣打開 |
| `props` | 否 | 生成器用到的[共用街道道具](props.md)種類，例如 `["tree", "bus"]`。按同一層載入；呼叫了沒列出的種類，`npm test` 會報錯 |
| `mapShot` | 否 | `?map=<id>` 打開的地圖特寫：`[X 偏移, Z 偏移, 方位, 俯仰, 縮放]`，可再加窄屏最低縮放。`mapShotViews` 以視角 ID 為鍵給變體 |
| `thumbnailVersion` | 否 | 換縮圖後加一，讓瀏覽器重新載入 |

地標的行為一律寫在登記欄位或它自己的生成器裏（`userData.detailViews`、`setPreviewView`、`mapDatum` 等），不要在 `src/app.js` 或其他共用程式加某個 ID 的特例。`npm test` 會找出共用程式裏按 ID 判斷的寫法（拿 ID 和固定名稱比較、在固定名單或表格裏查 ID）。`tst`、`central`、`map`、`close`、`district`、`mapExterior`、`orbit` 是保留字，不能當地標 ID。需要新的行為時，加一個通用欄位，寫進上表和 `tools/registry.mjs` 的檢查。

### 凹處變暗

`"occlusion": true` 令簷下、拱內、窗洞、牆腳和柱後按實際形狀變暗，地圖近景、單體檢視和照片對照都一樣，和即時陰影無關。[`src/occlusion.js`](../src/occlusion.js) 把模型切成約 0.28 米的小格，由每格向四周看 7 米內有甚麼擋着，在背景執行緒算好（約 2 至 4 秒），再淡入。高樓和大平台只算低層人看得近的部分（至少 22 米高），往上淡出。由街上望入室內，看不到天的地方會暗下去；人走進去、或者剖面圖拿走屋頂時恢復原樣。改了模型會自動跟着變，不用畫、不用提交檔案。不要再用深色油漆假扮陰影，否則會暗兩次。透明玻璃、發光的面和遠景模型不受影響。

### 單體檢視的光影

燈光和陰影都在 `src/studio-light.js`，單體檢視、`match`、`compare`、`inspect` 和縮圖共用，所以對照圖就是訪客看到的樣子。

`viewerLight` 是一個物件，不給就用預設：陰影跟隨 `shadows`，光源對準原點。

| 設定 | 說明 |
|---|---|
| `study` | `true` 時用建築研究光：陰影開啟，陰影範圍和光源跟着當前視角取景。夜景、燈光示意和屏幕類視角（`night`、`media`、`show`、`portal` 等，見 `studio-light.js` 的 `unshadowed`）自動關掉陰影。大多數建築用這個 |
| `shadowViews` 或 `noShadowViews` | 只在列出的視角開陰影，或在列出的視角關陰影 |
| `bias` | 陰影偏移，預設 0.046；出現條紋或陰影脫離時調整 |
| `reach`、`near`、`far` | 陰影範圍（米）。可以是一個數，或按視角給：`{"*": 47, "garden": 144}`，`*` 是其餘視角 |
| `follow` | `"xz"` 或 `"xyz"`：光源跟着視角的焦點移動，適合大範圍的地標 |
| `keyPosition`、`lightScale`、`exposure` | 主光位置、三盞燈的強度倍數、曝光。主要給街區用 |

`bias`、`reach`、`near`、`far` 和 `follow` 只在這個地標正在投陰影時生效；`lightScale` 和 `exposure` 一直生效；`keyPosition` 只配合 `study`。`tools/registry.mjs` 會檢查這些設定，街區的 `viewerLight` 也一樣。

## 三種細節

同一個生成器要建三個模型，由傳入的參數決定：

| 參數 | 用在哪裡 | 要求 |
|---|---|---|
| `"map"` | 地圖遠景。同時有幾十個在畫面上 | 輕。形體、開口和主色要對，省略室內和小物。表面效果只有玻璃反射在這裡生效 |
| `"mapExterior"` | 地圖拉近之後，替換掉遠景模型 | 完整。與單體版同樣的部件、同樣的表面效果 |
| 不傳 | 單體檢視 | 完整 |

**在地圖上拉近看到的，必須和點進去看到的一樣。** 訪客多數時候是在地圖上看，不會每一棟都點進去。地圖近景粗糙，等於這個地標粗糙。

做法：

1. 用 `const hk=window.makeHKFinishes(root,detail)` 取得表面效果。石材分縫 `hk.masonry`、反射玻璃 `hk.glass`、金屬光澤 `hk.satin`、接觸陰影 `hk.contact` 中，只有玻璃在三種模型都生效，其餘只在後兩種模型生效；遠景模型用同一個材質的純色頂替，所以材質本身的顏色要選對。
2. 玻璃用 `hk.glass("名稱", 材質, …)` 登記，三種模型用同一個名稱。遠景模型的玻璃同樣有反射：深色玻璃沒有天空可照時會變成一片黑，而地圖同時只能換上八棟完整外觀（手機兩棟），其餘的都靠遠景模型。玻璃反射的是一幅白天的天空，所以單體檢視若有夜景視角，要在切到夜景時把 `hk.strength.value` 調低（例如 0.15），否則玻璃會在夜裏發亮。
3. 在 `landmark.json` 寫 `"closeUp": [米數, 30, 78]`。這個米數在畫面上超過後兩個像素值時，地圖依次備好並換上完整外觀；電腦按這兩個值的六成提早換。腳本更早就開始下載，放大途中就會建好、先編譯，再用約 0.4 秒淡入，所以兩份模型的輪廓和大面顏色要一致，否則淡入時會看到重影。狹長的地標（碼頭、長廊）另用 `root.userData.lodPath=[[x,z],…]` 沿全長量距離，不要只量正中。單棟建築用它最寬一側的寬度；院落、屋邨這類大範圍的地標用其中一個立面的寬度（一般不超過 60 米），否則整片範圍還很小的時候就會換上完整模型，白費工夫。沒有這一項，地標永遠停留在遠景模型。
4. 只用 `detail==="map"` 來省略東西。不要用它來省略入口、門洞、招牌這類在街上一眼看得見的部分的形體，只省略它們的細部。

`npm run inspect` 會分別建這三個模型並比較面數，檢查 `closeUp` 是否存在，並拍一張貼近地面的地圖截圖 `map-close.png`（用 `?alone=<id>` 只載入該地標，以免窄街裏的鄰樓遮擋。普通地圖和手機截圖仍須保留鄰樓），用來和 `viewer.png` 對照。這只是正面一個角度：其他幾面用 `#@經度,緯度,縮放,方位,俯仰` 的連結自己去看。


## 生成器的約定

- 單位是米。套用 `heading` 之前，+X 向東、+Y 向上、+Z 向南。原點在地面、輪廓中心。
- 主立面放在 +Z。`heading` 是背面（−Z）指向的方位，所以正面朝向 `heading + 180`。把真實世界裏向東 e 米、向南 s 米的一點換成模型座標：`x = e·cos h + s·sin h`，`z = −e·sin h + s·cos h`，h 是 `heading` 的弧度。`npm run outline -- <way> --in <id>` 會替你做這個換算。
- 函數接收一個參數，決定建上面三種模型的哪一種。
- 頂層群組要命名。`scenery` 靠名稱比對，`npm run inspect` 也會列出。
- 共用幾何與材質。地圖會把幾何和材質都相同的網格合併成一次繪製，重複構件用 `InstancedMesh`。
- 貼圖上了顯示卡之後，[`src/pictures.js`](../src/pictures.js) 按每個面的 UV 和距離算出畫面最多用得着哪一級，用不着的從顯示卡拿走，走近之前再由壓縮的原圖補回，畫面不變。做模型不用理會，照看得清所需的尺寸畫就可以；但整個面只取貼圖上一點或一行的（UV 退化），那張貼圖就不能縮小，大圖應該避免。
- 誰先畫由 `app.js` 排：完全高於地面的實心件最先，然後是街面（由上一層倒着畫到下一層，用模板緩衝跳過已經蓋住的），再由近到遠一座一座畫，每座裏面按着色器。被擋住的街面和樓就不用計算。做模型不用理會，只要不透明的東西不標 `transparent`，也不靠 `renderOrder` 排前後。
- 雙面的平玻璃只畫一次，彎的或盒形的要前後各畫一次：能用平片就用平片。
- 貼圖上了顯示卡之後，地圖會清空原來的畫布（一區可以省下幾百 MB）。只給一個模型用的不用理會；自己留着給下一個模型再用的，要用 `window.HK_KEPT.keep(…)` 登記，道具庫的 `once`、`painted` 已經代勞。漏了登記，`npm test` 會指出是哪個材質。
- 打開單座檢視時，模型分段建造、着色器並行編譯，再在看不見的畫布上分小份預演一次，才換上去。水面倒影要多一套着色器：另做倒影的，照 `src/shared/tai-o-water.js` 把 `{target,planes}` 放在 `userData.mirror`，就會一併預先編好。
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
| `hk.sky(material,{low,high,share,vary,pitch,floor,offset,rise})` | 只映出雲和天空的鍍膜玻璃幕牆，逐塊深淺不同，三種模型都生效。照片裏玻璃沒有映出樓宇時用它，不用 `hk.glass`。`low`、`high` 是照片裏玻璃最深和最淺的顏色，`pitch`、`floor` 是一塊玻璃的闊和高（米），`offset` 把分格對齊牆的起點，`rise` 讓高處較亮 |
| `hk.satin(material,weight)` | 拉絲金屬的柔和反光 |
| `hk.masonry(material,width,height,type)` | 按米制排板的石材或磚面 |
| `hk.tiles(material,width,course)` | 瓦面：按坡向分行，每塊有筒瓦的圓、搭接陰影和深淺差 |
| `hk.weathered(material,stain,patch)` | 灰泥、油漆的舊痕：大片色差、雨痕、牆腳污漬 |
| `hk.lettering(group,text,w,h,x,y,z,angle,color,font)` | 在指定位置加一塊標字 |
| `hk.contact(group,x,y,z,w,d,opacity)` | 柱腳、牆根的接觸陰影 |
| `hk.spray(seed,count)` | 一簇葉片幾何，用固定種子 |
| `hk.canvas(w,h,paint)`、`hk.rng(seed)` | 繪製自己的貼圖，以及可重現的隨機數 |
| `hk.finish()` | 建模結束時呼叫，統一設定陰影 |

一個材質只能用 `masonry`、`tiles`、`weathered`、`glass`、`satin` 其中之一。怎樣分配面數和表面細節見[真實感從哪裏來](realism.md)。用法可參考 [`src/landmarks/bc/bc.js`](../src/landmarks/bc/bc.js) 和 [`src/landmarks/clock/clock.js`](../src/landmarks/clock/clock.js)。不用它也可以，直接用 `MeshStandardMaterial` 和自己畫的 canvas 貼圖。

## 地圖怎樣把模型放上去

[`src/app.js`](../src/app.js) 的 `landmarkLayer` 是一個 MapLibre 自訂圖層，內含一個 Three.js 場景。

1. 每個地標先由 `src/loader.js` 下載資料夾根的腳本，再用 `"map"` 參數生成一次，按經緯度換算成場景座標，再按 `heading` 旋轉。
2. [`src/map-batching.js`](../src/map-batching.js) 把同幾何同材質的網格合併，並按尺寸分級。只差顏色的材質（素色的還可以差粗糙度和金屬度）也合成一次繪製，差別寫進頂點；自訂着色器要經 `hk.shader`，合批才認得出哪些相同，直接寫 `onBeforeCompile` 的會逐件畫。建好的樓不再移動，位置只算一次；會動的部件用 `userData.tick`。
3. 每幀按投影大小隱藏不足半個像素的小部件。
4. 有 `closeUp` 的地標在拉近時換上完整外觀，由 [`src/boc-map-lod.js`](../src/boc-map-lod.js) 管理：先下載 `close/` 的腳本再建。電腦最多同時顯示四份，手機兩份；用過的在記憶體額度內留着。名額按畫面上的大小和離畫面中心的遠近分配；高樓由樓腳到樓頂都算，看著樓頂時不會因為樓腳在畫面外而落選。
5. 周圍的城市體塊由底圖圖磚裏的建築輪廓和高度即時拉伸而成。地標「可點選網格」的包圍盒（套用朝向前量度）向外加 6 米的範圍內，原有輪廓會被略去。所以模型裏放了哪些可點選的東西，決定了哪些真實鄰居會消失：只建主樓，鄰樓仍以灰色體塊出現；把鄰樓也建進去，它們的灰色體塊就會讓位。列在 `scenery` 的群組不計入這個範圍。

**建造不佔幀。** 建一座樓可以要半秒，所以遠景、近景、街面和着色器編譯都排在同一條隊（[`src/steps.js`](../src/steps.js)），每幀之後只做幾毫秒。生成器照平常寫，不用理會：打包時 [`tools/pauses.mjs`](../tools/pauses.mjs) 給每個長函數加一個可以中途停下的版本。訪客停下時，附近的近景模型先悄悄建好，下一次拖動就不用等。`npm start` 用沒有打包的腳本，會一次建完；要量流暢度，先 `npm run build`。

點選靠射線與非 `scenery` 的網格相交。`?map=<id>` 用登記欄位 `mapShot` 的鏡頭打開地圖特寫。地址列的 `#<id>` 會選中該地標，`#<id>@經度,緯度,縮放,方位,俯仰` 另外還原鏡頭。`?building=<id>&view=<視角>` 直接打開單體檢視。

MapLibre GL JS 4.7.1 和 Three.js 0.160.1 隨專案提供，授權文件見 `src/vendor/`。底圖圖磚由 OpenFreeMap 提供，資料屬 OpenStreetMap 貢獻者。

高解像度螢幕（每點 1.2 個像素以上）上，如果移動時中位幀時間超過 32 毫秒，地圖會在移動期間用較少像素畫，停下 0.16 秒後回到全解像度；快的電腦不會觸發，降了也沒有改善的就不再降。

## 工具

| 命令 | 作用 |
|---|---|
| `npm start` | 在 http://127.0.0.1:8765/ 提供 `src/` |
| `npm run new -- <id> <中文名> "<English>" <經度>,<緯度>` | 建立 `src/landmarks/<id>/`：登記資料、可以立即顯示的生成器骨架、縮圖佔位和工作筆記，不改任何共用檔案。最後一項可改為 `way/<OSM way 編號>`，位置、朝向和輪廓會一併填好 |
| `npm run inspect -- <id>` | 檢查登記資料，量度模型，在地圖上實際點一次模型，並把六向視圖、正上方俯視、單體和地圖截圖存到 `shots/<id>/` |
| `npm run compare -- <id> <照片> --bearing <度> --distance <米>` | 從攝影者的位置渲染模型，與照片並排和疊合。不帶參數會列出全部選項 |
| `npm run references -- <id>` | 從維基共享資源、維基數據和維基百科取回照片、已登記的事實和條目全文，存到 `shots/<id>/refs/`。筆記、`sources.json` 和 `landmark.json` 引用過的維基共享資源照片一定會取回，不受數量上限限制；並給每張有拍攝位置的照片備好 `compare` 命令 |
| `npm run context -- <id>` | 列出 OpenStreetMap 在地標周圍記錄的入口、街道、車站、樓梯、樹、街燈和鄰樓，位置換算成模型座標，完整資料存到 `shots/<id>/context.json` |
| `npm run aerial -- <id> [--at x,z --span 米]` | 把地政總署正射影像轉到模型座標，加米格，疊上地標引用的 OpenStreetMap 輪廓（紅線）和模型（青點），存到 `shots/<id>/aerial.png`。只供核對，不提交 |
| `npm run thumb -- <id>` | 生成目錄縮圖（160 × 160，透明底） |
| `npm run outline -- <OSM way 編號或網址>` | 從 OpenStreetMap 輪廓算出中心座標、朝向、各面朝向、寬度和以米計的輪廓點 |
| `npm run outline -- "<名稱或地址>"` | 在 OpenStreetMap 搜尋，列出候選的 way 編號 |
| `npm run outline -- <way> --in <id>` | 把鄰樓、庭院或街道的輪廓換算到某個地標的座標系 |
| `npm run inspect -- <id> --quick` | 只量度和拍六向圖，約 5 秒，改模型途中用 |
| `npm run inspect -- --all` | 量度全部地標並列出警告，不截圖 |
| `npm run pulls`（維護者） | 看輪到誰、一次檢查幾個 PR、合併後收尾，見[發佈](publishing.md#審閱-pr) |
| `npm run studio -- find｜show｜check｜review` | 查詢和檢查[經驗記錄](../studio/PLAYBOOK.md#記下經驗) |
| `npm run plan -- <id> [--done]` | 檢查特徵表：尺寸、出處、有日期的照片、這裏獨有的特徵；`--done` 連結果一起查 |
| `npm run match -- <id>` | 地標和實景照片並排，見[獨立複核](../studio/QUALITY.md#獨立複核) |
| `npm run street -- <views.json>` | 街區和實景照片並排；`--open` 在本機走進去看，`--look` 換角度 |
| `npm run blind -- <id> --before <提交>` | 新舊兩版對着照片盲比，見[獨立複核](../studio/QUALITY.md#獨立複核) |
| `npm run ledger` | 每件工作的時間、token 和錯誤數目 |
| `npm run studio -- notes [id]` | 檢查工作筆記 |
| `npm test` | 檢查登記資料、每個地標按層能否建出模型、遠景層有沒有多餘腳本、倉庫裏有沒有截圖或過大的檔案，以及工具本身 |
| `npm run build` | 打包成 `site/` |

`inspect` 和 `thumb` 使用本機已安裝的 Chrome、Chromium 或 Edge，不需要另裝套件。找不到時用環境變數 `CHROME` 指定路徑。地圖截圖需要網絡載入底圖。

## 街區組合與沿邊構件

- `?building=central` 與 `?building=tst` 是獨立街區，兩者都不計入地標數目。街區持有群組樹，載入時單體模型快取上限調至兩份。成員透過 `district` 生成，各自校正座標、朝向及材質的本地變換。街區按鈕不參與地圖拾取。
- `src/landmark-parts.js` 的 `makeLandmarkParts(id,detail)` 提供局部米制板件和實例合批。`ring` 按輪廓繞向取得每條邊，`pt(u,y,t)` 由邊中點沿邊走 u 米、向上 y 米、向外 t 米。`edge` 單獨使用時按端點順序決定正面。`slab` 只適用於無孔簡單多邊形。以 `done(views)` 完成組裝。實例見中環廣場、終審法院與交易廣場。
- 多個單體共用的街道與建築宜先以街區米制坐標製作。置地廣場地圖模型把橋端和對街裙樓從街區轉回單體，終審法院地圖近景以子群組的逆向變換加入廣場。同一物件在 `district` 只建一次。`makeLandmarkParts` 的 `gallery` 適合兩端連接幕牆的平直封閉橋，`walk` 適合有蓋敞開步道。跨地標的橋要把共同端點和標高一起檢查，例見 `src/shared/statue-square.js` 與 `src/landmarks/exchange/exchange.js`。
