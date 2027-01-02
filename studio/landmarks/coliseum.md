# coliseum · 香港體育館（紅館）精修與驗收

2026-12-14 以 `5abca26` 為基準精修，對照使用者已認可的[中銀大廈](boc.md)、[文華東方酒店](mandarin.md)與[環球貿易廣場](icc.md)標準，分別驗收地圖近景與單體。

## 目標和不變項

- **年代與範圍**：現況紅館（2009 年綠閘玻璃大堂與樹形雨棚改建、東亞運五環鋼網遮陽棚、近年白色隔熱立縫屋面塗層），涵蓋紅館主體、四色大堂、廣場、暢運道落客側與紅磡站東側行人隧道口。
- **最易辨認的三處細節**：(1) 淺冷白色肋紋倒截頭金字塔外殼、挑簷滴水線、屋頂立縫與四角避雷針；(2) 西側綠閘青綠反光玻璃大堂、上翹「鹿角」白鋼樹形玻璃雨棚與城市售票網售票處；(3) 藍／紅／黃／綠四色閘口環帶、黃閘立體「香港體育館」字樣、西南旗杆列與柏樹／榕樹景觀。
- **不變項**：沿用 OSM 33613733 中心座標與朝向；保留直接點樓、無立牌、滑鼠中鍵旋轉、30° 旋轉鍵；保留全部五個既有單體視角鍵（`piazza`、`entrance`、`bluegate`、`station`、`roof`），新增 `canopy`、`yellow`、`night`。
- **選型**：規則參數結構與重複肋條以 Three.js 實例化生成；複用 `makeHKFinishes` 玻璃反射、拉絲金屬、米制石材、接觸陰影與摺疊葉簇，以及 `createLandmarkLod` 三檔地圖精度。

## 與中銀、文華東方、ICC 對照

