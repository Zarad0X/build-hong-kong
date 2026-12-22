# 共用街道道具

`src/shared/props.js` 提供 `window.HK_PROPS`：樹、巴士這類很多地標都需要的東西，用**帶種子的參數化生成器**做。

原則是**質量統一，個體不同**。

- 同一組參數加同一個 `seed`，永遠得到同一個模型。
- 換一個 `seed`，得到同類的另一個個體：形態、比例、顏色和舊化都不同，質量一樣。
- 地標只傳它有證據的事實，例如品種、高度、樹冠寬度、車型、塗裝、路線，再加一個種子，其餘交給生成器。
- 沒傳的參數由種子決定。明確傳入的值不會改變其他隨機選擇。
- 細節來自材質、繪製的貼圖、顏色變化和舊化，不來自細小幾何。見 [AGENTS.md](../AGENTS.md) 的「標準」。

## 用法

`detail` 就是地標生成器收到的那個參數：`"map"` 是輕量遠景，其他值是近景。坐標以米計，原點在底部中心，y 向上。

```js
const P=window.HK_PROPS;
// 廟前兩棵老榕樹：高度、冠幅有實測或照片依據，其餘由種子決定。
const a=P.tree({species:"banyan",height:13,spread:19,aerialRoots:.8,seed:1},detail);
a.position.set(-3.5,.3,-1.5);group.add(a);
// 停在站頭的巴士：車頭朝 +X，車門在左側（-Z，靠行人路）。
const bus=P.bus({model:"3-axle",livery:"cream-red",routeNumber:"1",destination:["中環","Central"],seed:7},detail);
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
| `seed` | 種子 | 0 |

### `bus(options, detail)`

| 參數 | 意思 | 沒傳時 |
|---|---|---|
| `model` | `"2-axle"`（11.3 米）或 `"3-axle"`（12.8 米） | 由種子決定 |
| `livery` | 通用配色：`cream-red`、`yellow`、`white-blue`、`white-green`、`silver-red`。不用任何營辦商的標誌或名稱 | 由種子決定 |
| `routeNumber` | 路線號，顯示在車頭、車尾和車門上方的 LED | 由種子決定 |
| `destination` | `[中文, English]` | 由種子決定 |
| `dirt` | 車底和輪拱附近的路面污跡、窗下水痕，0–1 | 0.15–0.6 |
| `lightsOn` | 車廂燈和車頭燈；LED 路線牌永遠亮 | `false` |
| `seed` | 種子：決定窗後的乘客、反光、漆面深淺、車牌 | 0 |

`HK_PROPS.triangles(object)` 數三角面。`HK_PROPS.species`、`banyanForms`、`busModels`、`liveries` 列出可用的名字。

## 面數

| 道具 | 遠景（`map`） | 近景 |
|---|---|---|
| 細葉榕 | 約 600 | 2,400–5,100，隨樹冠大小 |
| 雙層巴士 | 50 | 1,000–1,300 |

`npm test`（`tools/props.test.mjs`）檢查決定性、不同種子確實不同、明確參數被保留，以及這些上限（樹 800 / 6,000，巴士 200 / 3,000）。

## 改生成器之前

改一個生成器，所有用到它的地標都會跟著變，所以要先看效果，再合併：

```sh
npm run props -- gallery    # 每種道具 12 個種子的變化網格（近景和遠景）及幾個街景，存到 shots/props/
npm run props -- count      # 各道具在兩種細節下的面數範圍
```

截圖不提交，貼在 PR 裏。新增品種或車型時，在同一個檔案加一個生成器，並在 `tools/props.mjs` 的變化網格裏加一行。
