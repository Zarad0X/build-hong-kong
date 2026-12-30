# 香港太空館 · 2026-12-13

[來源索引](../../src/landmarks/space/sources.md) space 條目列館方外觀、觸覺設施、旅發局照片與 OSM 184731572、184731574。WGS84 114.171859, 22.294258，朝向 −4.15°，+Z 向海，街道作零點。穹頂底緣標高約 1.18 m，升高約 23.86 m。外形按平面及照片推算，未做測量。

[生成器](../../src/landmarks/space/space-museum.js)以 188 段平面輪廓和 64 層截面構成偏心穹頂。兩向接縫循殼面法線偏移，接近頂點收細，避免穿入和重疊。移除原貼圖上的斜線，保留陶瓷質感。補環形收邊、檢修蓋、入口玻璃金屬構件、黃銅引路條及連到平台的斜道。接縫間距、檢修件、照明、指示牌排版與斜道尺寸均為視覺近似，不可作通行指引。

以中銀的地圖及單體精度對照 ?map=space 的曲面與 ?building=space&view=ceramic 的接縫，lobby 核對柱與雙語牌相對位置，entrance 查入口高差。共 8 個單體角度。[同機位對照](https://github.com/Zarad0X/build-hong-kong/raw/81c7cdbded870eaa73c522de2a8e48de0a2610ba/studio/evidence/tst-before-after.png)及[重拍與測試](https://github.com/Zarad0X/build-hong-kong/blob/baf7103cc0f110a4b6464b2baf06f8d2374827a9/studio/tools/trio/README.md)。地圖及街區共用道路，單體另有街景。

2026-12-30：館外的樹和灌木原為光滑綠球，改用共用 `grove`。東北角（彌敦道口對面）按 [2022-10-26 照片](https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E6%A2%B3%E5%A3%AB%E5%B7%B4%E5%88%A9%E9%81%93_Salisbury_Road_Hong_Kong_Space_Museum_tree_October_2022_Px3.jpg)是紅磚地，原有的花槽、樹和長椅刪去。館外地面：入口一邊紅褐磚（2021-07-22 照片）、圓頂一邊灰藍石磚，圓頂腳下加紅磚邊；沿梳士巴利道的欄杆和路燈由街區畫，這裏刪去。其餘花槽、樹種和高度沿用舊模型，未核實。照片上圓頂東南面的紅磚螺旋梯和腳下的水池還沒有做。

維護者豁免（2026-12-30，模型版本 3d946b064c192a57ebad）：以上改動沒有做獨立複核，只由製作者對過照片；整座模型也從未做過獨立實景對照。

## 專屬構件與工法

2026-12-30 按現有生成器補記，造型沒有因此改動。沒有 Blender 構件。

| 構件 | 形態 | 工法 | 公開參考 | 選擇理由 | 重建腳本 | 實作檔（相對 src） | 工廠 | 視角 | 對照及限制 |
|---|---|---|---|---|---|---|---|---|---|
| 偏心蛋形穹頂 | measured | parametric | https://www.openstreetmap.org/way/184731572 | 188 段平面輪廓和 64 層截面放樣，輪廓由地圖取點 | - | landmarks/space/space-museum.js | - | shell | 外形按平面及照片推算，未做測量；未做獨立實景對照 |
| 穹頂接縫與陶瓷面 | surface | material | https://hk.space.museum/image/homepage_banner/homepage001.jpg | 兩向接縫沿殼面法線偏移，近頂點收細 | - | landmarks/space/space-museum.js | - | ceramic | 接縫間距為視覺近似 |
| 紅磚台階與入口 | measured | parametric | https://www.discoverhongkong.com/content/dam/dhk/data/poi/media/h/hong-kong-space-museum/hong-kong-space-museum-01.jpg | 台階、平台和斜道都是直線重複構件 | - | landmarks/space/space-museum.js | - | entrance | 斜道尺寸和指示牌排版為視覺近似；圓頂旁的紅磚螺旋梯和水池未做 |

## 空間抽查

| 判據 | 起點 x,y,z | 方向 x,y,z | 最短米 | 最長米 |
|---|---|---|---|---|
| 東北角是平地，沒有樹和花槽 | 38.9,12,-18.8 | 0,-1,0 | 11.7 | 12.1 |
