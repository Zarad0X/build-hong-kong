# 共用街道道具

`src/shared/props/` 提供 `window.HK_PROPS`：樹、巴士這類很多地標都需要的東西，用**帶種子的參數化生成器**做。巴士的形狀來自 Blender（見下文「巴士」）。

原則是**質量統一，個體不同**。

- 同一組參數加同一個 `seed`，永遠得到同一個模型。
- 換一個 `seed`，得到同類的另一個個體：形態、比例、顏色和舊化都不同，質量一樣。
- 地標只傳它有證據的事實，例如品種、高度、樹冠寬度、車型、塗裝、路線，再加一個種子，其餘交給生成器。
- 沒傳的參數由種子決定。明確傳入的值不會改變其他隨機選擇。
- 細節來自材質、繪製的貼圖、顏色變化和舊化，不來自細小幾何。見[真實感從哪裏來](realism.md)和 [AGENTS.md](../AGENTS.md) 的「標準」。

## 載入

共用道具**按需載入**，不在頁面一開始的共用包裏。地標在 `landmark.json` 列出用到的種類：

```json
"props": ["tree", "bus"]
```

載入器在地標的遠景層一起下載 `src/shared/props/core.js` 和 `<種類>.js`，近景層再下載 `<種類>-*.js`。

| 檔案 | 內容 | 哪一層 |
|---|---|---|
| `core.js` | 種子、噪聲、幾何和貼圖工具（`HK_PROPS.lib`） | 有用道具的地標的遠景層，只下載一次 |
| `tree.js` | `HK_PROPS.tree`，遠景和近景的生成器 | 遠景層 |
| `tree-trunks.js` | 四款 Blender 榕樹樹幹，由 `studio/tools/banyan-trunks.py` 生成 | 近景層 |
| `bus.js` | `HK_PROPS.bus`，以及遠景車殼（Blender 寫進 `<blender map shell>` 標記之間） | 遠景層 |
| `bus-shell.js`、`bus-parts.js`、`bus-gear.js` | Blender 巴士網格：近景車殼、玻璃、燈、輪、座椅、乘客，由 `studio/tools/hk-bus.py` 生成 | 近景層 |

腳本呼叫了 `HK_PROPS.tree(...)` 卻沒有在 `"props"` 列出，`npm test` 會報錯；列出不存在的種類也會報錯。新增一個種類，就在 `src/shared/props/` 加 `<種類>.js`（只放近景要用的大資料就另加 `<種類>-*.js`），以 `window.HK_PROPS.<種類>=...` 註冊，用 `HK_PROPS.lib` 的工具。

## 用法

`detail` 就是地標生成器收到的那個參數：`"map"` 是輕量遠景，其他值是近景。坐標以米計，原點在底部中心，y 向上。

```js
const P=window.HK_PROPS;
// 廟前兩棵老榕樹：高度、冠幅有實測或照片依據，其餘由種子決定。
const a=P.tree({species:"banyan",height:13,spread:19,aerialRoots:.8,seed:1},detail);
a.position.set(-3.5,.3,-1.5);group.add(a);
// 停在站頭的巴士：車頭朝 +X，車門在左側（-Z，靠行人路）。
const bus=P.bus({model:"e500mmc-12.8",livery:"kmb",routeNumber:"1",destination:["中環","Central"],seed:7},detail);
bus.position.set(0,0,-4.6);group.add(bus);
```

### `tree(options, detail)`

| 參數 | 意思 | 沒傳時 |
|---|---|---|
| `species` | 品種，目前只有 `"banyan"`（細葉榕） | `"banyan"` |
| `height` | 樹高，米 | 9–16 米 |
| `spread` | 樹冠直徑，米 | 樹高的 1.3–1.75 倍 |
| `form` | 冠形：`dome`、`spreading`、`lopsided`、`tiered`，或序號 | 由種子決定 |
| `lean` | 傾斜，每米高的水平偏移 | ±0.05 |
| `density` | 枝葉疏密，0–1 | 0.85 |
| `aerialRoots` | 氣根多少，0–1：垂下的根簾和落地變粗的支柱根 | 0.45–0.8 |
| `season` | `summer`、`spring`（頂部新葉偏黃綠）、`winter`（略黃略灰） | `summer` |
| `seed` | 種子：還決定用哪款樹幹、樹幹粗細、轉向和樹皮色調 | 0 |

