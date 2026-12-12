# Build Hong Kong

以維多利亞港為起點的香港地標 3D 地圖。包含中銀大廈、滙豐總行大廈、香港會議展覽中心新翼、尖沙咀鐘樓、M+ 博物館與銅鑼灣 DONKI。

## 開啟

```sh
python3 -m http.server 8765 --bind 127.0.0.1 --directory dist
```

在瀏覽器開啟 [本機地圖](http://127.0.0.1:8765/)。要使用 WebGL，底圖圖磚需要網絡連線。點選地圖標籤或目錄可移動到建築，按「查看單體」可旋轉和縮放。中銀大廈可展開四個三角塔體。

## 建築資料與模型

- `dist/landmarks.js` 為地標登記資料，包含經緯度、模型朝向、尺度和原始參考。經緯度使用 WGS84（經度在前），按 OpenStreetMap 建築輪廓中心定位。
- `dist/models.js` 、`dist/bank-of-china.js` 和 `dist/hsbc.js` 存放參數化建築生成程式。同一套幾何同時供地圖和單體檢視使用。
- `dist/app.js` 用 MapLibre 的 Mercator 座標把 Three.js 的局部模型放入地圖。模型尺寸以米計，塔樓位於簡化的地面高度。
- `dist/map-style.js` 設定底圖樣式。圖磚由 OpenFreeMap 提供，底圖資料屬 OpenStreetMap 貢獻者，署名在地圖右下方。

新增地標時，先核對輪廓、朝向及主要尺寸，加入登記資料，寫一個回傳 `THREE.Group` 的模型函數並加入生成器，最後補上 `dist/thumbs/` 中的同名縮圖。首版模型聚焦建築外觀，幕牆、屋面細節、入口和地形為近似。資料來源可在每座建築的單體檢視中打開。

MapLibre GL JS 4.7.1 和 Three.js 0.160.1 隨專案提供。授權文件見 `dist/vendor/`。

## 滙豐總行單體

從 [滙豐總行檢視](http://127.0.0.1:8765/?building=hsbc) 開啟四個視角。南北退台、高跨鋼桅柱和懸掛桁架參考 Arup Journal 的圖 4–9、17–18。鋼桅柱格距按圖示 4.8 × 5.1 米，桁架東西主跨 33.6 米，典型層高 3.9 米。退台及桁架的絕對標高由公開剖面估讀。外牆、扶梯、維修吊臂、直升機坪和銅獅按照片近似建模。

## 銅鑼灣 DONKI

從 [名珠城店單體](http://127.0.0.1:8765/?building=donki) 打開百德新街拱門、左側入口或記利佐治街角。左側入口可直接透過 `?building=donki&view=entrance` 開啟。幾何見 `dist/donki.js`。基座和住宅塔樓沿 OpenStreetMap 的珠城大廈輪廓定位，地圖標籤採用 DONKI 店舖點位。拱門採用品牌開幕時發布的外觀，街角另參考實景照片。上蓋屋面、局部室內與立面尺度為近似重建。
