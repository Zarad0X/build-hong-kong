# 1881 Heritage · 2026-12-13

## 來源與配準

沿用現有保育及商場平台圖，對照電影服務統籌科 1546 相冊中的廣場、舊消防局、梯級與水牆。

WGS84 原點 [114.16998349, 22.29545424]，建築登記朝向 -5.4°。單位為米，+Y 向上，+Z 朝海側，街區依登記朝向反轉後落位。以海圖廣場為局部零點。首層平台 +3.70 m，上層 +7.10 m，報時塔平台 +8.68 m，酒店平台 +11.30 m。報時塔 (−28.1,74.2)，古樹花槽 (−10.75,54.4)。 數值屬圖面或照片推算，沒有實地測量。街區道路與海旁按同一個地面接合。

- [古蹟圖則及報時塔、馬廄近照](<https://www.amo.gov.hk/en/heritage-trails/maritime-silk-road-trail/theme-2/former-marine-police-headquarters-compound/index.html>)
- [古物古蹟辦事處測繪平面](<https://www.amo.gov.hk/filemanager/amo/common/form/plan/plan_51.pdf>)
- [已建平台、景觀及立面對照圖](<https://www.tpb.gov.hk/en/papers/MPC/TWK/A_K1_260/A_K1_260_Plans.pdf#page=6>)
- [營運方各層圖與海圖廣場](<https://www.1881heritage.com/floorplan.php>)
- [活化建築師項目與實景](<https://www.atdesign.hk/project/1881-heritage-tsim-sha-shui-kowloon-retail-conservation-monument/>)
- [舊九龍消防局與宿舍歷史建築評估](<https://www.aab.gov.hk/filemanager/aab/common/historicbuilding/en/360_Appraisal_En.pdf>)
- [實景照片與各層動線](<https://fpf.ccidahk.gov.hk/en/location/detail.php?id=1546>)
- [地政總署航空影像](<https://portal.csdi.gov.hk/csdi-webpage/apidoc/ImageryMapAPI>)

## 內容與資產

生成器 [src/landmarks/heritage/heritage-1881.js](../../src/landmarks/heritage/heritage-1881.js)。沿用塔、馬廄和主樓拱廊，補商舖立柱、花槽、石牆水層、迴梯古樹及消防局窗扇。terraces 和 buildings 子生成器共用主材質。街區及地圖略去單體道路及點光源。 清單照片只供參考，公開包不載入外部照片。材質使用 architectural-finishes.js，半島及藝術館共用 kowloon-parts.js，按地標設固定種子。四個圓章共用一幅經旋轉的簡化維港圖。圖案、文字、花槽、流水、櫥窗與夜間照明為解讀，未逐個核實租戶或石塊。

## 驗收

- piazza、chart、shops、cascade、banyan、fire、tower 等 15 個視角。 相機參數見生成器 detailViews。首版比較基準為 1cf58e3，桌面固定渲染區為 1408 × 789。新加單體以前版街區及地圖作比較。
- [細部](https://github.com/Zarad0X/build-hong-kong/raw/81c7cdbded870eaa73c522de2a8e48de0a2610ba/studio/evidence/south-details.png) · [同機位對照](https://github.com/Zarad0X/build-hong-kong/raw/81c7cdbded870eaa73c522de2a8e48de0a2610ba/studio/evidence/south-before-after.png) · [地圖](https://github.com/Zarad0X/build-hong-kong/raw/81c7cdbded870eaa73c522de2a8e48de0a2610ba/studio/evidence/south-map.png) · [重跑](../tools/trio/README.md)
- Chrome 桌面及 390 × 844 觸控模擬完成七處地標地圖點選、單體切換、近遠切換、地圖旋轉、深連結和重新開啟。非實機驗收，未涵蓋低階 GPU 或 Safari。
- 舊街區未有兩棟獨立單體，新增後檢視巴士站及車庭的遮擋，檢查地圖目錄相機數值。退回單棟外觀可先移除 app.js levels 對應項。