**細葉榕的近景**按九龍公園、彌敦道等處的照片做：

- **樹幹**是氣根融合成的一束：圓脊、深溝、板根和地面的根網，分叉處接出幾條主枝。四款（`column`、`twin`、`cluster`、`buttress`）在 Blender 裏用曲線做成一根根根條，體素重網格融合、平滑、在地面切開、減到約 6,800 面，並逐點計算環境遮蔽。主枝的接口（socket）在融合後的網格上量出：離枝端 0.45 米處的真實截面中心和半徑。生成器按樹的大小縮放、旋轉、按傾斜剪切，從接口沿主枝方向接上略粗的枝條，把 Blender 主枝的圓頭包在裏面；枝條再分成兩三根大枝、每簇葉一根分枝、簇內四到六根小枝，逐級變細、彎曲，末端收成圓頭，任何角度都看不到平切面。
- **樹皮**按世界坐標三向投影，沒有 UV 接縫，用兩張貼圖：細節圖每格 1 米寬、2 米高（每像素 2 毫米），有寬褶、相隔約 1 厘米的縱向細皺和成片的橫向皮孔；斑駁圖約 3.5 米一格，灰白、灰褐、藻綠和地衣小點。凹凸由高度圖在貼圖空間求差，板根和根條交接的凹處另加橫向擠壓皺褶；粗糙度 0.95，幾乎沒有高光。向上的面低處有苔。
- **樹冠**是交叉的葉片卡。每張卡是一簇幾枝小枝，葉長約 6 厘米，單片葉各有傾角並沿主脈對摺，所以陽光只照亮部分葉面。外層的卡掛在小枝末端附近，不會孤立地浮在空中；少量大而暗的卡填在簇內。冠頂亮、冠底和內部暗，透過縫隙看得到枝條。
- **氣根**有三種：成束垂下的細根（每束四到八根、灰褐到暗鏽色、比樹皮略深，上端聚攏、越往下越細、末端散開），根簾，以及落地變粗的支柱根（兩到四根不等粗的根條鬆鬆地扭在一起，上端分開接進主枝的不同位置，下端散成幾根壓扁的根爪伸進地面）。
- **遠景**用同一組樹冠團塊包成一個凹凸外殼，顏色取近景在遠處的平均值，兩層在約 120 米和 320 米處看起來一致。

重建樹幹：

```sh
blender -b --factory-startup --python-exit-code 1 -P studio/tools/banyan-trunks.py -- src/shared/props/tree-trunks.js
npm run props -- rebuild    # 在臨時資料夾重建並和提交的檔案比較
```

### `bus(options, detail)`

| 參數 | 意思 | 沒傳時 |
|---|---|---|
| `model` | `"e500mmc-12.8"`（12.8 米）或 `"e500mmc-12"`（12 米），都是三軸。舊名 `"3-axle"`、`"2-axle"` 分別當作這兩款 | 12.8 米約六成 |
| `livery` | 現行塗裝的顏色佈局：`kmb`（香檳金）、`kmb-red`（紅底米色帶）、`citybus`（黃、藍、紅）、`citybus-green`（白、綠、橙）。**不畫任何標誌或公司字樣**。舊名 `cream-red`、`yellow`、`white-blue`、`white-green`、`silver-red` 仍可用 | 由種子決定，九巴較多 |
| `routeNumber` | 路線號，顯示在車頭、車尾和車門旁的 LED 點陣 | 由種子從 16 條真實路線中選 |
| `destination` | `[中文, English]` | 隨路線 |
| `plate` | 車牌字樣；車頭白底、車尾黃底 | 由種子決定，兩字母加四數字 |
| `dirt` | 車底、輪拱和車尾的路面污跡、窗下水痕，0–1 | 0.12–0.62 |
| `lightsOn` | 車廂燈、車頭燈、尾燈；LED 路線牌永遠亮 | `false` |
| `passengers` | 乘客多少，0–1 | 0.1–0.7 |
| `ad` | 車身廣告位：0 沒有，1–5 五款自製佔位海報（只有通用字眼，沒有品牌） | 約一半有 |
| `seed` | 種子：決定以上沒傳的項目，以及漆面深淺、座位上的乘客、污跡花紋 | 0 |

