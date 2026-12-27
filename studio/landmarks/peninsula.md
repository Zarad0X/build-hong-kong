# 半島酒店 · 2026-12-13

## 來源與配準

1928 年主樓及後期塔樓，參照酒店資料、外觀照片、OSM 120833435 和 152073879，以航拍檢查車道、屋頂與後塔退距。

WGS84 原點 [114.171777, 22.295195]，建築登記朝向 -4.58°。單位為米，+Y 向上，+Z 朝海側，街區依登記朝向反轉後落位。主樓兩翼與車庭沿梳士巴利道，後塔跨接平台。模型約 82.7 × 65.7 m，翼端局部 z=32.86 m，車庭內牆 z=7.18 m。雙停機坪標線約 +113 m。 數值屬圖面或照片推算，沒有實地測量。街區道路與海旁按同一個地面接合。

- [半島酒店資料](<https://www.peninsula.com/-/media/news-room/2025/phk/hotel-factsheet_en.pdf>)
- [酒店外觀與車庭](<https://www.peninsula.com/-/media/01-hong-kong-property/meetings-and-events-factsheet-14012024.pdf#page=2>)
- [酒店主樓輪廓](<https://www.openstreetmap.org/way/120833435>)
- [塔樓輪廓](<https://www.openstreetmap.org/way/152073879>)

## 內容與資產

生成器 [src/landmarks/peninsula/peninsula.js](../../src/landmarks/peninsula/peninsula.js)。房間分格、石飾與露台簷篷用重複單元。噴泉、迎賓車和下客門廊獨立建模。門口石獅由 studio/tools/hotel-stone.py 在 Blender 生成，靜態幾何編入 src/landmarks/peninsula/close/hotel-stone.js。重建命令見腳本首行。 清單照片只供參考，公開包不載入外部照片。材質使用 architectural-finishes.js，半島及藝術館共用 kowloon-parts.js，按地標設固定種子。窗扇、雕刻、石獅姿態、車型、屋頂設備和水柱為照片估計。無室內或實時交通。

## 驗收

- hotel、court、fountain、lions、veranda、rear、roof 等 11 個視角。 相機參數見生成器 detailViews。首版比較基準為 1cf58e3，桌面固定渲染區為 1408 × 789。新加單體以前版街區及地圖作比較。
- [細部](https://github.com/Zarad0X/build-hong-kong/raw/81c7cdbded870eaa73c522de2a8e48de0a2610ba/studio/evidence/south-details.png) · [同機位對照](https://github.com/Zarad0X/build-hong-kong/raw/81c7cdbded870eaa73c522de2a8e48de0a2610ba/studio/evidence/south-before-after.png) · [地圖](https://github.com/Zarad0X/build-hong-kong/raw/81c7cdbded870eaa73c522de2a8e48de0a2610ba/studio/evidence/south-map.png) · [重跑](https://github.com/Zarad0X/build-hong-kong/blob/baf7103cc0f110a4b6464b2baf06f8d2374827a9/studio/tools/trio/README.md)
- Chrome 桌面及 390 × 844 觸控模擬完成七處地標地圖點選、單體切換、近遠切換、地圖旋轉、深連結和重新開啟。非實機驗收，未涵蓋低階 GPU 或 Safari。
- 舊街區未有兩棟獨立單體，新增後檢視巴士站及車庭的遮擋，檢查地圖目錄相機數值。退回單棟外觀可先移除 app.js levels 對應項。
