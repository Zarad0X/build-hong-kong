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
| `core.js` | 種子、噪聲、幾何、貼圖和葉片卡工具（`HK_PROPS.lib`） | 有用道具的地標的遠景層，只下載一次 |
| `tree.js` | `HK_PROPS.tree`，遠景和近景的生成器 | 遠景層 |
| `tree-trunks.js` | 四款 Blender 榕樹樹幹，由 `studio/tools/banyan-trunks.py` 生成 | 近景層 |
| `topiary.js` | `HK_PROPS.topiary`：修剪街樹和盆栽圓球灌木，遠景和近景都在這裏，沒有近景專用檔 | 遠景層 |
| `garden.js`、`garden-plants.js` | `HK_PROPS.garden`：松、喬木、灌木、花、蕨和修剪綠球；只有近景 | 遠景層只有一行提示，植物在近景層 |
| `grove.js`、`grove-leaves.js` | `HK_PROPS.grove`：棕櫚、街樹、疏冠老樹、灌木叢和地被；遠景和近景都有 | 遠景層是 `grove.js`，葉片圖集在近景層 |
| `street.js`、`street-surfaces.js` | `HK_PROPS.street`：不鏽鋼、壓型鋼板、花崗石鋪地、石塊路面、花崗石；只有近景 | 同上 |
| `roadside.js`、`roadside-furniture.js` | `HK_PROPS.roadside`：護欄、交通燈、燈柱、投光燈、消防栓、垃圾桶、標線、渠蓋、觸覺磚、舊柏油、混凝土車路、磚鋪行人路；只有近景 | 同上 |
| `escalator.js`、`escalator-parts.js` | `HK_PROPS.escalator({hk,rise,angle,step,flights,gap,directions,balustrade,light,…})`：扶手電梯，原點在下層梳齒正中，+X 向上；長度由升高和角度得出，不合理的數值會報錯。要同時列出 `street`；尺寸出處和估計部分寫在檔案開頭 | 遠景層只有 `HK_PROPS.escalator.plan({rise,…})`：長度、上層樓板由哪裏開始、淨空和樓板開口；模型在近景層 |
| `shopfront.js`、`shopfront-rooms.js` | `HK_PROPS.shopfront({hk,seed}, detail)`：店面連玻璃後面的房間、貨物和燈；見下文 | 遠景層是每間店幾塊面；房間在近景層 |
| `railing.js`、`railing-parts.js` | `HK_PROPS.railing({hk,seed}, detail)`：欄杆、欄板和扶手，平路、轉角、弧、斜路和樓梯；見下文 | 遠景層是扶手和柱；細節在近景層 |
| `lettering.js`、`lettering-cut.js` | `HK_PROPS.lettering({hk,seed}, detail)`：牆上、簷口和招牌板上的字，有厚度、離牆和燈；見下文 | 遠景層是一張貼圖；立體字在近景層 |
| `cladding.js` | `HK_PROPS.cladding`：反光玻璃幕牆、啞面和拉絲金屬板、肋紋金屬、紙皮石和牆磚；遠景、近景都用 | 遠景層，只有一個檔案 |
| `weather.js`、`weather-surfaces.js` | `HK_PROPS.weather`：牆和屋頂的水痕、污漬、修補、色差，以及有蓋地方的昏暗；只有近景 | 同上 |
| `rooms.js`、`rooms-glass.js` | `HK_PROPS.rooms`：窗後的房間、窗簾、百葉、燈和貨架；只有近景 | 同上 |
| `bus.js` | `HK_PROPS.bus`，以及遠景車殼（Blender 寫進 `<blender map shell>` 標記之間） | 遠景層 |
| `taxi.js`、`taxi-parts.js` | `HK_PROPS.taxi`：市區紅、新界綠、大嶼山藍的士 | 遠景層是 `taxi.js`（車殼和漆面）；燈、玻璃、車輪、座椅在近景層 |
| `minibus.js`、`minibus-parts.js` | `HK_PROPS.minibus`：紅頂、綠頂公共小型巴士 | 遠景層是 `minibus.js`（車殼和漆面）；燈、玻璃、車輪、座椅在近景層 |
| `tram.js`、`tram-parts.js` | `HK_PROPS.tram`：港島雙層電車 | 遠景層是 `tram.js`（車殼、漆面、號碼箱、集電桿）；燈、玻璃、轉向架、兩層車廂在近景層 |
| `ferry.js`、`ferry-gear.js` | `HK_PROPS.ferry`：四款港內線和離島渡輪，另有港澳線高速船 | 遠景層是 `ferry.js`（船殼、船艙和漆面）；欄杆、輪胎、桅杆、雷達、救生圈在近景層 |
| `starferry.js` | `HK_PROPS.starferry`：天星小輪雙層兩頭船 | 遠景層，只有一個檔案 |
| `bus-shell.js`、`bus-parts.js`、`bus-gear.js` | Blender 巴士網格：近景車殼、玻璃、燈、輪、座椅、乘客，由 `studio/tools/hk-bus.py` 生成 | 近景層 |

