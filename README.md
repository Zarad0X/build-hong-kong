# Build Hong Kong

以維多利亞港為起點的香港地標 3D 地圖。首版包含中銀大廈、滙豐總行大廈、香港會議展覽中心新翼、尖沙咀鐘樓、M+ 博物館。

## 開啟

```sh
python3 -m http.server 8765 --bind 127.0.0.1 --directory dist
```

在瀏覽器開啟 [本機地圖](http://127.0.0.1:8765/)。要使用 WebGL，底圖圖磚需要網絡連線。點選地圖標籤或目錄可移動到建築，按「查看單體」可旋轉和縮放。中銀大廈可展開四個三角塔體。

## 建築資料與模型

- `dist/landmarks.js` 為地標登記資料，包含經緯度、模型朝向、尺度和原始參考。經緯度使用 WGS84（經度在前），按 OpenStreetMap 建築輪廓中心定位。
- `dist/models.js` 和 `dist/bank-of-china.js` 存放參數化建築生成程式。同一套幾何同時供地圖和單體檢視使用。
- `dist/app.js` 用 MapLibre 的 Mercator 座標把 Three.js 的局部模型放入地圖。模型尺寸以米計，塔樓位於簡化的地面高度。
- `dist/map-style.js` 設定底圖樣式。圖磚由 OpenFreeMap 提供，底圖資料屬 OpenStreetMap 貢獻者，署名在地圖右下方。

新增地標時，先核對輪廓、朝向及主要尺寸，加入登記資料，寫一個回傳 `THREE.Group` 的模型函數並加入生成器，最後補上 `dist/thumbs/` 中的同名縮圖。首版模型聚焦建築外觀，幕牆、屋面細節、入口和地形為近似。資料來源可在每座建築的單體檢視中打開。

MapLibre GL JS 4.7.1 和 Three.js 0.160.1 隨專案提供。授權文件見 `dist/vendor/`。
