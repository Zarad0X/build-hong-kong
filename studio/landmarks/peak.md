# 凌霄閣與山頂纜車 · 2026-12-13

現況，保留三座露台、銀色碗形外殼及第六代車身。按[來源索引](../../src/landmarks/peak/sources.md)的 OSM 143716612、4338940 沿用 WGS84 114.14998585, 22.2712551，朝向 5.5°。局部 +X 下山、+Z 廣場，以站房入口為相對零點，高度控制 34 m。Farrells 兩側照片核對百葉、稜線與懸挑，2007 年工程資料第 5 頁核對露台。OITAF 簡報第 18 頁起用於纜車外形。原有 1.575 m 軌距、30.65 m 車身沿用模型值。

[模型](../../src/landmarks/peak/peak-tower.js)用實例構造包邊、雙筒觀景器、疏水槽、門把、信號標記、轉向架與扣件。以 Esri 原有 5 m 高程格為控制點，Blender 5.2.3 補半格坡面、生成三種原創岩塊，林冠、葉簇由固定種子分佈。倉庫根目錄執行 `blender -b --factory-startup -P studio/tools/peak-landscape.py` 生成 [JS 資產](../../src/landmarks/peak/close/peak-landscape.js)，在模型前載入。可退回已提交生成檔。林木位置、岩質、月台與觀景器按照片估算，地形為相對模型，沒有量測每棵樹或全線坡度。

地圖近景 ?map=peak 呈現山體、車身及外殼，保持靜止。單體 ride 與 portal 分別沿模型 x=17–61、17–27 m 往返，時序為示意。前後軸決定傾角，六軸分別貼合軌面。初版林冠遮住鏡頭、地表穿出凹入口、末端路軌伸出切面，現已約束沿線淨空、壓低門前高程、縮短展示範圍。模型邊界仍是截面。

[驗收與重拍](https://github.com/Zarad0X/build-hong-kong/blob/baf7103cc0f110a4b6464b2baf06f8d2374827a9/studio/tools/trio/README.md)含地圖、11 個單體機位、手機模擬與動畫。以中銀的近景可辨和主體可點為標準。[對照圖](https://github.com/Zarad0X/build-hong-kong/raw/81c7cdbded870eaa73c522de2a8e48de0a2610ba/studio/evidence/ridge-before-after.png)第一行。沒有現地複測或逐像素對位。