新地標的扶手電梯、店面、欄杆和招牌字一律用這裏的部件，不要自己畫；只有那間店才有的東西（櫃枱、花籃、海報）另外做，放進店裏。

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
// 商廈廣場：修剪成圓頂的細葉榕，樹腳有矮灌木；門口一排盆栽圓球。
const clipped=P.topiary({form:"tree",height:6.2,bed:"square",seed:3},detail);
clipped.position.set(6,0,2);group.add(clipped);
for(let i=0;i<5;i++){const pot=P.topiary({form:"pot",seed:i},detail);pot.position.set(i*1.3,0,-3);group.add(pot);}
```

### `tree(options, detail)`

這是有氣根、大板根的**老榕樹**。廣場和行人路上修剪成圓頂的小榕樹用 [`topiary`](#topiaryoptions-detail)。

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

### `topiary(options, detail)`

修剪過的植物。獨立成一個種類，不放進 `tree`：近景層的檔案按種類整批下載，只用修剪樹的地標不必下載 344 KB 的老榕樹幹。

| 參數 | 意思 | 沒傳時 |
|---|---|---|
| `form` | `"tree"` 修剪街樹（細葉榕），`"pot"` 黑釉盆裏的圓球灌木 | `"tree"` |
| `height` | 總高，米 | 樹 5.4–7 米；盆栽約 1.4–1.7 米 |
| `spread` | 樹冠或圓球的直徑，米 | 樹是樹高的 0.72–0.92 倍；圓球 0.84–1.08 米 |
| `fresh` | 嫩黃綠新葉多少，0–1 | 樹 0.3–0.8；盆栽 0–1，所以一排裏有深有淺 |
| `seed` | 種子：還決定冠形（一個圓頂，或再連一至三個肩）、枝條、樹皮和葉色 | 0 |
| `crownBase` | （樹）冠底離地，米；樹高至少要比它多 0.8 米 | 樹高的 0.35–0.41 倍 |
| `stems` | （樹）從地面起的樹幹數 | 1–3，多數是 1 |
| `lean`、`leanTo` | （樹）每米高的水平偏移，和偏向的角度（弧度，0 是 +X，朝 +Z 轉） | 0.05–0.25，任何方向 |
| `bed`、`bedSize` | （樹）樹腳的矮灌木：`"none"`、`"square"`、`"round"`，和邊長或直徑（米） | `"none"`，1.8 米 |

**依據**：中環中心廣場 2022 年 8 月 6 日的兩張照片（FAIWOODAS Shaumi，CC BY-SA 4.0，只在本地參考，不提交）：[Px3 10](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E7%9A%87%E5%90%8E%E5%A4%A7%E9%81%93%E4%B8%AD_99_Queen%27s_Road_Central_%E4%B8%AD%E7%92%B0%E4%B8%AD%E5%BF%83_The_Center_August_2022_Px3_10.jpg)（主要）和 [Px3 06](https://commons.wikimedia.org/wiki/File:HK_%E4%B8%AD%E7%92%B0_Central_%E7%9A%87%E5%90%8E%E5%A4%A7%E9%81%93%E4%B8%AD_99_Queen%27s_Road_Central_%E4%B8%AD%E7%92%B0%E4%B8%AD%E5%BF%83_The_Center_August_2022_Px3_06.jpg)。**預設尺寸是估計**，用照片裏的行人（當作 1.7 米）推算，沒有實測；地標有自己的依據就明確傳入。

- **樹冠**是一個連續的修剪面：幾個橢球柔和相連，底部削平。葉片卡貼着這個面均勻分佈，約六成平貼、四成是向外伸的小枝，所以輪廓緊密而邊緣細碎。冠底的卡較疏，看得到枝條伸進去；裏面有一個深色內殼，擋住透天的空洞。
- **葉**長約 5–6 厘米，一簇簇互生在枝端；頂部和向光處有嫩黃綠新葉，下部深綠。背光的葉減少反光，否則沒有陰影的補光會在冠底照出藍色。
- **樹幹**細而略斜，灰褐色，有細縱皺、皮孔和修枝後的圓疤；約兩米處分成幾條斜枝。沒有氣根和大根盤，只有小根頸。
- **盆**是收口、寬肩、窄腳的黑釉圓盆，盆口露出幾根細莖。
- **遠景**用同一個修剪面，顏色按近景在 50 米和 120 米處的平均值校準。

### `garden({group, seed})`

花園和花槽的植物，只在近景（`close/*.js`）用。先種，再用 `plant(名稱)` 收成兩個網格（葉、木），整個花園只多兩次繪製。最初為恒基兆業大廈的琳寶徑花園而做，依據是 2025 年 3 月、8 月和 9 月的照片。

```js
const k=window.HK_PROPS.garden({group:garden,seed:"lui-seng-chun"});
k.broadleaf(3,0,-2,5.5,{kind:"airy",spread:3,seed:1});
for(let i=0;i<9;i++)k.clump(i*.4,.45,2,"white",.6,{seed:i});
k.plant("front");
```

| 方法 | 種甚麼 | 近景面數 |
|---|---|---|
| `norfolk(x,y,z,高,{age,spread,bare,lean,seed})` | 南洋杉；`age` 0 是疏落分層的幼樹，1 是濃密下垂的老樹 | 約 4,700 |
| `hoopPine(x,y,z,高,{spread,seed})` | 肯氏南洋杉：高直樹幹，枝端有針葉簇 | 約 5,400 |
| `broadleaf(x,y,z,高,{kind,spread,base,stems,seed})` | 闊葉樹。`kind`：`airy` 疏朗小葉、`big` 大葉、`feather` 羽葉分層、`olive` 濃密橄欖綠、`slim` 瘦身、`shrub` 灌木、`bare` 近乎落葉 | 約 900–1,900 |
| `bottleTree(x,y,z,高,{seed})` | 瓶形樹幹、葉很少 | 約 2,200 |
| `clump(x,y,z,名稱,大小,{count,tint,wide,seed})` | 一叢低矮植物：`grass`、`white`、`blue`、`foxglove`、`hydrangea`、`orange` | 6 |
| `fern(x,y,z,大小,{fronds,trunk,seed})` | 蕨；`trunk` 大於 0 是樹蕨 | 約 100 |
| `clip(點,法線,大小,明暗,r,fresh)` | 一片貼着修剪面的葉，用來蓋滿自訂形狀的綠球或綠籬 | 2 |

品種、位置和高度要有照片或航拍依據，其餘由種子決定。廣場上修剪成圓頂的細葉榕用 `topiary`，老榕樹用 `tree`。

### `grove({group, seed}, detail)`

整個地盤的樹、棕櫚、灌木和地被。先種，再用 `plant(名稱)` 收成最多三個網格。遠景傳 `"map"`，用同一套呼叫。

```js
const g=window.HK_PROPS.grove({group:landscape,seed:"heritage"},detail);
g.tree(-10.7,8.7,54.4,13.5,{kind:"veteran",spread:16,seed:1});
g.palm(5.3,11.4,10.8,3.4,{kind:"fan",reach:2,seed:2});
g.shrubs([[0,0,5],[8,0,5.4]],{height:1.1,kind:"purple",seed:3});   // 沿線一排，點是 [x,y,z]
g.cover([[0,7],[9,7],[9,9],[0,9]],{y:.1,height:.35,seed:4});       // 花槽輪廓，點是 [x,z]
g.plant("heritage");
```

| 方法 | 種甚麼 | 近景面數 | 遠景面數 |
|---|---|---|---|
| `tree(x,y,z,高,{kind,spread,lean,thin,leaf,tint,seed})` | `camphor` 濃密圓冠、`acacia` 疏葉圓冠、`flame` 鳳凰木傘冠、`terminalia` 小葉欖仁分層、`paperbark` 白千層窄冠；`leaf` .4–1 是葉的大小（1＝6–11 厘米），小葉或矮樹用小的 | 約 800–2,200 | 約 170–250 |
| 同上，疏冠 | `veteran` 主枝外露的老樹、`slender` 多幹高瘦樹；看得到枝條和天空 | 約 2,500–4,500 | 約 250 |
| 同上，照實長成 | `roadside` 路邊樹：彎幹、低處分叉、葉束下垂，種得比冠幅密就連成一片；`melaleuca` 老白千層：剝落的樹皮、窄葉。`fork` 0–.7 是分叉高度佔樹高多少（近 0 是多幹），`thin` 大是半禿 | 約 3,000–6,000 | 約 250 |
| `palm(x,y,z,高,{kind,reach,lean,tint,seed})` | `royal` 王棕、`foxtail` 狐尾椰子（彌敦道花槽）、`fan` 蒲葵一類扇葉、`date` 海棗一類密羽葉、`oil` 油棕（黑粗樹幹滿是舊葉柄、葉片下垂） | 約 600–1,200，油棕約 2,700 | 約 40 |
| `shrubs(線,{height,width,kind,tint,seed})` | 一排灌木；`kind`：`green`、`light`、`dark`、`purple`、`striped`（花葉條狀） | 每米約 100 | 每米約 15 |
| `cover(輪廓,{y,height,kind,density,tint,seed})` | 花槽裏的地被，`kind` 同上 | 每平方米約 27 | 只有一塊面 |
| `clip(點,法線,大小,顏色,r)` | 一片貼着修剪面的小葉，用來蓋滿圓球盆栽或綠籬；只有近景 | 2 | — |

**顏色跟照片。** 每個品種有一個中性的底色；照片裏偏灰、偏黃或偏深時填 `tint:[紅,綠,藍]`，是底色的倍數，近景遠景一起變。`[1.2,.95,.95]` 變灰、`[1.2,1.05,.7]` 偏黃、`[.75,.75,.8]` 變深。不填就是底色。

先看有日期的照片，再選樹型、高度和冠幅：同一地點的樹，疏密往往差很遠。葉片大小已經固定，樹冠大了會自動加葉，不要放大葉片。有氣根的老榕樹用 `tree`，修剪成圓頂的用 `topiary`，細看的花園用 `garden`。

**葉片大小檢查**：`npm run detail` 會量 `garden` 和 `grove` 每片葉卡的實際闊度。超出自然尺寸的面積過 5% 提醒，過 30% 不能通過。自己畫的葉不在量度範圍，要對照照片看。

### `street({hk, detail, ground})`

街道常見的材質，只在近景用，全部按米在 shader 計算：貼近看仍然清晰，不加三角面。`hk` 是地標自己的 `makeHKFinishes(...)`，`detail` 是生成器收到的參數。

| 方法 | 是甚麼 |
|---|---|
| `steel(材質,{tint,blur,wave,grain,key,body})` | 不鏽鋼：映出一條街（天空、樓宇、樹、地面），所以弧面有亮有暗。`blur` 小於 0.04 是鏡面，0.1 是拉絲，0.2 是啞面 |
| `sheets(名稱,板長,[縫的位置],選項)` | 壓型鋼板：同上，另加 12 毫米深色板縫。幾何的 UV 要用米：u 沿長度，v 由中線起計 |
| `paving(顏色,[石長,石帶寬],patch)` | 火燒面花崗石鋪地，三種灰分區；`patch` 為 0 是單一灰的石板 |
| `setts(名稱,顏色,[長,寬],{jitter,vary,gap,circle,layer})` | 石塊路面和鵝卵石；`circle:[x,z]` 令石塊圍着一點排成圓環。UV 要用米 |
| `granite()` | 有晶粒的灰花崗石，用於花槽、柱座和石級 |

鋼材向下反射時預設見到一片普通鋪地。`ground` 可以加一段 GLSL，按 `g`（本地 x、z，米）改 `c`（顏色），放入這一處真正有的花床、大堂燈光或車道；兩個地標的 `ground` 不同，著色器會自動分開。

同一材質在不同地標要按照片調 `tint`、`blur` 和石塊尺寸，不要原封不動地搬。中環中心和恒基兆業大廈在這套材質之前完成，仍用自己的版本。

### `roadside({hk, group, seed})`

馬路邊的東西，只在近景用。先逐件放好，最後呼叫一次 `finish(名稱)`：同一種零件不論放多少件都只多一次繪製。最初為朗豪坊的上海街和砵蘭街而做，依據是 2022 年 12 月、2025 年 10 月和 11 月的照片。

```js
const r=window.HK_PROPS.roadside({hk,group:ground,seed:"langham-place"});
r.rail([[-.75,-34],[-.75,-8]],{y:.14});
r.signal(16.3,-44.6,Math.PI,{y:.14,show:"green"});
r.line([[8,-90],[8,86]],{dash:2,gap:4});
road.material=r.asphalt({along:"z"});
r.finish("street");
```

`heading` 是弧度，0 朝 +z。`y` 是所在地面的高度，行人路一般比馬路高 0.14 米。

| 方法 | 是甚麼 |
|---|---|
| `rail([[x,z],…],{y,height,panel,bars,color})` | 圓角鋼管護欄，每格約 2 米。`bars:true` 換成連續的直條欄杆。照片裏有缺口的地方分兩次放；`color` 是照片量到的顏色，不填是舊鍍鋅，`lamp` 同 |
| `signal(x,z,heading,{show,pedestrian,pushButton,vehicle,height})` | 交通燈；`show` 是亮着的燈（`red`、`amber`、`green`），行人燈相應轉換；`pedestrian:{turn,scale,up}` 把行人燈轉到燈柱另一面、放大或改高度，`vehicle:false` 只留行人燈，`height` 是柱高（預設 3.5 米） |
| `lamp(x,z,heading,{height,reach,color})` | 街燈柱，燈臂伸向 `heading` |
| `floodlight(x,y,z,heading)` | 牆上的小投光燈，`heading` 是離牆的方向 |
| `hydrant(x,z,{color})`、`bin(x,z,heading,{color})` | 消防栓（`red` 淡水、`yellow` 鹹水，或照片量到的顏色）和垃圾桶 |
| `line([[x,z],…],{color,width,dash,gap,wear})` | 磨損的路面標線，`white` 或 `yellow`；`wear` 由 0（新髹）到 1（預設，舊街） |
| `cover(x,z,{size,turn})`、`grate(x,z,{turn})`、`tactile(x,z,{count,turn})` | 渠蓋、集水溝格柵、一排黃色觸覺磚 |
| `fade([[x,z],…],{surface,width,out,ends,side,y,closed})` | 會淡出的地面：貼着 `線` 的一邊是實的，向外 `out` 米內溶進底圖，兩端也淡出；`side` 1 在行進方向右邊，-1 在左邊；`closed:true` 繞輪廓一圈。`surface` 是 `asphalt`、`concrete`、`bricks` 或自己的材質；柏油的車轍會跟着路轉彎 |
| `asphalt({along,tone,lane,wear})` | 舊柏油：車轍、補過的坑、裂縫；`along` 是行車方向；`wear` 由 1（預設，舊橫街）到近 0（新鋪的主幹道），多數大路 0.3 左右 |
| `concrete({from,to,slab,patch,brush,along,path})` | 混凝土車路，逐板澆成：板與板深淺不一，順橫向掃紋，有縫、裂痕和補過的方角；`slab` 是板的長和闊（米），`patch` 是補過的板的比例。`path:true` 時按 UV 的米數鋪，縫會跟着電車軌轉彎 |
| `bricks({from,to,size,turn,mix,joint,accent,patch})` | 磚鋪行人路：色差、香口膠、用偏紅的新磚補過的一塊塊（`patch` 是比例，灰磚或石板用 0）；`from`、`to` 是線性顏色的範圍，或用 `mix:[[r,g,b,比例],…]` 混幾種磚；`joint:{color,width}` 令磚縫在平視時仍然清楚；`accent:{color,near:[[x,z,X,Z,半徑],…],out}` 在某處外圍鋪另一種磚，`out` 米內逐塊減少 |

地盤邊緣不要硬切：模型的路面、廣場或牆腳停在半空時，用 `fade` 沿邊補一圈，寬 6–9 米已經夠。只補照片看得見或地圖有記錄的路面，不要為了好看加出一條路。

位置、數量和消防栓的顏色要有照片或地圖記錄；歪斜、深淺和污漬由種子決定，所以兩條街不會一樣。路牌、店名和停車牌上的字不在這裏，由地標自己按照片寫。

### `shopfront({hk, seed}, detail)`

照片上看到甚麼就填甚麼。一次收集多間店，`finish` 時合成：遠景 1 次繪製，近景 4 次，有自己畫的牌面時 5 次。要同時列出 `street`。

```js
const shop = HK_PROPS.shopfront({ hk, seed: "x" }, detail);
shop({ at: [0, 0, 0], turn: 0, width: 6, head: 2.8, bays: ["glass", ["door", 1.6], "glass"], sells: "clothes",
  figures: 3, window: "figures", fascia: { height: .8, out: .3, colour: "#20201f", under: "spots" } });
shop.finish(group);
```

- `at` 是行人路面、牆面上、開口正中；正面向 +Z，再轉 `turn`。**牆要自己留出 `width` × `head` 的洞**，店面填滿它。`shop()` 傳回的 `place(fascia.middle)` 是招牌正中，給招牌字用。
- 必填：`width`、`head`（行人路到楣底）、`bays`（由街上看，左至右：`glass`、`door`、`open`、`wall`、`shutter`，可寫 `[種類, 米]`）、`sells`（`clothes`、`bags`、`shoes`、`cosmetics`、`medicine`、`drinks`、`books`、`phones`、`jewels`、`food`；`nothing` 是空房間）。
- 門面：`floor`（室內高出多少，會自動做梯級；`steps:"none"` 由地標自己做）、`setback`、`sill`、`transom`、`grid`（每格玻璃再分幾塊）、`frame`、`frameWidth`（0 是無框）、`lit`（豎框有燈帶）、`base`（腳座和梯級的顏色）、`reveal`、`fascia`。
- 店內：`tones`（貨物的顏色）、`fittings`（貨架和衣架的顏色）、`stock`（多滿）、`window`（玻璃後面：`figures`、`cases`、`blocks`、`table`、`nothing`）、`header`、`cards`（貨架頂帶和價牌的顏色）、`lamps`、`light`、`flooring`、`wall`、`back`、`depth`、`ceiling`；`stands:false` 留空中間的地面給自己做的東西。飾櫃用 `depth:.62`。
- `own`：只有這間店才有的東西，每件寫種類、位置和大小，例如 `own: [{ what: "panel", on: "glass", at: [.4, 1.6], size: [.3, .4], colour: "#ef8b2c" }]`。`what` 是 `panel`（告示、燈箱、燈帶、橫幅；`lit` 發光，`paint(ctx, w, h)` 自己畫）、`box`（櫃枱、台）、`shelves`、`rail`；`on` 是 `glass`、`back`、`left`、`right`、`floor`。`at` 是［離正中向右，離地］，側牆是［玻璃後多深，離地］，`floor` 是［離正中向右，玻璃後多深］，高度用 `foot`。
- 預設的貨物、頂帶和價牌都是淡色；搶眼的顏色要在 `tones`、`header`、`cards`、`own` 給。
- 適合有玻璃、貨架整齊的店。貨堆到天花、掛滿小包、一缸缸藥材的開放式藥房，零件只排得出架和盒，這些貨仍由地標自己做。
- 看不出的才用預設：進深、天花高度、框寬、貨有多滿。數值不可能（例如梯級放不進 `setback`）會報錯。

### `railing({hk, seed}, detail)`

用法和店面一樣：逐段收集，`finish` 時合成，遠景 1 次繪製，近景最多 4 次。要同時列出 `street`。

```js
const rail = HK_PROPS.railing({ hk }, detail);
rail({ path: [[0, 0, 0], [1.2, 0, 0], [3.9, 1.5, 0], [6, 1.5, 0]], risers: [0, 9, 0], height: 1.1, infill: "bars", posts: 1.5, fixings: "plates" });
rail.finish(group);
```

- `path` 是地面上的線。`risers` 是每一段有多少級（平路填 0）：樓梯那段由第一級前一個踏面起，到最高一級的邊；柱自動站在踏面正中。不填就是斜路。
- 必填：`height`（地面到扶手頂；樓梯量到級邊連線）、`infill`（`bars`、`glass`、`mesh`、`solid`、`none`）、`posts`（柱距；`0` 是沒有柱的玻璃或實板）、`fixings`（照片上看到的固定件：`"none"`、`"plates"` 柱腳板、`"clamps"` 夾着玻璃的夾，可寫成一列；沒有柱時是 `"channel"` 地槽或 `"none"`）。有柱的玻璃、網和實板還要 `gap`（板底離地，貼地填 0）；板的上邊一定伸進扶手。
- 樣子：`post`、`postShape`、`top`、`topShape`（`round`、`square`、`flat`、`none`）、`rails`（中間橫杆的高度）、`rail`、`bars`（直條間距）、`bar`、`cells`（網眼）、`pane`、`panel`（實板顏色）、`handrail`（另一條較低扶手的高度）、`handrailSide`、`colour`、`topColour`、`finish` 和 `topFinish`（`paint`、`steel`，或地標自己的材質，每種材質多 1 次繪製）。橫杆和直條顏色不同，就在同一條線上叫兩次。
- `ends`：`post`、`down`（圓管彎下來落地）、`wall`（接牆，不落柱），兩端不同寫成一對；`closed` 是首尾相接。

適合直線組成的欄杆。石瓶欄杆和花款鐵欄（圓環、尖矛）每處不同，仍由地標自己做；路邊的行人護欄用 `roadside`。

### `lettering({hk, seed}, detail)`

照字體的輪廓切出來的立體字，近看邊緣不起格。同一組的字不論多少行，近景最多 4 次繪製，遠景 1 次。`props` 要同時列出 `"street"`。

```js
const letters = HK_PROPS.lettering({ hk }, detail);
letters({ text: "STAR HOUSE", font: "Arial,sans-serif", weight: 700, at: [0, 4.6, .02], height: .36, width: 2.4, depth: .06, off: .03, colour: "#efece2", side: "#4d4741" });
letters.finish(group);
```

- 必填 `text`、`font`、`height`、`colour`。`at` 是字的正中、貼着的那個面上；`height`、`width` 是筆畫本身的高和闊，照片上量到多少就寫多少。`width` 和字體本身的闊度相差太遠會報錯，即是字體或字距不對。
- `depth` 是字的厚度（0 是漆上去的平面字），`off` 是離牆多少，自動加釘。`light`：`"face"` 字面發光、`"halo"` 光打在牆上、`"both"`。`finish` 是字面，`sideFinish` 是字邊：`"paint"`、`"steel"`（反映街道的金屬）或地標自己的材質，貼圖橫跨整行字。`shade`（0–1）是牆上的影有多深；發光的字不會自己有影，字邊跟着亮，除非給了 `side`。`round` 把筆畫磨圓加粗。另有 `spacing`、`italic`、`vertical`（直排）、`turn`。
- `board: { width, height, depth, colour, lit, both }` 是字後面的招牌板或燈箱；`both` 兩面都有字，兩面都讀得通。
- 適合字體認得出的字。商標圖形、手寫字和特製字形不是字體，照照片另外做。

### `cladding({hk, across, roofs, seed})`

玻璃幕牆、金屬板和牆磚，遠景近景同一套，不加三角面，不用貼圖。玻璃和金屬幾乎沒有自己的顏色，看到的是**對面的東西**：所以要在同一張有日期的照片上讀兩個顏色，`sky` 是映着天空的那一塊，`town` 是映着對面樓的那一塊；反射線射到哪裏，就見到哪一個。顏色沒有預設，不給會報錯。`across` 是到對面樓的距離，`roofs` 是對面樓大約多高（米，看地圖）：對面是海就填 `roofs:0`，窄街高樓就全是 `town`。

```js
const clad=window.HK_PROPS.cladding({hk,across:24,roofs:60,seed:"cosco-tower"});   // "props":["cladding"]
clad.glass(curtain,{sky:"#b9ccd6",town:"#4a5a62",pane:[1.5,3.6],at:[.75,4.2]});
clad.metal(panels,{sky:"#c9ccce",town:"#7d7b78",panel:[1.2,3.6],joint:15,line:"#2a2b2c"});
clad.metal(ribbed,{sky:"#c9ccce",town:"#7d7b78",ribs:{pitch:57,width:34,depth:34}});
clad.tile(wall,{color:"#a99a91",grout:"#6f665e",size:[45,220],joint:6});        // 直身牆磚，毫米
clad.tile(lobby,{color:"#d9dedf",second:"#b5b4aa",grout:"#a3a5a2",size:[20,20],joint:2.5}); // 雙色紙皮石
```

| 選項 | 意思 |
|---|---|
| `sky`、`town`、`up` | 照片讀到的顏色；`up` 是抬頭看天頂時的顏色，不填由 `sky` 變深 |
| `pane`、`panel`、`at` | 一塊的闊和高（米）；`at` 是其中一條縫的位置。向 ±z 的牆沿 x 量，向 ±x 的沿 z 量 |
| `tilt`、`bow` | 每塊玻璃歪多少、鼓多少（度）：令倒影在縫上錯開、邊緣起鋸齒。舊幕牆大些 |
| `joint`、`line` | 縫闊（毫米）和縫的顏色 |
| `mirror` | （玻璃）正面看時有多少是反射，0–1；鏡面玻璃 0.9，看得見室內的 0.3–0.5 |
| `finish`、`matte`、`vary` | （金屬）`satin`、`brushed` 橫向拉絲、`brushed-up` 直向、`polished`；`matte` 受日照和陰影影響多少；`vary` 每塊深淺 |
| `ribs` | （金屬）`{pitch,width,depth,run,behind}` 毫米：肋的間距、肋闊、槽深；`run:"across"` 是橫肋；`behind` 是槽底多亮，0–1 |
| `size`、`grout`、`bond`、`gloss` | （磚）一塊的闊高（毫米）、灰縫顏色、錯縫 0–1、釉面反光 |
| `relief`、`bond:"english"` | （磚）縫凹入多深（毫米），預設 0 即平面。磚的上邊受光、縫的上半在影裏，磚邊微微不直，間中崩角；縫細過一個像素就化成平均值，地圖上只留明暗。舊紅磚 3–5，石塊 3；`grout` 填縫本身的顏色，不用再加深。`bond:"english"` 是一皮順磚、一皮丁磚，要同時有 `relief`。加 `uv:true` 時縫的方向跟 UV 走，磚拱一圈圈的豎磚就這樣砌（`size:[76,115]`，U 是弧長，V 向外，單位米；例子見西港城的 `turnWesternMarketArch`） |
| `vary`、`second`、`share` | （磚）每塊深淺；紙皮石常由兩隻顏色混貼，`second` 是第二隻，`share` 是它佔多少（預設 0.4） |
| `tilt`、`sky`、`town`、`up` | （磚）拋光石：給了 `tilt`（每塊歪多少度，0.1–0.3）就映出清楚的街景，倒影在石縫上錯開；`sky`、`town` 照玻璃的方法從照片讀，必填；`gloss` 用 0.4–0.7 |
| `patches`、`patch` | （磚）補過磚的地方佔多少和補磚的顏色 |
| `uv:true` | 用以米計的 UV 定位，給弧形的牆 |

- 近景的玻璃可以先套 `rooms` 再套 `clad.glass`，`mirror` 用 0.3–0.5；遠景只套 `clad.glass`。透明材質會連透明度一起算。金屬和磚之後可以再疊 `weather`。
- 夜景照舊改 `hk.strength.value`，反射跟着變暗，對面的窗亮燈。
- 新地標用它代替 `hk.glass`、`hk.sky` 和 `hk.satin`；那三個留給已完成的地標。不鏽鋼柱和壓型鋼板仍用 `street`。

### `weather({hk, ground, seed})`

給灰泥、混凝土、石、磚、木、油漆和瓦加上舊痕，疊在材質原有的紋理上面。真實的污漬不是到處一樣的噪點：水停在窗台、壓頂和簷口，沿着下面的牆流；雨水濺髒牆腳；灰塵落在朝上的面。`finish(root)` 自己從砌好的模型找出這些橫邊，在它們下面畫水痕，所以改了窗的位置，水痕也跟着走。

```js
// 只在兩個近景模型，放在所有材質和幾何之後。hk.masonry、hk.tiles 或自己的 hk.shader 要先設好。
const aged=window.HK_PROPS.weather({hk});
aged(wall,"plaster");
aged(columns,"timber",{bleach:.6});     // 照片裏木柱已經發灰
aged(gable,"plaster",{runs:.35});       // 近年重新粉刷過
for(const m of [paving,glass,door])aged(m,"shade");
aged.finish(root);
```

| 種類 | 預設 |
|---|---|
| `plaster`、`concrete`、`stone`、`brick` | 水痕、牆腳濺污、大片色差；混凝土最重，磚另有泛白的鹽漬 |
| `timber`、`paint` | 木材褪色發灰；油漆只有輕微水痕 |
| `tile` | 屋面：積塵和青苔，不畫水痕。天台也用這個 |
| `shade` | 不加污漬，只跟着變暗。騎樓、門廊裏的地面、玻璃和門用它 |

第三個參數改分量，都是 0 至 1：`broad` 大片色差、`patch` 修補過的方塊、`grain` 近看的顆粒、`runs` 水痕、`foot` 牆腳、`top` 朝上的面、`salt` 鹽漬、`bleach` 木材發灰、`hold` 保持本色；`stain` 是污漬的顏色（`"#rrggbb"` 或三個 0–1 的數），`ground` 是牆腳的高度。

另外兩樣預設是 0，照片見到才加：`mould` 是黑霉，成片散開，壓頂下面和高處最多；`peel` 是剝落的油漆，要同時給 `under`，即油漆底下的顏色，例如 `aged(gable,"plaster",{mould:.6,peel:.35,under:"#b6b1a4"})`。

另外兩件事和光有關：

- **背光面保持本色。** 網站的天光偏藍，灰牆一進陰影就會變藍。`hold`（預設 0.8）把它拉回材質自己的顏色。
- **有蓋的地方越往裏越暗。** 騎樓、門廊、天橋底按離露天的距離和樓底的高度變暗。照片裏拱廊深處近乎黑，模型裏外一樣亮就像紙板。

**先抄一個接近的，再按照片調。** 下面幾組已在成品上與照片比過：

| 照片裏的樣子 | 種類和分量 | 用在 |
|---|---|---|
| 灰泥牆，近年重新粉刷 | `plaster`，`{runs:.13,foot:.2,broad:.06,patch:.03,top:.4}` | 舊油麻地警署外牆 |
| 灰泥牆，在騎樓或凹位裏，有修補 | `plaster`，`{runs:.08,foot:.4,broad:.12,patch:.12}` | 舊油麻地警署拱廊內牆 |
| 白灰泥牆，窗台和線腳下有明顯水痕 | `plaster`，`{runs:.62,foot:.3,broad:.05,patch:.02}` | 1881 主樓 |
| 1950 年代混凝土，水痕很重 | `concrete`，`{runs:.7}` | 舊油麻地警署新翼 |
| 花崗石外牆，保養得好 | `stone`，`{runs:.26,foot:.3}` | 1881 露台和廣東道石牆 |
| 長期沾水的石（噴水池） | `stone`，`{runs:.5,broad:.14}` | 1881 噴水池 |
| 修復過的紅磚，鹽漬很少 | `brick`，`{salt:.18,runs:.4}` | 1881 消防局與宿舍 |
| 室內的磚，或玻璃盒裏的外牆 | `brick`，`{runs:0,salt:0}` | 1881 玻璃入口廳 |
| 油漆牆裙、簷底 | `paint`，`{runs:.12}` | 舊油麻地警署 |

**分量是這座樓的事實，要跟照片。** 油麻地戲院近年重新粉刷過，山牆幾乎是乾淨的，照預設畫就比實景髒。加完用[量色](../studio/QUALITY.md#獨立複核)核對「太乾淨」或「太花」。

限制：深過 1.5 米的平面當作屋面，不會在牆上流水；水痕只認得平直的牆，朝向最多十二個，圓柱和弧牆只有其他效果；材質自己的著色器要由 `hk.shader` 建立；一個材質只加一次。

**牆上出現一排深色尖齒**：多半不是水痕，而是「有蓋處變暗」讀到了牆後面的樓板或山坡。平面圖一格約 0.25–0.3 米，取樣點現在離牆一格半，一般斜牆已經沒有問題；牆身比上面的壓頂縮入很多的弧牆仍可能出現，那種牆不要套 `aged`，改在自己的石縫著色器裏加大片深淺。

### `rooms({hk, seed})`

給窗加上窗後的東西：有深度的房間、家具、窗簾、紗簾、捲簾或百葉、開着的燈，外面再反射天空。人一走動，房間會跟着視線移位。照片裏沒有兩扇窗一樣，而一整面同色的窗是模型最容易露餡的地方。

**不增加三角面，也不用貼圖。** 玻璃仍是原來那一片，全部在著色器裏計算；玻璃同時改成不透明，少畫一層，也不用排序。

```js
// 只在兩個近景模型。遠景照舊用 hk.glass。玻璃要是 MeshStandardMaterial。
const rooms=window.HK_PROPS.rooms({hk});
rooms(flatGlass,"home");
rooms(shopGlass,"shop",{lit:1});
rooms.finish(root);              // 所有玻璃都放好之後
rooms.night.value=1;             // 切到夜景時設 1，回到白天設 0
```

| 種類 | 預設 |
|---|---|
| `home` | 住宅：各家窗簾不同，三成拉到兩旁，其餘有紗簾、捲簾、全拉上，少數亮燈 |
| `hotel` | 酒店：同一套淺色窗簾和紗簾 |
| `office` | 辦公室：百葉和捲簾停在不同高度，天花有一排排燈盤 |
| `shop` | 店舖：明亮，三面貨架 |
| `hall` | 廟宇、教堂、大堂：深而暗，沒有窗簾 |

第三個參數改預設值：`hang` 是四種遮擋各佔多少（拉到兩旁、紗簾、捲簾、全拉上），`cloth` 四種布色，`slats` 捲簾中百葉的比例，`lit` 亮燈的比例，`depth` 房間深度，`wall`、`floor`、`lamp`、`glass` 顏色，`mirror` 正面看的反射，`fill` 家具多少，`cell` 一大片玻璃按多大分成一間間，`city:true` 反射天際線（只給四周真有高樓的大廈；廟、村屋和院子裏的窗不要用）。**比例和顏色是這座樓的事實，要跟照片。**

- `seed` 可以是數字或文字，例如地標的 ID；同一個種子每次都一樣。
- `finish` 自己找出每扇窗：同一平面相連的三角形是一扇；中間隔着不超過 14 厘米窗框的兩扇窗門算同一扇，窗簾會連過去。窗框較粗時傳 `{join:.2}`，不想合併傳 `{join:0}`。
- 一片玻璃比 `cell` 大很多時，會平均分成幾間房。分隔和窗框對不上，就把 `cell` 設成實際的開間和層高。
- 朝天的玻璃（天窗）只有反射，沒有房間。
- 需要看穿到真實室內的玻璃（例如已經砌好的大堂）不要用它。
- 放在 `hk.finish()` 之前，玻璃才會接到窗框的影子。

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

### `taxi(options, detail)`

```js
const cab=P.taxi({livery:"red",seed:3},detail);cab.position.set(0,0,-3.1);group.add(cab);   // 車頭朝 +X，司機在 +Z
```

| 參數 | 意思 | 沒傳時 |
|---|---|---|
| `livery` | `red` 市區（銀灰車頂）、`green` 新界（白頂）、`blue` 大嶼山（白頂） | 紅或綠，紅較多；藍要自己指定 |
| `seats` | 車頭車尾的座位牌，4 或 5 | 由種子決定 |
| `plate` | 車牌字樣，兩行；白底在前，黃底在後 | 由種子決定 |
| `dirt` | 門檻、輪拱和車尾的路面污跡，0–1 | 0.1–0.5 |
| `forHire` | 頂燈和擋風玻璃後的「的士」牌亮着 | 約一半 |
| `driver` | 有沒有司機 | 有 |

**選哪一種**：市區和新界的士只在各自的營業範圍出現，藍色只在大嶼山和機場一帶。地標在港島、九龍用 `red`，不要為了顏色好看混着放。車身不畫廣告、車會名稱和廠徽。

### `minibus(options, detail)`

```js
const plb=P.minibus({roof:"red",to:["旺角","MONG KOK"],seed:2},detail);plb.position.set(6,0,-3.1);group.add(plb);   // 車頭朝 +X，車門在 -Z
```

| 參數 | 意思 | 沒傳時 |
|---|---|---|
| `roof` | `red` 紅色小巴（沒有固定路線）、`green` 綠色專線小巴 | 紅較多 |
| `route`、`to` | 站牌箱的路線號和目的地 `[中文, 英文]` | 照片裏見過的幾個 |
| `wrap` | 車身廣告的底色；車門、窗框和車頂不變。不畫商戶名稱 | 沒有，米黃色 |
| `plate`、`seats`、`dirt`、`driver` | 車牌、座位數、污跡 0–1、司機 | 種子；19；0.15–0.75；有 |

綠色專線小巴的路線號、目的地要查地標門前真有的路線，不要用預設值；查不到就用紅頂。

### `tram(options, detail)`

```js
const car=P.tram({number:25,to:["跑馬地","Happy Valley"],wrap:null,seed:3},detail);car.position.set(0,0,-1.4);group.add(car);   // 車頭朝 +X，上落車在 -Z，路軌面在 y = 0
```

| 參數 | 意思 | 沒傳時 |
|---|---|---|
| `number` | 車號：車頂號碼箱、車頭尾四角 | 照片裏見過的幾個 |
| `to` | 目的地 `[中文, 英文]`，車頭顯示英文，車尾和車門旁顯示中文 | 照片裏見過的幾個 |
| `wrap` | `null` 是標準綠色；一個顏色是全車廣告的底色；兩個顏色是上下兩色。不畫商戶名稱 | 一半是綠色 |
| `wire` | 架空電線的高度（米，5–6.5），集電桿會碰到這個高度 | 5.65 |
| `riders`、`driver`、`duty`、`dirt` | 乘客比例 0–1、司機、車頭的小更牌、污跡 0–1 | 0.15–0.65；有；種子；0.15–0.75 |

**在哪裏用**：電車只在港島北岸的路軌上走（堅尼地城至筲箕灣，另有跑馬地環線）。九龍和新界不要放。目的地要是那條路上的電車真會去的。路軌（軌距 1.067 米）和電線由地標自己畫。

### `ferry(options, detail)`

```js
const boat=P.ferry({model:"lamma",name:["SEA STAR","海鈴"],seed:1},detail);boat.position.set(0,-3,0);group.add(boat);   // 船頭朝 +X，水面在 y = 0，中點在 x = 0
```

| 參數 | 意思 | 沒傳時 |
|---|---|---|
| `model` | `lamma`（南丫、坪洲線雙體船，28 米）、`bay`（愉景灣雙體船，35 米）、`swift`（長洲、梅窩高速船，30 米）、`triple`（長洲、梅窩普通渡輪，65 米）、`jet`（港澳線高速雙體船，47.5 米） | 種子，在前四款裏選；`jet` 要指名 |
| `name` | 船名，一個字串或 `[英文, 中文]` | 照片裏見過的幾個。`SEA STAR`、`SEA SILVER`、`SEA SUPERB`、`DiscoveryBay 3`、`FIRST FERRY XI`、`XIN FEI` 會連帶畫上照片裏的牌照號碼和載客人數 |
| `hull` | 只給 `jet`：`red`（紅身白艙，後頂有護架）、`blue`（全藍，後頂兩側有鰭板）、`white`（深藍身白艙），或 `{hull,house,roof,boot,mast,bar}` 自訂顏色；`bar` 選護架或鰭板 | `blue` |
| `dirt` | 鏽水、水線污跡 0–1 | 0.2–0.8 |

**在哪裏用**：只放在照片拍到同一款船停泊的泊位，並在筆記寫明日期。船名是船上真有的；營辦商標誌不畫。地標自己畫水面，把船放在水面的高度。

`HK_PROPS.triangles(object)` 數三角面。`HK_PROPS.species`、`banyanForms`、`busModels`、`liveries` 列出可用的名字。

### `starferry({hk, name, letters, star, closed}, detail)`

綠白兩頭船，按經營方北星號的尺寸（35.63 × 8.57 米）做；y 0 是水面，船身沿 z。`name` 是［英文，中文］，`letters` 是船頭上照片見到的字和次序（例如 `"星 SILVER STAR 銀"`），`star` 是煙囪上的營辦商星形，預設不畫；`closed:true` 是 2022 至 2023 年照片的樣子：連續白壁配獨立深色窗、中段大開口、下層綠柱，近景約 7.3 萬面。遠景 35 次繪製、約 1 萬面；近景有兩層座椅、救生圈和輪胎，預設的一款約 9.5 萬面。`userData.night(true)` 亮船艙的燈。

## 面數

| 道具 | 遠景（`map`） | 近景 |
|---|---|---|
| 細葉榕 | 434 | 約 2.3–3.9 萬，隨樹冠大小（樹幹 6,800、葉卡最多 15,000、枝條和氣根） |
| 修剪街樹 | 380–490 | 約 0.7–1.3 萬，隨樹冠大小、樹幹數和樹池 |
| 盆栽圓球灌木 | 130 | 約 1,900–2,300 |
| 雙層巴士 | 716 | 2.7–3.7 萬，隨乘客和廣告 |
| 的士 | 約 430 | 約 1.9 萬 |
| 小巴 | 約 240 | 約 1.5 萬 |
| 電車 | 120 | 約 1.0–1.6 萬，隨乘客 |
| 渡輪 | 234–910 | 約 0.5–1.2 萬，隨船款 |

`npm test`（`tools/props.test.mjs`）檢查決定性、不同種子確實不同、明確參數被保留、按需載入（共用包裏沒有道具，載入樹不會載入巴士）、Blender 樹幹能解碼、頂部沒有高出分叉的根條、主枝接口以外的部分都在接口半徑內，管狀體的面朝外（用單面材質時看得到近側的壁），以及這些上限（樹 800 / 42,000，修剪街樹 600 / 18,000，盆栽 200 / 3,000，巴士 800 / 40,000）。近景的細節主要在葉片貼圖、樹皮和樹幹的形狀，不在面數。它也檢查 `bus-*.js`：每個檔案不超過 400 KB，每個工廠能載入，座標有限，法線是單位長度，UV 在 0–1 內；修剪植物的高、寬、冠底符合傳入的值，枝條不穿出樹冠，而且不會載入老榕樹；老榕樹的輸出和記錄的數值一致（有意改榕樹時，看過 gallery 再更新）；以及只載入巴士的遠景層時，遠景巴士照樣能建，近景會報錯說要載入近景層。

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

## 的士

**車型**：豐田 Crown Comfort，1990 年代末起香港最多的的士。長 4.695 米、闊 1.695 米、軸距 2.785 米。新一代的混能的士（車身較高）還沒有做。

**來源**（Wikimedia Commons，只在本地參考，不提交）：

- [HK Toyota Comfort Green Taxi](https://commons.wikimedia.org/wiki/File:HK_Toyota_Comfort_Green_Taxi.jpg)，2008 年，側面：輪廓、窗位、門縫、防撞條
- [Urban Taxi Toyota Comfort VV9455 2024-05-30](https://commons.wikimedia.org/wiki/File:(HKG-Hong_Kong)_Urban_Taxi_Toyota_Comfort_VV9455_2024-05-30.jpg)，2024 年，車頭：格柵、頭燈、保險槓、座位牌
- [Toyota Crown Comfort Red Taxi Front Rear](https://commons.wikimedia.org/wiki/File:Toyota_Crown_Comfort_Red_Taxi_Front_Rear.jpg)，2017 年，車尾：尾燈、車牌、後窗
- [HE9991 (Hong Kong Lantau Taxi) 22-05-2020](https://commons.wikimedia.org/wiki/File:HE9991(Hong_Kong_Lantau_Taxi)_22-05-2020.jpg)，2020 年，大嶼山的藍色

**做法**：沒有用 Blender。車身和車廂各是一圈從上面看的輪廓，沿側面剖線升起，再在頂上合攏，所以遠景和近景是同一個形狀，只是分段不同。車門、窗框、字樣畫在貼圖上，車窗和輪拱從貼圖挖空；燈、格柵、保險槓是貼着車身曲面、微微凸起的面。整個近景只有約 42 KB 程式，沒有網格檔。做其他房車、輕型貨車可以沿用這個辦法。

## 小巴

**車型**：豐田 Coaster 2017 年起的長身款，19 座。長 6.99 米、闊 2.08 米、軸距 3.935 米。較舊的 16 座短身款還沒有做。

**來源**（Wikimedia Commons，只在本地參考，不提交）：

- [New Red Public Light Bus 26-01-2018](https://commons.wikimedia.org/wiki/File:New_Red_Public_Light_Bus_26-01-2018.jpg)，車頭和右側：窗位、站牌箱、格柵、頭燈
- [WT2489 Hong Kong Island 22 10-09-2020](https://commons.wikimedia.org/wiki/File:WT2489_Hong_Kong_Island_22_10-09-2020.jpg)，日間的米黃色和綠色、站牌箱上的字
- [YZ7069 New Territories GMB 59S(Rear) 20-07-2024](https://commons.wikimedia.org/wiki/File:YZ7069_New_Territories_GMB_59S(Rear)_20-07-2024.jpg)，車尾、左側車門

**做法**和的士一樣，但整部車只有一層車殼：從下到上十二圈輪廓，窗和輪拱從貼圖挖空。

## 電車

**車型**：2011 年起的鋁合金車身，是現在街上最多的一種。長 9 米、闊 2 米、軸距 2.6 米、軌距 1.067 米（[維基百科「香港電車」](https://zh.wikipedia.org/wiki/香港電車)）。條目寫收起集電桿時高 4.502 米；從照片量，車頂約 4.46 米，號碼箱再高約 0.3 米。舊式木框車、開篷觀光車和復古派對車沒有做。

**來源**（Wikimedia Commons，只在本地參考，不提交）：

- [25 號，2026-12-08](https://commons.wikimedia.org/wiki/File:(HKG-Hong_Kong)_RATP_Dev_Asia_No.25_Hong_Kong_Tramways_2026-12-08.jpg)，標準綠色塗裝、車頭和右側：窗位、燈、號碼箱、集電桿、車底
- [60 號和 24 號，2026-12-08](https://commons.wikimedia.org/wiki/File:(HKG-Hong_Kong)_RATP_Dev_Asia_No.60_Hong_Kong_Tramways_2026-12-08.jpg)，兩部廣告車並排，車頭比例、車輪
- [157 號，2021-08-21](https://commons.wikimedia.org/wiki/File:Hong_Kong_Tramways_157(130)_to_Shau_Kei_Wan_21-08-2021.jpg)，左側：兩道門、下層五個窗、路線牌、EXIT 貼紙
- [莊士敦道，2019-09-21](https://commons.wikimedia.org/wiki/File:HK_%E7%81%A3%E4%BB%94_Wan_Chai_%E8%8E%8A%E5%A3%AB%E6%95%A6%E9%81%93_Johnston_Road_tram_body_ads_September_2019_SSG_02.jpg)，左側正面，量窗位和號碼箱
- [春秧街，2021-01-16](https://commons.wikimedia.org/wiki/File:HK_%E6%B8%AF%E5%B3%B6%E6%9D%B1%E5%8D%80_Eastern_District_%E5%8C%97%E8%A7%92_North_Point_%E6%98%A5%E7%A7%A7%E8%A1%97_Chun_Yeung_Street_tram_January_2021_SS2_01.jpg)，正對車頭，量闊和高的比例
- [41 號車尾，2026-05-30](https://commons.wikimedia.org/wiki/File:Hong_Kong_Tramways_41_to_Whitty_Street_Depot(Rear)_30-05-2026.jpg)，車尾和右側：三個下層窗、車尾燈、壓桿的鈎
- [車廂，2023-01-08](https://commons.wikimedia.org/wiki/File:Hong_Kong_Tramways_compartment_08-01-2023.jpg)，天花、燈管、扶手、樓梯位置

**估計的部分**：車輪直徑（0.76 米）、轉向架的小件、集電桿長度從照片估計。座位數和座位排法沒有核實，只做成玻璃後的輪廓。

**做法**和小巴一樣：一圈平面輪廓升到車頂，窗、門和車底開口從貼圖挖空。車頭和車尾用同一張圖，只有車頭的保險槓有白色弧線。薄鋁板的起伏是貼圖上淡淡的明暗，不是幾何。

## 渡輪

**船款**：首四款都停泊在中環二至五號碼頭；`jet` 停泊在上環港澳碼頭，全長 47.5 米（[海事新聞](https://www.seatrade-maritime.com/asia/australian-built-ferries-depart-tasmania)），闊 11.8 米是按照片比例推斷，紅、藍兩款是同一廠的同型船，`white` 借用藍船的外形。`lamma` 長 28 米、闊 8 米（[港九小輪船隊頁](https://hkkf.com.hk/en/?p=9644)）；`triple` 長 65 米（[ShipSpotting 上新光的記錄](https://www.shipspotting.com/photos/3426548)）。

**來源**（Wikimedia Commons，只在本地參考，不提交）：

- [海永，2019-12-16](https://commons.wikimedia.org/wiki/File:HKKF_Sea_Superb_in_Central_Pier_2_16-12-2019.jpg)，南丫線雙體船：中英文船名和船牌
- [海鈴，2026-08-11](https://commons.wikimedia.org/wiki/File:SeaStar_Central4_20260811.jpg)，南丫線雙體船：左舷、船名、輪胎護舷
- [HKK 6，2026-03-31](https://commons.wikimedia.org/wiki/File:HKKF_HKK6_20260331.jpg)，同公司另一艘船，船頭和駕駛室
- [海成，2015](https://commons.wikimedia.org/wiki/File:Sea_Success_HKKF_Central_to_Peng_Chau_24-03-2015.jpg)，同一款船行駛中的側面
- [愉景灣 3 號，2026-11-10](https://commons.wikimedia.org/wiki/File:DiscoveryBay3_CentralPier3_20261110.jpg)，白底綠斜條、紅色駕駛室頂
- [愉景灣 3 號，2017-03-07](https://commons.wikimedia.org/wiki/File:Discovery_Bay_Ferry_Discovery_Bay_3.jpg)，側面窗位和船頭
- [新輝拾壹，2022-08-06](https://commons.wikimedia.org/wiki/File:09_06_August_2022_1347_Sun_Ferry_First_Ferry_XI_I.jpg)，高速船左舷、船名
- [新輝拾壹船尾，2022-08-06](https://commons.wikimedia.org/wiki/File:11_06_August_2022_1348_Sun_Ferry_First_Ferry_XI_III.jpg)，船尾甲板
- [紅色高速船，2008-11-16](https://commons.wikimedia.org/wiki/File:20081116-TurboJET_Universal_MK_2011.jpg)，側面，窗帶、護架和船門的位置按它量；[2019-08-30](https://commons.wikimedia.org/wiki/File:UNIVERSAL_MK_2011_Hong_Kong_Island_to_Macau%28Outer_Harbour%29_30-08-2019.jpg)，船頭
- [藍色高速船，2014-01-25](https://commons.wikimedia.org/wiki/File:%E9%87%91%E5%85%89%E9%A3%9B%E8%88%AA_Austal_48m_%27The_Plaza%27.jpg)和[2025-11-05](https://commons.wikimedia.org/wiki/File:Cotai_Water_Jet_Di_Moda_Square.jpg)，側面；[2023-05-06](https://commons.wikimedia.org/wiki/File:The_Plaza_Cotai_Water_Jet_Hong_Kong_Island_to_Macau%28Taipa%29_06-05-2023.jpg)，前甲板和頂篷
- [新飛，2024-01-01](https://commons.wikimedia.org/wiki/File:01012024_134039_XIN_FEI.jpg)，三層渡輪右舷：窗位、煙囪、前後桅
- [新飛，2023-01-02](https://commons.wikimedia.org/wiki/File:02_01_2023_15_20_19_Xin_Fei_1986_-_2.jpg)，前甲板：低舷牆、弧形收口、淺綠絞盤、藍橙箱、圓角窗
- [新飛，2024-12-07](https://commons.wikimedia.org/wiki/File:07122024_1416_XIN_FEI_2.jpg)，船頭和駕駛室

**估計的部分**：`bay` 的 35 米、`swift` 的 30 米和 `triple` 的 14 米闊是從照片比例估計；水線以下的船底、右舷（假設和左舷對稱）、船艙內部沒有核實。

**做法**：船殼按一組由船尾到船頭的橫切面放樣，雙體船有兩個船身和中間的隧道。船側的顏色、窗、門、船名、焊縫和鏽水畫在一張按米計的貼圖上，另一張貼圖控制玻璃亮、油漆啞，近景再加一張凹凸圖：板縫、窗格凹入，門框、舷木凸出，鋼板有輕微起伏。

**先找大圖**：第一版用 500 像素的縮圖做，看不出前甲板、門軌、牌照和艉部的形狀，要整艘重做。船和建築都一樣，主要照片先取 1920 像素以上，再逐個部位切近看。

## 改生成器之前

改一個生成器，所有用到它的地標都會跟著變，所以要先看效果，再合併：

```sh
npm run props -- gallery    # 變化網格（近景和遠景）、榕樹 3 米樹幹、8 米、全株、冠下、街道、兩層對照，修剪街樹和盆栽，以及街景，存到 shots/props/
npm run props -- count      # 各道具在兩種細節下的面數範圍
```

截圖不提交，貼在 PR 裏。新增品種或車型時，在同一個檔案加一個生成器，並在 `tools/props.mjs` 的變化網格裏加一行。gallery 也會出五張巴士近景（車頭、城巴、車尾、車輪、夜間），用來和照片對比。
