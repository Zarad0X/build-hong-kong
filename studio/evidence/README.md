# 已保存的品質基準

> 這裏的截圖原本提交在倉庫裏，2026-12 起移出以保持倉庫輕。下面的連結釘在提交 `81c7cdb` 上，只要 `main` 的歷史不改寫就一直有效。新的截圖貼在 PR 裏，記錄只寫 PR 附件的網址。

## 中銀大廈定稿

2026-12-13 使用者認可的完成度基準為 `f5a6149`。見[驗收說明](../landmarks/boc.md)、[地圖近景](https://github.com/Zarad0X/build-hong-kong/raw/81c7cdbded870eaa73c522de2a8e48de0a2610ba/studio/evidence/boc-map-lod.png)和[單體精修](https://github.com/Zarad0X/build-hong-kong/raw/81c7cdbded870eaa73c522de2a8e48de0a2610ba/studio/evidence/boc-comparison.png)。

## 早期參考

以下材料針對 2026-12-13 的本地版本 `ad13c43`。只用於對照。後續測試按日期與提交另存，保留已獲認可的參考。

## M+ 幾何

![精修前後和兩個近景](https://github.com/Zarad0X/build-hong-kong/raw/81c7cdbded870eaa73c522de2a8e48de0a2610ba/studio/evidence/mplus-geometry-refined.png)

看右上方屋頂的通路、天窗、種植區與塔樓關係，再看下方兩個近景的入口凹陷、玻璃後空間、懸挑、照明和石材。每棟建築用自己的實景來判斷比例與位置。

## M+ 遠景試驗

![植被細分對照](https://github.com/Zarad0X/build-hong-kong/raw/81c7cdbded870eaa73c522de2a8e48de0a2610ba/studio/evidence/mplus-distance-study.png)

兩組本地 Three.js 正交鏡位。只將 [M+ 生成器](../../src/landmarks/mplus/mplus.js) 的葉團幾何細分從 1 改為 0，保留位置、種子和光照。生成面數從 440,220 降為 257,280。畫面並非逐像素一致。此試驗未改動正式網站，尚未驗證實際地圖的幀率或手機效能。

## 36 個地標盤點

[完整 CSV](hk-36-audit.csv) 記錄同一次盤點。地圖模型共生成 7,470,335 個三角面，單體合計 26,074,921 個。16 個地標的兩種面數相同。19 個單體使用過 bumpMap，1 個使用 envMap。標準材質欄位中未見 normalMap、roughnessMap 或 aoMap。這項統計無法識別自訂著色器內的等效效果。

複核方法如下。

1. 按入口腳本順序載入模型生成器。依登記 ID 各建一次 `buildHongKongLandmark(id,"map")` 和 `buildHongKongLandmark(id)`。地圖沿用 app.js 的環境分組及批次處理，記下合併前後的 Mesh 數量。
2. 對每個模型遍歷全部 Mesh，含隱藏項。每件取索引數量或無索引時的位置頂點數，除以三，實例化物件再乘實例數。這是生成量，與視錐裁剪後每幀顯示量、顯存和繪製次數分開報告。
3. 按單體去重材質物件，統計有指定貼圖的材質數。效能改進另用相同設備、瀏覽器、畫面尺寸、鏡位和快取條件實測。