- [同機位前後對照](https://github.com/Zarad0X/build-hong-kong/raw/81c7cdbded870eaa73c522de2a8e48de0a2610ba/studio/evidence/coliseum-before-after.png)（左 `5abca26`，右精修版），含 `?map=coliseum` 地圖近景與單體多視角。
- **地圖近景（`?map=coliseum`）**：遠景由原本 198,584 面降至 37,632 面；拉近切入 `mapExterior`（294,044 面），完整顯示白色立縫屋面、肋紋倒金字塔、上翹樹形雨棚、反光綠閘大堂、旗杆列、柏樹與暢運道紅磚行人路。
- **單體**：桌面及手機模擬支援 8 個視角，新增黃閘暢運道近景與演唱會紅館夜景（暖光洗亮倒金字塔肋紋底部、四色閘口與綠閘大堂）。

## 來源與配準

| 部位或控制點 | 來源網址與日期 | 類型 | 採用值與單位 | 誤差、衝突或未知 |
|---|---|---|---|---|
| 平面中心與朝向 | [OSM way 33613733](https://www.openstreetmap.org/way/33613733) | 實測／地圖輪廓 | `114.182050775 E, 22.3014132 N`，heading `5.43°` | 沿用既有配準，未另做大地測量 |
| 倒金字塔五層標高 | [建築剖面](https://visuallexicon.wordpress.com/2017/10/10/hong-kong-coliseum/)、[LCSD 紅館資料](https://www.lcsd.gov.hk/tc/hkc/aboutus/abouthongkongcoliseum.html) | 圖則推算 | 廣場 `0 m`、大堂環廊 `4.30/4.46 m`、倒錐底 `7.37 m`、折角 `19.50 m`、簷口 `24.23 m`、屋頂 `29.10 m` | 場內主場 40×40 m、淨高 23 m；屋頂機房與避雷針高為照片估計 |
| 白色屋面、肋紋外殼、藍閘三處 B 牌、旗杆列與樹種 | [Wikimedia Commons 2021–2026 實景](https://commons.wikimedia.org/wiki/Category:Hong_Kong_Coliseum)（2024 年 5 月及 2021 年 4 月外觀） | 照片估計 | 每面 46 道肋條、白色立縫屋面、8 支旗杆、西南圓錐柏樹＋東南闊葉樹 | 具體肋距與機房風口內部結構無竣工圖 |
| 綠閘上翹雨棚、黃閘保安亭與暢運道紅磚／護柱、紅磡站隧道口 | [Wikimedia Commons 2021–2026 實景](https://commons.wikimedia.org/wiki/Category:Hong_Kong_Coliseum)、[影視處實景](https://fpf.ccidahk.gov.hk/en/location/detail.php?id=34) | 照片估計 | 雨棚挑出 1.85 m 尾端、黃閘左側保安亭、東側「請小心梯級／紅磡站」隧道門楣 | 暢運道外圍車道與周邊大廈只建紅館平台毗鄰邊緣 |

局部座標以平台中心為原點，+Z 朝維港（藍閘）、-Z 朝暢運道／紅磡站（黃閘）、-X 朝主廣場（綠閘）、+X 朝東（紅閘）。

## 內容與資產

- [src/landmarks/coliseum/hong-kong-coliseum.js](../../src/landmarks/coliseum/hong-kong-coliseum.js) 支援 `"map"`（37,632 面）、`"mapExterior"`（294,044 面）與單體（294,044 面＋夜景與大堂補光）。
- 複用 [src/architectural-finishes.js](../../src/architectural-finishes.js)（`glass` 鍵名 `concourse`、`foyer`、`canopy` 遠近一致；`satin`、`masonry`、`contact`、`spray`）與 [src/boc-map-lod.js](../../src/boc-map-lod.js)（`levels.coliseum = [104, 54, 116]`）。
- 修正兩處既有幾何缺陷：北側無障礙折返斜道改為由 `y=4.46 m` 大堂平台平順降至廣場（原版外端懸空），東側平台護欄貼齊實際多邊形邊界（原版浮出平台外約 6 米）。
- 原創渲染縮圖 [src/thumbs/coliseum.png](../../src/thumbs/coliseum.png)（384×384，`thumbnailVersion: 3`），無第三方圖像資產入庫。

## 驗收

| 場景 | 必查項 | 實際裝置、證據、結果、殘留問題 |
|---|---|---|
| 比例與定位 | 四面、斜俯視、屋頂、入口、修正斜道與護欄 | 通過（桌面 Chrome 1372×890 與手機模擬 390×844，見[對照圖](https://github.com/Zarad0X/build-hong-kong/raw/81c7cdbded870eaa73c522de2a8e48de0a2610ba/studio/evidence/coliseum-before-after.png)） |
| 近景與材質 | 倒錐肋紋、玻璃反射、雨棚挑尾、標字、樹葉著地、保安亭與藍閘淨空 | 通過；修正黃閘保安亭與北斜道間距、移正藍閘第三塊 B 牌免被 Deli-C 遮擋、補雙面暢運道街牌 |
| 桌面與手機 | `?map=coliseum` 直達切入 LOD2、直接點樓開單體、8 個預設視角 `aria-pressed`、深連結、`2D/3D`、縮放回差、跨 3 棟快取回收重開 | 通過（桌面與 390×844 手機模擬，0 pageerror / 0 WebGL error） |
| 特殊互動 | 紅館夜景切換與日間復原 | 通過（`setPreviewView` 重置發光與玻璃反射強度，關閉重開無串擾） |
| 效能與兼容 | 遠景 37,632 面（較原 198,584 降 81%）、近景首次建立 61.1 ms（僅建 1 次）、熱快取 15 次旋轉渲染間隔中位數：桌面 16.7 ms（p95 18.1 ms）、手機模擬 16.8 ms（p95 17.5 ms） | 開發機數據通過；**低階真機幀率待驗** |
| 打包與上線 | `npm run build` 打包物 `site/` 已本機實測通過（`?map=coliseum`、`?building=coliseum&view=night`，0 報錯）；待使用者確認後再提交並同步正式站 | 打包通過，正式站待驗 |

## 本輪學到甚麼

- 實景照片顯示紅館近年已塗佈白色隔熱立縫屋面且倒金字塔底部呈明確豎向肋紋，單靠舊版暖米灰平面貼圖會顯得陳舊平滑；把肋條、滴水槽與簷口欄架做成真幾何後，在中性光與夜景下辨識度大幅提高。
- 檢查舊版俯視圖和背面視角能揪出不易察覺的幾何穿模與懸空（如原版東側護欄浮出平台外、北斜道反傾）。
- **回退方法**：還原 `src/landmarks/coliseum/hong-kong-coliseum.js`、`src/thumbs/coliseum.png`、`src/landmarks/coliseum/landmark.json` 與 `src/app.js` 中 `coliseum` 的 LOD／視角／`architectural` 項目即可退回 `5abca26`。已於 `boc-map-lod` 與 `architectural-finishes` 經驗卡追加 `coliseum` 案例。

## 2027-01-02 在地圖上抬高 9.5 米

紅館建在紅磡站的平台上。[地政總署](https://portal.csdi.gov.hk/)測高點：廣場在主水平基準以上 13.6 至 13.7 米，旁邊街道 3.9 至 5.1 米。模型之前放在街面，低了約 9.5 米，現在用 `mapDatum` 抬高；平台的邊牆、樓梯和車路由街區 `east-tst` 畫。模型本身沒有改動，也沒有重新做實景對照。

## 專屬構件與工法

這一輪沒有新做構件，下表按現有模型補記，全部是規則或平面構件。

| 構件 | 形態 | 工法 | 公開參考 | 選擇理由 | 重建腳本 | 實作檔（相對 src） | 工廠 | 視角 | 對照及限制 |
|---|---|---|---|---|---|---|---|---|---|
| 倒金字塔外殼和屋頂立縫 | measured | parametric | https://commons.wikimedia.org/wiki/Category:Hong_Kong_Coliseum | 四面相同的斜板，肋紋等距 | - | landmarks/coliseum/hong-kong-coliseum.js | - | piazza | 2026-12-14 精修時的做法，這次沒有改動，也沒有再比對 |
| 綠閘樹形雨棚 | measured | parametric | https://fpf.ccidahk.gov.hk/en/location/detail.php?id=34 | 直管和平面玻璃組成，沒有自由曲面 | - | landmarks/coliseum/hong-kong-coliseum.js | - | canopy | 同上 |

## 空間抽查

| 判據 | 起點 x,y,z | 方向 x,y,z | 最短米 | 最長米 |
|---|---|---|---|---|
| 綠閘前的廣場可以走到雨棚和大堂，中間沒有牆 | -75,1.7,0 | 1,0,0 | 24 | 25.5 |