`HK_PROPS.triangles(object)` 數三角面。`HK_PROPS.species`、`banyanForms`、`busModels`、`liveries` 列出可用的名字。

## 面數

| 道具 | 遠景（`map`） | 近景 |
|---|---|---|
| 細葉榕 | 434 | 約 2.3–3.9 萬，隨樹冠大小（樹幹 6,800、葉卡最多 15,000、枝條和氣根） |
| 雙層巴士 | 716 | 2.7–3.7 萬，隨乘客和廣告 |

`npm test`（`tools/props.test.mjs`）檢查決定性、不同種子確實不同、明確參數被保留、按需載入（共用包裏沒有道具，載入樹不會載入巴士）、Blender 樹幹能解碼、頂部沒有高出分叉的根條、主枝接口以外的部分都在接口半徑內，管狀體的面朝外（用單面材質時看得到近側的壁），以及這些上限（樹 800 / 42,000，巴士 800 / 40,000）。近景的細節主要在葉片貼圖、樹皮和樹幹的形狀，不在面數。它也檢查 `bus-*.js`：每個檔案不超過 400 KB，每個工廠能載入，座標有限，法線是單位長度，UV 在 0–1 內；以及只載入巴士的遠景層時，遠景巴士照樣能建，近景會報錯說要載入近景層。

## 巴士

**車型**：Alexander Dennis Enviro500 MMC，九巴和城巴近十年最多的雙層巴士，有 12.8 米和 12 米兩種，香港的都是三軸。主要尺寸：闊 2.55 米，高約 4.4 米（模型車身 4.12 米，另加車底離地），前軸在車頭後約 2.65 米，兩條後軸相距 1.4 米。

**來源**：形狀、比例、窗位和塗裝佈局根據 Wikimedia Commons 的照片（只在本地參考，不提交）：

