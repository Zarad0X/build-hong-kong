# M+ 博物館 · 2026-12-13

沿用 89167f2 的西九場地和天台分區。以中銀定稿驗收地圖和單體，參閱[三棟對照與重跑方法](https://github.com/Zarad0X/build-hong-kong/blob/baf7103cc0f110a4b6464b2baf06f8d2374827a9/studio/tools/trio/README.md)。

- 平面沿用 WGS84 (114.1591515, 22.3008309)，heading −4°，局部 +Z 向海。按[來源索引](../../src/landmarks/mplus/sources.md)中館方資料與建築師圖像，基座採 117 × 133 米，高 94 米。天台對樓層圖第 7 頁，出入口對無障礙指南第 12 頁，廊架對場地資料第 10 頁。
- [生成器](../../src/landmarks/mplus/mplus.js)把深綠釉面筒瓦的截面、分節與錯台做成幾何。塔樓橫向陶瓦百葉、背後窗框與媒體燈條分層。補門廊吊燈、入口玻璃、天窗、廊架柱腳及花床葉片。相同種植區在遠景保留色塊及輪廓。
- [地圖](https://zarad0x.github.io/build-hong-kong/?map=mplus)驗懸挑、天台及橫向節奏。9 個單體視角中用 [tiles](https://zarad0x.github.io/build-hong-kong/?building=mplus&view=tiles) 看釉面與接縫，pergola 看柱腳和格柵投影，media 驗燈光。近景地圖靜態顯示。
- 初版將玻璃反光套得太強，削弱陶瓦對比，已減弱並獨立調校媒體模式。瓦片截面、細部金屬件和植被為照片推算，媒體畫面為示意。回退或修改時要一起檢查斜視輪廓和亮屏可讀性。
