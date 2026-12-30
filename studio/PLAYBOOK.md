# 製作手冊

怎樣做得像、做得快。流程見 [AGENTS.md](../AGENTS.md)，怎樣判定見 [QUALITY.md](QUALITY.md)，表面和光影見[真實感從哪裏來](../docs/realism.md)，登記欄位見[程式結構](../docs/architecture.md)。

## 選做法

| 類型及例子 | 優先做法 | 最容易失真的地方 |
|---|---|---|
| 中銀、IFC、ICC、彩虹邨 | 程序化樓層、幕牆、窗組、斜撐及實例排列。用局部手工部件處理特例 | 設備層、轉角、樓板退深、非對稱基座 |
| M+、K11、商舖及商場 | 按平面和剖面建立結構及退台。異形節點、雕飾交 Blender，景觀按實際分層放置 | 真正可通行的入口、櫥窗深度、字牌、屋頂花槽及行人通道 |
| 會展、啟德、橋樑 | 有已知截面和重複規律時，用參數曲線控制骨架與分片。難以描述的連續曲面在 Blender 修形 | 屋脊、邊緣厚度、支座、開合或橋面銜接 |
| 黃大仙祠、歷史建築 | 測繪柱網和開間，用 Blender 建一組斗栱、瓦當或浮雕，再按部位變體 | 屋脊曲線、雕飾方向、脊獸比例、門窗構造 |
| 天壇大佛及雕塑 | 多角度核對輪廓，Blender 雕刻高模、重拓撲、展 UV，烘焙法線到輕量模型 | 側臉、指節、衣褶厚度、剪影和眼神。正側面都要看 |
| 維園、南蓮園池、將軍澳海濱、科大 | GIS 地形與步行路線控制標高，分區生成建築、植被與地面設施，主體再精修 | 多層道路、看台尺度、樹根落點、坡道與長廊收邊 |

重複且量得出的形體寫參數，非規則的輪廓和曲面用 Blender。影響輪廓、遮擋和視差的地方建真幾何，細孔、顆粒和淺浮紋用貼圖。

**從頭寫之前，讀一個最接近的現成生成器：**

| 你要建的 | 可以參考 |
|---|---|
| 廟宇、中式屋頂、院落 | [`wong-tai-sin.js`](../src/landmarks/wts/wong-tai-sin.js)、[`nan-lian-architecture.js`](../src/landmarks/nanlian/nan-lian-architecture.js) |
| 唐樓、磚石歷史建築、拱廊 | [`western-market.js`](../src/landmarks/western/western-market.js)、[`mei-ho-house.js`](../src/landmarks/mhh/mei-ho-house.js)、[`heritage-1881-headquarters.js`](../src/landmarks/heritage/heritage-1881-headquarters.js) |
| 玻璃幕牆高樓 | [`ifc.js`](../src/landmarks/ifc/ifc.js)、[`icc.js`](../src/landmarks/icc/icc.js)、[`lippo-centre-towers.js`](../src/landmarks/lippo/lippo-centre-towers.js) |
| 商舖、戲院、街角立面 | [`donki.js`](../src/landmarks/donki/donki.js)、[`bc.js`](../src/landmarks/bc/bc.js) |
| 屋邨、多座樓宇的佈局 | [`choi-hung.js`](../src/landmarks/choi/choi-hung.js) 及同名前綴的幾個檔案 |
| 橋樑、碼頭、海濱長廊 | [`tsing-ma.js`](../src/landmarks/tsingma/tsing-ma.js)、[`star-ferry.js`](../src/landmarks/ferry/star-ferry.js)、[`avenue-of-stars.js`](../src/landmarks/avenue/avenue-of-stars.js) |
| 場館、大跨度屋頂 | [`kai-tak-stadium.js`](../src/landmarks/kaitak/kai-tak-stadium.js)、[`hkcec.js`](../src/landmarks/hkcec/hkcec.js) |
| 園林、地形 | [`nan-lian.js`](../src/landmarks/nanlian/nan-lian.js)、[`peak-tower.js`](../src/landmarks/peak/peak-tower.js) |

## 定尺寸

- **找不到圖紙時**　平面用 `npm run outline` 取 OpenStreetMap 輪廓，它同時列出 OSM 上的 `height` 和 `building:levels`。**輪廓要用 `npm run aerial -- <id>` 疊在正射影像上核一次再用**，它常常畫在騎樓裏面那道牆。高度還可以從官方介紹、古蹟檔案、維基百科條目的層數與樓高推算，並標明是估計。立面靠多張不同角度的公開照片互相印證，照片只用來看，不提交。
- 米制局部原點，X 向東、Y 向上、Z 向南，程式再繞 Y 軸轉 `-heading` 度。登記點經度在前。不要把絕對海拔當作樓層高度。
- 改模型途中用 `npm run inspect -- <id> --quick` 和 `npm run match -- <id> --look <cams.json>`，各約 5 秒。把看到的問題攢齊，一次改完再拍。