- [3ATENU100 KMB 981P 22-01-2020](https://commons.wikimedia.org/wiki/File:3ATENU100_KMB_981P_22-01-2020.jpg)，LN9267，12.8 米九巴，側面和窗位
- [(ATENU387) TC9729 on 102](https://commons.wikimedia.org/wiki/File:(ATENU387)_TC9729_on_102_(16238352232).jpg)，Flickr 用戶，12 米九巴，車頭 3/4
- [Kowloon Motor Bus ATENU104 SF5504 86K 2024-05-30](https://commons.wikimedia.org/wiki/File:(HKG-Hong_Kong)_Kowloon_Motor_Bus_ATENU104_SF5504_86K_2024-05-30.jpg)，Flickr 用戶，車頭近景、頭燈和下擋風玻璃
- [Citybus Route 19P](https://commons.wikimedia.org/wiki/File:Citybus_Route_19P.JPG)，Dltl2010，城巴黃色塗裝的車頭
- [CTB 8511 15-03-2024](https://commons.wikimedia.org/wiki/File:CTB_8511_15-03-2024(1).jpg)，LN9267，城巴側面
- [ATENU1466 KMB 108(Rear) 22-05-2026](https://commons.wikimedia.org/wiki/File:ATENU1466_KMB_108(Rear)_22-05-2026.jpg) 和 [KMB ATENU Rear (51291771816)](https://commons.wikimedia.org/wiki/File:KMB_ATENU_Rear_(51291771816).jpg)，車尾：上層大後窗、角位標誌燈、通告板、引擎散熱百葉、豎向尾燈組
- [3atenu1 ADL enviro500 12.8m prototype](https://commons.wikimedia.org/wiki/File:3atenu1_ADL_enviro500_12.8m_prototype_(14809259448).jpg)，Flickr 用戶，12.8 米原型車
- 分類：Commons「Alexander Dennis Enviro500 MMC 12.8m buses of Kowloon Motor Bus」「…12m buses of KMB」「Alexander Dennis Enviro500 MMC of Citybus」

**做法**：

- `studio/tools/hk-bus.py` 是 Blender 配方，用 `studio/tools/hk_bus_shape.py` 的車身截面建車殼：平面上車頭圓角半徑 0.42 米、車尾 0.40 米，車頭下沿向內收 0.20 米、車尾 0.14 米、側裙 6 厘米，車頂側邊、前後穹頂都是圓弧，車頭兩層擋風玻璃各有傾角。另外建上下擋風玻璃、頭燈組、車頭飾條、倒後鏡、水撥、保險槓、豎向尾燈組、輪拱飾邊、輪胎、輪轂、座椅、扶手和乘客。
- 輸出：近景用的 `src/shared/props/bus-shell.js`、`bus-parts.js`、`bus-gear.js`（`export_mesh.py` 的 `write_meshes`，帶 UV 和 Blender 的法線）；遠景車殼寫進 `bus.js` 自己的 `<blender map shell>` 標記之間，所以遠景只要 `bus.js`。`bus.js` 跟遠景層載入，`bus-*.js` 只跟近景層載入。
- 車殼有一張展開的 UV：近側、遠側、車頂三條。`bus.js` 在 2048×1280 的畫布上畫塗裝、接縫、通風口、窗框黑邊、燈座和車門，窗和車門的位置挖空（alpha 0），透過去看到車廂。
- 12 米版在車身中段把同一個車殼拉短，所以兩款的輪廓一致。
- 材質：車漆有清漆層、每部車不同的深淺，以及一張同樣展開的凹凸圖（面板接縫、側裙分線、擦撞條、窗膠邊、車尾百葉、輪拱唇邊），不加面。玻璃是深茶色，斜看時按菲涅耳變得不透明、反射天空；白天車廂壓暗，從外面只隱約看到乘客；窗柱塗黑，整條窗帶連成深色帶。輪胎是啞光橡膠加胎壁字樣；污跡在著色器裏按高度、輪拱位置和種子疊加。
- 輪胎、輪轂、座椅、扶手、乘客、企柱用 `InstancedMesh` 共用幾何。
- `map` 只有 716 面的車殼，塗裝和窗用同一張圖的縮小版畫上去，輪廓和顏色與近景一致。

**重建**：

```sh
BLENDER_BIN=/path/to/blender npm run props -- rebuild   # 在臨時資料夾重跑配方，bus-*.js 和 bus.js 都必須逐字節相同
/path/to/blender -b --factory-startup --python-exit-code 1 -P studio/tools/hk-bus.py -- src/shared/props   # 改了配方後重新輸出
```

**還沒做到的**：沒有真正的兩軸車身（香港的 Enviro500 MMC 都是三軸）；沒有 2020 年後的新款車頭；車身沒有公司標誌和 ENVIRO500 字樣，廣告是自製佔位；車廂只有座位、扶手、樓梯和企柱。

三個 `bus-*.js` 只隨近景層下載，`bus.js`（含遠景車殼）隨遠景層下載；都不在共用包裏。

## 改生成器之前

改一個生成器，所有用到它的地標都會跟著變，所以要先看效果，再合併：

```sh
npm run props -- gallery    # 變化網格（近景和遠景）、榕樹 3 米樹幹、8 米、全株、冠下、街道、兩層對照及街景，存到 shots/props/
npm run props -- count      # 各道具在兩種細節下的面數範圍
```

截圖不提交，貼在 PR 裏。新增品種或車型時，在同一個檔案加一個生成器，並在 `tools/props.mjs` 的變化網格裏加一行。gallery 也會出五張巴士近景（車頭、城巴、車尾、車輪、夜間），用來和照片對比。
