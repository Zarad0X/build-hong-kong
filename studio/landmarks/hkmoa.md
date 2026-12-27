# 香港藝術館 · 2026-12-13

## 來源與配準

2019 年重開後外貌。參照建築署改建平面、發展局實景、OSM 37664699 及正射影像交叉檢查海旁窗框、北入口和東側斜牆。

WGS84 原點 [114.1719859, 22.2935354]，建築登記朝向 -4.12°。單位為米，+Y 向上，+Z 朝海側，街區依登記朝向反轉後落位。臨海深窗框 x 約 −6.5 至 32.5 m，展廳起點 +9.5 m，玻璃頂層 +36.6 m。東翼沿斜向輪廓轉折，通風塔自平台獨立起柱。 數值屬圖面或照片推算，沒有實地測量。街區道路與海旁按同一個地面接合。

- [發展局 · 改建設計與現場照片](<https://www.devb.gov.hk/en/home/my_blog/index_id_373.html>)
- [建築署 · 平面及立面](<https://www.archdaily.com/944097/expansion-and-renovation-of-the-hong-kong-museum-of-art-architectural-services-department>)
- [建築輪廓](<https://www.openstreetmap.org/way/37664699>)

## 內容與資產

生成器 [src/landmarks/hkmoa/hkmoa.js](../../src/landmarks/hkmoa/hkmoa.js)。每道折面以兩個主三角面及收口組成，按窗帶、轉角、展牆留空。前後玻璃分層，北側空橋加入雙語字標、斜撐和自繪維港圖。已從公用地面刪除舊背景體量。 清單照片只供參考，公開包不載入外部照片。材質使用 architectural-finishes.js，半島及藝術館共用 kowloon-parts.js，按地標設固定種子。斜牆收邊、板塊數和折深、機房、通風塔高度及入口展畫為示意。玻璃映景由程式生成。

## 驗收

- gallery、harbour、entrance、folds、poster、vents、roof 等 9 個視角。 相機參數見生成器 detailViews。首版比較基準為 1cf58e3，桌面固定渲染區為 1408 × 789。新加單體以前版街區及地圖作比較。
- [細部](https://github.com/Zarad0X/build-hong-kong/raw/81c7cdbded870eaa73c522de2a8e48de0a2610ba/studio/evidence/south-details.png) · [同機位對照](https://github.com/Zarad0X/build-hong-kong/raw/81c7cdbded870eaa73c522de2a8e48de0a2610ba/studio/evidence/south-before-after.png) · [地圖](https://github.com/Zarad0X/build-hong-kong/raw/81c7cdbded870eaa73c522de2a8e48de0a2610ba/studio/evidence/south-map.png) · [重跑](https://github.com/Zarad0X/build-hong-kong/blob/baf7103cc0f110a4b6464b2baf06f8d2374827a9/studio/tools/trio/README.md)
- Chrome 桌面及 390 × 844 觸控模擬完成七處地標地圖點選、單體切換、近遠切換、地圖旋轉、深連結和重新開啟。非實機驗收，未涵蓋低階 GPU 或 Safari。
- 舊街區未有兩棟獨立單體，新增後檢視巴士站及車庭的遮擋，檢查地圖目錄相機數值。退回單棟外觀可先移除 app.js levels 對應項。
