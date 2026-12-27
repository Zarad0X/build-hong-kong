# 真實感從哪裏來

適用於所有地標：大樓、廟宇、唐樓、橋、公園都一樣。看起來像真的，靠的是**看得見的大面**：材質、紋理、色差、舊痕、啞光和反光的分別、陰影。三角面要花在輪廓和主要體塊上。幾乎看不見的小件不必做成密集網格。

兩個實例，只說明面數怎樣花，不是還原度的樣板（還原度看[通用標準](../studio/QUALITY.md#通用標準)）：

- **面數不多也可以細。** 中環中心（PR #20）的近景約 5.5 萬面，幕牆和百葉是程式畫的 `CanvasTexture`，面數花在塔身、塔冠和入口。它的不鏽鋼初版走近看仍像白石膏：調 `roughness` 和 `metalness` 不夠，金屬要有街景可以反射。
- **面數很多也可以粗。** 車公廟（PR #15）的初版近景約 50 萬面，其中約 75% 是 2,000 多個瓦當，每個是 168 面的球，直徑只有 16 厘米。地圖上它們只是一個點，屋頂卻仍是一片平塗的綠。全部材質都是單色，`roughness` 一律 0.82，所以看上去還是粗糙。

## 規則

`npm test` 會檢查，`npm run inspect -- <id>` 和 `npm run detail -- <id>` 會列出「三角面花在哪裏」。

| 量甚麼 | 怎樣量 | 結果 |
|---|---|---|
| 小而密的部件 | 單體模型中，縮放後最長邊不到 0.3 米、每件超過 48 面的實例，佔全部三角面的比例 | 超過 10% 提示，超過 25% 報錯 |
| 平塗的大面 | 最長邊 2 米以上的面（按面積計，玻璃和水除外），沒有貼圖、表面著色器或頂點顏色的比例 | 超過 60% 提示 |

規則訂立前已超過 25% 的地標（西港城、畢打行、天星碼頭、半島酒店、尖沙咀鐘樓）記在 `tools/detail-baseline.json`，比例不可再增加。重做這些小件時順手把它們降下來，再把記錄刪掉。

## 怎樣做

### 1. 三角面給輪廓和主要體塊

從街上和地圖上看得出的形狀才值得用幾何做：塔身、屋脊和翹角、柱廊、挑簷、入口雨棚、塔冠。圓柱用 12 至 24 段，能夠看出是圓的就夠了。拉近後看不出差別的，就不必再加段數。

### 2. 小件：貼圖、低段數，或者不做

瓦當、鉚釘、欄杆球、燈泡、窗把手，這些不到 0.3 米的東西有三種做法：

```js
// 不要：每個瓦當 168 面，二千個就是三十多萬面。
new THREE.SphereGeometry(1,12,8);
// 可以：6 × 4 段（約 40 面），近看仍是圓的。
new THREE.SphereGeometry(1,6,4);
// 更好：一排瓦當畫進屋簷的貼圖，或者只在鏡頭真的走近的那一面做幾何。
```

只在單體的機位（`views`）看得到的地方放精細小件，例如正門的石獅和門釘。背面、屋頂中段和高處的重複件畫進貼圖。

### 3. 表面細節：用 `makeHKFinishes` 或自己畫的貼圖

`const hk=window.makeHKFinishes(root,detail)` 提供以米計的程序化表面，地圖近景和單體都適用，遠景自動略去：

```js
const wall=new THREE.MeshStandardMaterial({color:0xd9cdb4,roughness:.9});
aged(wall,"plaster");           // 灰泥、油漆：HK_PROPS.weather，見第 4 節
const roof=new THREE.MeshStandardMaterial({color:0x2f7d5a,roughness:.55});
hk.tiles(roof,.24,.3);          // 瓦面：每塊 24 厘米寬、30 厘米一行，筒瓦的圓、搭接處的陰影、每塊不同深淺
const stone=new THREE.MeshStandardMaterial({color:0xcfc6b4,roughness:.8});
hk.masonry(stone,1.2,.6,1);     // 石材或磚：按米排縫，錯縫砌
```

一個材質只能用其中一種，之後可以再疊一層 `HK_PROPS.weather`（見第 4 節）。

牌匾、對聯用楷體時照常寫字體名稱，例如 `ctx.font='700 90px "Kaiti TC","Noto Serif TC",serif'`。很多電腦和手機沒有楷體，網站會自動補上一份只含模型用字的開源楷體（`src/fonts/kai.woff`），字體名稱要包括 `Kaiti TC`、`Kaiti SC` 或 `STKaiti` 其中一個。新用到的字由維護者合併後執行 `npm run fonts` 補上，地標 PR 不用提交字體檔；想在本機預覽可以自己執行一次，再用 `git restore src/fonts` 還原。原字是名家手筆、和楷體差很遠時，按照片描出輪廓。

窗格、招牌、門框紋樣、彩繪斗拱用 `hk.canvas(w,h,paint)` 自己畫：

```js
const grid=hk.canvas(256,256,(c,w,h)=>{
  c.fillStyle="#3e4c55";c.fillRect(0,0,w,h);                        // 玻璃
  c.fillStyle="#c9ced2";for(let x=0;x<w;x+=32)c.fillRect(x,0,3,h);   // 豎框
  for(let y=0;y<h;y+=64)c.fillRect(0,y,w,5);                         // 層間板
});
grid.repeat.set(facadeWidth/1.5,facadeHeight/4.2);                   // 1.5 米一格、4.2 米一層
```

### 4. 色差與舊痕

真實的牆面不會只有一個顏色。先用共用的 [`HK_PROPS.weather`](props.md#weatherhk-ground-seed)：它在窗台、壓頂和簷口下面畫水痕，牆腳加濺污，屋面加積塵和青苔，騎樓裏面調暗，並且可以疊在 `hk.masonry`、`hk.tiles` 或自己的著色器上面。`npm run new` 的範本已經接好。每座樓的分量跟照片調，新建和剛翻新的樓可以很輕，但要在筆記寫明。較早的 `hk.weathered` 只有均勻的噪點，新地標不要再用。

需要再細，可以在貼圖裏畫深淺不同的塊面，或者用頂點顏色（`geometry.setAttribute("color",…)` 配 `vertexColors:true`）讓同一材質的每件稍有不同：

```js
const r=hk.rng(17);
const colours=geometry.attributes.color;
for(let i=0;i<colours.count;i++){const k=.9+.2*r();colours.setXYZ(i,k,k,k*.98);}
```

舊痕要按位置畫：牆腳和窗台下最髒，屋簷下有雨痕，向陽面較褪色。

### 5. 啞光與反光

不要讓所有材質都是同一個 `roughness`。灰泥和瓦約 0.8–0.95，打磨石材 0.4–0.6，漆金屬 0.3–0.5，玻璃幕牆、金屬板和外牆磚用 [`HK_PROPS.cladding`](props.md#claddinghk-across-roofs-seed)；近看的不鏽鋼外殼、花崗石鋪地和石塊路面用共用的 [`HK_PROPS.street`](props.md#streethk-detail-ground)，舊柏油、磚鋪行人路和路邊設施用 [`HK_PROPS.roadside`](props.md#roadsidehk-group-seed)。同一棟樓裏有反光和不反光的分別，看起來才立體。

### 6. 陰影與接觸

柱腳、牆根、花槽底用 `hk.contact` 加一片接觸陰影。騎樓、門廊和天橋底用 `HK_PROPS.weather` 自動變暗。凹進去的門洞和窗洞，可以在貼圖裏把內側畫暗，代替環境光遮蔽。`hk.finish()` 會統一設定投影。

### 7. 樹

花槽和花園的喬木、灌木、花和蕨用共用的 [`HK_PROPS.garden`](props.md#gardengroup-seed)，修剪街樹和盆栽用 `topiary`，老榕樹用 `tree`，不要另畫一套葉片。

常見街樹（例如細葉榕）先用共用道具 `HK_PROPS.tree`，在 `landmark.json` 的 `"props"` 聲明，傳入品種、高度、樹冠寬度和種子（見[共用街道道具](props.md)）。它的遠景只有幾百面，近景的樹幹由 Blender 製作，樹皮和葉片靠貼圖，近看也站得住。

道具庫沒有的樹種才自己做：樹冠用低面數的形體，配合顏色變化，例如 `hk.spray` 的葉簇，或者幾個 Icosahedron(1,0)（20 面），每個稍微換一下顏色、大小和位置。遠景一棵樹幾百面就夠了。近看的樹幹和枝條要有連續的分叉和收窄，不要用直管和平切面。

## 交付前

1. `npm run inspect -- <id>`，看「三角面花在哪裏」那張表：排在前面的是不是輪廓和大面？有沒有「small and dense」？
2. 打開 `shots/<id>/view-*.png`：最大的幾片牆和屋頂有沒有紋理、色差和舊痕？
3. 對照實景照片，問自己：最像的地方是哪裏？最不像的地方，是缺了幾何，還是缺了材質？