**動工前，在兩至三張照片上量和數**

- 層數、開間、窗排、拱和柱逐一數，用另一張照片再數一次。不由樓層資料倒推。
- 兩三張不同角度的照片共用同一組尺寸一起解機位。只用一張時，開間和層高可以一起縮小而仍然吻合。
- 立面的凹凸次序：哪一條凸在前、多厚、在哪裏收口。
- 弧形輪廓（圓頂、山牆、拱）在幾個高度各量一次闊度，不要只對頂點和底邊。
- 一張空中照片或正射影像，看屋頂的形狀、設備和顏色。
- 同一面在遠、中、近各是甚麼顏色。用[量色](QUALITY.md#獨立複核)比較平均色，不要只憑眼看；玻璃遠看和仰望往往是兩種顏色。
- 玻璃上看到的東西，先分清是後面的實物，還是對街的倒影：把那一塊左右反轉放大，和對面的樓比。

**四周和光**

- 窗後用 [`HK_PROPS.rooms`](../docs/props.md#roomshk-seed)，燈和窗簾的比例照照片設。
- `hk.glass` 反射的是城市天際線；四周沒有高樓的廟宇、村屋和院子，門窗不要用它。
- 柔光不知道頭上有樓板：按離敞開邊緣的距離調暗，並分開「人在外面看」和「人在裏面」。
- 牆、屋頂和騎樓用 [`HK_PROPS.weather`](../docs/props.md#weatherhk-ground-seed)，分量跟照片：剛粉刷過的調輕，多年沒有維修的調重。
- 地盤邊緣：路按真實闊度，有標線，過了對面行人路便漸隱。

## 逐層做

- **入口和大堂先做**　和外牆同時做，照現場動線做出門框、進深、鋪地和室內輪廓；扶手電梯用 `HK_PROPS.escalator`。
- **店面逐間不同**　由照片數每間的闊度、櫥窗分幅和賣甚麼；街區的店面用 `src/districts/ground/fronts.js` 的 `F.shop`，貨架按賣的東西選。拋光金屬只有分縫和輕微水痕，不用雲狀舊化。
- **植物**　用地塊多邊形、樓層和花槽共同限制落點。用固定種子控制樹型、樹高、色相和密度。向下射線確認根部落在指定表面，連同不應長樹的空位一起測。K11 的樓層驗證可查 `k11-roof`。
- **周邊細節**　`npm run context -- <id>` 列出地圖上記錄在這裡的入口、街道、車站、樓梯、樹和街燈及其位置，照它擺放。
- **邊界**　長廊延至合理轉角或公園邊界，截取場景可在遠端逐漸收淡。水岸要核平台高差。

| 表面 | 做法 | 驗收角度 |
|---|---|---|
| 玻璃幕牆 | 玻璃分格、接縫、內層樓板，配合環境反射與粗糙度。天空或城市環境可用合規 HDRI 或程序生成 | 移動相機，反射有變化，室內和外框仍可辨 |
| 釉面陶瓦、鋁片 | 近景保留截面和間距，金屬與釉面分開設材質，按實物尺度調法線、粗糙度和色差 | 掠射光下檢查倒角、反光與遠景摩爾紋 |
| 花崗岩、混凝土、銅材 | 板縫對齊構造，控制接觸遮蔽、表面起伏、雨痕和氧化範圍 | 入口及轉角檢查接縫、重複紋理與懸空 |
| 招牌、燈具、植被 | 清晰字形和字距，控制發光與亮暗，葉片保留透光和疏密 | 日夜切換、手機近景和屋頂俯視 |

顏色和自發光貼圖用 sRGB，法線、粗糙度和金屬度按數據處理。著色器代入負常數要加括號，否則減號後面接負數變成 `--`，整個材質會消失。

## Blender 構件

雕刻、自由曲面、異形節點和標誌性立體裝飾用 Blender 做，接回地圖近景和單體；其餘用 Three.js。精修的是辨識度，不是面數。只做離線渲染，或把盒子經 Blender 轉存一次，都不算。缺工具或缺照片就列為未完成，不要把異形件改報為規則件。

在筆記加一節「專屬構件與工法」，每件一行：

```
## 專屬構件與工法

| 構件 | 形態 | 工法 | 公開參考 | 選擇理由 | 重建腳本 | 實作檔（相對 src） | 工廠 | 視角 | 對照及限制 |
```

| 形態 | 工法 | 使用情境與驗收 |
|---|---|---|
| `sculpt` | `blender` | 雕像、浮雕、哥特窗花、角塔、異形鑄件。多角度定尺度，在 Blender 做截面、曲率、倒角和必要的減面。核對負空間、轉角、側厚和基座。 |
| `measured` | `parametric` 或 `blender` | 柱網、退台、直線窗格、已知截面。列出控制尺寸和開間數，近看仍要有收口及凹凸。規則陣列中的一個異形單元另列 `sculpt`。 |
| `graphic` | `vector` 或 `blender` | 可核對的字形、標誌與平面彩玻璃。以輪廓、筆畫和留白判斷，厚字另做側壁與固定件。 |
| `surface` | `material` | 石材縫、銅綠、玻璃、植被變化。按米校準紋理，觀察斜光、粗糙度、反射和接觸陰影。不能只報這一類。 |

表內不加反引號；參考填完整網址，視角填 `landmark.json` 的鍵，工廠填 `window.` 後的名稱。非 Blender 的行，重建腳本和工廠填 `-`。例子見 [K11](landmarks/k11.md#專屬構件與工法)和它的[重建腳本](tools/k11-arch.py)。

- 有機形（雕塑、樹幹、人像）盡量在 Python 裏按固定的公式搭四邊形網格再細分。Skin、重網格化這類修改器和隨機噪點的結果會隨 Blender 版本變；要用亂數就固定種子。
- 編輯 [K11 重建腳本](tools/k11-arch.py)的副本，取新名稱及獨立的工廠名。以米建模，把原點放在可重現的安裝點。應用物件變換與修改器，檢查翻面、重疊、法線和切邊。用一個不對稱點和已知長度檢查軸向與鏡像。共用的 [write_mesh](tools/export_mesh.py) 將 Blender 的 (X,Y,Z) 轉成 Three.js 的 (X,Z,−Y)，量化至 0.1 毫米，建立位置及索引，交給 Three.js 計算頂點法線。共享頂點會平滑，硬邊須先拆點。按材質拆件。
- 重建腳本接受 `--` 後第一個參數作為輸出檔，放進自己的 `close/`。遠景不能讀近景工廠：

```sh
blender -b --factory-startup --python-exit-code 1 -P studio/tools/k11-arch.py -- shots/k11-arch.js
npm run hybrid -- <id> --rebuild   # 先讀過腳本；在本機重建並比較，Blender 路徑可用 BLENDER_BIN 指定
```

```js
if (far) {
  // 依照片做簡化的輪廓及支點。
} else {
  const rib = new T.Mesh(window.makeGardenRib(T), bronze);
  rib.position.copy(foot);
  body.add(rib);
}
```

`npm run hybrid` 會追蹤工廠的幾何是否真的出現在兩個近景。文字不同時，若是 `write_mesh` 格式就改按形狀比較：頂點和三角面數相差不超過 2%、表面積相差不超過 1%、雙向 95% 的頂點離對方表面 1 毫米內、所有頂點 2 厘米內。布林、重網格化或減面之後匯出的件，加 `stable=True`，頂點和三角面按座標排序，同一台機器每次重建便逐字相同。這樣不同的 Blender 小版本（例如 5.2.3 與 5.2.6）重新編號頂點或略移重網格化的點仍算重現，構件移動、放大或缺件則會失敗。輸出會寫明本機的 Blender 版本。記下 Blender 版本、重建結果和實例數。 立體字用 [fonts.py](tools/fonts.py) 取固定版本的開源字體。

## 省時間和 token

- 一棟由一個製作者做完，不按區域拆開，接口的錯最費時。每完成一部分就提交。
- 先看縮圖和拼頁，只對關鍵處開原圖。固定機位、量度和重複檢查交給腳本。
- 複核者只看拼好的對照頁，不讀原始碼。

## 記下經驗

- 犯過的錯不寫成文字：改共用部件，或者加一道檢查。本頁和 [realism.md](../docs/realism.md) 只收做法和資料來源，新的一條要取代一條舊的。
- 只屬於這一處的事實（尺寸、來源、未核實的）寫在它的筆記。
- 可搜尋的實例放 `studio/records/<名稱>.json`，`npm run studio -- find`、`show`、`check`。`status` 是 trial（提案）、verified（一處驗證過）、shared（兩處以上，寫明 `decision`）或 retired（停用，寫明原因和替代）。失敗和限制也要寫。

**同一個 PR 有兩個人改**

- 動別人的分支之前，先在 PR 留言說「我來改這幾項」，等對方知道再動手；對方留言說會改，就不要同時改。
- 每次動工和推送之前都 `git fetch` 看分支有沒有新的提交。有就先看，再決定用哪一份；不要強制推送。
